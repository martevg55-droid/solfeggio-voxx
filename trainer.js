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
// стерео: низкие ноты чуть левее, высокие правее — как сидишь за роялем
const pianoPan = m => { if (!AC.createStereoPanner) return null; const p = AC.createStereoPanner(); p.pan.value = Math.max(-.5, Math.min(.5, (m - 62) / 36)); return p; };
const pianoOut = (g, m) => { const p = pianoPan(m); if (p) g.connect(p).connect(MASTER); else g.connect(MASTER); };
const pianoNear = m => +Object.keys(PSMP).reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a);
let PIANO_END = 0;   // до какого момента звучит рояль (микрофон в это время не слушаем)
const PV = [];       // звучащие ноты — чтобы оборвать при новом задании
// мягко погасить звук с текущей громкости (без скачка — скачок громкости слышен как щелчок)
const fadeOut = (g, t, tc) => { const p = g.gain; if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t); else { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); } p.setTargetAtTime(0, t, tc); };
function pianoStop() { if (!AC) return; const t = AC.currentTime; PV.splice(0).forEach(([s, g]) => { try { fadeOut(g, t, .04); s.stop(t + .3); } catch (e) {} }); PIANO_END = 0; }
// Играть звуки: list = [[midi, через сколько секунд]]; dur — длина каждого
async function pianoPlay(list, dur = 1.1, noFlash = false) {
  unlockAudio(); if (!AC) return;
  if (AC.state !== "running") { try { await AC.resume(); } catch (e) {} }
  const bufs = await Promise.all(list.map(([m]) => pianoBuf(pianoNear(m)).catch(() => null)));
  const t0 = AC.currentTime + .06, vol = .8 * (S.set.vol || .7) / .7;
  list.forEach(([m, at], i) => {
    const b = bufs[i]; if (!b) return;
    const s = AC.createBufferSource(), g = AC.createGain(), t = t0 + at;
    s.buffer = b; s.playbackRate.value = Math.pow(2, (m - pianoNear(m)) / 12);
    // та же клавиша ещё звучит — мягко гасим её (без щелчка)
    if (at === 0) PV.filter(v => v[2] === m).forEach(([s2, g2]) => { try { fadeOut(g2, t, .03); s2.stop(t + .25); } catch (e) {} });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012);   // плавное начало — без щелчка
    g.gain.setValueAtTime(vol, t + dur); g.gain.setTargetAtTime(0, t + dur, .09);
    s.connect(g); pianoOut(g, m); s.start(t); s.stop(t + dur + .7);
    PV.push([s, g, m]); s.onended = () => { const k = PV.findIndex(v => v[0] === s); if (k >= 0) PV.splice(k, 1); };
  });
  if (!noFlash) list.forEach(([m, at]) => setTimeout(() => kbFlash(m, dur * 1000), at * 1000 + 30));   // подсветка клавиш
  const end = Math.max(...list.map(([, at]) => at)) + dur + .5;   // хвост ноты (эхоподавление выключено)
  PIANO_END = Math.max(PIANO_END, performance.now() + (end + .03) * 1000);
}

