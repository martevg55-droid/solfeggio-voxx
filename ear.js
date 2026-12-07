/* Сольфеджио VOXX — тренажёр «Слух»: только слушать и называть (микрофон не нужен).
   Основы: интервалы, аккорды, лад, ступени. Гармония: виды септаккордов, септаккорды в ладу,
   обороты и каденции, гармонический диктант (четырёхголосие с плавным голосоведением).
   Темы — по программе гармонии (Абызова, Алексеев); формулировки свои. */

const EAR = {sec: null, task: null, n: 0, ok: 0, run: null, ans: null, slots: null, busy: 0, timer: 0};
const EAR_LEN = 20;   // заданий в подходе
const eSub = (lo, hi) => `<span class="eix">${hi ? `<sup>${hi}</sup>` : ""}${lo ? `<sub>${lo}</sub>` : ""}</span>`;
const earSet = id => { S.set.ear = S.set.ear || {}; S.set.ear[id] = S.set.ear[id] || {}; return S.set.ear[id]; };

/* ---------- Лад, аккорды, четырёхголосие ---------- */
const ESCL = {maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 11], nat: [0, 2, 3, 5, 7, 8, 10], mel: [0, 2, 3, 5, 7, 9, 11]};
const eDeg = (sc, i) => ESCL[sc][((i % 7) + 7) % 7] + 12 * Math.floor(i / 7);
// аккорд в ладу: ступень, шаги (терции от основного), какой звук в басу, какой удвоить
const EH = {
  "T": {r: 0, t: [0, 2, 4], b: 0, d: 0, lb: "T"},
  "T₆": {r: 0, t: [0, 2, 4], b: 1, d: 0, lb: "T" + eSub("6")},
  "S": {r: 3, t: [0, 2, 4], b: 0, d: 0, lb: "S"},
  "S₆": {r: 3, t: [0, 2, 4], b: 1, d: 0, lb: "S" + eSub("6")},
  "II₆": {r: 1, t: [0, 2, 4], b: 1, d: 1, lb: "II" + eSub("6")},
  "VI": {r: 5, t: [0, 2, 4], b: 0, d: 1, lb: "VI"},
  "K₆⁴": {r: 0, t: [0, 2, 4], b: 2, d: 2, lb: "K" + eSub("6", "4")},
  "D": {r: 4, t: [0, 2, 4], b: 0, d: 0, lb: "D"},
  "D₆": {r: 4, t: [0, 2, 4], b: 1, d: 0, lb: "D" + eSub("6")},
  "D₇": {r: 4, t: [0, 2, 4, 6], b: 0, lb: "D" + eSub("7")},
  "D₆₅": {r: 4, t: [0, 2, 4, 6], b: 1, lb: "D" + eSub("5", "6")},
  "D₄₃": {r: 4, t: [0, 2, 4, 6], b: 2, lb: "D" + eSub("3", "4")},
  "D₂": {r: 4, t: [0, 2, 4, 6], b: 3, lb: "D" + eSub("2")},
  "II₇": {r: 1, t: [0, 2, 4, 6], b: 0, lb: "II" + eSub("7")},
  "II₆₅": {r: 1, t: [0, 2, 4, 6], b: 1, lb: "II" + eSub("5", "6")},
  "II₄₃": {r: 1, t: [0, 2, 4, 6], b: 2, lb: "II" + eSub("3", "4")},
  "II₂": {r: 1, t: [0, 2, 4, 6], b: 3, lb: "II" + eSub("2")},
  "IV₇": {r: 3, t: [0, 2, 4, 6], b: 0, lb: "IV" + eSub("7")},
  "VII₇": {r: 6, t: [0, 2, 4, 6], b: 0, lb: "VII" + eSub("7")}
};
// звуки аккорда (полутоны от тоники): бас и верхние голоса (с удвоением)
function eChordPcs(sc, name) {
  const c = EH[name], ps = c.t.map(s => eDeg(sc, c.r + s));
  const bass = ps[c.b], up = ps.filter((_, i) => i !== c.b);
  if (c.t.length === 3) up.push(ps[c.d]);
  return {bass, up};
}
const ePar = (a1, b1, a2, b2) => { const i1 = ((b1 - a1) % 12 + 12) % 12, i2 = ((b2 - a2) % 12 + 12) % 12; return (i1 === 0 || i1 === 7) && i1 === i2 && a1 !== a2 && b1 !== b2; };
// расположение верхних голосов (тенор, альт, сопрано) — ближайшее к прошлому аккорду, без параллельных квинт и октав
function eVoice(tonic, sc, name, prev) {
  const {bass, up} = eChordPcs(sc, name);
  let B = tonic + bass; while (B < 41) B += 12; while (B > 55) B -= 12;
  if (prev) { const alt = [B - 12, B, B + 12].filter(x => x >= 38 && x <= 57); B = alt.reduce((a, b) => Math.abs(b - prev[0]) < Math.abs(a - prev[0]) ? b : a); }
  const oct = pc => { const r = []; for (let m = 50; m <= 79; m++) if (((m - tonic - pc) % 12 + 12) % 12 === 0) r.push(m); return r; };
  const perms = up.length === 3 ? [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]] : [[0, 1, 2]];
  let best = null, bc = 1e9;
  for (const p of perms) for (const t of oct(up[p[0]])) for (const a of oct(up[p[1]])) for (const s of oct(up[p[2]])) {
    if (!(t > B && t < a && a < s) || a - t > 12 || s - a > 12 || s < 62 || s > 79 || t < 50 || t > 67) continue;
    const v = [B, t, a, s];
    let c = 0;
    if (prev) {
      c += Math.abs(t - prev[1]) + Math.abs(a - prev[2]) + Math.abs(s - prev[3]) * 1.2;
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (ePar(prev[i], prev[j], v[i], v[j])) c += 40;
    } else c += Math.abs(s - 72) + (s - t) * .3;
    if (c < bc) { bc = c; best = v; }
  }
  return best || [B, tonic + up[0] + 60, tonic + up[1] + 60, tonic + up[2] + 72];
}
function eProg(names, sc, tonic) { const out = []; let prev = null; for (const n of names) { prev = eVoice(tonic, sc, n, prev); out.push(prev); } return out; }
const ePlayChords = (cs, gap = 1.15, dur = 1.05) => pianoPlay(cs.flatMap((c, i) => c.map(m => [m, i * gap])), dur, true);
const eTonic = () => 48 + Math.floor(Math.random() * 12) - 5;   // от соль большой до фа малой (бас)

