"use strict";
/* ================= Тренажёр: фортепиано + проверка голоса =================
   Задание (интервал от звука) → звучит рояль → ученик поёт → тюнер слушает микрофон.
   Засчитывается звук, который простоял ровно ~0,5 с; октава не важна (мужчина может петь ниже). */

/* ---------- Ноты и написание ---------- */
const TL = [0, 2, 4, 5, 7, 9, 11], TRU = ["до", "ре", "ми", "фа", "соль", "ля", "си"];
const TACC = {"-2": "𝄫", "-1": "♭", "0": "", "1": "♯", "2": "𝄪"};
const TIV = {"2м": [1, 1], "2б": [1, 2], "3м": [2, 3], "3б": [2, 4], "ч4": [3, 5], "тр": [3, 6], "ч5": [4, 7], "6м": [5, 8], "6б": [5, 9], "7м": [6, 10], "7б": [6, 11], "ч8": [7, 12]};
const TFULL = {"2м": "малая секунда", "2б": "большая секунда", "3м": "малая терция", "3б": "большая терция", "ч4": "чистая кварта", "тр": "тритон", "ч5": "чистая квинта",
  "6м": "малая секста", "6б": "большая секста", "7м": "малая септима", "7б": "большая септима", "ч8": "октава"};
const TACCU = c => TFULL[c].replace(/ая /, "ую ").replace(/а$/, "у").replace(/ия$/, "ию");   // винительный: «спойте малую терцию»
const TBYSEMI = ["прима", "2м", "2б", "3м", "3б", "ч4", "тр", "ч5", "6м", "6б", "7м", "7б"];
const TPOOL = {1: ["2м", "2б"], 2: ["3м", "3б"], 3: ["ч4", "ч5"], 4: ["тр", "ч8"], 5: ["6м", "6б"], 6: ["7м", "7б"]};
const TLVN = {1: "Секунды", 2: "Терции", 3: "Кварта и квинта", 4: "Тритон и октава", 5: "Сексты", 6: "Септимы"};
const PCN = [[0, 0], [0, 1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];
const OCTN = ["субконтроктавы", "контроктавы", "большой", "малой", "первой", "второй", "третьей", "четвёртой"];
const nMidi = x => 12 * Math.floor(x.s / 7) + TL[((x.s % 7) + 7) % 7] + x.a + 12;
const nOk = x => Math.abs(x.a) <= 1 && !["2,1", "6,1", "3,-1", "0,-1"].includes((x.s % 7) + "," + x.a);  // ми♯ си♯ фа♭ до♭ — не пишем
function nMk(m) { const [l, a] = PCN[((m % 12) + 12) % 12]; return {s: l + 7 * (Math.floor(m / 12) - 1), a}; }
function nMove(x, code, d) { const [st, se] = TIV[code], y = {s: x.s + d * st, a: 0}; y.a = nMidi(x) + d * se - nMidi(y); return y; }
function nRespell(xs) {   // одно написание на группу (как в нотах): все звуки сдвигаются на одну букву
  if (xs.every(nOk)) return xs;
  for (const ds of [1, -1, 2, -2]) { const ys = xs.map(x => { const y = {s: x.s + ds, a: 0}; y.a = nMidi(x) - nMidi(y); return y; }); if (ys.every(nOk)) return ys; }
  return xs;
}
const nName = x => TRU[((x.s % 7) + 7) % 7] + TACC[x.a];
const nOct = m => OCTN[Math.floor(m / 12) - 1] || "";
const nFull = x => nName(x) + " " + nOct(nMidi(x));
const nHtml = t => esc(t).replace(/([♭♯𝄫𝄪])/g, '<span class="fl">$1</span>');

/* ---------- Диапазон голоса ---------- */
const TPRE = [["Бас", 40, 64], ["Баритон", 43, 67], ["Тенор", 48, 72], ["Альт", 53, 77], ["Меццо", 57, 81], ["Сопрано", 60, 84]];
const trRange = () => S.set.rng || (S.set.clef === "treble" ? [55, 79] : [41, 65]);
const trTol = () => S.set.tol || 25;
const rangeText = r => nFull(nMk(r[0])) + " — " + nFull(nMk(r[1]));

/* ---------- Рояль (записи Salamander Grand Piano, CC-BY Alexander Holm) ---------- */
const PSMP = {33: "A1", 36: "C2", 39: "Ds2", 42: "Fs2", 45: "A2", 48: "C3", 51: "Ds3", 54: "Fs3", 57: "A3", 60: "C4", 63: "Ds4", 66: "Fs4", 69: "A4", 72: "C5", 75: "Ds5", 78: "Fs5", 81: "A5", 84: "C6"};
const PBUF = {};
function pianoBuf(sm) {
  return PBUF[sm] || (PBUF[sm] = fetch("sounds/piano/" + PSMP[sm] + ".mp3").then(r => r.arrayBuffer())
    .then(b => new Promise((ok, no) => AC.decodeAudioData(b, ok, no))).catch(e => { delete PBUF[sm]; throw e; }));
}
function pianoPreload(ms) { unlockAudio(); if (!AC) return; ms.forEach(m => pianoBuf(pianoNear(m)).catch(() => {})); }
const pianoNear = m => +Object.keys(PSMP).reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a);
let PIANO_END = 0;   // до какого момента звучит рояль (микрофон в это время не слушаем)
const PV = [];       // звучащие ноты — чтобы оборвать при новом задании
function pianoStop() { if (!AC) return; const t = AC.currentTime; PV.splice(0).forEach(([s, g]) => { try { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .04); s.stop(t + .3); } catch (e) {} }); PIANO_END = 0; }
// Играть звуки: list = [[midi, через сколько секунд]]; dur — длина каждого
async function pianoPlay(list, dur = 1.1) {
  unlockAudio(); if (!AC) return;
  const bufs = await Promise.all(list.map(([m]) => pianoBuf(pianoNear(m)).catch(() => null)));
  const t0 = AC.currentTime + .03;
  list.forEach(([m, at], i) => {
    const b = bufs[i]; if (!b) return;
    const s = AC.createBufferSource(), g = AC.createGain(), t = t0 + at;
    s.buffer = b; s.playbackRate.value = Math.pow(2, (m - pianoNear(m)) / 12);
    g.gain.setValueAtTime(.95 * (S.set.vol || .7) / .7, t); g.gain.setValueAtTime(.95 * (S.set.vol || .7) / .7, t + dur); g.gain.setTargetAtTime(0, t + dur, .09);
    s.connect(g).connect(MASTER); s.start(t); s.stop(t + dur + .6);
    PV.push([s, g]); s.onended = () => { const k = PV.findIndex(v => v[0] === s); if (k >= 0) PV.splice(k, 1); };
  });
  const end = Math.max(...list.map(([, at]) => at)) + dur + .25;
  PIANO_END = Math.max(PIANO_END, performance.now() + (end + .03) * 1000);
}

