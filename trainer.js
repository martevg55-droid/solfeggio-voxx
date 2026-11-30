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

/* ---------- Состояние тренажёра ----------
   Задание — последовательность звуков, которые надо спеть по порядку (интервал — один звук от стартового).
   task = {big, l1, l2, ask, prompt:[[midi, сек]], pdur, seq:[{m, n, lbl}], anchor:{m, n}|null, verify:[[midi, сек]], quiz:[{q, opts, a}], key, int:{code, d}} */
const TR = {sel: {k: "cur"}, task: null, last: null, phase: "idle", res: null, streak: 0, n: 0, ok: 0, run: null, ign: null, t0: 0, offered: false, msg: "",
  pos: 0, gap: false, qi: 0, clean0: 0, k94: null};
const pcEq = (a, b) => ((Math.round(a) - Math.round(b)) % 12 + 12) % 12 === 0;
function trEx() { const s = TR.sel; return s.k === "ex" ? ex(s.id) : s.k === "cur" ? ex(S.cur.ex) : null; }
function trGen() { const e = trEx(); return e && TGEN[e.id] ? TGEN[e.id] : null; }
function trTimer() { const e = trEx(); return !!e && e.id === "9.5"; }
function trPool() {
  const s = TR.sel, e = trEx();
  if (s.k === "lv") return s.lv === 7 ? Object.values(TPOOL).flat() : TPOOL[s.lv];
  if (!e || e.lv > 6) return Object.values(TPOOL).flat();
  // тест или «смешение» уровня — все интервалы до этого уровня
  if (e.t || /Смешение|Все интервалы/.test(e.name)) return Object.entries(TPOOL).filter(([k]) => +k <= e.lv).flatMap(([, v]) => v);
  return TPOOL[e.lv];
}
function trTitle() {
  const s = TR.sel, e = trEx();
  if (s.k === "lv") return s.lv === 7 ? "Все интервалы" : "Уровень " + s.lv + " · " + TLVN[s.lv];
  return e.id + " " + e.name.split(" — ")[0];
}
function trIntTask() {
  const [lo, hi] = trRange(), pool = trPool();
  for (let i = 0; i < 200; i++) {
    const code = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && TR.last && TR.last.int && code === TR.last.int.code && Math.random() < .6) continue;
    const d = Math.random() < .5 ? 1 : -1, semi = TIV[code][1];
    const a = d > 0 ? lo : lo + semi, b = d > 0 ? hi - semi : hi;
    if (b < a) continue;
    const sm = a + Math.floor(Math.random() * (b - a + 1));
    let s = nMk(sm), t = nMove(s, code, d);
    [s, t] = nRespell([s, t]);
    const tm = sm + d * semi;
    return {int: {code, d}, big: code + (d > 0 ? "↑" : "↓"), l1: "от <b>" + nHtml(nFull(s)) + "</b>", l2: esc(TFULL[code] + (d > 0 ? " вверх" : " вниз")),
      ask: "Пойте " + TACCU(code) + (d > 0 ? " вверх" : " вниз"), prompt: [[sm, 0]], seq: [{m: tm, n: t, lbl: ""}], anchor: {m: sm, n: s},
      verify: [[tm, 0]], err: code + (d > 0 ? "↑" : "↓")};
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
  const pool = fixed != null ? opts.filter(m => pcEq(m, fixed)) : opts;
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
function trNewTask() { const g = trGen(); for (let i = 0; i < 30; i++) { const t = g ? g() : trIntTask(); if (t) return t; } return null; }
function trRun() {
  if (!TR.run) { TR.run = {ts: now(), ex: (trEx() || {}).id, lbl: trTitle(), lv: (trEx() || {lv: TR.sel.lv}).lv, n: 0, ok: 0, err: {}}; S.trn = S.trn || []; S.trn.push(TR.run); if (S.trn.length > 300) S.trn.splice(0, S.trn.length - 300); }
  return TR.run;
}
function trPlayTask() { pianoStop(); const k = TR.task; if (!k) return; if (k.prompt.length) pianoPlay(k.prompt, k.pdur || 1.1); else if (k.hintChord) pianoPlay(k.hintChord.map(m => [m, 0]), 1.2); }
async function trGo(same) {
  if (!same) { TR.last = TR.task; TR.task = trNewTask(); }
  if (!TR.task) { toast("Диапазон голоса слишком узкий для этого упражнения"); return; }
  TR.phase = "listen"; TR.res = null; TR.ign = null; TR.ignT = 0; TR.t0 = performance.now(); TR.msg = ""; TR.pos = 0; TR.gap = false; TR.qi = 0;
  if (!TR.clean0) TR.clean0 = now();
  MIC.hist = []; MIC.last = [];
  renderTrn();
  const ok = await micStart(trFrame);
  if (!ok) { TR.phase = "nomic"; renderTrn(); return; }
  trPlayTask();
  // пока звучит подсказка — не слушаем (аккорд и звуки после него)
  const k = TR.task, dur = k.prompt.length ? Math.max(...k.prompt.map(p => p[1])) + (k.pdur || 1.1) : 0;
  TR.ignT = performance.now() + dur * 1000;
}
const trSetMsg = (a, b) => { const el = $("#trMsg"); if (el) el.innerHTML = a + (b ? "<small>" + b + "</small>" : ""); };
function trFrame(m, t) {
  if (tab !== "trn" || TR.phase !== "listen") return;
  if (m == null) TR.gap = false;
  trDraw(m);
  if (trTimer()) { const el = $("#trTm"); if (el) el.textContent = mmss(now() - TR.clean0); }
  const st = steady(TR.ignT), hb = $("#trHold"); if (hb) hb.style.width = Math.round(st.prog * 100) + "%";
  if (st.m == null) {
    if (t - TR.t0 > 12000 && !TR.msg) { TR.msg = 1; trSetMsg("Не слышу — пойте громче или ближе к телефону", "или нажмите ▶, чтобы послушать подсказку ещё раз"); }
    return;
  }
  const k = TR.task, exp = k.seq[TR.pos], r = Math.round(st.m);
  const prev = TR.pos > 0 ? k.seq[TR.pos - 1] : k.anchor;
  // держит предыдущий (или стартовый) звук — это не ответ
  if (prev && pcEq(r, prev.m) && (!pcEq(exp.m, prev.m) || Math.abs(st.m - prev.m) < 6 && exp.m !== prev.m || TR.gap)) {
    if (TR.pos === 0 && TR.ign !== r) { TR.ign = r; trSetMsg("Это стартовый звук", "теперь — " + esc(k.ask.toLowerCase())); }
    TR.ignT = t; return;
  }
  const c = Math.round((st.m - r) * 100);
  if (pcEq(r, exp.m) && Math.abs(c) <= trTol()) {
    TR.pos++; TR.ignT = t; buzz(10);
    if (TR.pos < k.seq.length) { TR.gap = k.seq[TR.pos].m === exp.m; trChips(); trSetMsg(esc(k.ask), "дальше: " + esc(k.seq[TR.pos].lbl || nName(k.seq[TR.pos].n))); trRetrace(); return; }
    if (k.quiz) { TR.phase = "quiz"; TR.lastC = c; renderTrn(); return; }
    return trDone(true, {cents: c, mf: st.m});
  }
  trDone(false, {cents: c, mf: st.m, pcOk: pcEq(r, exp.m), exp});
}
function trQuiz(i) {
  const k = TR.task, q = k.quiz[TR.qi];
  if (i !== q.a) return trDone(false, {quiz: q, pick: i});
  TR.qi++;
  if (TR.qi < k.quiz.length) return renderTrn();
  trDone(true, {cents: TR.lastC || 0});
}
function trDone(ok, r) {
  const k = TR.task;
  r.ok = ok; r.at = performance.now();
  if (r.mf != null && !ok && !r.quiz) {
    const sm = Math.round(r.mf), base = k.anchor && TR.pos === 0 ? k.anchor : TR.pos > 0 ? k.seq[TR.pos - 1] : null;
    if (k.int) { const semi = ((k.int.d * (sm - k.anchor.m)) % 12 + 12) % 12; r.code = TBYSEMI[semi]; r.sungM = k.anchor.m + k.int.d * semi;
      r.sung = r.pcOk ? k.seq[0].n : TIV[r.code] ? nRespell([k.anchor.n, nMove(k.anchor.n, r.code, k.int.d)])[1] : nMk(sm); }
    else { const e = r.exp; r.sungM = sm + 12 * Math.round((e.m - sm) / 12); r.sung = pcEq(sm, e.m) ? e.n : nMk(r.sungM); r.base = base; }
  }
  TR.res = r; TR.phase = "res";
  const run = trRun(); run.n++; TR.n++;
  if (ok) { run.ok++; TR.ok++; TR.streak++; buzz(15); }
  else { TR.streak = 0; TR.clean0 = now(); run.err[k.err] = (run.err[k.err] || 0) + 1; buzz([40, 60, 40]); }
  save();
  renderTrn();
  // сверка: при верном — правильный вариант; при ошибке — подсказка и правильный ответ
  setTimeout(() => { if (TR.phase !== "res") return; const off = !ok && k.prompt.length ? Math.max(...k.prompt.map(p => p[1])) + 1.1 : 0;
    const list = (ok ? [] : k.prompt.map(p => [p[0], p[1]])).concat(k.verify.map(p => [p[0], p[1] + off])); pianoPlay(list, .9); }, 250);
  const goal = trTimer() ? now() - TR.clean0 >= 120000 : TR.streak === 12;
  if (ok && goal) setTimeout(trOffer, 900);
}
function trOffer() {
  const e = trEx(); if (!e) return;
  const st = stagesOf(e)[0];
  if (TR.offered || isClosed(e.id, st)) return;
  TR.offered = true;
  openSheet(`<div class="ttl" style="font-size:28px">${trTimer() ? "2 минуты без ошибки" : "12 подряд без ошибки"}</div>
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
  s += `<g id="trNd" style="opacity:0"><line x1="150" y1="66" x2="150" y2="24" stroke-width="4"/><path d="M150 0 L139.5 27 Q150 21.5 160.5 27 Z"/></g>`;
  return `<svg viewBox="0 0 300 206" aria-hidden="true">${s}</svg>`;
}
// стрелка: поворот вокруг центра (150,150); координаты стрелки заданы для угла 0 (вверх)
function trNeedle(cents, cls) {
  const g = $("#trNd"); if (!g) return;
  if (cents == null) { g.style.opacity = 0; return; }
  g.style.opacity = 1; g.setAttribute("class", cls);
  g.setAttribute("transform", `rotate(${(Math.max(-55, Math.min(55, cents)) * TK).toFixed(1)} 150 150)`);
}
function trSpan() {
  const k = TR.task, ms = k.seq.map(x => x.m).concat(k.anchor ? [k.anchor.m] : []);
  const a = Math.min(...ms), b = Math.max(...ms); return [(a + b) / 2, Math.max(2.5, (b - a) / 2 + 1.5)];
}
let trLast = 0;
// Как назвать услышанный звук: так, как он записан в задании (если совпадает), иначе — простым написанием
function trNameOf(r) {
  const k = TR.task, hit = k.seq.find(x => pcEq(x.m, r)) || (k.anchor && pcEq(k.anchor.m, r) ? k.anchor : null);
  if (hit) return hit.n;
  if (k.int) { const semi = ((k.int.d * (r - k.anchor.m)) % 12 + 12) % 12, code = TBYSEMI[semi]; if (TIV[code]) return nRespell([k.anchor.n, nMove(k.anchor.n, code, k.int.d)])[1]; }
  return nMk(r);
}
function trDraw(m) {
  const k = TR.task; if (!k) return;
  const face = $("#trFace"); if (!face) return;
  if (m == null) { trNeedle(null); $("#trNt").innerHTML = "·"; $("#trCt").textContent = ""; $("#trOc").textContent = "слушаю"; face.className = "face"; }
  else {
    const r = Math.round(m), c = Math.round((m - r) * 100), tol = trTol(), exp = k.seq[TR.pos] || k.seq[k.seq.length - 1];
    const prev = TR.pos > 0 ? k.seq[TR.pos - 1] : k.anchor;
    const pcT = pcEq(r, exp.m), pcS = !pcT && prev && pcEq(r, prev.m);
    const cls = pcT ? (Math.abs(c) <= tol ? "aq" : "ac") : pcS ? "mu" : "co";
    trNeedle(c, cls);
    $("#trNt").innerHTML = nHtml(nName(trNameOf(r))); $("#trCt").textContent = (c > 0 ? "+" : c < 0 ? "−" : "") + Math.abs(c) + " ¢";
    $("#trOc").textContent = pcS ? (TR.pos ? "спето" : "старт") : "слышу"; face.className = "face " + cls;
  }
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
  const exp = k.seq[Math.min(TR.pos, k.seq.length - 1)];
  let s = `<rect class="band" x="0" y="${y(exp.m + tol).toFixed(1)}" width="${W}" height="${(y(exp.m - tol) - y(exp.m + tol)).toFixed(1)}"/>`;
  const lines = [...new Set(k.seq.map(x => x.m).concat(k.anchor ? [k.anchor.m] : []))];
  lines.forEach(m => s += `<line class="gl" x1="30" x2="${W}" y1="${y(m).toFixed(1)}" y2="${y(m).toFixed(1)}"/>`);
  s += `<path id="trPath" class="${cls}" d="M0 0"/><circle id="trDot" class="${cls}" r="5" cx="0" cy="0" style="opacity:0"/>`;
  const lab = (x, c) => `<span class="tl ${c}" style="top:${(y(x.m) / H * 100).toFixed(1)}%">${nHtml(nName(x.n))}</span>`;
  const base = TR.pos > 0 ? k.seq[TR.pos - 1] : k.anchor;
  return `<div class="trace" id="trTrace"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${s}</svg>${lab(exp, "")}${base && base.m !== exp.m ? lab(base, "mu") : ""}</div>`;
}
function trRetrace() { const el = $("#trTrace"); if (!el) return; el.outerHTML = trTraceHtml("aq"); trLast = 0; }
function trChips() {
  const el = $("#trChips"), k = TR.task; if (!el || k.seq.length < 2) return;
  el.innerHTML = k.seq.map((x, i) => `<span class="${i < TR.pos ? "ok" : i === TR.pos && TR.phase === "listen" ? "on" : TR.phase === "res" && !TR.res.ok && i === TR.pos ? "bad" : ""}">${x.lbl ? `<b>${esc(x.lbl)}</b>` : ""}${nHtml(nName(x.n))}</span>`).join("");
}
const TICO = {
  play: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',
  piano: '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v9M12 4v16M16 4v9M8 13v7M16 13v7"/></svg>',
  skip: '<svg class="ic" viewBox="0 0 24 24"><path d="M5 5l8 7-8 7M17 5v14"/></svg>',
  mic: '<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'
};
function trKeys(base, need, sung) {   // мини-клавиатура: перед этим — латунь, спето — коралл, нужно — бирюза
  const ms = [need, sung].concat(base != null ? [base] : []);
  let a = Math.min(...ms) - 1, b = Math.max(...ms) + 1;
  const blk = m => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);
  while (blk(a)) a--; while (blk(b)) b++;
  const wh = []; for (let m = a; m <= b; m++) if (!blk(m)) wh.push(m);
  if (wh.length > 15) return "";
  const col = m => m === sung ? "co" : m === need ? "aq" : m === base ? "ac" : "";
  const w = 100 / wh.length;
  let s = wh.map((m, i) => `<i class="w ${col(m)}" style="left:${i * w}%;width:${w}%"><b>${i === 0 || m % 12 === 0 ? TRU[nMk(m).s % 7] : ""}</b></i>`).join("");
  wh.forEach((m, i) => { if (i < wh.length - 1 && blk(m + 1)) s += `<i class="b ${col(m + 1)}" style="left:${(i + 1) * w}%"></i>`; });
  return `<div class="tkb" style="max-width:${wh.length * 34}px">${s}</div>
    <div class="tleg">${base != null ? `<span><i class="ac"></i>${TR.task.int ? "старт" : "перед этим"}</span>` : ""}<span><i class="co"></i>спето</span><span><i class="aq"></i>нужно</span></div>`;
}
function renderTrn() {
  const v = $("#v-trn"); if (!v || tab !== "trn") return;
  const k = TR.task, r = TR.res, ph = TR.phase, tm = trTimer();
  const dots = Array.from({length: 12}, (_, i) => `<i class="${i < Math.min(TR.streak, 12) ? "ok" : i === TR.streak && ph === "listen" ? "on" : ""}"></i>`).join("");
  const head = `<div class="hrow"><div style="min-width:0"><div class="cap0">Тренажёр · <em>${esc(rangeText(trRange()))}</em></div>
      <button class="hl trLv" id="trLv">${esc(trTitle())} <svg class="ic" style="width:16px;height:16px;vertical-align:middle;transform:rotate(90deg)"><use href="#i-chev"/></svg></button></div>
      <button class="rb" id="trSet" aria-label="Диапазон и строгость"><svg class="ic"><use href="#i-set"/></svg></button></div>
    ${tm ? `<div class="tdots"><span class="ttm">без ошибки <b id="trTm">${mmss(TR.clean0 && ph !== "idle" ? now() - TR.clean0 : 0)}</b> / 2:00</span><b>${TR.ok} из ${TR.n}</b></div>`
      : `<div class="tdots">${dots}<b>${Math.min(TR.streak, 99)} / 12 подряд</b></div>`}`;
  if (ph === "idle" || ph === "nomic" || !k) {
    const t = T(), run = t.ph === "work" && !t.paused, g = !!trGen();
    v.innerHTML = head + `
      <div class="tintro"><div class="face big"><svg class="ic" style="width:40px;height:40px;stroke:var(--acc)"><use href="#i-mic"/></svg></div>
      <p><b>${g ? "Звучит рояль — вы поёте ступени и аккорды." : "Звучит рояль — вы поёте интервал."}</b><br>Приложение слушает и говорит, попали ли вы. Пойте в любой октаве; засчитывается звук, который простоял ровно полсекунды.${tm ? "<br>Зачёт — 2 минуты без единой ошибки." : ""}</p>
      ${ph === "nomic" ? `<p class="warn" style="margin-top:12px">Нет доступа к микрофону. Разрешите его для приложения в настройках телефона и нажмите «Начать» ещё раз.</p>` : ""}
      ${run ? "" : `<p class="sub" style="margin-top:10px">Занятие не идёт — время тренажёра не попадёт в журнал минут. <button class="tag" id="trSes">Начать занятие</button></p>`}</div>
      <div class="act"><button class="go" id="trStart">${TICO.play} Начать</button></div>`;
  } else {
    const cls = ph === "res" ? (r.ok ? "sg" : "co") : "aq";
    let face, msg, act, mid = "";
    if (ph === "listen") {
      face = `<div class="face" id="trFace"><div class="oc" id="trOc">слушаю</div><div class="nt" id="trNt">·</div><div class="ct" id="trCt"></div><div class="hold"><i id="trHold"></i></div></div>`;
      msg = `<div class="tmsg" id="trMsg">${esc(k.ask)}<small>держите каждый звук ровно — засчитаю через полсекунды</small></div>`;
      act = `<button class="sq" id="trPlay" aria-label="Подсказка ещё раз">${TICO.piano}</button><button class="go ghost" id="trSkip">${TICO.skip} Пропустить</button>`;
    } else if (ph === "quiz") {
      const q = k.quiz[TR.qi];
      face = `<div class="face sg done"><div class="oc">✓ спето</div><div class="nt" style="font-size:40px">?</div></div>`;
      msg = `<div class="tmsg">${esc(q.q)}<small>звуки спеты верно — осталось ответить</small></div>`;
      mid = `<div class="tquiz">${q.opts.map((o, i) => `<button class="tag" data-q="${i}">${esc(o)}</button>`).join("")}</div>`;
      act = `<button class="sq" id="trPlay" aria-label="Подсказка ещё раз">${TICO.piano}</button><button class="go ghost" id="trSkip">${TICO.skip} Пропустить</button>`;
    } else {
      const sc = r.cents || 0, ct = (sc > 0 ? "+" : sc < 0 ? "−" : "") + Math.abs(sc) + " ¢";
      const nt = r.quiz ? "?" : r.ok ? (k.seq.length > 1 ? "✓" : nHtml(nName(k.seq[0].n))) : nHtml(nName(r.sung));
      face = `<div class="face ${cls} done"><div class="oc">${r.ok ? "✓ верно" : "неверно"}</div><div class="nt">${nt}</div><div class="ct">${r.quiz ? "" : r.ok ? ct + (Math.abs(sc) <= 10 ? " · точно" : "") : r.pcOk ? (sc < 0 ? "ниже на " : "выше на ") + Math.abs(sc) + " ¢" : ct}</div></div>`;
      const tail = tm ? "" : " · " + TR.streak + " подряд" + (TR.streak < 12 ? ", до зачёта " + (12 - TR.streak) : " — зачёт!");
      if (r.ok) msg = `<div class="tmsg">${k.int ? esc(TFULL[k.int.code][0].toUpperCase() + TFULL[k.int.code].slice(1)) + (k.int.d > 0 ? " вверх" : " вниз") : "Всё верно"} ✓<small>♪ звучит правильный вариант для сверки${tail}</small></div>`;
      else if (r.quiz) msg = `<div class="tmsg">Ответ: <span class="aq">${esc(r.quiz.opts[r.quiz.a])}</span><small>вы выбрали «${esc(r.quiz.opts[r.pick])}» · ♪ звучит задание ещё раз</small></div>`;
      else if (r.pcOk) msg = `<div class="tmsg">Звук верный, но неточно<small>${nHtml(nName(r.exp ? r.exp.n : k.seq[0].n))} ${sc < 0 ? "занижен" : "завышен"} на ${Math.abs(sc)} ¢ (допуск ±${trTol()} ¢) · серия заново</small></div>`;
      else if (k.int) msg = `<div class="tmsg">Вы спели <span class="sv co">${esc(r.code === "прима" ? "приму" : r.code)}</span> — нужна <span class="sv aq">${esc(k.int.code)}</span><small>♪ звучат старт и правильный звук · серия начинается заново</small></div>`;
      else msg = `<div class="tmsg">Вы спели <span class="sv co">${nHtml(nName(r.sung))}</span> — нужна <span class="sv aq">${nHtml(nName(r.exp.n))}</span>${r.exp.lbl ? " (" + esc(r.exp.lbl) + ")" : ""}<small>ошибка на ${TR.pos + 1}-м звуке · ♪ звучит задание и правильный ответ</small></div>`;
      act = r.ok ? `<button class="sq" id="trPlay" aria-label="Послушать ещё раз">${TICO.piano}</button><button class="go" id="trNext">Дальше ${TICO.play}</button>`
        : `<button class="sq" id="trPlay" aria-label="Послушать правильно">${TICO.piano}</button><button class="go ghost" id="trSkip">${TICO.skip} Другое</button><button class="go" id="trAgain">Ещё раз</button>`;
      if (!r.ok && !r.pcOk && !r.quiz && r.sungM != null) {
        const need = k.int ? k.seq[0].m : r.exp.m, base = k.int ? k.anchor.m : r.base ? r.base.m + 12 * Math.round((need - r.base.m) / 12) : null;
        mid = trKeys(base, need, r.sungM);
      }
    }
    v.innerHTML = head + `
      <div class="ttask"><span class="iv${k.big.length > 5 ? " sm" : ""}">${k.big}</span><p>${k.l1}<br>${esc(k.l2)}</p><button class="play" id="trPlay2" aria-label="Подсказка">${TICO.play}</button></div>
      ${k.seq.length > 1 ? `<div class="tchips" id="trChips"></div>` : ""}
      <div class="gauge g-${cls}">${trGaugeSvg()}${face}</div>
      ${mid || trTraceHtml(cls)}
      ${msg}
      <div class="act">${act}</div>`;
    trChips();
    if (ph === "res" && !r.quiz && r.mf != null) { trPath(r.at); trNeedle(r.ok || r.pcOk ? r.cents : (r.cents < 0 ? -50 : 50), r.ok ? "sg" : "co"); }
    if (ph === "res" && r.ok) trPath(r.at);
    v.querySelectorAll("[data-q]").forEach(b => b.onclick = () => trQuiz(+b.dataset.q));
  }
  const on = (id, f) => { const b = v.querySelector(id); if (b) b.onclick = f; };
  on("#trStart", () => { unlockAudio(); TR.streak = 0; TR.offered = false; TR.clean0 = 0; TR.k94 = null; trGo(false); });
  on("#trSes", () => { startWork(); renderTrn(); toast("Занятие идёт · " + S.set.work + " мин"); });
  on("#trPlay", () => { if (TR.phase === "res") { pianoStop(); pianoPlay(TR.task.verify, .9); } else { trPlayTask(); TR.ignT = performance.now() + 1500; TR.t0 = performance.now(); } });
  on("#trPlay2", () => { trPlayTask(); if (TR.phase === "listen") { TR.ignT = performance.now() + 1500; TR.t0 = performance.now(); } });
  on("#trSkip", () => { TR.streak = 0; trGo(false); });
  on("#trNext", () => trGo(false));
  on("#trAgain", () => trGo(true));
  on("#trLv", trPickLevel);
  on("#trSet", openRange);
}
function trPickLevel() {
  const s = TR.sel, e = ex(S.cur.ex);
  const row = (attr, on, a, b) => `<button class="num pick ${on ? "on" : ""}" ${attr}><span>${esc(a)}</span><span class="pv">${esc(b)}</span></button>`;
  const exRows = [7, 8, 9].map(lv => `<div class="lbl">Уровень ${lv} · ${esc(LEVELS[lv - 1][1])}</div>` +
    EX.filter(x => x.lv === lv && TGEN[x.id] || x.id === "9.5" && lv === 9).map(x => row(`data-x="${x.id}"`, s.k === "ex" && s.id === x.id, x.id + " " + x.name.split(" — ")[0], "")).join("")).join("");
  openSheet(`<div class="ttl" style="font-size:28px">Что тренировать</div>
    ${row(`data-l="0"`, s.k === "cur", "Текущее упражнение", e.id + " " + e.name.split(" — ")[0])}
    <div class="lbl">Интервалы</div>
    ${Object.entries(TLVN).map(([n, t]) => row(`data-l="${n}"`, s.k === "lv" && s.lv === +n, "Уровень " + n + " · " + t, TPOOL[n].join(", "))).join("")}
    ${row(`data-l="7"`, s.k === "lv" && s.lv === 7, "Все интервалы вперемешку", "уровни 1–6")}
    ${exRows}`, sh => {
    const pick = sel => { TR.sel = sel; TR.streak = 0; TR.offered = false; TR.clean0 = 0; TR.k94 = null; TR.run = null; closeSheet(); if (TR.phase === "idle" || TR.phase === "nomic") renderTrn(); else trGo(false); };
    sh.querySelectorAll("[data-l]").forEach(b => b.onclick = () => pick(+b.dataset.l ? {k: "lv", lv: +b.dataset.l} : {k: "cur"}));
    sh.querySelectorAll("[data-x]").forEach(b => b.onclick = () => pick({k: "ex", id: b.dataset.x}));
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
    return `<div class="log"><span class="tm">${hhmm(r.ts)}</span><div><b><i class="${r.ok / r.n >= .9 ? "g" : r.ok / r.n >= .6 ? "y" : "r"}"></i>${esc(r.lbl || (r.lv <= 6 ? "Уровень " + r.lv + " · " + TLVN[r.lv] : "Все интервалы"))}</b>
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
#v-trn .gauge #trNd line{stroke:var(--acc);opacity:1}#v-trn .gauge #trNd path{fill:var(--acc)}
#trNd{filter:drop-shadow(0 0 5px var(--accG))}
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
.tchips{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px;justify-content:center}
.tchips span{font-size:12px;font-weight:700;padding:4px 8px;border-radius:10px;border:1px solid var(--line2);color:var(--mut);display:flex;gap:4px;align-items:baseline}
.tchips span b{font-size:9.5px;letter-spacing:.06em;opacity:.8}
.tchips span.ok{background:color-mix(in srgb,var(--sg) 20%,transparent);border-color:var(--sg);color:var(--sg)}
.tchips span.on{border-color:var(--aq);color:var(--aq);box-shadow:0 0 0 3px color-mix(in srgb,var(--aq) 14%,transparent)}
.tchips span.bad{border-color:var(--co);color:var(--co)}
.tquiz{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:18px}
.tquiz .tag{font-size:14px;padding:12px 16px}
.ttm{font-size:12px;color:var(--mut);font-weight:700}.ttm b{color:var(--acc);font-size:15px;font-variant-numeric:tabular-nums}
.ttask .iv.sm{font-size:24px;min-width:0;max-width:44%}
.num.pick.on{border-color:var(--acc)}.num.pick.on span:first-child{color:var(--acc)}
</style>`);