/* ---------- Разделы ---------- */
const EIV = ["2м", "2б", "3м", "3б", "ч4", "тр", "ч5", "6м", "6б", "7м", "7б", "ч8"];
const ECH = [["Б53", "Б" + eSub("3", "5"), [0, 4, 7]], ["М53", "М" + eSub("3", "5"), [0, 3, 7]], ["Ув53", "Ув" + eSub("3", "5"), [0, 4, 8]], ["Ум53", "Ум" + eSub("3", "5"), [0, 3, 6]],
  ["Б6", "Б" + eSub("6"), [0, 3, 8]], ["Б64", "Б" + eSub("4", "6"), [0, 5, 9]], ["М6", "М" + eSub("6"), [0, 4, 9]], ["М64", "М" + eSub("4", "6"), [0, 5, 8]]];
const ELAD = [["maj", "мажор"], ["nat", "минор натуральный"], ["min", "минор гармонический"], ["mel", "минор мелодический"]];
const ESEPT = [["bmaj", "Б. маж.", [0, 4, 7, 11]], ["mmaj", "М. маж.", [0, 4, 7, 10]], ["mmin", "М. мин.", [0, 3, 7, 10]], ["mum", "М. ум.", [0, 3, 6, 10]], ["um", "Ум.", [0, 3, 6, 9]], ["bmin", "Б. мин.", [0, 3, 7, 11]]];
const ESL = ["D₇", "D₆₅", "D₄₃", "D₂", "II₇", "II₆₅", "II₄₃", "II₂", "IV₇", "VII₇"];
const ECAD = [
  ["auth", "Автентический", "T–D–T", ["T", "D", "T"]],
  ["plag", "Плагальный", "T–S–T", ["T", "S", "T"]],
  ["full", "Полный", "T–S–D–T", ["T", "S", "D", "T"]],
  ["half", "Половинный", "T–S–D", ["T", "S", "D"]],
  ["k64", "С K₆⁴", "T–S–K₆⁴–D–T", ["T", "S", "K₆⁴", "D", "T"]],
  ["dec", "Прерванный", "T–S–D–VI", ["T", "S", "D", "VI"]],
  ["ii6", "С II₆ и D₇", "T–II₆–D₇–T", ["T", "II₆", "D₇", "T"]]
];
const EDIK = ["T", "T₆", "S", "II₆", "VI", "K₆⁴", "D", "D₇", "D₆₅"];
const EDNEXT = {"T": ["S", "II₆", "VI", "D", "D₇", "D₆₅", "T₆", "S"], "T₆": ["S", "II₆", "D", "D₆₅"], "S": ["D", "D₇", "K₆⁴", "T", "II₆"], "II₆": ["D", "D₇", "K₆⁴"],
  "VI": ["S", "II₆"], "K₆⁴": ["D", "D₇"], "D": ["T", "VI", "D₇", "T₆"], "D₇": ["T", "VI"], "D₆₅": ["T"]};
const lbH = n => (EH[n] || {}).lb || esc(n);