/* ---------- Микрофон и определение высоты (метод Маклауда, NSDF) ---------- */
const MIC = {st: null, an: null, buf: null, on: false, raf: 0, cb: null, hist: [], last: []};
async function micStart(cb) {
  MIC.cb = cb;
  if (MIC.on) return true;
  unlockAudio();
  try {
    MIC.st = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: false, autoGainControl: false}});
  } catch (e) { return false; }
  const src = AC.createMediaStreamSource(MIC.st);
  MIC.an = AC.createAnalyser(); MIC.an.fftSize = 2048; src.connect(MIC.an);
  MIC.buf = new Float32Array(2048); MIC.on = true; MIC.hist = []; MIC.last = [];
  const loop = () => {
    if (!MIC.on) return;
    MIC.an.getFloatTimeDomainData(MIC.buf);
    const p = detect(MIC.buf, AC.sampleRate), t = performance.now();
    let m = null;
    if (p && t > PIANO_END) {
      MIC.last.push(p.m); if (MIC.last.length > 3) MIC.last.shift();
      m = MIC.last.slice().sort((a, b) => a - b)[Math.floor(MIC.last.length / 2)];
    } else MIC.last = [];
    MIC.hist.push({t, m, lvl: p ? p.rms : 0}); while (MIC.hist.length && MIC.hist[0].t < t - 4000) MIC.hist.shift();
    MIC.cb && MIC.cb(m, t);
  };
  MIC.raf = setInterval(loop, 33);   // ~30 раз в секунду
  return true;
}
function micStop() {
  MIC.on = false; clearInterval(MIC.raf); MIC.cb = null;
  if (MIC.st) MIC.st.getTracks().forEach(t => t.stop()); MIC.st = null;
}
const NSDF = new Float32Array(1100);
function detect(x, sr) {
  const W = 1024, minL = Math.floor(sr / 1100), maxL = Math.min(1000, Math.floor(sr / 55));
  let e0 = 0, rms = 0;
  for (let j = 0; j < W; j++) e0 += x[j] * x[j];
  rms = Math.sqrt(e0 / W);
  if (rms < .006) return null;
  // энергия сдвинутого окна — скользящей суммой
  let e1 = 0; for (let j = minL; j < minL + W; j++) e1 += x[j] * x[j];
  for (let tau = minL; tau <= maxL; tau++) {
    let r = 0; for (let j = 0; j < W; j++) r += x[j] * x[j + tau];
    NSDF[tau] = 2 * r / (e0 + e1 + 1e-9);
    e1 += x[tau + W] * x[tau + W] - x[tau] * x[tau];
  }
  // пики положительных участков после первого перехода через ноль
  let tau = minL; while (tau <= maxL && NSDF[tau] > 0) tau++;
  const peaks = []; let best = -1, bi = -1;
  for (; tau <= maxL; tau++) {
    if (NSDF[tau] > 0) { if (NSDF[tau] > best) { best = NSDF[tau]; bi = tau; } }
    else if (bi > 0) { peaks.push([bi, best]); best = -1; bi = -1; }
  }
  if (bi > 0) peaks.push([bi, best]);
  if (!peaks.length) return null;
  const mx = Math.max(...peaks.map(p => p[1]));
  const [t, c] = peaks.find(p => p[1] >= .9 * mx);
  if (c < .78) return null;
  let tt = t;
  if (t > minL && t < maxL) { const a = NSDF[t - 1], b = NSDF[t], d = NSDF[t + 1], den = a - 2 * b + d; if (den) tt = t + .5 * (a - d) / den; }
  const f = sr / tt;
  if (f < 60 || f > 1100) return null;
  return {m: 69 + 12 * Math.log2(f / 440), c, rms};
}
// Звук стоит ровно HOLD мс: возвращает среднюю высоту или null; prog — доля набранного времени
const HOLD = 480;
function steady(since = 0) {
  const h = MIC.hist.filter(p => p.t > since), t = h.length ? h[h.length - 1].t : 0;
  let k = h.length - 1, ok = 0, miss = 0;
  const ref = h[k] && h[k].m; if (ref == null) return {prog: 0};
  const pts = [];
  for (; k >= 0; k--) {
    const p = h[k];
    if (p.m == null) { if (++miss > 2) break; continue; }
    if (Math.abs(p.m - ref) > .35) break;
    pts.push(p.m); ok = t - p.t;
  }
  const prog = Math.min(1, ok / HOLD);
  if (prog < 1 || pts.length < 6) return {prog};
  const s = pts.slice().sort((a, b) => a - b);
  return {prog: 1, m: s[Math.floor(s.length / 2)]};
}