/* ---------- Микрофон и определение высоты (метод Маклауда, NSDF) ---------- */
const MIC = {st: null, an: null, buf: null, on: false, raf: 0, cb: null, hist: [], last: []};
async function micStart(cb) {
  MIC.cb = cb;
  if (MIC.on) return true;
  unlockAudio();
  try {
    MIC.st = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}});
  } catch (e) { return false; }
  const src = AC.createMediaStreamSource(MIC.st);
  MIC.an = AC.createAnalyser(); MIC.an.fftSize = 2048; src.connect(MIC.an);
  MIC.buf = new Float32Array(2048); MIC.on = true; MIC.hist = []; MIC.last = []; MIC.fresh = true;
  const loop = () => {
    if (!MIC.on) return;
    const t = performance.now(), free = t > PIANO_END && t > KB_END;
    // пока звучит рояль, высоту не считаем — процессор свободен для звука (меньше треска)
    let p = null; if (free) { MIC.an.getFloatTimeDomainData(MIC.buf); p = detect(MIC.buf, AC.sampleRate); }
    let m = null;
    if (p) {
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

/* ---------- Состояние тренажёра ----------
   Задание — последовательность звуков, которые надо спеть по порядку (интервал — один звук от стартового).
   task = {big, l1, l2, ask, prompt:[[midi, сек]], pdur, seq:[{m, n, lbl}], anchor:{m, n}|null, verify:[[midi, сек]], quiz:[{q, opts, a}], key, int:{code, d}} */
const TR = {sel: {k: "cur"}, task: null, last: null, phase: "idle", res: null, streak: 0, n: 0, ok: 0, run: null, ign: null, t0: 0, offered: false, msg: "",
  pos: 0, gap: false, qi: 0, clean0: 0, k94: null, fixPc: null};
const pcEq = (a, b) => ((Math.round(a) - Math.round(b)) % 12 + 12) % 12 === 0;
function trEx() { const s = TR.sel; return s.k === "ex" ? ex(s.id) : s.k === "cur" ? ex(S.cur.ex) : null; }
function trGen() { const e = trEx(); return e && TGEN[e.id] ? TGEN[e.id] : null; }
function trTimer() { const e = trEx(); return !!e && e.id === "9.5"; }
function trPool() {
  const s = TR.sel, e = trEx();
  if (s.k === "pool") return s.pool;
  if (s.k === "lv") return s.lv === 7 ? Object.values(TPOOL).flat() : TPOOL[s.lv];
  if (!e || e.lv > 6) return Object.values(TPOOL).flat();
  // тест или «смешение» уровня — все интервалы до этого уровня
  if (e.t || /Смешение|Все интервалы/.test(e.name)) return Object.entries(TPOOL).filter(([k]) => +k <= e.lv).flatMap(([, v]) => v);
  return TPOOL[e.lv];
}
function trTitle() {
  const s = TR.sel, e = trEx();
  if (s.k === "pool") return s.t || "Интервалы";
  if (s.k === "lv") return s.lv === 7 ? "Все интервалы" : "Уровень " + s.lv + " · " + TLVN[s.lv];
  return e.id + " " + e.name.split(" — ")[0];
}
function trIntMk(sm, code, d) {
  const semi = TIV[code][1];
  let s = nMk(sm), t = nMove(s, code, d);
  [s, t] = nRespell([s, t]);
  const tm = sm + d * semi;
  return {int: {code, d}, big: code + (d > 0 ? "↑" : "↓"), l1: "от <b>" + nHtml(nFull(s)) + "</b>", l2: TFULL[code] + (d > 0 ? " вверх" : " вниз"),
    ask: "Пойте " + TACCU(code) + (d > 0 ? " вверх" : " вниз"), prompt: [[sm, 0]], seq: [{m: tm, n: t, lbl: ""}], anchor: {m: sm, n: s},
    verify: [[tm, 0]], err: code + (d > 0 ? "↑" : "↓")};
}
// start — стартовый звук задан (режим «От клавиши»)
function trIntTask(start) {
  const [lo, hi] = trRange(), pool = trPool();
  if (start != null) {
    const code = pool[Math.floor(Math.random() * pool.length)], semi = TIV[code][1];
    let d = Math.random() < .5 ? 1 : -1;
    if (start + d * semi > hi + 2 || start + d * semi < lo - 2) d = -d;
    return trIntMk(start, code, d);
  }
  for (let i = 0; i < 200; i++) {
    const code = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && TR.last && TR.last.int && code === TR.last.int.code && Math.random() < .6) continue;
    const d = Math.random() < .5 ? 1 : -1, semi = TIV[code][1];
    const a = d > 0 ? lo : lo + semi, b = d > 0 ? hi - semi : hi;
    if (b < a) continue;
    return trIntMk(a + Math.floor(Math.random() * (b - a + 1)), code, d);
  }
  return null;
}

/* ---------- Лад: тоника, ступени ---------- */
const TONMAJ = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];   // до ре♭ ре ми♭ ми фа фа♯ соль ля♭ ля си♭ си
const TONMIN = [[0, 0], [0, 1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [6, -1], [6, 0]];    // до до♯ ре ми♭ ми фа фа♯ соль соль♯ ля си♭ си
const SCL = {0: [0, 2, 4, 5, 7, 9, 11], 1: [0, 2, 3, 5, 7, 8, 11]};   // мажор; минор гармонический (VII повышенная)
const ROM = ["I", "II", "III", "IV", "V", "VI", "VII"];
function keyOf(pc, minor, m) { const [l, a] = (minor ? TONMIN : TONMAJ)[pc]; return {m, minor, n: {s: l + 7 * (Math.floor(m / 12) - 1), a}}; }
function deg(K, i) {   // i — шаг гаммы от тоники (0 = I, 4 = V, −3 = V внизу, 7 = I октавой выше)
  const o = Math.floor(i / 7), r = i - 7 * o, m = K.m + 12 * o + SCL[K.minor ? 1 : 0][r];
  const n = {s: K.n.s + i, a: 0}; n.a = m - nMidi(n);
  return {m, n, lbl: ROM[r]};
}
const keyName = K => nName(K.n) + (K.minor ? " минор" : " мажор");
const rnd = a => a[Math.floor(Math.random() * a.length)];
// Тональность, в которой все поющиеся ступени seq лежат в диапазоне голоса
function placeKey(minor, seq, fixed) {
  const [lo, hi] = trRange(), off = seq.map(i => SCL[minor ? 1 : 0][((i % 7) + 7) % 7] + 12 * Math.floor(i / 7));
  const a = Math.min(...off), b = Math.max(...off), opts = [];
  for (let m = lo - a; m + b <= hi; m++) if (!(minor && pcEq(m, 8))) opts.push(m);   // соль♯ минор (VII = фа𝄪) не берём
  const fx = fixed != null ? fixed : TR.fixPc, pool = fx != null ? opts.filter(m => pcEq(m, fx)) : opts;
  if (!pool.length) return null;
  const m = rnd(pool); return keyOf(((m % 12) + 12) % 12, minor, m);
}
// Собрать задание в тональности: seq — ступени для пения, chord — аккорд-подсказка, notes — звуки после аккорда
function keyTask(o) {
  const minor = o.minor != null ? o.minor : Math.random() < .5;
  const K = (o.fixedKey && o.fixedKey.minor === minor) ? o.fixedKey : placeKey(minor, o.seq);
  if (!K) return null;
  const seq = o.seq.map(i => deg(K, i)), pr = [];
  // аккорд звучит около тоники (в регистре голоса), даже если поётся выше или ниже
  if (o.chord) o.chord.forEach(i => pr.push([deg(K, i).m, 0]));
  (o.notes || []).forEach((i, k) => pr.push([deg(K, i).m, (o.chord ? 1.1 : 0) + k * .7]));
  const vf = [];
  (o.verify || []).forEach((g, k) => [].concat(g).forEach(i => vf.push([deg(K, i).m, k * .75])));
  return Object.assign({key: K, prompt: pr, pdur: o.chord ? 1.0 : 1.1, seq, verify: vf.length ? vf : seq.map((x, k) => [x.m, k * .45]),
    anchor: o.anchor != null ? deg(K, o.anchor) : null, quiz: o.quiz || null}, {big: o.big, l1: o.l1 ? o.l1(K) : "<b>" + nHtml(keyName(K)) + "</b>", l2: o.l2, ask: o.ask, err: o.err || o.big});
}
const T53 = [0, 2, 4], T6 = [2, 4, 7], T64 = [4, 7, 9], D7 = [-3, -1, 1, 3];
const tn = (minor, s) => (minor ? "t" : "T") + s;
const RES = {II: [1, 0], VII: [-1, 0], III: [2, 1, 0], V: [4, 3, 2, 1, 0]};
const seqTxt = (seq, K) => seq.map(i => deg(K, i).lbl).join("–");
const TGEN = {
  "7.1": () => { const mi = Math.random() < .5; return keyTask({minor: mi, seq: [0, 2, 4, 7, 4, 2, 0], notes: [0], anchor: 0, verify: [[0, 2, 4]], big: tn(mi, "53"),
    l1: K => "от <b>" + nHtml(nFull(K.n)) + "</b> · " + (mi ? "минор" : "мажор"), l2: "арпеджио 1–3–5–8–5–3–1", ask: "Пойте арпеджио от звука"}); },
  "7.2": () => keyTask({minor: false, seq: [2, 1, 0, 0, -3, -5], chord: T53, verify: [[2, 0], [1, -3], [0, -5]], big: "З.Х.",
    l2: "верхний голос 3–2–1, затем нижний 1–5–3", ask: "Спойте верхний голос, затем нижний"}),
  "7.3": () => { const mi = Math.random() < .5; return keyTask({minor: mi, seq: [-3, -1, 1, 3, 2], chord: D7, verify: [D7, T53], big: "D7",
    l2: "V–VII–II–IV и разрешение в III", ask: "Пойте арпеджио D7 и разрешите"}); },
  "7.4": () => { const mi = Math.random() < .5, six = Math.random() < .5;
    return keyTask({minor: mi, seq: [six ? 2 : 0], chord: six ? T6 : T53, big: "Бас?", l2: "спойте нижний звук аккорда", ask: "Спойте бас аккорда",
      verify: [six ? T6 : T53], err: "бас " + tn(mi, six ? "6" : "53"),
      quiz: [{q: "Что внизу?", opts: ["I — " + tn(mi, "53"), "III — " + tn(mi, "6")], a: six ? 1 : 0}]}); },
  "7.5": () => { const mi = Math.random() < .5; return keyTask({minor: mi, seq: [2, 1, 0, 2, 4, 7], notes: [2], anchor: 2, verify: [T6], big: tn(mi, "6"),
    l1: K => "звук <b>" + nHtml(nName(deg(K, 2).n)) + "</b> — III · " + (mi ? "минор" : "мажор"), l2: "III–II–I, затем 3–5–8", ask: "Допойте до тоники, затем " + tn(mi, "6")}); },
  "7.6": () => { const mi = Math.random() < .5; return keyTask({minor: mi, seq: [4, 3, 2, 1, 0, -3, 0, 2], notes: [4], anchor: 4, verify: [[-3, 0, 2]], big: tn(mi, "64"),
    l1: K => "звук <b>" + nHtml(nName(deg(K, 4).n)) + "</b> — V · " + (mi ? "минор" : "мажор"), l2: "V–IV–III–II–I, затем 5–8–10", ask: "Допойте до тоники, затем " + tn(mi, "64")}); },
  "7.7": () => { const mi = Math.random() < .5, [nm, ch] = rnd([["53", T53], ["6", T6], ["64", T64]]);
    return keyTask({minor: mi, seq: ch, notes: [ch[0]], anchor: ch[0], verify: [ch], big: tn(mi, nm),
      l1: K => "от <b>" + nHtml(nFull(deg(K, ch[0]).n)) + "</b> — нижний звук", l2: "спойте " + tn(mi, nm) + " вверх", ask: "Спойте аккорд от звука"}); },
  "8.1": () => keyTask({seq: [1, 0], chord: T53, big: "II→I", l2: "спойте II и разрешите в I", ask: "Спойте II ступень и разрешите"}),
  "8.2": () => { const [w, ch] = rnd([["в мелодии", [0, 2, 4, 8]], ["в середине", [0, 1, 2, 4]], ["в басу", [-6, 0, 2, 4]]]);
    return keyTask({seq: [1, 0], chord: ch, big: "II " + w, l2: "найдите II в аккорде и разрешите в I", ask: "Найдите II голосом и разрешите", err: "II " + w}); },
  "8.3": () => keyTask({seq: [0, 1, 0], chord: T53, big: "I–II–I", l2: "«м…» на I, затем II и обратно в I", ask: "«М…» на I → II → I"}),
  "8.4": () => { const v = Math.random() < .6; return keyTask({seq: v ? [-1, 0] : [1, 0], chord: T53, big: v ? "VII→I" : "II→I",
    l2: v ? "вводный тон вверх в тонику" : "II вниз в тонику", ask: "Спойте " + (v ? "VII" : "II") + " и разрешите"}); },
  "8.5": () => Math.random() < .6 ? keyTask({seq: [2, 1, 0], chord: T53, notes: [2], big: "III–II–I", l2: "звучит III — допойте до тоники", ask: "Допойте от III до тоники"})
    : keyTask({seq: [0, 1, 2, 1, 0], chord: T53, big: "I–II–III–II–I", l2: "опевание от тоники", ask: "Пойте I–II–III–II–I"}),
  "8.6": () => Math.random() < .6 ? keyTask({seq: [4, 3, 2, 1, 0], chord: T53, big: "V→I", l2: "V–IV–III–II–I", ask: "Спуститесь от V до тоники"})
    : keyTask({seq: [0, 1, 2], chord: T53, big: "I→III", l2: "I–II–III — от тоники вверх", ask: "Пойте I–II–III"}),
  "8.7": () => { const d = rnd(Object.keys(RES)); return keyTask({seq: RES[d], chord: T53, big: d, l2: "спойте ступень и разрешите в I", ask: "Спойте " + d + " и разрешите"}); },
  "9.1": () => { const d = rnd(Object.keys(RES)), opts = ["II", "III", "V", "VII"];
    return keyTask({seq: RES[d], chord: T53, notes: [RES[d][0]], big: "Ступень?", l2: "после аккорда звучит ступень: повторите и разрешите", ask: "Повторите звук и разрешите в I",
      err: d, quiz: [{q: "Какая это ступень?", opts, a: opts.indexOf(d)}]}); },
  "9.2": () => { let i = rnd([0, 1, 2, 3, 4]); const cell = [i]; const len = rnd([2, 3]);
    while (cell.length < len) { i += rnd([-1, 1]); if (i < -1) i = 0; cell.push(i); }
    return keyTask({seq: cell, chord: T53, notes: cell, big: "Диктант", l2: "ячейка из " + len + " звуков — повторите голосом", ask: "Повторите ячейку", err: "ячейка"}); },
  "9.3": () => { const mi = Math.random() < .5, v = Math.random() < .5;
    return keyTask({minor: mi, seq: v ? [-1, 0] : [1, 0], chord: T53, notes: [v ? -1 : 1], big: "Лад и ступень?", l2: "аккорд и ступень — повторите ступень и разрешите",
      ask: "Повторите ступень и разрешите", err: (mi ? "moll" : "dur") + " " + (v ? "VII" : "II"),
      quiz: [{q: "Какой аккорд?", opts: ["dur — мажор", "moll — минор"], a: mi ? 1 : 0}, {q: "Какая ступень?", opts: ["II", "VII"], a: v ? 1 : 0}]}); },
  "9.4": () => {
    // тональность держится весь подход; аккорд звучит только в первом задании (дальше — вспомнить)
    const mi = TR.k94 ? TR.k94.minor : Math.random() < .5;
    const pairs = [[0, 2], [2, 0], [0, 1], [1, 0], [2, 1], [4, 2], [2, 4], [4, 0]];
    const [a, b] = rnd(pairs), first = !TR.k94;
    const t = keyTask({minor: mi, seq: [a, b], chord: first ? T53 : null, fixedKey: TR.k94, verify: [T53, [a], [b]], big: "", l2: "", ask: ""});
    if (!t) return null;
    if (!TR.k94) TR.k94 = t.key;
    const semi = Math.abs(t.seq[1].m - t.seq[0].m), code = TBYSEMI[semi % 12];
    t.big = esc(code) + (t.seq[1].m > t.seq[0].m ? "↑" : "↓");
    t.l1 = "<b>" + nHtml(keyName(t.key)) + "</b> · " + (first ? "запомните T" : "вспомните T");
    t.l2 = "от " + ROM[((a % 7) + 7) % 7] + " ступени: " + seqTxt([a, b], t.key);
    t.ask = "Спойте " + seqTxt([a, b], t.key); t.err = t.big; t.hintChord = T53.map(i => deg(t.key, i).m);
    return t;
  }
};
/* ---------- Режимы работы ----------
   opora — рояль даёт звук, его повторяют, потом поют ответ
   mind  — рояль даёт звук, ответ строят в уме и сразу поют
   key   — ученик сам нажимает клавишу, от неё строит ответ
   echo  — рояль играет всё задание, его повторяют (интервал — потом назвать)
   rev   — наоборот: звучит второй звук, поют первый (в ладу — в обратном порядке)
   ear   — слух: рояль играет интервал, сначала его называют (из всех интервалов набора), потом поют оба звука */
const TMODES = [
  ["opora", "С опорой", "Рояль даёт звук — повторяете его — поёте второй звук.", [["рояль", "p"], ["повтор", "v"], ["ответ", "v"]]],
  ["mind", "В уме", "Рояль даёт звук — строите ответ в голове и сразу поёте его. Первый звук петь не нужно.", [["рояль", "p"], ["в уме", "m"], ["ответ", "v"]]],
  ["key", "От клавиши", "Рояль молчит: найдите стартовую ноту на клавиатуре, сыграйте её сами — и от неё спойте ответ.", [["вы играете", "p"], ["ответ", "v"]]],
  ["echo", "Эхо", "Рояль играет всё задание — повторяете голосом. Интервал потом нужно назвать.", [["рояль", "p"], ["повтор", "v"], ["какой?", "m"]]],
  ["rev", "Наоборот", "Звучит второй звук — поёте первый. В ладу — в обратном порядке.", [["рояль", "p"], ["начало", "v"]]],
  ["ear", "Слух", "Рояль играет интервал — сначала назовите его, потом спойте оба звука.", [["рояль", "p"], ["какой?", "m"], ["повтор", "v"]]]
];
const trHid = k => k.md === "echo" || k.md === "ear";   // ноты не подписываем, пока не ответили
const trMd = () => S.set.trMode || "opora";
const trMdName = () => (TMODES.find(m => m[0] === trMd()) || TMODES[0])[1];
const IVALL = ["2м", "2б", "3м", "3б", "ч4", "тр", "ч5", "6м", "6б", "7м", "7б", "ч8"];
function ivQuiz(code) {
  const i = IVALL.indexOf(code), near = [i - 1, i + 1, i + 2, i - 2].filter(j => j >= 0 && j < IVALL.length).slice(0, 3).map(j => IVALL[j]);
  const opts = [code, ...near].sort((a, b) => IVALL.indexOf(a) - IVALL.indexOf(b));
  return {q: "Какой интервал?", opts, a: opts.indexOf(code)};
}
// «Слух»: на выбор все интервалы набора (как на диктанте), но не меньше четырёх
function earQuiz(code) {
  const o = [...new Set(trPool())].filter(c => IVALL.includes(c)), i = IVALL.indexOf(code);
  if (!o.includes(code)) o.push(code);
  for (let d = 1; o.length < 4 && d < 12; d++) [i - d, i + d].forEach(j => { if (j >= 0 && j < IVALL.length && o.length < 4 && !o.includes(IVALL[j])) o.push(IVALL[j]); });
  o.sort((a, b) => IVALL.indexOf(a) - IVALL.indexOf(b));
  return {q: "Какой интервал?", opts: o, a: o.indexOf(code)};
}
function trModeApply(t) {
  let md = trMd();
  // задания с вопросом (бас, ступень, лад): эхо и обратный порядок подсказали бы ответ — как «В уме»
  if ((md === "echo" || md === "rev" || md === "ear") && t.quiz && !t.int) md = "mind";
  if (md === "ear" && !t.int) md = "echo";   // не интервал (лад, мелодия) — как «Эхо»
  t.md = md;
  if (t.int) t.int.base = t.anchor;
  if (md === "key") {
    // ученик сам находит и играет стартовую ноту (или тонику); рояль её не даёт
    t.find = t.anchor ? {m: t.anchor.m, n: t.anchor.n} : t.key ? {m: t.key.m, n: t.key.n} : null;
    if (t.find && t.anchor) t.prompt = t.prompt.filter(p => p[0] !== t.anchor.m);
    return t;
  }
  const hasChord = t.prompt.filter(p => p[1] === 0).length > 1, chord = hasChord ? t.prompt.filter(p => p[1] === 0) : [];
  if (md === "opora" && t.anchor && !pcEq(t.seq[0].m, t.anchor.m)) {
    t.seq = [{m: t.anchor.m, n: t.anchor.n, lbl: "", show: 1, rep: 1}].concat(t.seq); t.anchor = null;
  } else if (md === "echo") {
    if (t.int) {
      const A = t.anchor, T = t.seq[0];
      t.prompt = [[A.m, 0], [T.m, .9]]; t.seq = [Object.assign({}, A, {lbl: ""}), Object.assign({}, T, {lbl: ""})]; t.l1 = "слушайте";
      t.anchor = null; t.quiz = [ivQuiz(t.int.code)]; t.verify = [[A.m, 0], [T.m, .6]]; t.big = "?"; t.l2 = "повторите оба звука и назовите интервал";
    } else {
      t.prompt = chord.concat(t.seq.map((x, k) => [x.m, (hasChord ? 1.1 : 0) + k * .7])); t.anchor = null; t.l1 = "слушайте";
      t.l2 = "рояль играет — повторите голосом";
    }
  } else if (md === "ear") {
    const A = t.anchor, T = t.seq[0];
    t.cd = t.int.code + (t.int.d > 0 ? "↑" : "↓");
    t.prompt = [[A.m, 0], [T.m, .9]]; t.seq = [Object.assign({}, A, {lbl: ""}), Object.assign({}, T, {lbl: ""})]; t.anchor = null;
    t.quiz = [earQuiz(t.int.code)]; t.verify = [[A.m, 0], [T.m, .6]]; t.big = "?"; t.l1 = "слушайте"; t.l2 = "назовите интервал, потом спойте оба звука";
  } else if (md === "rev") {
    if (t.int) {
      const A = t.anchor, T = t.seq[0];
      t.prompt = [[T.m, 0]]; t.anchor = {m: T.m, n: T.n}; t.seq = [{m: A.m, n: A.n, lbl: ""}];
      t.int = {code: t.int.code, d: -t.int.d, base: t.anchor}; t.verify = [[A.m, 0]];
      t.l1 = "звучит <b>" + nHtml(nFull(T.n)) + "</b> — второй звук"; t.l2 = "спойте первый звук (" + TFULL[t.int.code] + ")";
    } else {
      const rs = t.seq.slice().reverse();
      t.prompt = chord.concat([[rs[0].m, hasChord ? 1.1 : 0]]); t.seq = rs; t.anchor = null;
      t.l2 = "в обратном порядке: " + rs.map(x => x.lbl || nName(x.n)).join("–");
    }
  }
  return t;
}

function trNewTask(start) {
  const g = trGen();
  for (const fx of start != null ? [start, null] : [null]) {
    TR.fixPc = fx != null && g ? ((fx % 12) + 12) % 12 : null;
    try { for (let i = 0; i < 40; i++) { const t = g ? g() : trIntTask(fx); if (t) return trModeApply(t); } } finally { TR.fixPc = null; }
    if (fx != null) toast("От этой клавиши не помещается в диапазон — взял другую");
  }
  return null;
}
function trRun() {
  if (!TR.run) { TR.run = {ts: now(), ex: (trEx() || {}).id, sx: S.cur.ex, lbl: trTitle(), lv: (trEx() || {lv: TR.sel.lv}).lv, n: 0, ok: 0, err: {}}; S.trn = S.trn || []; S.trn.push(TR.run); if (S.trn.length > 300) S.trn.splice(0, S.trn.length - 300); }
  return TR.run;
}
function trPlayTask() { pianoStop(); const k = TR.task; if (!k) return; if (k.prompt.length) pianoPlay(k.prompt, k.pdur || 1.1, trHid(k)); else if (k.hintChord) pianoPlay(k.hintChord.map(m => [m, 0]), 1.2); else if (k.find && TR.phase !== "pick") pianoPlay([[k.find.m, 0]], 1.1); }
const trKeyFind = () => TR.task && TR.task.md === "key" && TR.task.find;
// Новое задание (или то же ещё раз) и начать слушать
async function trGo(same) {
  if (!same) { TR.last = TR.task; TR.task = trNewTask(); TR.again = false; }
  if (!TR.task) { toast("Диапазон голоса слишком узкий для этого упражнения"); TR.phase = "idle"; renderTrn(); return; }
  // «Слух»: сначала вопрос (микрофон не нужен), петь — после ответа
  if (TR.task.md === "ear" && !TR.task.qd) { TR.phase = "quiz"; TR.qi = 0; TR.res = null; TR.msg = ""; TR.pos = 0; kbTargets([]); renderTrn(); trPlayTask(); return; }
  if (trKeyFind()) { TR.phase = "pick"; TR.res = null; TR.msg = ""; kbTargets([]); S.set.kbOn = true; kbCenter(TR.task.find.m + (Math.random() * 10 - 5)); renderTrn(); return; }
  trListen(true);
}
async function trListen(play, ign = 0) {
  TR.phase = "listen"; TR.res = null; TR.ign = null; TR.ignT = 0; TR.t0 = performance.now(); TR.msg = ""; TR.pos = 0; TR.gap = false; TR.qi = 0;
  if (!TR.clean0) TR.clean0 = now();
  MIC.hist = []; MIC.last = []; TR.tuneT = 0; TR.tuneMs = 3000;   // 3 с на подстройку
  kbTargets([]); kbCenter(TR.task.anchor ? TR.task.anchor.m : TR.task.seq[0].m);
  renderTrn();
  TR.ignT = performance.now() + 60000;
  const ok = await micStart(trFrame);
  if (!ok) { TR.phase = "nomic"; renderTrn(); return; }
  // микрофон только что открылся — даём звуку телефона переключиться, иначе начало ноты пропадает
  if (MIC.fresh) { MIC.fresh = false; await new Promise(r => setTimeout(r, 450)); if (TR.phase !== "listen") return; }
  if (play) trPlayTask();
  // пока звучит подсказка — не слушаем
  const k = TR.task, dur = play && k.prompt.length ? Math.max(...k.prompt.map(p => p[1])) + (k.pdur || 1.1) : 0;
  TR.ignT = performance.now() + Math.max(dur * 1000, ign);
}
// Режим «От клавиши»: ученик нажал клавишу
function trKeyPick(m) {
  if (TR.phase !== "pick" || !trKeyFind()) return;
  const f = TR.task.find;
  if (m === f.m) return trListen(TR.task.prompt.length > 0, 900);   // нашёл — нота уже прозвучала, теперь поёт
  const x = nMk(m);
  if (pcEq(m, f.m)) trSetMsg("Это " + nHtml(nFull(x)), "нужна " + nHtml(nFull(f.n)) + " — другая октава");
  else trSetMsg("Это " + nHtml(nName(x)), "найдите " + nHtml(nFull(f.n)));
}
const trSetMsg = (a, b) => { const el = $("#trMsg"); if (el) el.innerHTML = a + (b ? " <small>" + b + "</small>" : ""); };
function trFrame(m, t) {
  if (tab !== "trn" || TR.phase !== "listen") return;
  if (m == null) TR.gap = false;
  trDraw(m);
  if (trTimer()) { const el = $("#trTm"); if (el) el.textContent = mmss(now() - TR.clean0); }
  const st = steady(TR.ignT), hb = $("#trHold"); if (hb) hb.style.width = Math.round(st.prog * 100) + "%";
  trStepsUpd();
  if (st.m == null) {
    if (t - TR.t0 > 12000 && !TR.msg) { TR.msg = 1; trSetMsg("Не слышу — пойте громче или ближе к телефону", "↺ — начать заново"); }
    return;
  }
  const k = TR.task, exp = k.seq[TR.pos], r = Math.round(st.m);
  const prev = TR.pos > 0 ? k.seq[TR.pos - 1] : k.anchor;
  // держит предыдущий (или стартовый) звук — это не ответ
  if (prev && pcEq(r, prev.m) && (!pcEq(exp.m, prev.m) || Math.abs(st.m - prev.m) < 6 && exp.m !== prev.m || TR.gap)) {
    if (TR.pos === 0 && TR.ign !== r) { TR.ign = r; trSetMsg(k.md === "rev" ? "Это звук рояля" : "Это стартовый звук", k.md === "mind" ? "его петь не нужно — сразу ответ" : "теперь — " + esc(k.ask.toLowerCase())); }
    TR.ignT = t; return;
  }
  const c = Math.round((st.m - r) * 100);
  if (pcEq(r, exp.m) && Math.abs(c) <= trTol()) {
    TR.pos++; TR.ignT = t; buzz(10); TR.lastC = c; TR.lastM = st.m;
    TR.tuneT = 0;
    if (TR.pos < k.seq.length) { TR.gap = k.seq[TR.pos].m === exp.m; trSetMsg(""); trSide(); trSteps(); trRetrace(); trHit(); return; }
    if (k.md === "ear" && k.pick !== k.quiz[0].a) return trDone(false, {quiz: k.quiz[0], pick: k.pick, cents: c, mf: st.m});
    if (k.quiz && k.md !== "ear") { TR.phase = "quiz"; renderTrn(); return; }
    return trDone(true, {cents: c, mf: st.m});
  }
  // неточно или не та нота — не обрываем сразу: даём время подстроиться
  if (!TR.tuneT) TR.tuneT = t;
  const left = TR.tuneMs - (t - TR.tuneT);
  if (left > 0) return;   // подстройка: подсказок нет — линия голоса коралловая, пока не попали
  trDone(false, {cents: c, mf: st.m, pcOk: pcEq(r, exp.m), exp});
}
function trQuiz(i) {
  const k = TR.task, q = k.quiz[TR.qi];
  if (k.md === "ear") {   // ответ принят — теперь спеть (при ошибке звучит верный интервал, его и поём)
    k.qd = true; k.pick = i; k.big = k.cd;
    k.l1 = i === q.a ? "<b>верно</b>" : "вы выбрали " + esc(q.opts[i]) + ", а это <b>" + esc(k.cd) + "</b>"; k.l2 = "теперь спойте оба звука";
    return trListen(true);
  }
  if (i !== q.a) return trDone(false, {quiz: q, pick: i});
  TR.qi++;
  if (TR.qi < k.quiz.length) return renderTrn();
  trDone(true, {cents: TR.lastC || 0, mf: TR.lastM});
}
function trDone(ok, r) {
  const k = TR.task;
  r.ok = ok; r.at = performance.now();
  if (r.mf != null && !ok && !r.quiz) {
    const sm = Math.round(r.mf), last = TR.pos === k.seq.length - 1, A = k.int && k.int.base;
    if (A && last) {
      const semi = ((k.int.d * (sm - A.m)) % 12 + 12) % 12; r.code = TBYSEMI[semi]; r.sungM = A.m + k.int.d * semi;
      r.sung = r.pcOk ? k.seq[TR.pos].n : TIV[r.code] ? nRespell([A.n, nMove(A.n, r.code, k.int.d)])[1] : nMk(sm);
    } else { const e = r.exp; r.sungM = sm + 12 * Math.round((e.m - sm) / 12); r.sung = pcEq(sm, e.m) ? e.n : nMk(r.sungM); }
  }
  TR.res = r; TR.phase = "res";
  const run = trRun(); run.n++; run.t1 = now(); TR.n++;
  if (ok && TR.again) buzz(15);
  else if (ok) { run.ok++; TR.ok++; TR.streak++; buzz(15); if (r.cents != null) { run.cs = (run.cs || 0) + Math.abs(r.cents); run.cn = (run.cn || 0) + 1; } }
  else { TR.streak = 0; TR.clean0 = now(); run.err[k.err] = (run.err[k.err] || 0) + 1; buzz([40, 60, 40]); }
  save();
  kbTargets(ok ? [] : [r.exp ? r.exp.m : k.seq[k.seq.length - 1].m]);
  renderTrn();
  // сверка: при верном — правильный вариант; при ошибке — задание и правильный ответ
  setTimeout(() => { if (TR.phase !== "res") return; const pr = k.prompt.length ? k.prompt : k.find ? [[k.find.m, 0]] : [], off = !ok && pr.length ? Math.max(...pr.map(p => p[1])) + 1.1 : 0;
    const list = (ok ? [] : pr.map(p => [p[0], p[1]])).concat(k.verify.map(p => [p[0], p[1] + off])); pianoPlay(list, .9); }, 250);

}

/* ---------- Экраны: выбор → список → упражнение ---------- */
TR.view = "home"; TR.cat = null;
const TCATS = [
  {id: "int", t: "Интервалы", s: "уровни 1–6", sy: "ч4", lv: [1, 2, 3, 4, 5, 6]},
  {id: "chd", t: "Аккорды", s: "уровень 7", sy: 'T<sub>5</sub><sup>3</sup>', lv: [7]},
  {id: "deg", t: "Ступени", s: "уровень 8", sy: "I–V", lv: [8]},
  {id: "tun", t: "Настройки", s: "уровень 9", sy: "±¢", lv: [9]}
];
const trCatOf = sel => { if (sel.k === "lv" || sel.k === "pool") return "int"; const e = sel.k === "ex" ? ex(sel.id) : ex(S.cur.ex); return e.lv <= 6 ? "int" : e.lv === 7 ? "chd" : e.lv === 8 ? "deg" : "tun"; };
const trSelTitle = sel => sel.k === "pool" ? (sel.t || "Интервалы") : sel.k === "lv" ? (sel.lv === 7 ? "Все интервалы" : "Уровень " + sel.lv + " · " + TLVN[sel.lv]) : (e => e.id + " " + short(e))(sel.k === "ex" ? ex(sel.id) : ex(S.cur.ex));
function trOpen(sel) {
  micStop(); pianoStop();
  TR.sel = sel; S.set.trSel = sel; save();
  TR.streak = 0; TR.offered = false; TR.clean0 = 0; TR.k94 = null; TR.run = null; TR.n = 0; TR.ok = 0; TR.res = null;
  TR.view = "ex"; TR.cat = trCatOf(sel);
  TR.task = trNewTask(); TR.phase = "idle";
  if (TR.task) kbCenter(TR.task.anchor ? TR.task.anchor.m : TR.task.seq[0].m); else kbCenter((trRange()[0] + trRange()[1]) / 2);
  if (tab === "trn") { renderTrn(); $("#v-trn").scrollTop = 0; }
}
function trBack() {
  if (TR.view === "ear") { pianoStop(); clearTimeout(EAR.timer); TR.view = "home"; renderTrn(); return true; }
  if (TR.view === "ex") { micStop(); pianoStop(); TR.phase = "idle"; TR.view = TR.cat ? "list" : "home"; renderTrn(); return true; }
  if (TR.view === "list") { TR.view = "home"; renderTrn(); return true; }
  return false;
}
(() => { const ob = window.voxxBack; window.voxxBack = () => (ob && ob()) || (tab === "trn" && trBack()); })();

function trHome(v) {
  const last = S.set.trSel, cur = ex(S.cur.ex);
  const done = c => { const xs = EX.filter(e => c.lv.includes(e.lv)); return xs.length ? xs.filter(exDone).length / xs.length : 0; };
  v.innerHTML = `<div class="thd"><span></span><button class="thow" id="trHow"><i>?</i>Как работать</button></div>
    ${earSwitch()}
    <div class="tch">Что тренируем?</div>
    ${last ? `<button class="tcont" id="trCont"><div><span class="cap0">Продолжить</span><span class="nn">${esc(trSelTitle(last))}</span></div><span class="pb">${TICO.play}</span></button>` : ""}
    <div class="ttiles">${TCATS.map(c => `<button class="ttile ${last && trCatOf(last) === c.id ? "cur" : ""}" data-c="${c.id}"><span class="sy">${c.sy}</span><b>${c.t}</b><s>${c.s}</s><span class="bar"><i style="width:${Math.round(done(c) * 100)}%"></i></span></button>`).join("")}</div>
    <button class="tcont tcur" id="trCur"><div><span class="cap0">По занятию</span><span class="nn">${esc(cur.id + " " + short(cur))}</span></div><span class="ar">›</span></button>`;
  const on = (id, f) => { const b = v.querySelector(id); if (b) b.onclick = f; };
  earSwitchMount(v);
  on("#trHow", trHow);
  on("#trCont", () => trOpen(last));
  on("#trCur", () => trOpen({k: "cur"}));
  v.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { TR.cat = b.dataset.c; TR.view = "list"; renderTrn(); v.scrollTop = 0; });
}
function trList(v) {
  const c = TCATS.find(x => x.id === TR.cat) || TCATS[0];
  let rows = [];
  if (c.id === "int") {
    rows = Object.entries(TLVN).map(([n, t]) => ({sel: {k: "lv", lv: +n}, n: n, t, s: TPOOL[n].join(" · "), ok: EX.filter(e => e.lv === +n).every(exDone)}));
    rows.push({sel: {k: "lv", lv: 7}, n: "все", t: "Все интервалы вперемешку", s: "уровни 1–6"});
  } else rows = EX.filter(e => c.lv.includes(e.lv) && (TGEN[e.id] || e.id === "9.5")).map(e => ({sel: {k: "ex", id: e.id}, n: e.id, t: short(e), ok: exDone(e)}));
  v.innerHTML = `<div class="thd"><button class="tbk" id="trBk">‹ Назад</button><button class="thow" id="trHow"><i>?</i>Как работать</button></div>
    <div class="tch" style="text-align:left;margin-top:12px">${c.t}</div>
    <div class="texl">${rows.map((r, i) => `<button class="it" data-i="${i}"><span class="n">${esc(r.n)}</span><span class="t"><b>${esc(r.t)}</b>${r.s ? `<s>${esc(r.s)}</s>` : ""}</span>${r.ok ? '<i>✓</i>' : ""}<span class="ar">›</span></button>`).join("")}</div>`;
  v.querySelector("#trBk").onclick = trBack;
  v.querySelector("#trHow").onclick = trHow;
  v.querySelectorAll("[data-i]").forEach(b => b.onclick = () => trOpen(rows[+b.dataset.i].sel));
}
function trHow() {
  openSheet(`<div class="ttl" style="font-size:30px">Как работать</div><ol class="thowl">
    <li><b>Выберите, что тренировать</b> — раздел и упражнение. Режим работы — кнопка вверху экрана упражнения.</li>
    <li><b>Слушайте.</b> Рояль даёт звук или аккорд. Пока он звучит, микрофон не слушает. <b>↺</b> — это же задание заново, с самого начала (повтор уже спетого в серию не идёт).</li>
    <li><b>Пойте.</b> В любой октаве. Засчитывается звук, который простоял ровно полсекунды. Если звук неточный или не тот — есть 3 секунды подтянуть его.</li>
    <li><b>Диск</b> — точность: метка у ▼ — чисто, бирюзовая дуга — допуск. <b>Линия</b> — ваш голос: бирюзовая — попали, коралловая — мимо. Взятый звук загорается бирюзой с ✓.</li>
    <li><b>Счёт</b> — после «Завершить»: сколько верно, сколько ошибок, процент и точность. Если в двух последних тренировках меньше 80% — упражнение попадёт в «Повторить».</li>
    <li><b>Клавиатура</b> листается пальцем, замок фиксирует её, − и + меняют ширину клавиш. Рамка сверху — где вы среди 88 клавиш, бирюза — ваш диапазон. Поверните телефон — клавиши станут крупнее.</li>
    <li><b>Диапазон голоса и строгость</b> — в листе режимов.</li></ol>
    <div class="lbl">Режимы</div>${TMODES.map(m => `<p class="sub" style="margin-top:6px"><b style="color:var(--txt)">${m[1]}</b> — ${esc(m[2])}</p>`).join("")}
    <button class="sbtn" id="hwOk" style="margin-top:16px">Понятно</button>`, sh => sh.querySelector("#hwOk").onclick = closeSheet);
}
function trModeSheet() {
  const cur = trMd();
  openSheet(`<div class="ttl" style="font-size:28px">Режим</div>
    ${TMODES.map((m, i) => `<button class="tmrow ${m[0] === cur ? "on" : ""}" data-md="${m[0]}"><span class="ico">${i + 1}</span><span class="t"><b>${m[1]}</b><small>${esc(m[2])}</small>
      <span class="flow">${m[3].map(f => `<span class="f${f[1]}">${f[0]}</span>`).join("<em>→</em>")}</span></span>${m[0] === cur ? '<span class="ck">✓</span>' : ""}</button>`).join("")}
    <button class="num pick" id="mdRng" style="margin-top:14px"><span>Диапазон голоса и строгость</span><span class="pv">${esc(rangeText(trRange()))} · ±${trTol()}¢ ›</span></button>`, sh => {
    sh.querySelectorAll("[data-md]").forEach(b => b.onclick = () => {
      S.set.trMode = b.dataset.md; save(); closeSheet(); micStop(); pianoStop();
      TR.streak = 0; TR.res = null; TR.phase = "idle"; TR.task = trNewTask(); renderTrn();
    });
    sh.querySelector("#mdRng").onclick = () => openRange(() => { if (TR.phase === "idle") TR.task = trNewTask(); renderTrn(); });
  });
}