const ESEC = [
  {id: "iv", grp: 0, t: "Интервалы", s: "вместе, вверх, вниз", sy: "ч5", sing: true,
    items: EIV.map(c => [c, c]), def: ["3м", "3б", "ч4", "ч5"],
    opts: [["dir", "Как звучит", [["h", "вместе"], ["u", "снизу вверх"], ["d", "сверху вниз"]], ["u"], true],
      ["ans", "Ответ", [["name", "только название"], ["sing", "название и спеть"]], ["name"], false]],
    gen(o) {
      const c = rnd(o.items), dir = rnd(o.dir), a = 52 + Math.floor(Math.random() * (72 - 12 - 52));
      // от того же нижнего звука — так любой вариант можно сравнить с заданием
      const mk = c => () => { const semi = TIV[c][1]; pianoPlay(dir === "h" ? [[a, 0], [a + semi, 0]] : dir === "u" ? [[a, 0], [a + semi, .85]] : [[a + semi, 0], [a, .85]], 1.1, true); };
      return {a: c, play: mk(c), hear: id => mk(id)()};
    }},
  {id: "ch", grp: 0, t: "Аккорды", s: "трезвучия и обращения", sy: "Б" + eSub("3", "5"),
    items: ECH.map(c => [c[0], c[1]]), def: ["Б53", "М53"],
    opts: [["dir", "Как звучит", [["h", "вместе"], ["u", "снизу вверх"], ["d", "сверху вниз"]], ["h"], true]],
    gen(o) {
      const id = rnd(o.items), b = 50 + Math.floor(Math.random() * 14), dir = rnd(o.dir);
      const mk = id => () => { const ms = ECH.find(c => c[0] === id)[2].map(x => b + x); pianoPlay(dir === "h" ? ms.map(m => [m, 0]) : (dir === "u" ? ms : ms.slice().reverse()).map((m, i) => [m, i * .55]), dir === "h" ? 1.4 : 1, true); };
      return {a: id, play: mk(id), hear: x => mk(x)()};
    }},
  {id: "lad", grp: 0, t: "Лад", s: "мажор и виды минора", sy: "♮",
    items: ELAD, def: ["maj", "nat"],
    opts: [["dir", "Как звучит", [["u", "гамма вверх"], ["d", "гамма вниз"]], ["u"], true]],
    gen(o) {
      const sc = rnd(o.items), t = 55 + Math.floor(Math.random() * 7), dir = rnd(o.dir);
      // мелодический минор: вверх — повышенные VI и VII, вниз — натуральный; чтобы различать, звучит всегда вверх
      const mk = sc => () => { const ms = ESCL[sc].map(x => t + x).concat([t + 12]), seq = dir === "d" && sc !== "mel" ? ms.slice().reverse() : ms; pianoPlay(seq.map((m, i) => [m, i * .42]), .55, true); };
      return {a: sc, play: mk(sc), hear: x => mk(x)()};
    }},
  {id: "st", grp: 0, t: "Ступени", s: "после оборота в ладу", sy: "I–V",
    items: ROM.map(r => [r, r]), def: ["I", "III", "V"],
    opts: [["lad", "Лад", [["maj", "мажор"], ["min", "минор"]], ["maj"], true]],
    gen(o) {
      const sc = rnd(o.lad), tn = eTonic(), d = ROM.indexOf(rnd(o.items));
      const cs = eProg(["T", "S", "D", "T"], sc, tn), mOf = d => { const m0 = tn + 12 + eDeg(sc, d); return m0 < 57 ? m0 + 12 : m0; };
      // сравнение: тоника и выбранная ступень
      return {a: ROM[d], play: () => { ePlayChords(cs, .8, .75); pianoPlay([[mOf(d), cs.length * .8 + .5]], 1.4, true); },
        hear: x => { ePlayChords([cs[0]], .8, .75); pianoPlay([[mOf(ROM.indexOf(x)), .9]], 1.4, true); }};
    }},
  {id: "sep", grp: 1, t: "Виды септаккордов", s: "б. маж., м. маж., м. мин., м. ум., ум.", sy: "7",
    items: ESEPT.map(c => [c[0], c[1]]), def: ["bmaj", "mmaj", "mmin", "mum", "um"],
    opts: [["dir", "Как звучит", [["h", "вместе"], ["u", "снизу вверх"]], ["h"], true]],
    gen(o) {
      const id = rnd(o.items), b = 48 + Math.floor(Math.random() * 12), dir = rnd(o.dir);
      const mk = id => () => pianoPlay(ESEPT.find(c => c[0] === id)[2].map((x, i) => [b + x, dir === "h" ? 0 : i * .5]), dir === "h" ? 1.5 : 1, true);
      return {a: id, play: mk(id), hear: x => mk(x)()};
    }},
  {id: "sl", grp: 1, t: "Септаккорды в ладу", s: "D₇, II₇, IV₇, VII₇ и обращения", sy: "D" + eSub("5", "6"),
    items: ESL.map(c => [c, lbH(c)]), def: ["D₇", "II₇", "VII₇"],
    opts: [["lad", "Лад", [["maj", "мажор"], ["min", "минор гармонический"]], ["maj"], true],
      ["res", "После ответа", [["y", "разрешить"], ["n", "не разрешать"]], ["y"], false]],
    gen(o) {
      const sc = rnd(o.lad), tn = eTonic(), name = rnd(o.items);
      // сначала тоника, затем септаккорд; после ответа — разрешение
      const RESL = {"D₇": ["T"], "D₆₅": ["T"], "D₄₃": ["T"], "D₂": ["T₆"], "II₇": ["D"], "II₆₅": ["D"], "II₄₃": ["K₆⁴", "D"], "II₂": ["D₇"], "IV₇": ["D"], "VII₇": ["T"]};
      const cs = eProg(["T", name], sc, tn), full = eProg(["T", name].concat(RESL[name] || ["T"]), sc, tn);
      return {a: name, play: () => ePlayChords(cs, 1.3, 1.25), hear: x => ePlayChords(eProg(["T", x], sc, tn), 1.3, 1.25), after: o.res[0] === "y" ? () => ePlayChords(full.slice(1), 1.1, 1) : null,
        note: sc === "maj" ? (name === "VII₇" ? "в мажоре VII₇ — малый уменьшённый" : "") : (name === "VII₇" ? "в миноре VII₇ — уменьшённый" : "")};
    }},
  {id: "cad", grp: 1, t: "Обороты и каденции", s: "T–D–T, T–S–T, K₆⁴, прерванный", sy: "T–D",
    items: ECAD.map(c => [c[0], c[1] + `<s>${c[2].replace(/K₆⁴/g, "K" + eSub("6", "4")).replace(/II₆/g, "II" + eSub("6")).replace(/D₇/g, "D" + eSub("7"))}</s>`]), def: ["auth", "plag", "full"],
    opts: [["lad", "Лад", [["maj", "мажор"], ["min", "минор"]], ["maj"], true]],
    gen(o) {
      const id = rnd(o.items), sc = rnd(o.lad), tn = eTonic(), mk = id => eProg(ECAD.find(x => x[0] === id)[3], sc, tn), cs = mk(id);
      return {a: id, play: () => ePlayChords(cs), hear: x => ePlayChords(mk(x))};
    }},
  {id: "dik", grp: 1, t: "Гармонический диктант", s: "4–6 аккордов в ладу", sy: "T S D", dict: true,
    items: EDIK.map(c => [c, lbH(c)]), def: EDIK.slice(),
    opts: [["len", "Аккордов", [["4", "4"], ["5", "5"], ["6", "6"]], ["4"], false],
      ["lad", "Лад", [["maj", "мажор"], ["min", "минор"]], ["maj"], true]],
    gen(o) {
      const L = +o.len[0], ok = new Set(o.items);
      for (let k = 0; k < 400; k++) {
        const ns = ["T"];
        while (ns.length < L - 1) { const nx = EDNEXT[ns[ns.length - 1]].filter(x => ok.has(x) || x === "T"); if (!nx.length) break; ns.push(rnd(nx)); }
        const last = ns[ns.length - 1];
        if (ns.length !== L - 1 || !["D", "D₇", "D₆₅", "S"].includes(last)) continue;
        ns.push("T");
        if (new Set(ns).size < Math.min(3, L - 1)) continue;
        const sc = rnd(o.lad), tn = eTonic(), cs = eProg(ns, sc, tn);
        return {a: ns, cs, play: () => ePlayChords(cs), one: i => ePlayChords([cs[i]], 1, 1.4), hear: x => ePlayChords([eVoice(tn, sc, x, null)], 1, 1.4), key: sc};
      }
      return null;
    }}
];
const eSec = id => ESEC.find(s => s.id === id);
function eOpts(sec) {
  const st = earSet(sec.id), o = {items: (st.items || sec.def).filter(x => sec.items.some(i => i[0] === x))};
  if (sec.dict) { if (!o.items.length) o.items = sec.def.slice(); }
  else if (o.items.length < 2) o.items = sec.def.slice();
  sec.opts.forEach(([k, , vs, dv]) => { o[k] = (st[k] || dv).filter(x => vs.some(v => v[0] === x)); if (!o[k].length) o[k] = dv.slice(); });
  return o;
}
const eLast = id => { const r = (S.ear || []).filter(x => x.sec === id).pop(); return r ? Math.round(r.ok / Math.max(1, r.n) * 100) : null; };