/* ---------- Состояние тренажёра ---------- */
const TR = {lv: 0, task: null, last: null, phase: "idle", res: null, streak: 0, n: 0, ok: 0, run: null, ign: null, t0: 0, offered: false, msg: ""};
function trLevel() { const lv = TR.lv || Math.min(6, ex(S.cur.ex).lv); return lv; }
function trPool() {
  const lv = trLevel(), e = ex(S.cur.ex);
  if (lv === 7) return Object.values(TPOOL).flat();
  // тест или «смешение» уровня — все интервалы до этого уровня
  if (!TR.lv && e.lv <= 6 && (e.t || /Смешение|Все интервалы/.test(e.name))) return Object.entries(TPOOL).filter(([k]) => +k <= e.lv).flatMap(([, v]) => v);
  return TPOOL[lv];
}
function trNewTask() {
  const [lo, hi] = trRange(), pool = trPool();
  for (let i = 0; i < 200; i++) {
    let code = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && TR.last && code === TR.last.code && Math.random() < .6) continue;
    const d = Math.random() < .5 ? 1 : -1, semi = TIV[code][1];
    const a = d > 0 ? lo : lo + semi, b = d > 0 ? hi - semi : hi;
    if (b < a) continue;
    const sm = a + Math.floor(Math.random() * (b - a + 1));
    if (TR.last && sm === TR.last.sm && code === TR.last.code && d === TR.last.d) continue;
    let s = nMk(sm), t = nMove(s, code, d);
    [s, t] = nRespell([s, t]);
    return {code, d, s, t, sm, tm: sm + d * semi};
  }
  return null;
}
function trRun() {
  if (!TR.run) { TR.run = {ts: now(), ex: S.cur.ex, lv: trLevel(), n: 0, ok: 0, err: {}}; S.trn = S.trn || []; S.trn.push(TR.run); if (S.trn.length > 300) S.trn.splice(0, S.trn.length - 300); }
  return TR.run;
}
function trPlayTask() { pianoStop(); if (TR.task) pianoPlay([[TR.task.sm, 0]], 1.1); }
async function trGo(same) {
  if (!same) { TR.last = TR.task; TR.task = trNewTask(); }
  if (!TR.task) { toast("Диапазон слишком узкий для этих интервалов"); return; }
  TR.phase = "listen"; TR.res = null; TR.ign = null; TR.ignT = 0; TR.t0 = performance.now(); TR.msg = "";
  MIC.hist = []; MIC.last = [];
  renderTrn();
  const ok = await micStart(trFrame);
  if (!ok) { TR.phase = "nomic"; renderTrn(); return; }
  trPlayTask();
}
function trFrame(m, t) {
  if (tab !== "trn" || TR.phase !== "listen") return;
  trDraw(m);
  const st = steady(TR.ignT), hb = $("#trHold"); if (hb) hb.style.width = Math.round(st.prog * 100) + "%";
  if (st.m == null) {
    if (t - TR.t0 > 12000 && !TR.msg) { TR.msg = "Не слышу — пойте громче или ближе к телефону"; const el = $("#trMsg"); if (el) el.innerHTML = TR.msg + "<small>или нажмите ▶, чтобы послушать стартовый звук ещё раз</small>"; }
    return;
  }
  const k = TR.task, r = Math.round(st.m), oct = k.code === "ч8";
  // спели стартовый звук — это не ответ, ждём интервал
  if (oct ? Math.abs(st.m - k.sm) < .6 : ((r - k.sm) % 12 + 12) % 12 === 0) {
    if (TR.ign !== r) { TR.ign = r; const el = $("#trMsg"); if (el) el.innerHTML = "Это стартовый звук<small>теперь спойте " + esc(TACCU(k.code)) + (k.d > 0 ? " вверх" : " вниз") + "</small>"; }
    TR.ignT = t; return;
  }
  trJudge(st.m);
}
function trJudge(mf) {
  const k = TR.task, r = Math.round(mf), cents = Math.round((mf - r) * 100), tol = trTol();
  const pcOk = ((r - k.tm) % 12 + 12) % 12 === 0;
  const ok = pcOk && Math.abs(cents) <= tol;
  const semi = ((k.d * (r - k.sm)) % 12 + 12) % 12, code = TBYSEMI[semi];
  const sung = pcOk ? k.t : (TIV[code] ? nRespell([k.s, nMove(k.s, code, k.d)])[1] : nMk(r));
  TR.res = {ok, pcOk, cents, sung, code, mf, sungM: k.sm + k.d * semi, at: performance.now()};
  TR.phase = "res";
  const run = trRun(); run.n++; TR.n++;
  if (ok) { run.ok++; TR.ok++; TR.streak++; buzz(15); }
  else { TR.streak = 0; const key = k.code + (k.d > 0 ? "↑" : "↓"); run.err[key] = (run.err[key] || 0) + 1; buzz([40, 60, 40]); }
  save();
  renderTrn();
  // проверка: правильный звук (при ошибке — старт и правильный звук)
  setTimeout(() => { if (TR.phase === "res") pianoPlay(ok ? [[k.tm, 0]] : [[k.sm, 0], [k.tm, .75]], ok ? 1.2 : .9); }, 250);
  if (ok && TR.streak === 12) setTimeout(trOffer, 900);
}
function trOffer() {
  const e = ex(S.cur.ex), st = stagesOf(e)[0];
  if (TR.offered || isClosed(e.id, st) || e.lv > 6 || (TR.lv && TR.lv !== e.lv)) return;
  TR.offered = true;
  openSheet(`<div class="ttl" style="font-size:28px">12 подряд без ошибки</div>
    <p class="sub" style="margin:8px 0 16px">Это зачёт упражнения. Отметить <b>${esc(e.id + " " + e.name.split(" — ")[0])}</b> пройденным?</p>
    <button class="sbtn" id="trMk">Отметить пройденным</button><button class="sbtn2" id="trNo">Не сейчас</button>`, sh => {
    sh.querySelector("#trMk").onclick = () => { flush(); setClosed(e.id, st, true); save(); closeSheet(); toast("Упражнение " + e.id + " пройдено ✓"); };
    sh.querySelector("#trNo").onclick = closeSheet;
  });
}