/* ---------- Диск-тюнер ---------- */
const KR = 46, kP = a => { a = (a - 90) * Math.PI / 180; return `${(50 + KR * Math.cos(a)).toFixed(2)} ${(50 + KR * Math.sin(a)).toFixed(2)}`; };
const kArc = (a1, a2) => `M${kP(a1)} A${KR} ${KR} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${kP(a2)}`;
const kAng = c => Math.max(-135, Math.min(135, c * 2.7));
function trKnobHtml() {
  const tl = kAng(trTol());
  const lab = [[-50, "−50"], [-25, "−25"], [25, "+25"], [50, "+50"]].map(([c, t]) => { const a = kAng(c) * Math.PI / 180; return `<span style="left:${(50 + 56 * Math.sin(a)).toFixed(1)}%;top:${(50 - 56 * Math.cos(a)).toFixed(1)}%">${t}</span>`; }).join("");
  return `<div class="knw tknw idle" id="trKnob"><svg class="arc" viewBox="0 0 100 100" aria-hidden="true">
    <path d="${kArc(-135, 135)}" fill="none" style="stroke:var(--line)" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${kArc(-tl, tl)}" fill="none" style="stroke:var(--aq)" opacity=".35" stroke-width="2.2"/>
    <path id="trArc" d="" fill="none" stroke-width="2.8" stroke-linecap="round"/></svg>
    <span class="ptr"></span><div class="sc">${lab}</div><div class="knob knurl"></div>
    <div class="knob kcap" id="trCap"><i></i><span class="kmic">${TICO.mic}</span></div></div>`;
}
// cls: in — точно в допуске, near — нужная нота, но неточно, bad — не та нота, prev — держит прежний звук, ok/no — итог
function trKnob(c, cls) {
  const cap = $("#trCap"), arc = $("#trArc"), kw = $("#trKnob"); if (!cap) return;
  if (c == null) { cap.style.transform = "translate(-50%,-50%) rotate(0deg)"; arc.setAttribute("d", ""); kw.className = "knw tknw " + (cls || ""); return; }
  const a = kAng(c);
  cap.style.transform = `translate(-50%,-50%) rotate(${a.toFixed(1)}deg)`;
  arc.setAttribute("d", Math.abs(a) < 1 ? "" : a > 0 ? kArc(0, a) : kArc(a, 0)); arc.setAttribute("class", cls);
  kw.className = "knw tknw live " + cls;
}