/* ---------- Экран «Слух»: разделы ---------- */
function earHome(v) {
  const tile = s => { const p = eLast(s.id); return `<button class="ttile" data-es="${s.id}"><span class="sy">${s.sy}</span><b>${esc(s.t)}</b><s>${esc(s.s)}</s>${p != null ? `<span class="bar"><i style="width:${p}%"></i></span>` : ""}</button>`; };
  v.innerHTML = `<div class="thd"><span></span><button class="thow" id="trHow"><i>?</i>Как работать</button></div>
    ${earSwitch()}
    <div class="tch">Что слушаем?</div>
    <div class="elbl">Основы</div><div class="ttiles">${ESEC.filter(s => s.grp === 0).map(tile).join("")}</div>
    <div class="elbl">Гармония · продвинутый уровень</div><div class="ttiles">${ESEC.filter(s => s.grp === 1).map(tile).join("")}</div>`;
  earSwitchMount(v);
  v.querySelector("#trHow").onclick = earHow;
  v.querySelectorAll("[data-es]").forEach(b => b.onclick = () => earSheet(eSec(b.dataset.es)));
}
const earSwitch = () => `<div class="eswi" role="tablist"><button data-kind="sing" class="${S.set.trKind === "ear" ? "" : "on"}">${TICO.mic}Пение</button><button data-kind="ear" class="${S.set.trKind === "ear" ? "on" : ""}"><svg class="ic" viewBox="0 0 24 24"><path d="M6.5 9a5.5 5.5 0 1 1 11 0c0 3-2.5 4-3.5 6s-1 4.5-3.5 4.5A3 3 0 0 1 7.5 17"/><path d="M10 9a2 2 0 1 1 4 0"/></svg>Слух</button></div>`;
function earSwitchMount(v) {
  v.querySelectorAll("[data-kind]").forEach(b => b.onclick = () => { if ((S.set.trKind || "sing") === b.dataset.kind) return; S.set.trKind = b.dataset.kind; save(); micStop(); pianoStop(); TR.view = "home"; renderTrn(); v.scrollTop = 0; });
}
function earHow() {
  openSheet(`<div class="ttl" style="font-size:30px">Слух</div><ol class="thowl">
    <li><b>Выберите раздел</b> и отметьте, что будет звучать. Выбор запоминается.</li>
    <li><b>Слушайте.</b> Нажмите на круг — прозвучит ещё раз.</li>
    <li><b>Ответьте</b> кнопкой. Верно — бирюза, неверно — коралл, и звучит правильный ответ.</li>
    <li><b>Подход</b> — ${EAR_LEN} заданий: точки сверху. «Завершить» — счёт в любой момент.</li>
    <li><b>Диктант:</b> звучит последовательность. Заполняйте клетки по порядку; нажмите на клетку — прозвучит этот аккорд. В конце — проверка и правильная последовательность.</li></ol>
    <button class="sbtn" id="hwOk" style="margin-top:16px">Понятно</button>`, sh => sh.querySelector("#hwOk").onclick = closeSheet);
}