/* ---------- Отрисовка ---------- */
const TK = 1.15;  // градусов на цент: ±50¢ = ±57°
const tP = (a, r) => { a = (a - 90) * Math.PI / 180; return [150 + r * Math.cos(a), 150 + r * Math.sin(a)]; };
function trGaugeSvg() {
  const tol = trTol(); let s = "";
  const arc = (a1, a2, r) => { const [x1, y1] = tP(a1, r), [x2, y2] = tP(a2, r); return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
  s += `<path d="${arc(-tol * TK, tol * TK, 128)}" fill="none" class="zone" stroke-width="22"/>`;
  for (let c = -50; c <= 50; c += 5) {
    const big = c % 25 === 0, [x1, y1] = tP(c * TK, 140), [x2, y2] = tP(c * TK, big ? 118 : 126);
    s += `<line class="${Math.abs(c) <= tol ? "in" : ""}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="${big ? 2.6 : 1.8}"/>`;
  }
  [[-50, "−50"], [50, "+50"]].forEach(([c, t]) => { const [x, y] = tP(c * TK, 152); s += `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}">${t}</text>`; });
  const [lx, ly] = tP(-66 * TK, 136), [rx, ry] = tP(66 * TK, 136);
  s += `<text class="acc" x="${lx.toFixed(1)}" y="${(ly + 6).toFixed(1)}">♭</text><text class="acc" x="${rx.toFixed(1)}" y="${(ry + 6).toFixed(1)}">♯</text>`;
  s += `<g id="trNd" style="opacity:0"><line x1="150" y1="46" x2="150" y2="4" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="4" r="6"/><circle cx="150" cy="4" r="12" opacity=".22"/></g>`;
  return `<svg viewBox="0 0 300 206" aria-hidden="true">${s}</svg>`;
}
// стрелка: поворот вокруг центра (150,150); координаты стрелки заданы для угла 0 (вверх)
function trNeedle(cents, cls) {
  const g = $("#trNd"); if (!g) return;
  if (cents == null) { g.style.opacity = 0; return; }
  g.style.opacity = 1; g.setAttribute("class", cls);
  g.setAttribute("transform", `rotate(${(Math.max(-55, Math.min(55, cents)) * TK).toFixed(1)} 150 150)`);
  // стрелка нарисована от r=104 до r=146
  g.querySelector("line").setAttribute("y1", 150 - 104); g.querySelector("line").setAttribute("y2", 150 - 146);
  g.querySelectorAll("circle").forEach(c => c.setAttribute("cy", 150 - 146));
}
function trSpan() { const k = TR.task, c = (k.sm + k.tm) / 2, h = Math.max(2.5, Math.abs(k.tm - k.sm) / 2 + 1.5); return [c, h]; }
let trLast = 0;
function trDraw(m) {
  const k = TR.task; if (!k) return;
  const face = $("#trFace"); if (!face) return;
  // циферблат: ближайший полутон и отклонение
  if (m == null) { trNeedle(null); $("#trNt").innerHTML = "·"; $("#trCt").textContent = ""; $("#trOc").textContent = "слушаю"; face.className = "face"; }
  else {
    const r = Math.round(m), c = Math.round((m - r) * 100), tol = trTol();
    const pcT = ((r - k.tm) % 12 + 12) % 12 === 0, pcS = ((r - k.sm) % 12 + 12) % 12 === 0;
    const semi = ((k.d * (r - k.sm)) % 12 + 12) % 12, code = TBYSEMI[semi];
    const nm = pcT ? k.t : pcS ? k.s : (TIV[code] ? nRespell([k.s, nMove(k.s, code, k.d)])[1] : nMk(r));
    const cls = pcT ? (Math.abs(c) <= tol ? "aq" : "ac") : pcS ? "mu" : "co";
    trNeedle(c, cls);
    $("#trNt").innerHTML = nHtml(nName(nm)); $("#trCt").textContent = (c > 0 ? "+" : c < 0 ? "−" : "") + Math.abs(c) + " ¢";
    $("#trOc").textContent = pcS ? "старт" : "слышу"; face.className = "face " + cls;
  }
  // линия голоса за 3 с (раз в 2 кадра хватает)
  const t = performance.now(); if (t - trLast < 60) return; trLast = t;
  trPath(t);
}
function trPath(t) {
  const path = $("#trPath"); if (!path) return;
  const [c0, h] = trSpan(), W = 320, H = 104, y = v => H / 2 - (v - c0) / h * (H / 2 - 8);
  let d = "", pen = false, lastPt = null;
  for (const p of MIC.hist) {
    if (p.t < t - 3000) continue;
    if (p.m == null) { pen = false; continue; }
    const v = p.m + 12 * Math.round((c0 - p.m) / 12);   // октава не важна — сводим к окну задания
    const X = 36 + (p.t - (t - 3000)) / 3000 * (W - 50), Y = Math.max(2, Math.min(H - 2, y(v)));
    d += (pen ? " L" : " M") + X.toFixed(1) + " " + Y.toFixed(1); pen = true; lastPt = [X, Y];
  }
  path.setAttribute("d", d || "M0 0");
  const dot = $("#trDot"); if (dot) { if (lastPt && pen) { dot.setAttribute("cx", lastPt[0]); dot.setAttribute("cy", lastPt[1]); dot.style.opacity = 1; } else dot.style.opacity = 0; }
}
function trTraceHtml(cls) {
  const k = TR.task, [c0, h] = trSpan(), W = 320, H = 104, y = v => H / 2 - (v - c0) / h * (H / 2 - 8), tol = trTol() / 100;
  let s = `<rect class="band" x="0" y="${y(k.tm + tol).toFixed(1)}" width="${W}" height="${(y(k.tm - tol) - y(k.tm + tol)).toFixed(1)}"/>`;
  s += `<line class="gl" x1="30" x2="${W}" y1="${y(k.tm).toFixed(1)}" y2="${y(k.tm).toFixed(1)}"/><line class="gl" x1="30" x2="${W}" y1="${y(k.sm).toFixed(1)}" y2="${y(k.sm).toFixed(1)}"/>`;
  s += `<path id="trPath" class="${cls}" d="M0 0"/><circle id="trDot" class="${cls}" r="5" cx="0" cy="0" style="opacity:0"/>`;
  return `<div class="trace"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${s}</svg>
    <span class="tl" style="top:${(y(k.tm) / H * 100).toFixed(1)}%">${nHtml(nName(k.t))}</span><span class="tl mu" style="top:${(y(k.sm) / H * 100).toFixed(1)}%">${nHtml(nName(k.s))}</span></div>`;
}
const TICO = {
  play: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',
  piano: '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v9M12 4v16M16 4v9M8 13v7M16 13v7"/></svg>',
  skip: '<svg class="ic" viewBox="0 0 24 24"><path d="M5 5l8 7-8 7M17 5v14"/></svg>',
  mic: '<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'
};
function trKeys(k, r) {   // мини-клавиатура вокруг старта и ответа: старт — латунь, спето — коралл, нужно — бирюза
  const lo = Math.min(k.sm, k.tm, r.sungM) - 1, hi = Math.max(k.sm, k.tm, r.sungM) + 1;
  let a = lo; while ([1, 3, 6, 8, 10].includes(((a % 12) + 12) % 12)) a--;
  let b = hi; while ([1, 3, 6, 8, 10].includes(((b % 12) + 12) % 12)) b++;
  const wh = []; for (let m = a; m <= b; m++) if (![1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12)) wh.push(m);
  if (wh.length > 15) return "";
  const col = m => m === r.sungM ? "co" : m === k.tm ? "aq" : m === k.sm ? "ac" : "";
  const w = 100 / wh.length;
  let s = wh.map((m, i) => `<i class="w ${col(m)}" style="left:${i * w}%;width:${w}%"><b>${i === 0 || m % 12 === 0 ? TRU[nMk(m).s % 7] : ""}</b></i>`).join("");
  wh.forEach((m, i) => { if (i < wh.length - 1 && [0, 2, 5, 7, 9].includes(((m % 12) + 12) % 12)) s += `<i class="b ${col(m + 1)}" style="left:${(i + 1) * w}%"></i>`; });
  return `<div class="tkb" style="max-width:${wh.length * 34}px">${s}</div>
    <div class="tleg"><span><i class="ac"></i>старт</span><span><i class="co"></i>спето</span><span><i class="aq"></i>нужно</span></div>`;
}
function renderTrn() {
  const v = $("#v-trn"); if (!v || tab !== "trn") return;
  const lv = trLevel(), e = ex(S.cur.ex), k = TR.task, r = TR.res, ph = TR.phase;
  const dots = Array.from({length: 12}, (_, i) => `<i class="${i < Math.min(TR.streak, 12) ? "ok" : i === TR.streak && ph === "listen" ? "on" : ""}"></i>`).join("");
  const lvName = TR.lv ? "Уровень " + lv + " · " + TLVN[lv] : (e.lv <= 6 ? e.id + " " + e.name.split(" — ")[0] : "Все интервалы");
  const head = `<div class="hrow"><div style="min-width:0"><div class="cap0">Тренажёр · <em>${esc(rangeText(trRange()))}</em></div>
      <button class="hl trLv" id="trLv">${esc(lvName)} <svg class="ic" style="width:16px;height:16px;vertical-align:middle;transform:rotate(90deg)"><use href="#i-chev"/></svg></button></div>
      <button class="rb" id="trSet" aria-label="Диапазон и строгость"><svg class="ic"><use href="#i-set"/></svg></button></div>
    <div class="tdots">${dots}<b>${Math.min(TR.streak, 99)} / 12 подряд</b></div>`;
  if (ph === "idle" || ph === "nomic" || !k) {
    const t = T(), run = t.ph === "work" && !t.paused;
    v.innerHTML = head + `
      <div class="tintro"><div class="face big"><svg class="ic" style="width:40px;height:40px;stroke:var(--acc)"><use href="#i-mic"/></svg></div>
      <p><b>Звучит рояль — вы поёте интервал.</b><br>Приложение слушает и говорит, попали ли вы. Пойте в любой октаве; засчитывается звук, который простоял ровно полсекунды.</p>
      ${ph === "nomic" ? `<p class="warn" style="margin-top:12px">Нет доступа к микрофону. Разрешите его для приложения в настройках телефона и нажмите «Начать» ещё раз.</p>` : ""}
      ${run ? "" : `<p class="sub" style="margin-top:10px">Занятие не идёт — время тренажёра не попадёт в журнал минут. <button class="tag" id="trSes">Начать занятие</button></p>`}</div>
      <div class="act"><button class="go" id="trStart">${TICO.play} Начать</button></div>`;
  } else {
    const cls = ph === "res" ? (r.ok ? "sg" : "co") : "aq";
    let face, msg, act;
    if (ph === "listen") {
      face = `<div class="face" id="trFace"><div class="oc" id="trOc">слушаю</div><div class="nt" id="trNt">·</div><div class="ct" id="trCt"></div><div class="hold"><i id="trHold"></i></div></div>`;
      msg = `<div class="tmsg" id="trMsg">Пойте ${esc(TACCU(k.code))} ${k.d > 0 ? "вверх" : "вниз"}<small>держите звук ровно — засчитаю через полсекунды</small></div>`;
      act = `<button class="sq" id="trPlay" aria-label="Стартовый звук ещё раз">${TICO.piano}</button><button class="go ghost" id="trSkip">${TICO.skip} Пропустить</button>`;
    } else {
      const sc = r.cents, ct = (sc > 0 ? "+" : sc < 0 ? "−" : "") + Math.abs(sc) + " ¢";
      face = `<div class="face ${cls} done"><div class="oc">${r.ok ? "✓ верно" : "неверно"}</div><div class="nt">${nHtml(nName(r.sung))}</div><div class="ct">${r.ok ? ct + (Math.abs(sc) <= 10 ? " · точно" : "") : r.pcOk ? (sc < 0 ? "ниже на " : "выше на ") + Math.abs(sc) + " ¢" : ct}</div></div>`;
      if (r.ok) msg = `<div class="tmsg">${esc(TFULL[k.code][0].toUpperCase() + TFULL[k.code].slice(1))} ${k.d > 0 ? "вверх" : "вниз"} — верно ✓<small>♪ звучит ${nHtml(nName(k.t))} для сверки · ${TR.streak} подряд${TR.streak < 12 ? ", до зачёта " + (12 - TR.streak) : " — зачёт!"}</small></div>`;
      else if (r.pcOk) msg = `<div class="tmsg">Звук верный, но неточно<small>${nHtml(nName(k.t))} ${sc < 0 ? "занижен" : "завышен"} на ${Math.abs(sc)} ¢ (допуск ±${trTol()} ¢) · серия заново</small></div>`;
      else msg = `<div class="tmsg">Вы спели <span class="sv co">${esc(r.code === "прима" ? "приму" : r.code)}</span> — нужна <span class="sv aq">${esc(k.code)}</span><small>♪ звучат старт и правильный звук · серия начинается заново</small></div>`;
      act = r.ok ? `<button class="sq" id="trPlay" aria-label="Послушать ещё раз">${TICO.piano}</button><button class="go" id="trNext">Дальше ${TICO.play}</button>`
        : `<button class="sq" id="trPlay" aria-label="Послушать правильно">${TICO.piano}</button><button class="go ghost" id="trSkip">${TICO.skip} Другое</button><button class="go" id="trAgain">Ещё раз</button>`;
    }
    const keys = ph === "res" && !r.ok && !r.pcOk ? trKeys(k, r) : "";
    v.innerHTML = head + `
      <div class="ttask"><span class="iv">${esc(k.code)}${k.d > 0 ? "↑" : "↓"}</span><p>от <b>${nHtml(nFull(k.s))}</b><br>${esc(TFULL[k.code])} ${k.d > 0 ? "вверх" : "вниз"}</p><button class="play" id="trPlay2" aria-label="Стартовый звук">${TICO.play}</button></div>
      <div class="gauge g-${cls}">${trGaugeSvg()}${face}</div>
      ${keys || trTraceHtml(cls)}
      ${msg}
      <div class="act">${act}</div>`;
    if (ph === "res") trPath(TR.res.at);
    if (ph === "res") trNeedle(r.ok || r.pcOk ? r.cents : (r.cents < 0 ? -50 : 50), r.ok ? "sg" : "co");
  }
  const on = (id, f) => { const b = v.querySelector(id); if (b) b.onclick = f; };
  on("#trStart", () => { unlockAudio(); TR.streak = 0; TR.offered = false; trGo(false); });
  on("#trSes", () => { startWork(); renderTrn(); toast("Занятие идёт · " + S.set.work + " мин"); });
  on("#trPlay", () => { if (TR.phase === "res") { const kk = TR.task; pianoPlay(TR.res.ok ? [[kk.sm, 0], [kk.tm, .75]] : [[kk.sm, 0], [kk.tm, .75]], .9); } else { trPlayTask(); TR.t0 = performance.now(); } });
  on("#trPlay2", () => { trPlayTask(); if (TR.phase === "listen") { TR.ignT = performance.now() + 1200; TR.t0 = performance.now(); } });
  on("#trSkip", () => { TR.streak = 0; trGo(false); });
  on("#trNext", () => trGo(false));
  on("#trAgain", () => trGo(true));
  on("#trLv", trPickLevel);
  on("#trSet", openRange);
}
function trPickLevel() {
  const cur = TR.lv, e = ex(S.cur.ex);
  openSheet(`<div class="ttl" style="font-size:28px">Что тренировать</div>
    <button class="num pick ${!cur ? "on" : ""}" data-l="0"><span>Текущее упражнение</span><span class="pv">${esc(e.id + " " + e.name.split(" — ")[0])}</span></button>
    ${Object.entries(TLVN).map(([n, t]) => `<button class="num pick ${+n === cur ? "on" : ""}" data-l="${n}"><span>Уровень ${n} · ${t}</span><span class="pv">${TPOOL[n].join(", ")}</span></button>`).join("")}
    <button class="num pick ${cur === 7 ? "on" : ""}" data-l="7"><span>Все интервалы вперемешку</span><span class="pv">уровни 1–6</span></button>
    <p class="sub" style="margin-top:12px">Аккорды и ступени лада (уровни 7–9) появятся в тренажёре позже.</p>`, sh => {
    sh.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { TR.lv = +b.dataset.l; TR.streak = 0; TR.offered = false; closeSheet(); if (TR.phase === "idle" || TR.phase === "nomic") renderTrn(); else trGo(false); });
  });
}