/* ---------- Правая колонка: что делать сейчас ---------- */
function trSpan() {
  const k = TR.task, ms = k.seq.map(x => x.m).concat(k.anchor ? [k.anchor.m] : []);
  const a = Math.min(...ms), b = Math.max(...ms); return [(a + b) / 2, Math.max(2.5, (b - a) / 2 + 1.5)];
}
// Как назвать услышанный звук: так, как он записан в задании (если совпадает), иначе — простым написанием
function trNameOf(r) {
  const k = TR.task, hit = k.seq.find(x => pcEq(x.m, r)) || (k.anchor && pcEq(k.anchor.m, r) ? k.anchor : null);
  if (hit) return hit.n;
  const A = k.int && k.int.base;
  if (A) { const semi = ((k.int.d * (r - A.m)) % 12 + 12) % 12, code = TBYSEMI[semi]; if (TIV[code]) return nRespell([A.n, nMove(A.n, code, k.int.d)])[1]; }
  return nMk(r);
}
const trBigTxt = x => TR.task.md === "ear" && TR.phase !== "res" ? (TR.task.qd ? TR.task.cd : "?") : TR.task.md === "echo" && TR.phase !== "res" ? "♪" : x.show || x.rep ? nHtml(nName(x.n)) : x.lbl ? esc(x.lbl) : TR.task.int ? TR.task.big : nHtml(nName(x.n));
// Правая колонка — всегда три строки: подпись · нота (одного размера) · нижняя строка (тем же шрифтом, что подпись)
function trSideHtml() {
  const k = TR.task, r = TR.res, ph = TR.phase, tm = trTimer();
  const plain = h => String(h).replace(/<[^>]+>/g, "");
  const box = (top, big, bot, c, botId, hold) => `<span class="cap0 ${c || ""}">${top}</span><span class="big ${plain(big).length > 5 ? "sm" : ""}"><span class="bi">${big}</span></span>` +
    `<span class="cap0 bot ${botId ? "" : c === "ok" ? "ok" : ""}"${botId ? ` id="${botId}"` : ""}>${bot || "&nbsp;"}</span><span class="hold${hold ? "" : " off"}"><i id="${hold ? "trHold" : ""}"></i></span>`;
  const tmr = tm ? `без ошибки <b id="trTm">${mmss(TR.clean0 && ph !== "idle" ? now() - TR.clean0 : 0)}</b> / 2:00` : "";
  if (!k) return box("Задание", "…");
  if (ph === "pick") return box("Сыграйте", nHtml(nName(k.find.n)), nHtml(nOct(k.find.m)));
  if (ph === "idle" || ph === "nomic") return box("Задание", k.big, tmr);
  if (ph === "listen") {
    const x = k.seq[TR.pos], first = TR.pos === 0;
    const t = x.rep ? "Повторите" : trHid(k) ? (k.seq.length > 1 ? "Повторите " + (TR.pos + 1) + "-й" : "Повторите") : k.md === "rev" && k.int ? "Найдите начало" : k.md === "mind" && first ? "Постройте в уме" : "Спойте";
    return box(t, trBigTxt(x), "", "", "trMd", 1);
  }
  if (ph === "quiz") return box("Ответьте", "?", esc(k.quiz[TR.qi].q));
  const sc = r.cents || 0, ct = (sc > 0 ? "+" : sc < 0 ? "−" : "") + Math.abs(sc) + " ¢";
  if (r.ok) { const x = k.seq[k.seq.length - 1]; return box("Верно ✓", nHtml(nName(x.n)), tm ? tmr : ct, "ok"); }
  if (r.quiz) return box("Не тот ответ", esc(r.quiz.opts[r.quiz.a]), "вы выбрали " + esc(r.quiz.opts[r.pick]), "no");
  if (r.pcOk) return box("Неточно", nHtml(nName(r.exp.n)), (sc < 0 ? "ниже" : "выше") + " на " + Math.abs(sc) + " ¢", "no");
  return box("Не та нота", nHtml(nName(r.sung)), "нужно " + nHtml(nName(r.exp.n)), "no");
}
function trSide() { const el = $("#trSide"); if (el) el.innerHTML = trSideHtml(); trInk(); }
// Нота — по центру самих букв: у «си», «ми» нет выносных элементов, и без поправки они садятся ниже середины
const trCv = document.createElement("canvas").getContext("2d");
function trInk() {
  const b = $("#trSide .big"), s = b && b.querySelector(".bi"); if (!s) return;
  s.style.transform = "";
  const cs = getComputedStyle(b); trCv.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
  const m = trCv.measureText(s.textContent);
  if (m.fontBoundingBoxAscent == null || !(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)) return;
  const r = s.getBoundingClientRect(), bx = b.getBoundingClientRect();
  const base = r.top + (r.height - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
  const ink = base - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  s.style.transform = `translateY(${(bx.top + bx.height / 2 - ink).toFixed(1)}px)`;
}
if (document.fonts) document.fonts.ready.then(() => { if (typeof tab !== "undefined" && tab === "trn") trInk(); }).catch(() => {});

/* ---------- Линия голоса ---------- */
const GW = 320, GH = 96;
let trLast = 0;
function trGraphHtml() {
  const k = TR.task;
  if (!k) return `<div class="graph tgraph" id="trGraph"></div>`;
  const [c0, h] = trSpan(), y = v => GH / 2 - (v - c0) / h * (GH / 2 - 10);
  const lines = [], seen = new Set();
  const add = (x, i) => { if (seen.has(x.m)) return; seen.add(x.m); lines.push([x, i]); };
  if (k.anchor) add(k.anchor, -1); k.seq.forEach(add);
  let s = "";
  let lb = "", lastY = -99;
  lines.slice().sort((p, q) => y(p[0].m) - y(q[0].m)).forEach(([x, i]) => {
    const Y = y(x.m), near = Y - lastY < 11, hide = i >= 0 && !x.show && !x.rep && i >= TR.pos && TR.phase !== "res" && (k.int || trHid(k));
    if (trHid(k) && TR.phase !== "res") return;   // эхо: ни линий, ни названий нот, пока не ответили
    // взятый звук — сплошная бирюзовая линия с ✓; нужный сейчас — пунктир; опора рояля — бледный пунктир
    const got = i >= 0 && ((TR.phase === "listen" || TR.phase === "res") && i < TR.pos || TR.phase === "res" && TR.res && TR.res.ok);
    s += got ? `<line x1="0" x2="${GW}" y1="${Y.toFixed(1)}" y2="${Y.toFixed(1)}" style="stroke:var(--aq)" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`
      : `<line x1="0" x2="${GW}" y1="${Y.toFixed(1)}" y2="${Y.toFixed(1)}" style="stroke:var(--acc)" stroke-dasharray="4 5" opacity="${i < 0 ? .4 : .7}" vector-effect="non-scaling-stroke"/>`;
    if (!near) { lb += `<span class="lb${got ? " got" : ""}" style="top:${(Y / GH * 100).toFixed(1)}%">${hide ? "?" : nHtml(nName(x.n)) + (got ? " ✓" : "")}</span>`; lastY = Y; }
  });
  s += `<path id="trPath" d="M0 0" fill="none" style="stroke:var(--mut)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
  return `<div class="graph tgraph" id="trGraph"><svg viewBox="0 0 ${GW} ${GH}" preserveAspectRatio="none">${s}</svg>${lb}<i class="gdot" id="trDot"></i></div>`;
}
function trRetrace() { const el = $("#trGraph"); if (!el) return; el.outerHTML = trGraphHtml(); trLast = 0; trPath(performance.now()); }
function trPath(t) {
  const path = $("#trPath"); if (!path || !TR.task) return;
  const [c0, h] = trSpan(), y = v => GH / 2 - (v - c0) / h * (GH / 2 - 10);
  let d = "", pen = false, lastPt = null;
  for (const p of MIC.hist) {
    if (p.t < t - 3500 || p.t > t) continue;
    if (p.m == null) { pen = false; continue; }
    const v = p.m + 12 * Math.round((c0 - p.m) / 12);   // октава не важна — сводим к окну задания
    const X = 4 + (p.t - (t - 3500)) / 3500 * (GW - 14), Y = Math.max(3, Math.min(GH - 3, y(v)));
    d += (pen ? " L" : " M") + X.toFixed(1) + " " + Y.toFixed(1); pen = true; lastPt = [X, Y];
  }
  path.setAttribute("d", d || "M0 0");
  const dot = $("#trDot"); if (dot) { if (lastPt && pen) { dot.style.left = (lastPt[0] / GW * 100) + "%"; dot.style.top = (lastPt[1] / GH * 100) + "%"; dot.style.opacity = 1; } else dot.style.opacity = 0; }
}
// попадание: график коротко вспыхивает бирюзой
function trHit() { const g = $("#trGraph"); if (!g) return; g.classList.remove("hit"); void g.offsetWidth; g.classList.add("hit"); }
function trDraw(m) {
  const k = TR.task; if (!k) return;
  const gv = $("#trGv"), md = $("#trMd");
  if (m == null) { trKnob(null, ""); if (gv) gv.innerHTML = "—"; if (md) { md.innerHTML = "&nbsp;"; md.className = "cap0 bot"; } kbDot(null); }
  else {
    const r = Math.round(m), c = Math.round((m - r) * 100), tol = trTol(), exp = k.seq[TR.pos] || k.seq[k.seq.length - 1];
    const prev = TR.pos > 0 ? k.seq[TR.pos - 1] : k.anchor;
    const pcT = pcEq(r, exp.m), pcS = !pcT && prev && pcEq(r, prev.m);
    const cls = pcT ? (Math.abs(c) <= tol ? "in" : "near") : pcS ? "prev" : "bad";
    const ea = exp.m + 12 * Math.round((m - exp.m) / 12);
    trKnob(pcT || pcS ? c : Math.max(-50, Math.min(50, (m - ea) * 100)), cls);
    const pth = $("#trPath"); if (pth) pth.style.stroke = cls === "in" ? "var(--aq)" : cls === "prev" ? "var(--mut)" : "var(--co)";   // попали — бирюза, мимо — коралл
    const ct = (c > 0 ? "+" : c < 0 ? "−" : "") + Math.abs(c) + " ¢";
    if (gv) gv.innerHTML = (c > 0 ? "+" : c < 0 ? "−" : "") + Math.abs(c) + "<small>¢</small>";
    if (md) { md.innerHTML = pcT ? ct : pcS ? "прежний звук" : trHid(k) ? "не тот звук" : "слышу " + nHtml(nName(trNameOf(r))); md.className = "cap0 bot " + (pcT ? (Math.abs(c) <= tol ? "ok" : "lo") : pcS ? "" : "lo"); }
    kbDot(trHid(k) ? null : m);
  }
  const t = performance.now(); if (t - trLast < 60) return; trLast = t;
  trPath(t);
}

/* ---------- Шаги под линией ---------- */
function trStepsArr() {
  const k = TR.task, ph = TR.phase, out = [];
  if (!k) return [];
  if (ph === "pick") return [["сыграйте " + nHtml(nName(k.find.n)), "td"], ["ответ", ""]];
  const pianoOn = ph === "listen" && performance.now() < TR.ignT;
  const st0 = ph === "idle" || ph === "nomic" ? "" : pianoOn ? "td" : "dn";
  out.push([k.md === "key" && k.find ? nHtml(nName(k.find.n)) : k.prompt.length > 2 ? "аккорд" : "рояль", st0]);
  if (k.md === "mind") out.push(["в уме", ph === "listen" && !pianoOn && TR.pos === 0 ? "td" : st0 === "dn" ? "dn" : ""]);
  const bad = ph === "res" && !TR.res.ok && !TR.res.quiz;
  k.seq.forEach((x, i) => {
    let t = trBigTxt(x), c = "";
    if (trHid(k) && ph !== "res") t = i < TR.pos ? (i + 1) + "-й ✓" : (i + 1) + "-й";
    if (i < TR.pos) { if (!trHid(k) || ph === "res") t = nHtml(nName(x.n)) + " ✓"; c = "dn"; }
    else if (bad && i === TR.pos) { t = nHtml(nName(TR.res.sung)) + " ✕"; c = "no"; }
    else if (ph === "res" && TR.res.ok) { t = nHtml(nName(x.n)) + " ✓"; c = "dn"; }
    else if (ph === "res" && k.md === "ear" && TR.res.quiz) { t = nHtml(nName(x.n)) + " ✓"; c = "dn"; }   // спето верно, ошибка была в названии
    else if (ph === "listen" && i === TR.pos && !pianoOn) c = "td";
    out.push([t, c]);
  });
  if (k.md === "ear") out.splice(1, 0, k.qd ? [esc(k.cd) + (k.pick === k.quiz[0].a ? " ✓" : " ✕"), k.pick === k.quiz[0].a ? "dn" : "no"] : ["?", ph === "quiz" ? "td" : ""]);
  else if (k.quiz) out.push(["?", ph === "quiz" ? "td" : ph === "res" && TR.res.ok ? "dn" : ph === "res" && TR.res.quiz ? "no" : ""]);
  return out.length > 9 ? out.slice(0, 1).concat(out.slice(-8)) : out;
}
function trStepsHtml() { const a = trStepsArr(); return `<div class="gdays tsteps" id="trSteps" style="grid-template-columns:repeat(${a.length || 1},1fr)">${a.map(([t, c]) => `<span class="${c}">${t}</span>`).join("")}</div>`; }
let trStepsKey = "";
function trSteps() { const el = $("#trSteps"); if (!el) return; el.outerHTML = trStepsHtml(); trStepsKey = ""; }
function trStepsUpd() { const key = JSON.stringify(trStepsArr()); if (key !== trStepsKey) { trStepsKey = key; trSteps(); trStepsKey = key; } }

/* ---------- Экран упражнения ---------- */
const TICO = {
  play: '<svg width="18" height="18" viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',
  flag: '<svg class="ic" viewBox="0 0 24 24"><path d="M5.5 21V3.5"/><path d="M5.5 4h12l-2.6 4.25L17.5 12.5h-12"/></svg>',
  rep: '<svg class="ic" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4h4"/></svg>',
  kb: '<svg class="ic" viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M7.2 6v12M12 6v12M16.8 6v12"/><path d="M5.6 6v6h2.6V6M10.6 6v6h2.6V6M15.4 6v6H18V6" fill="currentColor" stroke="none"/></svg>',
  skip: '<svg class="ic" viewBox="0 0 24 24"><path d="M5 5l8 7-8 7M17 5v14"/></svg>',
  mic: '<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  lock: '<svg viewBox="0 0 12 12"><rect x="2" y="5.5" width="8" height="5.5" rx="1"/><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5"/></svg>',
  unlock: '<svg viewBox="0 0 12 12"><rect x="2" y="5.5" width="8" height="5.5" rx="1"/><path d="M4 5.5V4a2 2 0 0 1 3.9-.6"/></svg>'
};
function renderTrn() {
  const v = $("#v-trn"); if (!v || tab !== "trn") return;
  $("#app").classList.toggle("trnx", TR.view === "ex");
  v.classList.toggle("tex", TR.view === "ex");
  v.classList.toggle("hq", TR.view === "ex" && !!(TR.task && TR.task.quiz));
  if (TR.view === "ear") return earRender(v);
  if (TR.view === "home") return S.set.trKind === "ear" ? earHome(v) : trHome(v);
  if (TR.view === "list") return trList(v);
  const k = TR.task, r = TR.res, ph = TR.phase;
  // ряд из равных кнопок-значков: клавиатура · заново · главная (цветная) · завершить
  const B = (id, ic, lab, cl) => `<button class="tb${cl ? " " + cl : ""}" id="${id}" aria-label="${lab}" title="${lab}">${ic}</button>`;
  let main, second = B("trPlay", TICO.rep, "Это задание заново");
  if (ph === "idle" || ph === "nomic") main = B("trStart", TICO.play, "Начать", "pri");
  else if (ph === "pick" || ph === "listen" || ph === "quiz") main = B("trSkip", TICO.skip, "Пропустить", "pri");
  else if (r.ok) main = B("trNext", TICO.play, "Дальше", "pri");
  else { main = B("trAgain", TICO.rep, "Ещё раз", "pri"); second = B("trSkip", TICO.skip, "Другое задание"); }
  // место под варианты ответа занято всегда (в задании с вопросом) — кнопки ниже не прыгают, когда варианты появляются
  const qMax = k && k.quiz ? k.quiz.reduce((a, q) => q.opts.length > a.opts.length ? q : a) : null;
  const qMany = qMax && qMax.opts.length > 6 ? " many" : "";   // «Слух» со всеми интервалами — компактная сетка 6×2
  const quiz = ph === "quiz" ? `<div class="tquiz${qMany}">${k.quiz[TR.qi].opts.map((o, i) => `<button class="tag" data-q="${i}">${esc(o)}</button>`).join("")}</div>`
    : qMax ? `<div class="tquiz ph${qMany}" aria-hidden="true">${qMax.opts.map(o => `<span class="tag">${esc(o)}</span>`).join("")}</div>` : "";
  let msg = "";
  if (ph === "nomic") msg = "Нет доступа к микрофону. Разрешите его в настройках телефона и нажмите «Начать».";
  else if (ph === "res" && !r.ok) msg = r.quiz ? "♪ звучит задание ещё раз" : k.int && r.code && !r.pcOk ? `Вы спели <b class="co">${esc(r.code === "прима" ? "приму" : r.code)}</b> — нужна <b class="aq">${esc(k.int.code)}</b> · ♪ задание и правильный звук` : "♪ звучит задание и правильный ответ";
  v.innerHTML = `<div class="thd"><button class="tbk" id="trBk">‹ <span>${esc(trTitle())}</span></button><span class="tright">${trSesOn() ? `<button class="tclk${T().ph === "over" ? " over" : ""}" id="trClk" aria-label="Открыть занятие">${trClkTxt()}</button>` : ""}<button class="tmode" id="trMode">${esc(trMdName())} ▾</button><button class="thow sm" id="trHow"><i>?</i></button></span></div>
    <div class="tup">
      <div class="tkn">${trKnobHtml()}</div>
      <div class="tside" id="trSide">${trSideHtml()}</div>
      <div class="tgr"><div class="gh"><span class="cap0">Интонация</span><span class="gv" id="trGv">—</span></div>
        ${trGraphHtml()}${trStepsHtml()}${quiz}
        <p class="tsub">${k ? k.l1 + (k.l2 ? " · " + esc(k.l2) : "") : "&nbsp;"}</p>
        <div class="tmsg2" id="trMsg">${msg}</div></div>
      <div class="act tact">${B("trKbT", TICO.kb, "Клавиатура", S.set.kbOn !== false ? "on" : "")}${second}${main}${trSesOn() && ph !== "idle" && ph !== "nomic" ? B("trFin", TICO.flag, "Завершить занятие") : ""}</div>
    </div>
    ${kbHtml()}`;
  kbMount(); trInk();
  if (ph === "res" && r.mf != null) { trPath(r.at); { const pth = $("#trPath"); if (pth) pth.style.stroke = r.ok ? "var(--aq)" : "var(--co)"; } if (r.ok && performance.now() - r.at < 400) trHit(); trKnob(r.ok || r.pcOk ? r.cents : (r.cents < 0 ? -50 : 50), r.ok ? "ok" : "no"); kbDot(null); }
  else if (ph === "quiz") { trPath(performance.now()); trKnob(TR.lastC || 0, "ok"); }
  else if (ph === "idle" || ph === "pick" || ph === "nomic") $("#trKnob").classList.add("idle");
  trStepsKey = JSON.stringify(trStepsArr());
  v.querySelectorAll("[data-q]").forEach(b => b.onclick = () => trQuiz(+b.dataset.q));
  const on = (id, f) => { const b = v.querySelector(id); if (b) b.onclick = f; };
  on("#trBk", trBack);
  on("#trHow", trHow);
  on("#trMode", trModeSheet);
  on("#trFin", trFinish);
  on("#trClk", () => go("ses"));   // часы → экран «Занятие» с большим циферблатом
  on("#trStart", () => { unlockAudio(); trSesStart(); TR.streak = 0; TR.offered = false; TR.clean0 = 0; TR.k94 = null; trGo(!!TR.task); });
  // ↺ — то же задание с самого начала (рояль заново; в «От клавиши» — снова сыграть ноту)
  on("#trPlay", () => {
    if (!TR.task) return;
    unlockAudio(); pianoStop();
    if (TR.phase === "res" && TR.res && TR.res.ok) TR.again = true;
    trGo(true);
  });
  // касание золотой крутилки = главная кнопка (старт, дальше, ещё раз); пока поёте — ничего
  { const kn = v.querySelector("#trKnob"); if (kn) kn.onclick = () => { const sel = ph === "idle" || ph === "nomic" ? "#trStart" : ph === "res" ? (TR.res && TR.res.ok ? "#trNext" : "#trAgain") : ""; const b = sel && v.querySelector(sel); if (b) b.click(); }; }
  on("#trKbT", () => { S.set.kbOn = S.set.kbOn === false; save(); renderTrn(); });
  on("#trSkip", () => { TR.streak = 0; trGo(false); });
  on("#trNext", () => trGo(false));
  on("#trAgain", () => trGo(true));
}

/* ---------- Клавиатура: листается, замок, ширина клавиш, мини-карта ---------- */
const KLO = 21, KHI = 108, isBlk = m => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);
const KWH = []; for (let m = KLO; m <= KHI; m++) if (!isBlk(m)) KWH.push(m);
const KB = {x: null, el: null};
const kbLand = () => matchMedia("(orientation: landscape) and (max-height: 560px)").matches;
const kbW = () => kbLand() ? (S.set.kbwL || 44) : (S.set.kbw || 30);
function kbX(m) {   // центр клавиши (м — может быть дробным)
  const w = kbW(), f = Math.floor(m), fr = m - f;
  const cx = n => { if (!isBlk(n)) return KWH.indexOf(n) * w + w / 2; return (KWH.indexOf(n - 1) + 1) * w; };
  if (f < KLO) return 0; if (f >= KHI) return cx(KHI);
  return cx(f) + (cx(f + 1) - cx(f)) * fr;
}
function kbHtml() {
  const on = S.set.kbOn !== false || TR.phase === "pick";
  if (!on) return `<button class="khandle" id="kbShow">${TICO.kb}Клавиатура ▲</button>`;
  const w = kbW(), lock = !!S.set.kbLock, [lo, hi] = trRange();
  let keys = "";
  KWH.forEach((m, i) => { keys += `<i class="kw${m % 12 === 0 ? " c" : ""}" data-m="${m}" style="left:${i * w}px;width:${w}px">${m % 12 === 0 ? `<b>до${m >= 60 ? (m - 48) / 12 : ""}</b>` : ""}</i>`; });
  KWH.forEach((m, i) => { if (m < KHI && isBlk(m + 1)) keys += `<i class="kb" data-m="${m + 1}" style="left:${(i + 1) * w - w * .31}px;width:${w * .62}px"></i>`; });
  const rl = kbX(lo) - w / 2, rr = kbX(hi) + w / 2;
  keys += `<span class="krng" style="left:${rl}px;width:${rr - rl}px"></span>`;
  let map = ""; const N = KWH.length;
  KWH.forEach((m, i) => { if (m < KHI && isBlk(m + 1)) map += `<i style="left:${((i + .69) / N * 100).toFixed(2)}%;width:${(.62 / N * 100).toFixed(2)}%"></i>`; });
  const ml = KWH.indexOf(isBlk(lo) ? lo - 1 : lo) / N * 100, mr = (KWH.indexOf(isBlk(hi) ? hi - 1 : hi) + 1) / N * 100;
  return `<div class="tkbd" id="kbBox">
    <div class="kbar"><button class="klk ${lock ? "on" : ""}" id="kbLock" aria-label="Замок">${lock ? TICO.lock : TICO.unlock}</button><button class="kzm" id="kbMinus" aria-label="Уже">−</button>
      <div class="kmap" id="kbMap">${map}<span class="kmr" style="left:${ml}%;width:${mr - ml}%"></span><span class="kwin" id="kbWin"></span></div>
      <button class="kzm" id="kbPlus" aria-label="Шире">+</button><button class="kzm" id="kbHide" aria-label="Спрятать">▾</button></div>
    <div class="kkeys" id="kbKeys"><div class="kstrip" id="kbStrip" style="width:${N * w}px">${keys}<span class="kdot" id="kbDot"></span></div></div></div>`;
}
function kbApply() {
  const box = $("#kbKeys"), strip = $("#kbStrip"); if (!box || !strip) return;
  const W = KWH.length * kbW(), vw = box.clientWidth || 360;
  if (KB.x == null) KB.x = kbX(KB.c || 60) - vw / 2;
  KB.x = Math.max(0, Math.min(W - vw, KB.x));
  strip.style.transform = `translateX(${-KB.x}px)`;
  const win = $("#kbWin"); if (win) { win.style.left = (KB.x / W * 100) + "%"; win.style.width = (vw / W * 100) + "%"; }
}
function kbCenter(m) {
  KB.c = m;
  const box = $("#kbKeys"); if (!box) { KB.x = null; return; }
  const vw = box.clientWidth, x = kbX(m);
  if (KB.x == null || x < KB.x + kbW() || x > KB.x + vw - kbW()) { KB.x = x - vw / 2; kbApply(); }
}
let kbTg = [];
function kbTargets(ms) { kbTg = ms; document.querySelectorAll("#kbStrip .tg").forEach(e => e.classList.remove("tg")); ms.forEach(m => { const e = document.querySelector(`#kbStrip [data-m="${m}"]`); if (e) e.classList.add("tg"); }); }
function kbFlash(m, ms) { const e = document.querySelector(`#kbStrip [data-m="${Math.round(m)}"]`); if (!e) return; e.classList.add("pl"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("pl"), ms); }
function kbDot(m) {
  const d = $("#kbDot"); if (!d) return;
  if (m == null || m < KLO || m > KHI) { d.style.opacity = 0; return; }
  d.style.opacity = 1; d.style.left = kbX(m) + "px"; d.classList.toggle("blk", isBlk(Math.round(m)));
}
// Клавиша как у рояля: звучит, пока держат; отпустили — мягко затихает
const KBV = {};       // звучащие клавиши: midi → голос
let KBTOK = 0, KB_END = 0;
const kbKeyEl = m => document.querySelector(`#kbStrip [data-m="${m}"]`);
async function kbNoteOn(m) {
  unlockAudio(); if (!AC) return;
  kbNoteOff(m);
  const v = {tok: ++KBTOK}; KBV[m] = v; KB_END = Infinity;
  const el = kbKeyEl(m); if (el) { clearTimeout(el._t); el.classList.add("pl"); }
  if (AC.state !== "running") { try { await AC.resume(); } catch (e) {} }
  let b; try { b = await pianoBuf(pianoNear(m)); } catch (e) { return; }
  if (KBV[m] !== v) return;   // уже отпустили, пока грузился звук
  const s = AC.createBufferSource(), g = AC.createGain(), t = AC.currentTime + .01, vol = .8 * (S.set.vol || .7) / .7;
  s.buffer = b; s.playbackRate.value = Math.pow(2, (m - pianoNear(m)) / 12);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006);
  s.connect(g); pianoOut(g, m); s.start(t);
  v.s = s; v.g = g; s.onended = () => { if (KBV[m] === v) kbNoteOff(m); };
}
function kbNoteOff(m) {
  const v = KBV[m]; if (!v) return;
  delete KBV[m];
  const el = kbKeyEl(m); if (el) el.classList.remove("pl");
  if (v.g && AC) { const t = AC.currentTime; try { fadeOut(v.g, t, .06); v.s.stop(t + .5); } catch (e) {} }
  if (!Object.keys(KBV).length) KB_END = performance.now() + 500;
}
const kbAllOff = () => Object.keys(KBV).forEach(m => kbNoteOff(+m));
function kbPress(m) { kbNoteOn(m); }
function kbMount() {
  const show = $("#kbShow"); if (show) { show.onclick = () => { S.set.kbOn = true; save(); renderTrn(); }; return; }
  const keys = $("#kbKeys"), map = $("#kbMap"); if (!keys) return;
  KB.x = KB.x == null ? null : KB.x; kbApply(); kbTargets(kbTg);
  $("#kbLock").onclick = () => { S.set.kbLock = !S.set.kbLock; save(); const b = $("#kbLock"); b.classList.toggle("on", S.set.kbLock); b.innerHTML = S.set.kbLock ? TICO.lock : TICO.unlock; toast(S.set.kbLock ? "Клавиатура закреплена — можно играть глиссандо" : "Клавиатура листается пальцем"); };
  const zoom = d => { const c = KB.x + keys.clientWidth / 2, old = kbW(); const k = kbLand() ? "kbwL" : "kbw"; S.set[k] = Math.max(18, Math.min(64, old + d)); save(); const box = $("#kbBox"); box.outerHTML = kbHtml(); KB.x = c / old * kbW() - $("#kbKeys").clientWidth / 2; kbMount(); };
  $("#kbMinus").onclick = () => zoom(-5); $("#kbPlus").onclick = () => zoom(5);
  $("#kbHide").onclick = () => { if (TR.phase === "pick") return; S.set.kbOn = false; save(); renderTrn(); };
  // клавиши: касание — звук; без замка — сдвиг пальцем листает; с замком — глиссандо
  let st = null;
  const keyAt = (x, y) => { const e = document.elementFromPoint(x, y); return e && e.closest && e.closest("#kbStrip [data-m]"); };
  keys.onpointerdown = e => {
    const el = keyAt(e.clientX, e.clientY); keys.setPointerCapture(e.pointerId);
    st = {x0: e.clientX, kx: KB.x, scroll: false, cur: el && +el.dataset.m};
    if (el) kbPress(+el.dataset.m);
  };
  keys.onpointermove = e => {
    if (!st) return;
    if (!S.set.kbLock) {
      if (!st.scroll && Math.abs(e.clientX - st.x0) > 10) { st.scroll = true; kbAllOff(); }
      if (st.scroll) { KB.x = st.kx - (e.clientX - st.x0); kbApply(); }
    } else {
      const el = keyAt(e.clientX, e.clientY), m = el && +el.dataset.m;
      if (m && m !== st.cur) { if (st.cur) kbNoteOff(st.cur); st.cur = m; kbPress(m); }
    }
  };
  // «От клавиши»: выбор — когда палец отпущен и клавиатуру не листали
  keys.onpointerup = () => { const s = st; st = null; kbAllOff(); if (s && !s.scroll && s.cur && TR.phase === "pick") trKeyPick(s.cur); };
  keys.onpointercancel = () => { st = null; kbAllOff(); };
  // долгое нажатие: Android вибрирует и открывает меню — гасим, клавиша просто звучит
  keys.addEventListener("touchstart", e => { if (e.cancelable) e.preventDefault(); }, {passive: false});
  keys.oncontextmenu = e => e.preventDefault();
  const mapGo = e => { const r = map.getBoundingClientRect(), W = KWH.length * kbW(); KB.x = (e.clientX - r.left) / r.width * W - keys.clientWidth / 2; kbApply(); };
  map.onpointerdown = e => { map.setPointerCapture(e.pointerId); mapGo(e); map.onpointermove = mapGo; };
  map.onpointerup = map.onpointercancel = () => { map.onpointermove = null; };
}
addEventListener("resize", () => { if (tab === "trn" && TR.view === "ex" && $("#kbBox")) { const b = $("#kbBox"); b.outerHTML = kbHtml(); kbMount(); } });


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
    return `<div class="log"><span class="tm">${hhmm(r.ts)}</span><div><b><i class="${r.ok / r.n >= .9 ? "g" : r.ok / r.n >= .6 ? "y" : "r"}"></i>${esc(r.lbl || (r.lv <= 6 ? "Уровень " + r.lv + " · " + TLVN[r.lv] : "Все интервалы"))}</b>
      <p>${r.ok} из ${r.n} верно (${Math.round(r.ok / r.n * 100)}%)${r.t1 ? " · " + Math.max(1, Math.round((r.t1 - r.ts) / 60000)) + " мин" : ""}${errs ? " · ошибки: " + esc(errs) : ""}</p></div></div>`;
  }).join("");
}