/* ---------- Лист выбора: что слушать ---------- */
function earSheet(sec) {
  const st = earSet(sec.id), o = eOpts(sec);
  const sel = {items: o.items.slice()}; sec.opts.forEach(([k]) => sel[k] = o[k].slice());
  const draw = sh => {
    sh.querySelector("#esBody").innerHTML = `
      <div class="lbl">Что звучит</div><div class="echips${sec.items.length > 8 ? " sm" : ""}">${sec.items.map(([id, lb]) => `<button class="tag ${sel.items.includes(id) ? "on" : ""}" data-it="${esc(id)}">${lb}</button>`).join("")}</div>
      <div class="eall"><button data-all="1">все</button><button data-all="0">сбросить</button></div>
      ${sec.opts.map(([k, t, vs, , multi]) => `<div class="lbl">${t}</div><div class="seg">${vs.map(([vid, vl]) => `<button class="tag ${sel[k].includes(vid) ? "on" : ""}" data-ok="${k}" data-ov="${vid}" data-m="${multi ? 1 : 0}">${vl}</button>`).join("")}</div>`).join("")}
      <p class="sub" style="margin-top:12px">${sec.dict ? "Аккорды для ответа — отмеченные. Первый и последний — T." : "Отметьте хотя бы два варианта."}</p>`;
    sh.querySelectorAll("[data-it]").forEach(b => b.onclick = () => { const id = b.dataset.it, i = sel.items.indexOf(id); if (i >= 0) sel.items.splice(i, 1); else sel.items.push(id); draw(sh); });
    sh.querySelectorAll("[data-all]").forEach(b => b.onclick = () => { sel.items = b.dataset.all === "1" ? sec.items.map(i => i[0]) : []; draw(sh); });
    sh.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
      const k = b.dataset.ok, vv = b.dataset.ov, a = sel[k];
      if (b.dataset.m === "1") { const i = a.indexOf(vv); if (i >= 0) { if (a.length > 1) a.splice(i, 1); } else a.push(vv); } else sel[k] = [vv];
      draw(sh);
    });
  };
  openSheet(`<div class="ttl" style="font-size:28px">${esc(sec.t)}</div><div id="esBody"></div><button class="sbtn" id="esGo">Начать</button>`, sh => {
    draw(sh);
    sh.querySelector("#esGo").onclick = () => {
      if (!sec.dict && sel.items.length < 2) return toast("Отметьте хотя бы два варианта");
      if (sec.dict && !sel.items.length) return toast("Отметьте аккорды");
      Object.assign(st, sel); save(); closeSheet();
      // интервалы «назвать и спеть» — в тренажёр пения, режим «Слух», тот же набор
      if (sec.id === "iv" && sel.ans[0] === "sing") { S.set.trMode = "ear"; S.set.trKind = "sing"; save(); return trOpen({k: "pool", pool: sel.items.slice(), t: "Слух · интервалы"}); }
      earStart(sec);
    };
  });
}