/* ---------- Диапазон голоса и строгость ---------- */
function openRange(after) {
  let cap = null;   // определение голосом: {step:0|1, lo}
  const LO = 36, HI = 84;   // клавиатура: до большой — до третьей
  const whites = []; for (let m = LO; m <= HI; m++) if (![1, 3, 6, 8, 10].includes(m % 12)) whites.push(m);
  const draw = () => {
    const [lo, hi] = trRange(), w = 100 / whites.length, tol = trTol();
    const xi = m => { const i = whites.indexOf(m); return i >= 0 ? i : whites.findIndex(x => x > m) - .5; };
    let keys = whites.map((m, i) => `<i class="w ${m >= lo && m <= hi ? "" : "off"}" data-m="${m}" style="left:${i * w}%;width:${w}%"></i>`).join("");
    whites.forEach((m, i) => { if (i < whites.length - 1 && [0, 2, 5, 7, 9].includes(m % 12)) keys += `<i class="b ${m + 1 >= lo && m + 1 <= hi ? "" : "off"}" data-m="${m + 1}" style="left:${(i + 1) * w}%"></i>`; });
    const hx = m => (xi(m) + .5) * w;
    keys += `<span class="rng" style="left:${hx(lo)}%;width:${hx(hi) - hx(lo)}%"></span><span class="hd" style="left:${hx(lo)}%"></span><span class="hd" style="left:${hx(hi)}%"></span>`;
    const span = hi - lo, octs = Math.floor(span / 12), rest = span % 12;
    const capHtml = cap ? `<div class="tmic live"><span class="m">${TICO.mic}</span><p><b>${cap.step === 0 ? "Спойте самую низкую удобную ноту" : "Теперь — самую высокую удобную"}</b><br><span id="rgNow">держите звук ровно секунду</span></p><button class="tag" id="rgStop">Отмена</button></div>`
      : `<button class="tmic" id="rgVoice"><span class="m">${TICO.mic}</span><p><b>Определить голосом</b><br>Спойте самую низкую удобную ноту, затем самую высокую — без напряжения</p></button>`;
    const shEl = $("#ov .sheet"), keep = !$("#ov").hidden && shEl.querySelector(".rgv") ? shEl.scrollTop : 0;
    openSheet(`<div class="ttl" style="font-size:30px">Мой диапазон</div>
      <div class="rgv">${nHtml(rangeText([lo, hi]))}</div>
      <div class="sub" style="margin:4px 0 0">${octs ? octs + " " + plural(octs, ["октава", "октавы", "октав"]) : ""}${octs && rest ? " и " : ""}${rest ? TFULL[TBYSEMI[rest]] || "" : ""} · ${span + 1} ${plural(span + 1, ["звук", "звука", "звуков"])} · рояль звучит в вашей октаве</div>
      <div class="tkb big" id="rgKb">${keys}</div>
      <div class="rgo"><span>до большой</span><span>до малой</span><span>до первой</span><span>до второй</span><span>до третьей</span></div>
      <p class="sub" style="margin:6px 0 0">Нажмите клавишу — передвинется ближайшая граница (и прозвучит нота).</p>
      ${capHtml}
      <div class="lbl">Готовые голоса</div>
      <div class="row2">${TPRE.map(([n, a, b]) => `<button class="tag ${lo === a && hi === b ? "on" : ""}" data-pre="${a},${b}">${n}</button>`).join("")}</div>
      <div class="lbl">Строгость проверки</div>
      <div class="row2">${[[40, "мягко"], [25, "обычно"], [15, "строго"]].map(([c, l]) => `<button class="tag ${tol === c ? "on" : ""}" data-tol="${c}">±${c}¢ ${l}</button>`).join("")}</div>
      <p class="sub" style="margin-top:8px">¢ — цент, сотая доля полутона. Допуск — насколько можно отклониться от точной ноты.</p>
      <button class="sbtn" id="rgOk" style="margin-top:16px">Готово</button>`, sh => {
      sh.querySelectorAll("[data-pre]").forEach(b => b.onclick = () => { S.set.rng = b.dataset.pre.split(",").map(Number); save(); draw(); });
      sh.querySelectorAll("[data-tol]").forEach(b => b.onclick = () => { S.set.tol = +b.dataset.tol; save(); draw(); });
      sh.querySelectorAll("#rgKb [data-m]").forEach(b => b.onclick = () => {
        const m = +b.dataset.m, [a, c] = trRange();
        let r = Math.abs(m - a) <= Math.abs(m - c) ? [m, c] : [a, m];
        if (r[1] - r[0] < 7) return toast("Диапазон — хотя бы квинта");
        S.set.rng = r; save(); pianoPlay([[m, 0]], .8); draw();
      });
      sh.querySelector("#rgOk").onclick = () => { capStop(); closeSheet(); };
      const vb = sh.querySelector("#rgVoice"); if (vb) vb.onclick = capStart;
      const sb = sh.querySelector("#rgStop"); if (sb) sb.onclick = () => { capStop(); draw(); };
      sh.scrollTop = keep;
    });
  };
  async function capStart() {
    cap = {step: 0, lo: 0};
    const ok = await micStart(capFrame);
    if (!ok) { cap = null; toast("Нет доступа к микрофону"); draw(); return; }
    MIC.hist = []; draw();
  }
  function capStop() { if (cap) { cap = null; if (tab !== "trn" || TR.phase !== "listen") micStop(); else MIC.cb = trFrame; } }
  function capFrame(m) {
    if (!cap) return;
    const el = $("#rgNow"); if (!el) return;
    if (m != null) el.innerHTML = "слышу " + nHtml(nFull(nMk(Math.round(m))));
    // секунда ровного звука
    const h = MIC.hist, t = h.length ? h[h.length - 1].t : 0, ref = m;
    if (ref == null) return;
    let ok = 0; for (let k = h.length - 1; k >= 0; k--) { const p = h[k]; if (p.m == null || Math.abs(p.m - ref) > .5) break; ok = t - p.t; }
    if (ok < 1000) return;
    const r = Math.round(ref); MIC.hist = []; buzz(20);
    if (cap.step === 0) { cap = {step: 1, lo: r}; draw(); }
    else {
      const lo = Math.min(cap.lo, r), hi = Math.max(cap.lo, r);
      capStop();
      if (hi - lo < 7) { toast("Получилось меньше квинты — попробуйте ещё раз"); draw(); return; }
      S.set.rng = [lo, hi]; save(); draw(); toast("Диапазон: " + rangeText([lo, hi]));
    }
  }
  onClose = () => { capStop(); if (typeof after === "function") after(); else if (tab === "trn") renderTrn(); };
  draw();
}