/* ---------- Вход и выход ---------- */
function trEnter() {
  pianoPreload([trRange()[0], (trRange()[0] + trRange()[1]) / 2, trRange()[1]]);
  if (TR.view === "ex" && !TR.task) TR.task = trNewTask();
}
/* ---------- Тренажёр и таймер занятия ---------- */
// «Начать» в любом упражнении и режиме запускает таймер занятия; минуты идут на это упражнение
function trSesStart() {
  const e = trEx(), t = T();
  if (e && S.cur.ex !== e.id) switchTo(e.id, stagesOf(e)[0]);
  if (t.ph === "idle") startWork();
  else if (t.ph === "work" && t.paused) togglePause();
}
const trSesOn = () => T().ph !== "idle";
const trClkTxt = () => T().ph === "over" ? "время вышло" : mmss(remain()) + (T().paused ? " · пауза" : "");
// «Завершить»: стоп микрофона и рояля, время занятия записывается в журнал
function trFinish() { const run = TR.run; micStop(); pianoStop(); kbAllOff(); TR.phase = "idle"; TR.run = null; renderTrn(); finishWork(); trSummary(run); }
// Итог упражнения: процент, верно / ошибок / точность, на чём чаще ошибались
function trSummary(run) {
  if (!run || !run.n) return;
  const pc = Math.round(run.ok / run.n * 100), acc = run.cn ? "±" + Math.round(run.cs / run.cn) + "¢" : "—";
  const top = Object.entries(run.err || {}).sort((a, b) => b[1] - a[1]).slice(0, 3);
  openSheet(`<div class="tsum"><div class="cap0">Упражнение завершено · ${esc(run.lbl || "")}</div>
    <div class="pc">${pc}%</div><div class="pl">верных ответов</div>
    <div class="g3"><div><b class="aq">${run.ok}</b><span>верно</span></div><div><b class="co">${run.n - run.ok}</b><span>ошибок</span></div><div><b>${acc}</b><span>точность</span></div></div>
    ${top.length ? `<p class="er">Чаще ошибались: <b>${top.map(([k, v]) => esc(k) + " · " + v).join(", ")}</b></p>` : `<p class="er">Без ошибок</p>`}
    <button class="sbtn" id="smOk">Готово</button></div>`, sh => sh.querySelector("#smOk").onclick = closeSheet);
}
setInterval(() => { const el = document.getElementById("trClk"); if (el) { const x = trClkTxt(); if (el.textContent !== x) el.textContent = x; el.classList.toggle("over", T().ph === "over"); } }, 500);
function trLeave() {
  micStop(); pianoStop(); kbAllOff(); if (["listen", "res", "quiz", "pick"].includes(TR.phase)) { TR.phase = "idle"; if (!TR.task) TR.task = trNewTask(); }
  TR.run = null; $("#app").classList.remove("trnx");
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "visible" && MIC.on) { trLeave(); if (tab === "trn") renderTrn(); } });