/* ---------- Упражнение ---------- */
function earStart(sec) {
  pianoStop(); clearTimeout(EAR.timer);
  EAR.sec = sec.id; EAR.n = 0; EAR.ok = 0; EAR.res = [];
  EAR.run = {ts: now(), sec: sec.id, lbl: "Слух · " + sec.t, n: 0, ok: 0, err: {}};
  TR.view = "ear"; earNext(true);
}
function earNext(first) {
  const sec = eSec(EAR.sec), o = eOpts(sec);
  clearTimeout(EAR.timer); pianoStop();
  if (!first && EAR.n >= EAR_LEN) return earFinish();
  let t = null; for (let i = 0; i < 30 && !t; i++) { t = sec.gen(o); if (t && EAR.task && !sec.dict && t.a === EAR.task.a && o.items.length > 2 && Math.random() < .6) t = null; }
  EAR.task = t; EAR.ans = null; EAR.slots = sec.dict && t ? t.a.map((x, i) => i === 0 ? x : null) : null; EAR.slotOk = null;
  renderTrn(); $("#v-trn").scrollTop = 0;
  if (t) { unlockAudio(); setTimeout(() => t.play(), 150); }
}
function earAnswer(id) {
  const t = EAR.task, sec = eSec(EAR.sec); if (!t || EAR.ans) return;
  const ok = id === t.a; EAR.ans = {id, ok};
  earCount(ok, ok ? null : earLabel(sec, t.a));
  renderTrn();
  pianoStop();
  if (ok) { buzz(15); if (t.after) setTimeout(t.after, 200); EAR.timer = setTimeout(() => { if (EAR.ans && TR.view === "ear") earNext(); }, t.after ? 3800 : 1300); }
  else { buzz([40, 60, 40]); setTimeout(() => { t.play(); }, 250); }
}
const earLabel = (sec, id) => { const it = sec.items.find(i => i[0] === id); return it ? it[1].replace(/<s>.*<\/s>/, "").replace(/<[^>]+>/g, "") : id; };
function earCount(ok, err) {
  const r = EAR.run; r.n++; EAR.n++; if (ok) { r.ok++; EAR.ok++; } else if (err) r.err[err] = (r.err[err] || 0) + 1;
  EAR.res.push(ok);
  if (r.n === 1) { S.ear = S.ear || []; S.ear.push(r); if (S.ear.length > 200) S.ear.splice(0, S.ear.length - 200); }
  save();
}
// диктант: следующая пустая клетка
function earSlot(id) {
  const s = EAR.slots; if (!s || EAR.slotOk) return;
  const i = s.indexOf(null); if (i < 0) return;
  s[i] = id; pianoStop(); EAR.task.one(i);
  if (s.indexOf(null) < 0) earCheck(); else renderTrn();
}
function earUndo() { const s = EAR.slots; if (!s || EAR.slotOk) return; for (let i = s.length - 1; i > 0; i--) if (s[i] != null) { s[i] = null; break; } renderTrn(); }
function earCheck() {
  const t = EAR.task; EAR.slotOk = EAR.slots.map((x, i) => x === t.a[i]);
  const ok = EAR.slotOk.every(Boolean);
  EAR.ans = {ok};
  const bad = t.a.filter((x, i) => !EAR.slotOk[i]);
  earCount(ok, bad.length ? bad[0] : null);
  buzz(ok ? 15 : [40, 60, 40]);
  renderTrn();
  pianoStop(); setTimeout(() => t.play(), 300);   // проверка: звучит правильная последовательность
}
function earFinish() {
  pianoStop(); clearTimeout(EAR.timer);
  const run = EAR.run; TR.view = "home"; EAR.task = null; renderTrn();
  if (run && run.n) trSummary(run);
}
function earRender(v) {
  const sec = eSec(EAR.sec), t = EAR.task, a = EAR.ans;
  if (!sec) { TR.view = "home"; return earHome(v); }
  const dots = Array.from({length: EAR_LEN}, (_, i) => `<i class="${i < EAR.res.length ? (EAR.res[i] ? "ok" : "no") : i === EAR.res.length ? "cur" : ""}"></i>`).join("");
  const num = Math.min(EAR.n + (a ? 0 : 1), EAR_LEN);
  let body;
  if (!t) body = `<p class="sub" style="text-align:center;margin-top:30px">Не получилось составить задание — отметьте больше вариантов.</p>`;
  else if (sec.dict) {
    const ks = t.key === "min" ? "минор" : "мажор";
    body = `<button class="ecirc sm" id="eaPlay" aria-label="Слушать ещё раз"><span class="q">${a ? (a.ok ? "✓" : "✗") : "♪"}</span><span class="cap0">${a ? "правильная последовательность" : "все аккорды · " + ks}</span></button>
      <div class="eslots" style="grid-template-columns:repeat(${t.a.length},1fr)">${t.a.map((x, i) => { const y = EAR.slots[i], ok = EAR.slotOk;
        const cl = ok ? (ok[i] ? "ok" : "no") : i === EAR.slots.indexOf(null) ? "cur" : y ? "fill" : "";
        return `<button class="esl ${cl}" data-sl="${i}"><span class="v">${y ? lbH(y) : "?"}</span>${ok && !ok[i] ? `<span class="rt">${lbH(x)}</span>` : ""}<span class="n">${i + 1}</span></button>`; }).join("")}</div>
      <p class="sub ehint">${a ? (a.ok ? "Верно — вся последовательность" : "Коралл — ошибка, под ней правильный аккорд. Клетка или кнопка аккорда — прозвучит") : "Нажмите на клетку — прозвучит этот аккорд"}</p>
      <div class="eans dk">${sec.items.filter(([id]) => eOpts(sec).items.includes(id)).map(([id, lb]) => `<button class="tag" data-ea="${esc(id)}">${lb}</button>`).join("")}</div>`;
  } else {
    const o = eOpts(sec), list = sec.items.filter(([id]) => o.items.includes(id));
    body = `<button class="ecirc${a ? (a.ok ? " ok" : " no") : ""}" id="eaPlay" aria-label="Слушать ещё раз"><span class="cap0">${a ? (a.ok ? "верно" : "правильно") : "слушайте"}</span><span class="q">${a ? (a.ok ? "✓" : sec.items.find(i => i[0] === t.a)[1].replace(/<s>.*<\/s>/, "")) : "?"}</span><span class="cap0 bot">${a ? "↺ ещё раз" : "нажмите — ещё раз"}</span></button>
      ${a ? `<p class="sub ehint">${t.note ? esc(t.note) + "<br>" : ""}Нажмите любой вариант — прозвучит для сравнения</p>` : ""}
      <div class="eans${list.length > 6 ? " many" : ""}">${list.map(([id, lb]) => `<button class="tag ${a ? (id === t.a ? "ok" : id === a.id ? "no" : "") : ""}" data-ea="${esc(id)}">${lb}</button>`).join("")}</div>`;
  }
  const B = (id, ic, lab, cl) => `<button class="tb${cl ? " " + cl : ""}" id="${id}" aria-label="${lab}" title="${lab}">${ic}</button>`;
  const main = a ? B("eaNext", TICO.play, "Дальше", "pri") : B("eaSkip", TICO.skip, "Пропустить", "pri");
  const undo = sec.dict && !a ? B("eaUndo", '<svg class="ic" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>', "Стереть последний") : "";
  v.innerHTML = `<div class="thd"><button class="tbk" id="eaBk">‹ <span>Слух · ${esc(sec.t)}</span></button><span class="tright"><button class="tmode" id="eaSet">Набор ▾</button></span></div>
    <div class="edots">${dots}</div><div class="ecnt"><b>${num}</b> / ${EAR_LEN}<span>${EAR.ok} верно</span></div>
    ${body}
    <div class="act tact eact">${B("eaRep", TICO.rep, "Слушать ещё раз")}${undo}${main}${EAR.n ? B("eaFin", TICO.flag, "Завершить") : ""}</div>`;
  const on = (id, f) => { const b = v.querySelector(id); if (b) b.onclick = f; };
  const replay = () => { if (!EAR.task) return; unlockAudio(); pianoStop(); EAR.task.play(); };
  on("#eaBk", () => { pianoStop(); clearTimeout(EAR.timer); TR.view = "home"; renderTrn(); });
  on("#eaSet", () => { clearTimeout(EAR.timer); earSheet(sec); });
  on("#eaPlay", replay); on("#eaRep", replay);
  on("#eaNext", () => earNext());
  on("#eaSkip", () => { if (sec.dict) { EAR.slots = EAR.slots.map(() => null); EAR.slots[0] = EAR.task.a[0]; } earCount(false, "пропуск"); earNext(); });
  on("#eaFin", earFinish);
  on("#eaUndo", earUndo);
  // после ответа кнопка варианта не отвечает, а играет этот вариант — сравнить с заданием
  v.querySelectorAll("[data-ea]").forEach(b => b.onclick = () => { if (a && EAR.task && EAR.task.hear) { clearTimeout(EAR.timer); unlockAudio(); pianoStop(); EAR.task.hear(b.dataset.ea); return; } sec.dict ? earSlot(b.dataset.ea) : earAnswer(b.dataset.ea); });
  v.querySelectorAll("[data-sl]").forEach(b => b.onclick = () => { if (!EAR.task) return; unlockAudio(); pianoStop(); EAR.task.one(+b.dataset.sl); });
}