/* ---------- Журнал: итоги тренажёра за день ---------- */
function trnDayHtml(day) {
  const list = (S.trn || []).filter(r => r.n && dkey(r.ts) === dkey(day));
  if (!list.length) return "";
  return `<div class="lbl" style="margin-top:18px">Тренажёр</div>` + list.slice().reverse().map(r => {
    const errs = Object.entries(r.err || {}).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => k + (n > 1 ? " ×" + n : "")).join(", ");
    return `<div class="log"><span class="tm">${hhmm(r.ts)}</span><div><b><i class="${r.ok / r.n >= .9 ? "g" : r.ok / r.n >= .6 ? "y" : "r"}"></i>${esc(r.lv <= 6 ? "Уровень " + r.lv + " · " + TLVN[r.lv] : "Все интервалы")}</b>
      <p>${r.ok} из ${r.n} верно (${Math.round(r.ok / r.n * 100)}%)${errs ? " · ошибки: " + esc(errs) : ""}</p></div></div>`;
  }).join("");
}

/* ---------- Вход и выход ---------- */
function trEnter() { pianoPreload([trRange()[0], (trRange()[0] + trRange()[1]) / 2, trRange()[1]]); }
function trLeave() { micStop(); pianoStop(); if (TR.phase === "listen" || TR.phase === "res") TR.phase = "idle"; TR.run = null; }
document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "visible" && MIC.on) { trLeave(); if (tab === "trn") renderTrn(); } });