/* ---------- Стили ---------- */
document.head.insertAdjacentHTML("beforeend", `<style>
.fl{font-family:"Segoe UI Symbol","Noto Music","Noto Sans Symbols 2",serif;font-size:.8em;margin-left:1px}
/* шапка */
.thd{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:32px}
.tbk{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--mut);min-width:0;text-align:left}
.tbk span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tright{display:flex;gap:8px;flex:none}
.thow{display:flex;align-items:center;gap:6px;height:30px;padding:0 12px 0 8px;border-radius:15px;border:1px solid var(--line2);font-size:11.5px;font-weight:700;color:var(--txt2);flex:none}
.thow i{width:17px;height:17px;border-radius:50%;border:1.4px solid var(--acc);color:var(--acc);font:800 10.5px/14px var(--sans);text-align:center;font-style:normal}
.thow.sm{padding:0 6px;width:30px;justify-content:center}
.tmode{height:30px;padding:0 12px;border-radius:15px;background:var(--accG);border:1px solid var(--acc);font-size:11.5px;font-weight:700;color:var(--acc);white-space:nowrap}
/* выбор */
.tch{font:600 34px/1.05 var(--serif);text-align:center;margin-top:16px}
.tcont{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin-top:20px;border-radius:20px;padding:14px 14px 14px 16px;background:var(--nextBg);border:1px solid var(--line2)}
.tcont .nn{display:block;font:600 21px/1.15 var(--serif);margin-top:3px;font-variant-numeric:lining-nums}
.tcont .pb{width:46px;height:46px;border-radius:50%;background:var(--pri);color:var(--priTxt);display:grid;place-items:center;flex:none;margin-left:auto}
.tcont .ar{margin-left:auto;color:var(--mut);font-size:22px}
.tcont.tcur{background:var(--surf);margin-top:12px}.tcont.tcur .nn{font-size:18px}
.ttiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.ttile{border-radius:20px;background:var(--surf);border:1px solid var(--line2);padding:16px 14px 16px;min-height:128px;display:flex;flex-direction:column;align-items:flex-start;position:relative;overflow:hidden;text-align:left}
.ttile .sy{font:500 40px/1 var(--serif);color:var(--acc);font-variant-numeric:lining-nums}
.ttile .sy sup,.ttile .sy sub{font-size:.45em}
.ttile b{margin-top:auto;font-size:14px;font-weight:700;padding-top:12px}
.ttile s{text-decoration:none;font-size:11px;color:var(--mut);margin-top:3px}
.ttile .bar{position:absolute;left:14px;right:14px;bottom:0;height:3px;border-radius:2px;background:var(--line2)}.ttile .bar i{display:block;height:100%;background:var(--acc);border-radius:2px}
.ttile.cur{border-color:var(--acc);box-shadow:0 0 0 1px var(--accG)}
.texl{margin-top:10px}
.texl .it{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 2px;border-top:1px solid var(--line)}
.texl .it:last-child{border-bottom:1px solid var(--line)}
.texl .n{font:600 20px var(--serif);color:var(--acc);width:36px;flex:none;font-variant-numeric:lining-nums}
.texl .t{flex:1;min-width:0}.texl .t b{display:block;font-size:14px;font-weight:600}.texl .t s{display:block;text-decoration:none;font-size:11px;color:var(--mut);margin-top:2px}
.texl i{font-style:normal;color:var(--sg);font-weight:800}.texl .ar{color:var(--mut);font-size:18px}
.thowl{list-style:none;counter-reset:s;margin-top:10px}
.thowl li{counter-increment:s;display:flex;gap:12px;padding:9px 0;border-top:1px solid var(--line);font-size:13px;line-height:1.45;color:var(--txt2)}
.thowl li::before{content:counter(s);flex:none;width:24px;height:24px;border-radius:50%;border:1px solid var(--acc);color:var(--acc);font:700 11px/22px var(--sans);text-align:center}
.thowl b{color:var(--txt)}
.tmrow{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;padding:12px 0;border-top:1px solid var(--line)}
.tmrow .ico{width:36px;height:36px;border-radius:50%;border:1px solid var(--line2);display:grid;place-items:center;flex:none;font:700 14px var(--sans);color:var(--acc)}
.tmrow.on .ico{background:var(--accG);border-color:var(--acc)}
.tmrow .t{flex:1}.tmrow b{display:block;font-size:14.5px}.tmrow small{display:block;font-size:12px;color:var(--mut);margin-top:2px;line-height:1.35}
.tmrow .ck{color:var(--acc);font-weight:800;margin-left:auto}
.flow{display:flex;gap:4px;margin-top:7px;flex-wrap:wrap;align-items:center}
.flow span{font:700 10px var(--sans);padding:3px 8px;border-radius:9px;border:1px solid var(--line2);color:var(--txt2)}
.flow span.fp{border-color:var(--acc);color:var(--acc)}.flow span.fv{border-color:var(--aq);color:var(--aq)}.flow span.fm{border-style:dashed;color:var(--mut)}
.flow em{font-style:normal;color:var(--mut);font-size:11px}
/* упражнение */
#v-trn.tex{display:flex;flex-direction:column;padding-bottom:0}
#v-trn.tex[hidden]{display:none}
.tup{flex:1 0 auto}
.tup .tkn,.tup .tside{display:inline-flex;vertical-align:middle}
.tup .tkn{margin-top:10px}
/* правая колонка: нота — на уровне центра крутилки, подпись и нижняя строка — на равном расстоянии (12 px) */
.tup .tside{width:calc(100% - min(176px,46vw) - 8px);flex-direction:column;align-items:center;text-align:center;gap:12px;margin-top:10px;min-width:0;position:relative}
.tknw{width:min(176px,46vw);cursor:pointer;-webkit-tap-highlight-color:transparent}
.tknw .sc span{position:absolute;font-size:10px;color:var(--acc);opacity:.55;transform:translate(-50%,-50%);font-variant-numeric:tabular-nums}
.tknw .kcap{transition:transform .09s linear}
.tknw .kmic{position:absolute;inset:0;display:none;place-items:center;z-index:1}
.tknw .kmic .ic{width:26px;height:26px;stroke:var(--mark);stroke-width:1.7}
.tknw.idle .kmic{display:grid}.tknw.idle .kcap i{display:none}
#trArc.in,#trArc.ok{stroke:var(--acc)}#trArc.near{stroke:var(--acc);opacity:.6}#trArc.bad,#trArc.no{stroke:var(--co)}#trArc.prev{stroke:var(--mut)}
.tknw.in .kcap{box-shadow:0 0 0 3px var(--accG),0 0 26px var(--acc),inset 0 2px 2px rgba(255,255,255,.6)}
.tknw.ok .kcap{box-shadow:0 0 0 3px color-mix(in srgb,var(--aq) 45%,transparent),0 0 26px var(--aq),inset 0 2px 2px rgba(255,255,255,.6)}
.tknw.no .kcap,.tknw.bad .kcap{box-shadow:0 0 0 3px color-mix(in srgb,var(--co) 40%,transparent),0 6px 12px var(--knSh)}
.tside .cap0{font-size:10.5px;letter-spacing:.16em;padding-left:.16em;line-height:14px;min-height:14px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.tside .cap0.bot{color:var(--mut)}.tside .cap0 b{font-weight:800}
.tside .cap0.ok,.tside .cap0.bot.ok{color:var(--aq)}.tside .cap0.ok~.big{color:var(--aq)}.tside .cap0.no,.tside .cap0.bot.lo{color:var(--co)}.tside .cap0.no~.big{color:var(--co)}
.tside .big{font:500 min(60px,16vw)/1 var(--serif);height:min(52px,14vw);display:flex;align-items:center;justify-content:center;font-variant-numeric:lining-nums;max-width:100%;white-space:nowrap}
.tside .big.sm{font-size:min(34px,9vw)}.tside .bi{display:inline-block;line-height:1}
.tside .big sub,.tside .big sup{font-size:.4em}
.tside .md{font-size:16px;font-weight:700;font-variant-numeric:tabular-nums;min-height:20px}
.tside .md.ok{color:var(--aq)}.tside .md.lo{color:var(--co)}
.tside .tr{font-size:11.5px;font-weight:700;color:var(--acc);margin-top:4px;line-height:1.3}
.tside .tr b{font-variant-numeric:tabular-nums}
.tside .hold{position:absolute;left:50%;bottom:-12px;margin-left:-40px;width:80px;height:2px;border-radius:2px;background:var(--line2);overflow:hidden}.tside .hold.off{visibility:hidden}.tside .hold i{display:block;height:100%;width:0;background:var(--acc)}
.tgr .gh{display:flex;justify-content:space-between;align-items:flex-end;padding:0 2px 6px;margin-top:12px}
.tgr .gv{font:300 22px var(--sans);line-height:1;font-variant-numeric:tabular-nums}.tgr .gv small{font-size:11px;color:var(--mut);margin-left:3px}
.tgraph{height:96px}
.tgraph .lb{position:absolute;left:8px;font-size:9.5px;font-weight:700;color:var(--mut);transform:translateY(-120%)}
.tgraph .gdot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--txt);box-shadow:0 0 0 3px var(--accG);opacity:0}
.tsteps{grid-template-columns:repeat(3,1fr)}
.tsteps span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 2px}
.tsteps .td{color:var(--acc);font-weight:800}.tsteps .dn{color:var(--aq)}.tsteps .no{color:var(--co);font-weight:800}
.tsub{font-size:15px;color:var(--txt2);text-align:center;margin-top:10px;line-height:1.35}.tsub b{color:var(--txt);font-weight:700}
.tgraph{transition:box-shadow .5s}.tgraph.hit{box-shadow:0 0 0 2px var(--aq),0 0 18px var(--aqG);transition:none}
.tgraph .lb.got{color:var(--aq);font-weight:700}
.tsum{text-align:center}.tsum .cap0{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.tsum .pc{font:600 72px/1 var(--serif);color:var(--aq);margin-top:14px}.tsum .pl{font-size:13px;color:var(--mut)}
.tsum .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}
.tsum .g3 div{border:1px solid var(--line2);border-radius:14px;padding:10px 4px;background:var(--surf)}
.tsum .g3 b{display:block;font:600 30px/1.1 var(--serif)}.tsum .g3 span{font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.tsum b.aq{color:var(--aq)}.tsum b.co{color:var(--co)}
.tsum .er{font-size:13px;color:var(--mut);margin:16px 0 14px}.tsum .er b{color:var(--co)}
.tmsg2{font-size:12px;color:var(--mut);text-align:center;min-height:16px;margin-top:4px;line-height:1.35}.tmsg2 b{font-size:13px}.tmsg2 small{font-size:11px}
.tmsg2 .co{color:var(--co)}.tmsg2 .aq{color:var(--aq)}
.tquiz{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}
.tquiz .tag{font-size:14px;padding:11px 16px}
.tquiz.ph{visibility:hidden}
.tquiz.many{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.tquiz.many .tag,#v-trn.hq .tquiz.many .tag{padding:9px 0;font-size:13.5px;text-align:center;min-width:0}
/* задание с вопросом: всё чуть компактнее, чтобы варианты ответа поместились над клавиатурой */
#v-trn.hq .tknw{width:min(150px,40vw)}#v-trn.hq .tup .tside{width:calc(100% - min(150px,40vw) - 8px)}
#v-trn.hq .tup .tkn,#v-trn.hq .tup .tside{margin-top:6px}
#v-trn.hq .tgr .gh{margin-top:6px}#v-trn.hq .tgraph{height:80px}
#v-trn.hq .tquiz{margin-top:8px}#v-trn.hq .tquiz .tag{padding:9px 15px}#v-trn.hq .tsub{margin-top:6px}#v-trn.hq .tact{margin-top:6px}
.tact{margin-top:10px;gap:8px;flex-wrap:nowrap}
.tact .tb{flex:1 1 0;min-width:0;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--surf);border:1px solid var(--line2);color:var(--txt2)}
.tact .tb .ic{stroke:var(--txt2)}
.tact .tb.on{border-color:var(--acc);background:var(--accG)}.tact .tb.on .ic{stroke:var(--acc)}
.tact .tb.pri{background:var(--pri);border-color:transparent;color:var(--priTxt);box-shadow:0 6px 16px var(--priSh)}.tact .tb.pri .ic{stroke:currentColor}
.tact .sq{width:50px;height:50px}
.tact .go{min-width:0;white-space:nowrap;padding:0 14px}
.tact .go.tfin{order:9;flex:1 0 100%;height:40px;font-size:12.5px;letter-spacing:.04em;text-transform:none;font-weight:600;color:var(--txt2)}
.tclk{height:30px;padding:0 11px;border-radius:15px;border:1px solid var(--line2);font-size:12px;font-weight:700;color:var(--txt2);white-space:nowrap;font-variant-numeric:tabular-nums}
.tclk.over{border-color:var(--acc);color:var(--acc)}
.tact .go{height:50px}
.go.ghost{background:none;color:var(--txt);border:1px solid var(--line2);box-shadow:none}
.go.ghost:disabled{opacity:.6}
/* клавиатура */
.tkbd{position:sticky;bottom:0;margin:12px -18px 0;background:var(--kbBg,var(--surf));border-top:1px solid var(--line);padding-top:7px;z-index:3}
:root{--kbBg:#0A1619;--wk:#E9E4D8;--wkS:#B9B2A2;--bk:#10191B}
:root[data-theme="light"]{--kbBg:#EFE8D9;--wk:#FFFDF7;--wkS:#D8CDB6;--bk:#183139}
.kbar{display:flex;align-items:center;gap:7px;padding:0 10px 7px}
.kzm,.klk{width:26px;height:26px;border-radius:50%;border:1px solid var(--line2);color:var(--acc);font:700 14px/1 var(--sans);display:grid;place-items:center;flex:none}
.klk svg{width:12px;height:12px;stroke:var(--mut);fill:none;stroke-width:1.8}.klk.on{background:var(--accG);border-color:var(--acc)}.klk.on svg{stroke:var(--acc)}
.kmap{flex:1;height:18px;position:relative;border-radius:3px;overflow:hidden;background:repeating-linear-gradient(90deg,var(--wk) 0 calc(100%/52 - 1px),var(--wkS) calc(100%/52 - 1px) calc(100%/52));opacity:.85;touch-action:none}
.kmap i{position:absolute;top:0;height:58%;background:var(--bk)}
.kmr{position:absolute;bottom:0;height:3px;background:var(--aq)}
.kwin{position:absolute;top:0;bottom:0;border:2px solid var(--acc);border-radius:4px;box-shadow:0 0 8px var(--accG)}
.kkeys{position:relative;height:118px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.kstrip{position:absolute;top:0;bottom:0;left:0;will-change:transform}
.kstrip i{position:absolute;top:0;display:block}
.kstrip .kw{bottom:0;background:linear-gradient(90deg,rgba(0,0,0,.06),transparent 18%,transparent 82%,rgba(0,0,0,.08)),linear-gradient(var(--wk) 85%,#d6d0c2);border-right:1px solid var(--wkS);border-radius:0 0 5px 5px}
.kstrip .kw b{position:absolute;bottom:6px;left:0;right:0;text-align:center;font-size:9px;font-weight:700;color:#6f6a5e}
.kstrip .kb{height:62%;background:linear-gradient(90deg,#000,var(--bk) 25%,#2a3336 50%,var(--bk) 75%,#000);border-radius:0 0 4px 4px;box-shadow:inset 0 -5px 0 rgba(255,255,255,.1),2px 4px 6px rgba(0,0,0,.35);z-index:2}
.kstrip .kw.pl{background:linear-gradient(#F1D9AE,var(--acc))}.kstrip .kb.pl{background:linear-gradient(#8C6C3E,var(--acc))}
.kstrip .kw.tg{box-shadow:inset 0 -6px 0 var(--aq)}.kstrip .kb.tg{box-shadow:inset 0 -6px 0 var(--aq)}
.krng{position:absolute;bottom:0;height:3px;background:var(--aq);opacity:.6;z-index:3}
.kdot{position:absolute;bottom:26px;width:13px;height:13px;margin-left:-6.5px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 3px var(--accG),0 0 10px var(--acc);z-index:4;opacity:0;pointer-events:none;transition:left .06s linear}
.kdot.blk{bottom:56%}
.khandle{position:sticky;bottom:0;margin:12px -18px 0;display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 0 12px;background:var(--bg);border-top:1px solid var(--line);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--txt2);z-index:3}
.khandle .ic{width:20px;height:20px;stroke:var(--acc)}
/* альбомный режим: сверху диск, нота, линия, кнопки; снизу крупная клавиатура */
@media (orientation: landscape) and (max-height: 560px){
  #app.trnx{max-width:none}
  #app.trnx .top,#app.trnx .nav{display:none}
  #app.trnx #v-trn{padding:8px 18px 0}
  #app.trnx .tup{display:grid;grid-template-columns:auto minmax(100px,140px) 1fr auto;align-items:center;gap:6px 16px}
  #app.trnx .tup .tkn,#app.trnx .tup .tside{margin-top:4px;width:auto}
  #app.trnx .tside{align-items:flex-start;text-align:left}#app.trnx .tside .big{justify-content:flex-start}#app.trnx .tside .hold{left:0;margin-left:0}
  #app.trnx .tside .big{font-size:44px}
  #app.trnx .tknw{width:min(140px,34vh)}
  #app.trnx .tgr .gh{margin-top:0}
  #app.trnx .tgraph{height:min(84px,20vh)}
  #app.trnx .tsub,#app.trnx .tmsg2{display:none}
  #app.trnx .tact{display:grid;grid-template-columns:42px 42px;margin:0;gap:7px;justify-items:center}
  #app.trnx .tact .sq,#app.trnx .tact .tb{width:42px;height:42px;flex:none}
  #app.trnx .tact .go{grid-column:span 2;width:100%;min-width:91px;height:42px;font-size:10.5px;letter-spacing:.04em;gap:5px;padding:0 8px}
  #app.trnx .kkeys{height:max(130px,calc(100dvh - 250px))}
  #app.trnx .tkbd{margin-top:8px}
}
</style>`);