/* ---------- Стили ---------- */
document.head.insertAdjacentHTML("beforeend", `<style>
.eix{display:inline-flex;flex-direction:column;vertical-align:middle;font-size:.62em;line-height:.95;margin-left:1px;text-align:left}
.eix sup,.eix sub,.ttile .sy .eix sup,.ttile .sy .eix sub{font-size:1em;vertical-align:baseline;position:static;line-height:.95}
.eswi{display:flex;gap:4px;padding:4px;border-radius:16px;background:var(--surf);border:1px solid var(--line2);margin-top:12px}
.eswi button{flex:1;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:7px;font-weight:600;font-size:14px;color:var(--mut)}
.eswi button .ic{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.eswi button.on{background:var(--accG);color:var(--acc);box-shadow:inset 0 0 0 1px var(--acc)}
.elbl{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--mut);margin-top:22px}
.ttile .sy .eix{font-size:.5em}
.echips{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}
.echips .tag{font-size:14px;letter-spacing:0;text-transform:none;padding:9px 13px;flex:none}
.echips .tag s{text-decoration:none;display:block;font-size:11px;color:var(--mut);margin-top:2px}
.echips.sm .tag{min-width:52px;text-align:center}
.eall{display:flex;gap:14px;margin-top:8px}.eall button{font-size:12.5px;color:var(--acc)}
.seg .tag{text-transform:none;letter-spacing:0;font-size:13px}
.edots{display:flex;gap:4px;justify-content:center;margin-top:10px}
.edots i{width:9px;height:9px;border-radius:50%;background:var(--line2)}
.edots i.ok{background:var(--aq)}.edots i.no{background:var(--co)}.edots i.cur{box-shadow:0 0 0 2px var(--acc);background:none}
.ecnt{text-align:center;margin-top:8px;font-size:13px;color:var(--mut);font-variant-numeric:lining-nums tabular-nums}
.ecnt b{color:var(--txt);font-size:15px}.ecnt span{margin-left:12px;color:var(--aq)}
.ecirc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:min(220px,58vw);aspect-ratio:1;margin:18px auto 0;border-radius:50%;background:var(--surf);border:2px solid var(--acc);box-shadow:0 0 0 6px var(--accG),var(--sh1);color:var(--txt)}
.ecirc .q{font:500 min(66px,17vw)/1 var(--serif);color:var(--acc);font-variant-numeric:lining-nums;text-align:center;padding:0 10px}
.ecirc .q .eix{font-size:.5em}
.ecirc.ok{border-color:var(--aq);box-shadow:0 0 0 6px color-mix(in srgb,var(--aq) 18%,transparent)}.ecirc.ok .q{color:var(--aq)}
.ecirc.no{border-color:var(--co);box-shadow:0 0 0 6px color-mix(in srgb,var(--co) 16%,transparent)}.ecirc.no .q{color:var(--aq);font-size:min(48px,13vw)}
.ecirc.sm{width:auto;aspect-ratio:auto;border-radius:20px;flex-direction:row;padding:12px 18px;gap:12px;margin-top:16px}
.ecirc.sm .q{font-size:30px}
.eans{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:20px}
.eans .tag{font-size:15px;letter-spacing:0;text-transform:none;padding:12px 16px;flex:none;min-width:64px;text-align:center;color:var(--txt)}
.eans .tag s{text-decoration:none;display:block;font-size:11.5px;color:var(--mut);margin-top:3px}
.eans.many{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.eans.many .tag{min-width:0;padding:12px 0}
.eans.dk{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.eans.dk .tag{min-width:0;padding:12px 0;font-size:17px;font-family:var(--serif);font-weight:600}
.eans .tag.ok{border-color:var(--aq);color:var(--aq);box-shadow:inset 0 0 12px color-mix(in srgb,var(--aq) 22%,transparent)}
.eans .tag.no{border-color:var(--co);color:var(--co)}
.eans .tag[disabled]{opacity:.45}
.eslots{display:grid;gap:6px;margin-top:16px}
.esl{position:relative;border-radius:14px;border:1px solid var(--line2);background:var(--surf);min-height:74px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px 0 8px}
.esl .v{font:600 22px/1 var(--serif);color:var(--txt);font-variant-numeric:lining-nums}
.esl .rt{font:600 16px/1 var(--serif);color:var(--aq);margin-top:6px}
.esl .n{position:absolute;top:4px;left:7px;font-size:10px;color:var(--mut)}
.esl.cur{border-color:var(--acc);box-shadow:0 0 0 1px var(--accG)}.esl.cur .v{color:var(--acc)}
.esl.ok{border-color:var(--aq)}.esl.ok .v{color:var(--aq)}
.esl.no{border-color:var(--co)}.esl.no .v{color:var(--co);text-decoration:line-through;text-decoration-thickness:1px}
.ehint{text-align:center;margin-top:10px}
.eact{display:flex!important;margin-top:22px!important;gap:8px}
.eact .tb{flex:1 1 0;width:auto!important}
</style>`);