/* ---------- Стили ---------- */
document.head.insertAdjacentHTML("beforeend", `<style>
#v-trn .trLv{display:block;text-align:left;font-size:26px;margin-top:4px}
.tdots{display:flex;gap:4px;margin-top:12px;align-items:center}
.tdots i{width:13px;height:5px;border-radius:3px;background:var(--line2)}
.tdots i.on{background:var(--acc)}.tdots i.ok{background:var(--sg)}
.tdots b{margin-left:auto;font-size:12px;color:var(--mut);white-space:nowrap}
.ttask{margin-top:14px;display:flex;align-items:center;gap:12px;border:1px solid var(--line2);border-radius:18px;padding:10px 12px 10px 14px;background:var(--surf)}
.ttask .iv{font:600 34px var(--serif);line-height:1;color:var(--acc);min-width:64px;font-variant-numeric:lining-nums}
.ttask p{font-size:12.5px;line-height:1.35;color:var(--mut)}.ttask p b{color:var(--txt)}
.ttask .play{margin-left:auto;width:44px;height:44px;border-radius:50%;background:var(--pri);color:var(--priTxt);display:grid;place-items:center;flex:none}
#v-trn .gauge{position:relative;margin:12px auto 0;width:min(300px,82vw);aspect-ratio:300/206}
#v-trn .gauge svg{position:absolute;inset:0;width:100%;height:100%}
#v-trn .gauge line{stroke:var(--tick);stroke-linecap:round}
#v-trn .gauge line.in{stroke:var(--aq);opacity:.55}
#v-trn .gauge .zone{stroke:color-mix(in srgb,var(--aq) 16%,transparent)}
#v-trn .gauge text{fill:var(--mut);font:700 10px var(--sans);text-anchor:middle}
#v-trn .gauge text.acc{font:600 20px var(--serif)}
#trNd line,#trNd circle{transition:none}
#trNd.aq line{stroke:var(--aq)}#trNd.aq circle{fill:var(--aq)}
#trNd.ac line{stroke:var(--acc)}#trNd.ac circle{fill:var(--acc)}
#trNd.co line{stroke:var(--co)}#trNd.co circle{fill:var(--co)}
#trNd.sg line{stroke:var(--sg)}#trNd.sg circle{fill:var(--sg)}
#trNd.mu line{stroke:var(--mut)}#trNd.mu circle{fill:var(--mut)}
#v-trn .face{position:absolute;left:50%;top:30%;width:48%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:var(--face);box-shadow:var(--faceSh);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
#v-trn .face.big{position:relative;left:auto;top:auto;transform:none;width:120px;margin:22px auto 0}
#v-trn .face .nt{font:500 min(58px,15vw) var(--serif);line-height:.9}
#v-trn .face .ct{font-size:12.5px;font-weight:800;margin-top:6px;font-variant-numeric:tabular-nums;min-height:16px}
#v-trn .face .oc{font-size:10px;color:var(--mut);letter-spacing:.1em;text-transform:uppercase;font-weight:700}
#v-trn .face.aq .nt,#v-trn .face.aq .ct{color:var(--aq)}#v-trn .face.ac .nt,#v-trn .face.ac .ct{color:var(--acc)}
#v-trn .face.co .nt,#v-trn .face.co .ct,#v-trn .face.co .oc{color:var(--co)}#v-trn .face.mu .nt{color:var(--mut)}
#v-trn .face.sg .nt,#v-trn .face.sg .ct,#v-trn .face.sg .oc{color:var(--sg)}
#v-trn .face.done.sg{box-shadow:var(--faceSh),0 0 0 9px color-mix(in srgb,var(--sg) 18%,transparent)}
#v-trn .face.done.co{box-shadow:var(--faceSh),0 0 0 9px color-mix(in srgb,var(--co) 16%,transparent)}
#v-trn .hold{height:4px;border-radius:2px;background:var(--line2);width:58%;margin-top:7px;overflow:hidden}
#v-trn .hold i{display:block;height:100%;width:0;background:var(--aq)}
.fl{font-family:"Segoe UI Symbol","Noto Music","Noto Sans Symbols 2",serif;font-size:.8em;margin-left:1px}
#v-trn .trace{margin-top:14px;border:1px solid var(--line);border-radius:14px;position:relative;height:104px;overflow:hidden}
#v-trn .trace svg{position:absolute;inset:0;width:100%;height:100%}
#v-trn .trace .band{fill:color-mix(in srgb,var(--aq) 14%,transparent)}
#v-trn .trace .gl{stroke:var(--line);stroke-dasharray:3 5;vector-effect:non-scaling-stroke}
#trPath{fill:none;stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
#trPath.aq{stroke:var(--aq)}#trPath.sg{stroke:var(--sg)}#trPath.co{stroke:var(--co)}
#trDot.aq{fill:var(--aq)}#trDot.sg{fill:var(--sg)}#trDot.co{fill:var(--co)}
#v-trn .tl{position:absolute;left:8px;transform:translateY(-50%);font-size:10.5px;font-weight:800;color:var(--aq)}
#v-trn .tl.mu{color:var(--mut)}
.tmsg{margin-top:12px;text-align:center;font-size:14px;font-weight:700;min-height:44px}
.tmsg small{display:block;font-weight:500;color:var(--mut);font-size:12px;margin-top:3px}
.tmsg .sv{font:600 1.3em var(--serif)}.tmsg .co{color:var(--co)}.tmsg .aq{color:var(--aq)}
#v-trn .act .go.ghost,.go.ghost{background:none;color:var(--txt);border:1px solid var(--line2);box-shadow:none}
#v-trn .act .ic{width:22px;height:22px}
.tintro{text-align:center}.tintro p{font-size:13.5px;color:var(--mut);line-height:1.45;margin-top:16px}.tintro p b{color:var(--txt)}
.tkb{position:relative;height:66px;margin:24px auto 0;width:100%}
.tkb i{position:absolute;top:0;display:block}
.tkb .w{height:100%;border:1px solid var(--line2);border-radius:0 0 6px 6px;background:#FFFDF7}
.tkb .w b{position:absolute;bottom:4px;left:0;right:0;text-align:center;font-size:9px;font-weight:800;color:#6A8389}
.tkb .b{width:6%;max-width:22px;height:60%;margin-left:-3%;background:#183139;border-radius:0 0 4px 4px;z-index:2}
.tkb .w.ac{background:var(--acc)}.tkb .w.co{background:var(--co)}.tkb .w.aq{background:var(--aq)}
.tkb .b.ac{background:var(--acc)}.tkb .b.co{background:var(--co)}.tkb .b.aq{background:var(--aq)}
.tkb .w.ac b,.tkb .w.co b,.tkb .w.aq b{color:#fff}
.tkb.big{height:104px;margin-top:26px}
.tkb.big .b{width:2.4%;margin-left:-1.2%}
.tkb .w.off{opacity:.35}.tkb .b.off{opacity:.35}
.tkb .rng{position:absolute;top:-9px;height:4px;border-radius:2px;background:var(--acc);z-index:3}
.tkb .hd{position:absolute;top:-17px;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 4px var(--accG);z-index:4}
.rgv{font:600 26px var(--serif);line-height:1.15;margin-top:10px}
.rgo{display:flex;justify-content:space-between;font-size:9.5px;font-weight:700;color:var(--mut);margin-top:6px}
.tleg{display:flex;justify-content:center;gap:14px;font-size:11px;font-weight:700;color:var(--mut);margin-top:8px}
.tleg i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px}
.tleg i.ac{background:var(--acc)}.tleg i.co{background:var(--co)}.tleg i.aq{background:var(--aq)}
.tmic{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:1px solid var(--line2);border-radius:18px;padding:12px 14px;margin-top:16px;background:var(--surf)}
.tmic .m{width:44px;height:44px;border-radius:50%;background:color-mix(in srgb,var(--co) 16%,transparent);color:var(--co);display:grid;place-items:center;flex:none}
.tmic .m .ic{stroke:var(--co)}
.tmic.live .m{animation:tpul 1.2s ease-in-out infinite}
@keyframes tpul{50%{box-shadow:0 0 0 8px color-mix(in srgb,var(--co) 16%,transparent)}}
.tmic p{font-size:12.5px;color:var(--mut);line-height:1.35;flex:1}.tmic b{color:var(--txt)}
.num.pick.on{border-color:var(--acc)}.num.pick.on span:first-child{color:var(--acc)}
</style>`);
