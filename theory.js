"use strict";
/* ================= Теория: уроки нотной грамоты и тренажёр по каждой теме =================
   Ступени → уроки → «Проверь себя» (80% открывает следующий урок) → тренажёр.
   Тексты написаны своими словами; задания генерирует приложение. Книги — только ссылки «Подробнее». */

/* ---------- Глифы (SMuFL, те же, что в нотах приложения) ---------- */
const THG = {
  E050: "M441 -245c-23 -4 -48 -6 -76 -6c-59 0 -102 7 -130 20c-88 42 -150 93 -187 154c-26 44 -43 103 -48 176c0 6 -1 13 -1 19c0 54 15 111 45 170c29 57 65 106 110 148s96 85 153 127c-3 16 -8 46 -13 92c-4 43 -5 73 -5 89c0 117 16 172 69 257c34 54 64 82 89 82 c21 0 43 -30 69 -92s39 -115 41 -159v-15c0 -109 -21 -162 -67 -241c-13 -20 -63 -90 -98 -118c-13 -9 -25 -19 -37 -29l31 -181c8 1 18 2 28 2c58 0 102 -12 133 -35c59 -43 92 -104 98 -184c1 -7 1 -15 1 -22c0 -123 -87 -209 -181 -248c8 -57 17 -110 25 -162 c5 -31 6 -58 6 -80c0 -30 -5 -53 -14 -70c-35 -64 -88 -99 -158 -103c-5 0 -11 -1 -16 -1c-37 0 -72 10 -108 27c-50 24 -77 59 -80 105v11c0 29 7 55 20 76c18 28 45 42 79 44h6c49 0 93 -42 97 -87v-9c0 -51 -34 -86 -105 -106c17 -24 51 -36 102 -36c62 0 116 43 140 85 c9 16 13 41 13 74c0 20 -1 42 -5 67c-8 53 -18 106 -26 159zM461 939c-95 0 -135 -175 -135 -286c0 -24 2 -48 5 -71c50 39 92 82 127 128c40 53 60 100 60 140v8c-4 53 -22 81 -55 81h-2zM406 119l54 -326c73 25 110 78 110 161c0 7 0 15 -1 23c-7 95 -57 142 -151 142h-12 zM382 117c-72 -2 -128 -47 -128 -120v-7c2 -46 43 -99 75 -115c-3 -2 -7 -5 -10 -10c-70 33 -116 88 -123 172v11c0 68 44 126 88 159c23 17 49 29 78 36l-29 170c-21 -13 -52 -37 -92 -73c-50 -44 -86 -84 -109 -119c-45 -69 -67 -130 -67 -182v-13c5 -68 35 -127 93 -176 s125 -73 203 -73c25 0 50 3 75 9c-19 111 -36 221 -54 331z",
  E062: "M582 -120c0 32 26 58 58 58s58 -26 58 -58s-26 -58 -58 -58s-58 26 -58 58zM582 120c0 32 26 58 58 58s58 -26 58 -58s-26 -58 -58 -58s-58 26 -58 58zM158 96c51 0 73 -14 88 -49l16 -39c0 -17 -2 -30 -7 -40c-3 -11 -10 -21 -19 -31c-17 -18 -49 -43 -84 -43 c-55 0 -77 13 -112 44c-24 21 -35 55 -35 100c0 46 14 81 32 112c30 52 71 79 137 93l36 6l26 2c154 0 235 -68 274 -182c11 -32 18 -68 18 -107c0 -103 -26 -182 -68 -250c-89 -145 -234 -230 -412 -288l-30 -5c-9 0 -14 3 -14 8c3 10 5 11 10 16c35 15 70 30 96 44l78 43 c96 57 162 136 197 258c9 33 17 60 22 100c3 22 5 35 6 39c-7 69 -16 115 -23 140s-4 22 -16 40c-8 12 -19 23 -31 34c-24 21 -62 44 -118 44c-48 0 -84 -8 -113 -28c-28 -19 -42 -44 -42 -73v-16c2 -5 3 -9 4 -11c24 22 52 39 84 39z",
  E0A2: "M198 133c102 0 207 -45 207 -133c0 -92 -118 -133 -227 -133c-101 0 -178 46 -178 133c0 88 93 133 198 133zM293 -21c0 14 -3 29 -8 44c-7 20 -18 38 -33 54c-20 21 -43 31 -68 31l-20 -2c-15 -5 -27 -14 -36 -28c-4 -9 -6 -17 -8 -24s-3 -16 -3 -27c0 -15 3 -34 9 -57 s18 -41 34 -55c15 -15 36 -23 62 -23c4 0 10 1 18 2c19 5 32 15 40 30s13 34 13 55z",
  E0A3: "M278 64c0 22 -17 39 -43 39c-12 0 -26 -3 -41 -10c-85 -43 -165 -94 -165 -156c5 -25 15 -32 49 -32c67 11 200 95 200 159zM0 -36c0 68 73 174 200 174c66 0 114 -39 114 -97c0 -84 -106 -173 -218 -173c-64 0 -96 32 -96 96z",
  E0A4: "M0 -39c0 68 73 172 200 172c66 0 114 -37 114 -95c0 -84 -106 -171 -218 -171c-64 0 -96 30 -96 94z",
  E240: "M179 -646c15 29 29 55 46 102c18 49 30 108 30 138c0 105 -80 173 -168 200c-18 5 -47 9 -87 16v190h22c8 0 33 -61 71 -95c4 -3 -2 3 61 -56c62 -58 122 -137 122 -241c0 -38 -13 -106 -35 -163c-20 -51 -43 -99 -66 -132c-6 -5 -10 -7 -13 -7s-5 2 -5 5l4 10 c1 3 14 25 18 33z",
  E241: "M179 646c-4 8 -17 30 -18 33l-4 10c0 3 2 5 5 5s7 -2 13 -7c23 -33 46 -81 66 -132c22 -57 35 -125 35 -163c0 -104 -60 -183 -122 -241c-63 -59 -57 -53 -61 -56c-38 -34 -63 -95 -71 -95h-22v190c40 7 69 11 87 16c88 27 168 95 168 200c0 30 -12 89 -30 138 c-17 47 -31 73 -46 102z",
  E260: "M20 110c32 16 54 27 93 27c26 0 35 -3 54 -13c13 -7 24 -20 27 -38l4 -25c0 -28 -16 -57 -45 -89c-23 -25 -39 -44 -65 -68l-88 -79v644h20v-359zM90 106c-32 0 -48 -10 -70 -29v-194c31 31 54 59 71 84c21 32 32 59 32 84c0 9 1 16 1 20c0 14 -3 21 -11 30l-8 3z",
  E261: "M0 -188v539h18v-191l139 22v-533h-17v186zM18 -100l122 17v176l-122 -19v-174z",
  E262: "M136 186v169h17v-164l44 14v-91l-44 -14v-165l44 12v-91l-44 -13v-155h-17v150l-76 -22v-155h-17v149l-43 -13v90l43 14v167l-43 -14v92l43 13v169h17v-163zM60 73v-167l76 22v168z"
};
(function () {
  const d = document.createElement("div");
  d.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(THG).map(([k, p]) => `<path id="g${k}" transform="scale(1,-1)" d="${p}"/>`).join("")}</defs></svg>`;
  document.body.appendChild(d.firstChild);
  const st = document.createElement("style");
  st.textContent = `
.thh{display:flex;align-items:center;gap:6px;margin:-4px 0 4px -10px}
.thh button{width:40px;height:40px;display:grid;place-items:center;border-radius:20px}
.thh .ic{transform:rotate(180deg)}
.thstep{border-top:1px solid var(--line);padding:13px 0}
.thstep:first-of-type{margin-top:14px}
.thstep .lv-h small.s{display:block;font:500 12px var(--sans);color:var(--mut);margin-top:3px;letter-spacing:0;text-transform:none}
.thr{width:100%;display:flex;align-items:center;gap:10px;padding:10px 0 10px 2px;font-size:14px;text-align:left}
.thr .n{color:var(--mut);width:30px;font-variant-numeric:tabular-nums;flex:none}
.thr .nm{flex:1;min-width:0}
.thr.lk{opacity:.45}
.thr .ok{color:var(--sg);font-weight:700;font-size:12px;font-variant-numeric:tabular-nums}
.thr .ic{width:16px;height:16px}
.thpg{margin-top:14px;padding:18px 18px 16px;min-height:220px}
.thpg h3{font-family:var(--serif);font-weight:600;font-size:23px;line-height:1.1;margin-bottom:10px}
.thpg p{font-size:14.5px;line-height:1.55;color:var(--txt2);margin:8px 0}
.thpg p b{color:var(--txt)}
.thpg ul{margin:6px 0 6px 18px;font-size:14px;line-height:1.55;color:var(--txt2)}
.thdots{display:flex;gap:6px;justify-content:center;margin-top:12px}
.thdots i{width:6px;height:6px;border-radius:3px;background:var(--line2)}
.thdots i.on{background:var(--acc);width:16px}
.thnav{display:flex;gap:10px;margin-top:14px}
.thnav button{flex:1;margin-top:0}
.stf{display:block;width:100%;height:auto;color:var(--txt);margin:8px auto;user-select:none;-webkit-user-select:none}
.stf[data-inp]{touch-action:none;cursor:pointer}
.stf .sl{stroke:currentColor;stroke-width:.8;opacity:.75}
.stf .lg,.stf .stm,.stf .bl{stroke:currentColor;stroke-width:1}
.stf .ts{font:700 25px var(--serif);fill:currentColor;text-anchor:middle;font-variant-numeric:lining-nums}
.stf .lb{font:600 8px var(--sans);fill:var(--mut);text-anchor:middle}
.stf use{fill:currentColor}
.stf .hl{color:var(--acc)}.stf .ok{color:var(--sg)}.stf .bad{color:var(--co)}.stf .gh{color:var(--acc);opacity:.55}
.stf .rst{fill:currentColor}.stf .rq{fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.kbd{display:block;width:100%;height:auto;margin:8px auto;touch-action:manipulation;user-select:none}
.kbd .w{fill:#FBF8F1;stroke:var(--line2);stroke-width:1}
.kbd .b{fill:#1B2B30;stroke:#0d1518;stroke-width:1}
.kbd .w.hl{fill:var(--acc)}.kbd .b.hl{fill:var(--acc)}
.kbd .w.ok,.kbd .b.ok{fill:var(--sg)}.kbd .w.bad,.kbd .b.bad{fill:var(--co)}
.kbd text{font:600 8.5px var(--sans);fill:#6A8389;text-anchor:middle;pointer-events:none}
.kbd text.c{fill:var(--acc);font-weight:800}
.thpl{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:18px;border:1px solid var(--line2);background:var(--surf);font-size:12.5px;font-weight:600;margin:4px 6px 4px 0}
.thpl svg{width:12px;height:12px;fill:var(--acc)}
.thtbl{width:100%;border-collapse:collapse;font-size:13.5px;margin:8px 0}
.thtbl td{padding:6px 4px;border-bottom:1px solid var(--line);color:var(--txt2)}
.thtbl td:first-child{color:var(--txt);font-weight:600;white-space:nowrap}
.thbar{height:4px;border-radius:2px;background:var(--line);margin-top:12px;overflow:hidden}
.thbar i{display:block;height:100%;background:var(--bar)}
.thqq{font-family:var(--serif);font-weight:600;font-size:24px;line-height:1.15;margin-top:16px}
#v-thr .fl{font-family:"Segoe UI Symbol","Noto Sans Symbols","Noto Sans Symbols 2","DejaVu Sans",sans-serif;font-weight:400;font-size:.92em}
.thvis{margin-top:6px;min-height:20px}
.thopts{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:12px}
.thopts.c4{grid-template-columns:repeat(4,1fr)}
.thopts.c3{grid-template-columns:repeat(3,1fr)}
.thopt{min-height:48px;border-radius:14px;border:1px solid var(--line2);background:var(--surf);padding:8px 10px;text-align:center;font-size:14px;font-weight:600;line-height:1.25}
.thopt.ok{border-color:var(--sg);background:rgba(110,143,94,.18);color:var(--sg)}
.thopt.bad{border-color:var(--co);background:rgba(200,87,60,.14);color:var(--co)}
.thopt:disabled{opacity:1}
.thexp{margin-top:12px;font-size:13.5px;line-height:1.5;padding:12px 14px;border-radius:14px;background:var(--surf);border:1px solid var(--line);color:var(--txt2)}
.thexp b{color:var(--sg)}.thexp.bad b{color:var(--co)}
.thstat{display:flex;justify-content:space-between;font-size:12px;color:var(--mut);margin-top:8px;font-variant-numeric:tabular-nums}
.thres{text-align:center;margin-top:26px}
.thres .big{font-family:var(--serif);font-weight:500;font-size:76px;line-height:1;font-variant-numeric:lining-nums}
.thres .big.ok{color:var(--sg)}.thres .big.bad{color:var(--co)}
.thsrc{font-size:12px;color:var(--mut);margin-top:16px;line-height:1.5}
.thsrc b{color:var(--txt2);font-weight:600}
`;
  document.head.appendChild(st);
})();

/* ---------- Нотный стан ---------- */
const SP = 10, GSC = SP / 250;
const THSB = {t: 30, b: 18};                 // ступень нижней линии: ми первой октавы / соль большой
const thU = (k, x, y) => `<use href="#g${k}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${GSC})"/>`;
const THKEY = {t: {"1": [38, 35, 39, 36, 33, 37, 34], "-1": [34, 37, 33, 36, 32, 35, 31]}, b: {"1": [24, 21, 25, 22, 19, 23, 20], "-1": [20, 23, 19, 22, 18, 21, 17]}};
// o: {clef, w, key (+2 = два диеза, −1 = бемоль), time:[3,4], items:[{s,a,d,dot,c,x} | {ch:[s..],d,c} | {bar:1} | {rest:"w|h|q|e"}], gap, inp:{x}, lb (подписи под нотами)}
function stf(o) {
  const cl = o.clef || "t", sb = THSB[cl], W = o.w || 240, y0 = 4 * SP, H = o.lb ? y0 + 7.9 * SP : y0 + 8.2 * SP;
  const Y = s => y0 + 4 * SP - (s - sb) * SP / 2;
  let g = "";
  for (let i = 0; i < 5; i++) g += `<line class="sl" x1="0" x2="${W}" y1="${y0 + i * SP}" y2="${y0 + i * SP}"/>`;
  let x = 3;
  if (!o.noClef) { g += cl === "t" ? thU("E050", x, Y(32)) : thU("E062", x, Y(24)); x += cl === "t" ? 30 : 32; }
  if (o.key) { const n = Math.abs(o.key), k = o.key > 0 ? "1" : "-1"; for (let i = 0; i < n; i++) { g += thU(o.key > 0 ? "E262" : "E260", x, Y(THKEY[cl][k][i])); x += 8.5; } x += 5; }
  if (o.time) { g += `<text class="ts" x="${x + 8}" y="${y0 + 2 * SP - .5}">${o.time[0]}</text><text class="ts" x="${x + 8}" y="${y0 + 4 * SP - .5}">${o.time[1]}</text>`; x += 22; }
  x += 10;
  const gap = o.gap || 34;
  for (const it of o.items || []) {
    const nx = it.x != null ? it.x : x;
    if (it.bar) { g += `<line class="bl" x1="${nx}" x2="${nx}" y1="${y0}" y2="${y0 + 4 * SP}"/>`; x = nx + 14; continue; }
    if (it.qm) { g += `<g class="hl"><text class="ts" x="${nx + 6}" y="${y0 + 3 * SP}">?</text></g>`; x = nx + gap; continue; }
    if (it.rest) { g += thRest(nx, y0, it.rest, it.c); x = nx + gap; continue; }
    const ss = it.ch || [it.s];
    g += `<g class="${it.c || ""}">` + thNote(nx, ss, it.a || 0, it.d || "w", it.dot, sb, Y, it.as) + `</g>`;
    if (o.lb && it.lb) g += `<text class="lb" x="${nx + 6}" y="${y0 + 7.4 * SP}">${esc(it.lb)}</text>`;
    x = nx + gap * (it.w || 1);
  }
  if (o.end) g += `<line class="bl" x1="${W - 1}" x2="${W - 1}" y1="${y0}" y2="${y0 + 4 * SP}"/>`;
  const inp = o.inp ? ` data-inp="${cl},${o.inp.x},${o.inp.lo},${o.inp.hi}"` : "";
  return `<svg class="stf" viewBox="0 0 ${W} ${H}" style="max-width:${Math.round(W * (o.inp || o.big ? 2.3 : 1.42))}px"${inp}>${g}<g class="gh"></g></svg>`;
}
function thNote(x, ss, a, d, dot, sb, Y, as) {
  let g = "";
  const head = d === "w" ? "E0A2" : d === "h" ? "E0A3" : "E0A4", hw = d === "w" ? 16.2 : 12.6;
  ss = ss.slice().sort((p, q) => p - q);
  const lo = ss[0], hi = ss[ss.length - 1];
  // добавочные линии
  const lg = (s) => `<line class="lg" x1="${x - 4}" x2="${x + hw + 4 + (ss.length > 1 && hi - lo === 1 ? hw : 0)}" y1="${Y(s)}" y2="${Y(s)}"/>`;
  for (let s = sb - 2; s >= lo; s -= 2) g += lg(s);
  for (let s = sb + 10; s <= hi; s += 2) g += lg(s);
  let accN = ss.filter((s, i) => (Array.isArray(as) ? as[i] : (i === 0 ? a : 0))).length, accK = 0;
  ss.forEach((s, i) => {
    const off = i > 0 && s - ss[i - 1] === 1 ? hw - 1 : 0;   // секунда в созвучии — верхний звук сдвигается вправо
    const aa = Array.isArray(as) ? as[i] : (i === 0 ? a : 0);
    if (aa) { const k = accN - 1 - accK++; g += thU(aa > 0 ? "E262" : aa < 0 ? "E260" : "E261", x - 11 - (k % 2) * 8, Y(s)); }
    if (aa === 0 && as === "n") g += thU("E261", x - 10, Y(s));
    g += thU(head, x + off, Y(s));
    if (dot) g += `<circle cx="${x + hw + 5}" cy="${(s - sb) % 2 === 0 ? Y(s) - SP / 2 : Y(s)}" r="1.7" fill="currentColor"/>`;
  });
  if (d !== "w") {
    const up = (lo + hi) / 2 < sb + 4;
    if (up) { const sx = x + 11.9, yt = Y(hi) - 34; g += `<line class="stm" x1="${sx}" x2="${sx}" y1="${Y(lo) - 1}" y2="${yt}"/>`; if (d === "e") g += thU("E240", sx - .5, yt); }
    else { const sx = x + .6, yb = Y(lo) + 34; g += `<line class="stm" x1="${sx}" x2="${sx}" y1="${Y(hi) + 1}" y2="${yb}"/>`; if (d === "e") g += thU("E241", sx - .5, yb); }
  }
  return g;
}
function thRest(x, y0, r, c) {
  const k = c ? ` class="${c}"` : "";
  if (r === "w") return `<g${k}><rect class="rst" x="${x}" y="${y0 + SP}" width="13" height="5"/></g>`;
  if (r === "h") return `<g${k}><rect class="rst" x="${x}" y="${y0 + 2 * SP - 5}" width="13" height="5"/></g>`;
  if (r === "q") return `<g${k}><path class="rq" d="M${x + 3} ${y0 + 6} l6 8 l-5 6 l6 7 q-7 -3 -5 6"/></g>`;
  return `<g${k}><circle class="rst" cx="${x + 4}" cy="${y0 + 15}" r="2.6"/><path class="rq" d="M${x + 4} ${y0 + 17} q4 1 7 -3 l-5 16" style="stroke-width:1.4"/></g>`;
}
function thStaffPoint(svg, ev) {
  const [cl, , lo, hi] = svg.dataset.inp.split(","), sb = THSB[cl];
  const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
  const p = pt.matrixTransform(svg.getScreenCTM().inverse());
  const s = Math.round(sb + (8 * SP - p.y) / (SP / 2));
  return Math.max(+lo, Math.min(+hi, s));
}
function thStaffInput(svg, cb) {
  const [cl, x] = svg.dataset.inp.split(","), sb = THSB[cl], Y = s => 8 * SP - (s - sb) * SP / 2, gh = svg.querySelector(".gh");
  let on = false;
  const show = s => { gh.innerHTML = thNote(+x, [s], 0, "w", false, sb, Y); };
  svg.addEventListener("pointerdown", e => { on = true; try { svg.setPointerCapture(e.pointerId); } catch (_) {} show(thStaffPoint(svg, e)); });
  svg.addEventListener("pointermove", e => { if (on) show(thStaffPoint(svg, e)); });
  svg.addEventListener("pointerup", e => { if (!on) return; on = false; const s = thStaffPoint(svg, e); gh.innerHTML = ""; cb(s); });
  svg.addEventListener("pointercancel", () => { on = false; gh.innerHTML = ""; });
}

/* ---------- Клавиатура ---------- */
// o: {from (midi до), oct, marks:{midi:"hl|ok|bad"}, names (подписи белых), c (подписать «до»), inp}
function kbd(o) {
  const from = o.from || 60, n = 7 * (o.oct || 2) + (o.top ? 1 : 0), WW = 22, WH = 92, BW = 14, BH = 57, mk = o.marks || {};
  let w = "", b = "";
  for (let i = 0; i < n; i++) {
    const l = i % 7, m = from + 12 * Math.floor(i / 7) + TL[l];
    w += `<rect class="w ${mk[m] || ""}" x="${i * WW + .5}" y=".5" width="${WW}" height="${WH}" rx="2" data-m="${m}"/>`;
    if (o.names) w += `<text x="${i * WW + WW / 2 + .5}" y="${WH - 7}" class="${l === 0 ? "c" : ""}">${TRU[l]}</text>`;
    else if (o.c && l === 0) w += `<text x="${i * WW + WW / 2 + .5}" y="${WH - 7}" class="c">до</text>`;
    if ([0, 1, 3, 4, 5].includes(l) && i < n - 1) b += `<rect class="b ${mk[m + 1] || ""}" x="${(i + 1) * WW - BW / 2 + .5}" y=".5" width="${BW}" height="${BH}" rx="2" data-m="${m + 1}"/>`;
  }
  return `<svg class="kbd" viewBox="0 0 ${n * WW + 1} ${WH + 1}" style="max-width:${Math.round((n * WW + 1) * 1.15)}px"${o.inp ? ' data-kb="1"' : ""}>${w}${b}</svg>`;
}
const thPlayIc = `<svg viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z"/></svg>`;
const pb = (label, list, dur) => `<button class="thpl" data-play='${JSON.stringify(list)}'${dur ? ` data-dur="${dur}"` : ""}>${thPlayIc}${label}</button>`;
const seqP = (ms, step = .55) => ms.map((m, i) => [m, i * step]);
const chP = ms => ms.map(m => [m, 0]);

/* ---------- Звуки и названия ---------- */
const OCTNOM = ["субконтроктава", "контроктава", "большая", "малая", "первая", "вторая", "третья", "четвёртая", "пятая"];
const IVA = ["приму", "секунду", "терцию", "кварту", "квинту", "сексту", "септиму", "октаву"];
const IVN = ["прима", "секунда", "терция", "кварта", "квинта", "секста", "септима", "октава"];
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
const thR = a => a[Math.floor(Math.random() * a.length)];
const thInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const thShuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sL = s => ((s % 7) + 7) % 7;
const sMidi = (s, a = 0) => nMidi({s, a});
const sName = (s, a = 0) => TRU[sL(s)] + TACC[a];
const sOct = s => OCTNOM[Math.floor(s / 7)] || "";
const fl = t => nHtml(t);
function posDesc(s, cl) {
  const d = s - THSB[cl];
  if (d >= 0 && d <= 8) return d % 2 === 0 ? `на ${d / 2 + 1}-й линии` : `между ${(d + 1) / 2}-й и ${(d + 3) / 2}-й линиями`;
  if (d === -1) return "под первой линией";
  if (d === 9) return "над пятой линией";
  if (d < 0) return d % 2 === 0 ? `на ${-d / 2}-й добавочной линии снизу` : `под ${(-d - 1) / 2}-й добавочной линией снизу`;
  return d % 2 === 0 ? `на ${(d - 8) / 2}-й добавочной линии сверху` : `над ${(d - 9) / 2}-й добавочной линией сверху`;
}
// Мажор: тоника (буква, знак), число знаков
const KEYS = [{n: "до мажор", l: 0, a: 0, k: 0}, {n: "соль мажор", l: 4, a: 0, k: 1}, {n: "ре мажор", l: 1, a: 0, k: 2}, {n: "фа мажор", l: 3, a: 0, k: -1}, {n: "си-бемоль мажор", l: 6, a: -1, k: -2}];
const MAJ = [0, 2, 4, 5, 7, 9, 11];
function degNote(K, i) { const l = (K.l + i) % 7, pc = (TL[K.l] + K.a + MAJ[i]) % 12, a = ((pc - TL[l] + 18) % 12) - 6; return {l, a, name: TRU[l] + TACC[a]}; }
const keySigTxt = k => k === 0 ? "без знаков" : k > 0 ? ["фа♯", "до♯"].slice(0, k).join(", ") : ["си♭", "ми♭"].slice(0, -k).join(", ");

/* ---------- Задания ----------
   Генератор возвращает {q, v(st) → html, play, auto, opts, ok | inp:"stf"|"kb", chk(val), exp, c4} */
function mcq(q, right, wrong, exp, extra) {
  const opts = thShuf([right, ...thShuf(wrong).slice(0, 3)]);
  return Object.assign({q, opts, ok: opts.indexOf(right), exp}, extra || {});
}
const BANK = {
  prop: [
    ["Скрипка и флейта играют одну и ту же ноту. Чем отличаются их звуки?", "Тембром", ["Высотой", "Длительностью", "Громкостью"], "Окраска звука — тембр. Высота одна и та же, а инструмент узнаётся по тембру."],
    ["Какое свойство звука зависит от частоты колебаний?", "Высота", ["Тембр", "Громкость", "Длительность"], "Чем чаще колеблется источник, тем выше звук."],
    ["Какое свойство зависит от размаха (силы) колебаний?", "Громкость", ["Высота", "Тембр", "Длительность"], "Сильнее колебания — громче звук."],
    ["Какой звук обычно берут для настройки и с какой частотой?", "Ля первой октавы, 440 Гц", ["До первой октавы, 440 Гц", "Ля малой октавы, 220 Гц", "Ми первой октавы, 330 Гц"], "Камертон звучит на ля первой октавы — 440 колебаний в секунду."],
    ["Чем музыкальный звук отличается от шума?", "У него есть определённая высота", ["Он всегда громче", "Он всегда длиннее", "У него нет тембра"], "Музыкальный звук можно спеть или сыграть на определённой высоте, а у шума высота неопределённая."],
    ["Из чего складывается тембр?", "Из обертонов, которые звучат вместе с основным тоном", ["Из громкости", "Из длительности", "Из темпа"], "Каждый звук содержит основной тон и более высокие обертоны. Их набор и делает окраску звука."]
  ],
  scale: [
    ["Какая формула у мажорной гаммы?", "Т – Т – П – Т – Т – Т – П", ["Т – П – Т – Т – П – Т – Т", "Т – Т – Т – П – Т – Т – П", "П – Т – Т – Т – П – Т – Т"], "Тон, тон, полутон, тон, тон, тон, полутон."],
    ["Между какими ступенями мажора стоят полутоны?", "III–IV и VII–I", ["II–III и V–VI", "IV–V и VII–I", "I–II и IV–V"], "Полутоны — между третьей и четвёртой ступенью и между седьмой и тоникой."],
    ["Какие ступени лада устойчивые?", "I, III, V", ["I, IV, V", "II, IV, VI", "I, II, III"], "Устойчивые ступени образуют тоническое трезвучие: I, III и V."],
    ["Как называется I ступень лада?", "Тоника", ["Доминанта", "Субдоминанта", "Вводный тон"], "Тоника — главный, самый устойчивый звук."],
    ["Куда тяготеет VII ступень?", "В I", ["В VI", "В V", "В III"], "VII ступень — вводный тон: она на полутон ниже тоники и стремится в неё."],
    ["Куда тяготеет IV ступень?", "В III", ["В V", "В I", "В VII"], "IV на полутон выше III и разрешается в неё."],
    ["Куда тяготеет VI ступень?", "В V", ["В VII", "В I", "В IV"], "VI ступень переходит в соседнюю устойчивую — V."],
    ["Сколько ступеней в мажорной гамме (без повтора тоники)?", "7", ["5", "8", "12"], "Семь разных ступеней, восьмая — повтор тоники октавой выше."]
  ],
  keyq: [
    ["Какой первый диез ставится в ключе?", "Фа♯", ["До♯", "Си♯", "Соль♯"], "Порядок диезов: фа, до, соль, ре, ля, ми, си."],
    ["Какой первый бемоль ставится в ключе?", "Си♭", ["Ми♭", "Фа♭", "Ля♭"], "Порядок бемолей: си, ми, ля, ре, соль, до, фа — диезы наоборот."],
    ["Какие знаки в ре мажоре?", "Фа♯ и до♯", ["Фа♯", "Си♭ и ми♭", "До♯ и соль♯"], "Ре мажор — два диеза: фа и до."],
    ["Какой знак в фа мажоре?", "Си♭", ["Фа♯", "Ми♭", "Без знаков"], "Фа мажор — один бемоль, си."],
    ["Какие знаки в си-бемоль мажоре?", "Си♭ и ми♭", ["Си♭", "Ми♭ и ля♭", "Фа♯ и до♯"], "Два бемоля: си и ми."],
    ["Какой знак в соль мажоре?", "Фа♯", ["До♯", "Си♭", "Без знаков"], "Соль мажор — один диез, фа."],
    ["Чем ключевой знак отличается от случайного?", "Действует на всё произведение, на все октавы", ["Действует только до конца такта", "Ставится только над нотой", "Отменяет диез"], "Ключевые знаки стоят у ключа в каждой строке. Случайный знак действует до конца такта и только на свою ноту."]
  ],
  meter: [
    ["Что показывает верхняя цифра размера?", "Сколько долей в такте", ["Какой длительности доля", "Темп", "Сколько тактов в пьесе"], "Верхняя цифра — число долей, нижняя — длительность одной доли."],
    ["Что показывает нижняя цифра размера?", "Какой длительностью считается доля", ["Сколько долей в такте", "Громкость", "Сколько нот в такте"], "4 внизу — доля равна четверти, 8 — восьмой."],
    ["Что такое затакт?", "Неполный такт перед первой сильной долей", ["Последний такт пьесы", "Пауза перед началом", "Такт с триолью"], "Мелодия может начинаться со слабой доли — это затакт."],
    ["Какая доля в такте сильная?", "Первая", ["Последняя", "Вторая", "Любая"], "Сильная доля — первая, сразу после тактовой черты."],
    ["Где в размере 4/4 относительно сильная доля?", "На третьей", ["На второй", "На четвёртой", "Её нет"], "4/4: первая — сильная, третья — относительно сильная, вторая и четвёртая — слабые."],
    ["Что такое тактовая черта?", "Вертикальная линия перед сильной долей", ["Знак паузы", "Линия под нотой", "Знак повтора"], "Тактовая черта отделяет такты и стоит перед сильной долей."]
  ]
};
const bankQ = (k, i) => { const [q, r, w, e] = i != null ? BANK[k][i] : thR(BANK[k]); return mcq(q, r, w, e); };
const RANGE = {t: [27, 41], b: [15, 29]};
const TERMS = [
  ["Largo", "очень медленно, широко"], ["Adagio", "медленно, спокойно"], ["Andante", "неторопливо, шагом"], ["Moderato", "умеренно"],
  ["Allegro", "быстро, оживлённо"], ["Presto", "очень быстро"], ["pp", "очень тихо"], ["p", "тихо"], ["mp", "не очень тихо"], ["mf", "не очень громко"],
  ["f", "громко"], ["ff", "очень громко"], ["crescendo", "постепенно громче"], ["diminuendo", "постепенно тише"], ["ritardando", "постепенно замедляя"],
  ["accelerando", "постепенно ускоряя"], ["a tempo", "в прежнем темпе"]
];
const DUR = {w: ["Целая", 4], h: ["Половинная", 2], q: ["Четверть", 1], e: ["Восьмая", .5]};
const frac = v => ({.5: "½", 1.5: "1½"})[v] || String(v);

const GEN = {
  hilo() {
    const a = thInt(55, 72), d = thR([1, 2, 3, 4, 5, 7]) * thR([1, -1]), b = a + d;
    return {q: "Второй звук выше или ниже первого?", play: [[a, 0], [b, .8]], auto: 1, opts: ["Выше", "Ниже"], ok: d > 0 ? 0 : 1,
      exp: `Второй звук ${d > 0 ? "выше" : "ниже"}: ${fl(nFull(nMk(a)))} → ${fl(nFull(nMk(b)))}.`};
  },
  prop: () => bankQ("prop"),
  read(cl) {
    cl = cl || "t"; const s = thInt(...RANGE[cl]);
    return {q: "Какая это нота?", v: st => stf({clef: cl, w: 150, items: [{s, d: "w", x: 82, c: st ? "ok" : ""}]}), play: [[sMidi(s), 0]],
      opts: TRU.slice(), c4: 1, ok: sL(s), exp: `${fl(sName(s))} ${sOct(s).replace(/ая$/, "ой")} октавы — ${posDesc(s, cl)}.`};
  },
  readT() { return GEN.read("t"); },
  readB() { return GEN.read("b"); },
  place(cl) {
    cl = cl || "t"; const [lo, hi] = RANGE[cl], l = thInt(0, 6);
    return {q: `Поставьте на стан ноту <b>${TRU[l]}</b>`, inp: "stf", chk: s => sL(s) === l,
      v: st => stf({clef: cl, w: 150, big: 1, inp: st ? null : {x: 82, lo, hi}, items: st ? [{s: st.val, d: "w", x: 82, c: st.ok ? "ok" : "bad"}].concat(st.ok ? [] : [{s: thNear(st.val, l), d: "w", x: 112, c: "ok"}]) : []}),
      exp: (() => { const ss = []; for (let s = lo; s <= hi; s++) if (sL(s) === l) ss.push(posDesc(s, cl)); return `${TRU[l][0].toUpperCase() + TRU[l].slice(1)} пишется ${ss.join(" или ")}.`; })()};
  },
  placeT() { return GEN.place("t"); },
  placeB() { return GEN.place("b"); },
  kbName() {
    const m = 60 + thR([0, 12]) + TL[thInt(0, 6)];
    return {q: "Как называется отмеченная клавиша?", v: st => kbd({from: 60, oct: 2, c: 1, marks: {[m]: st ? "ok" : "hl"}}), play: [[m, 0]], opts: TRU.slice(), c4: 1, ok: TL.indexOf(m % 12),
      exp: `Это ${TRU[TL.indexOf(m % 12)]}. Ориентир — до: белая клавиша слева от двух чёрных.`};
  },
  kbFind() {
    const l = thInt(0, 6);
    return {q: `Нажмите клавишу <b>${TRU[l]}</b>`, inp: "kb", chk: m => m % 12 === TL[l],
      v: st => kbd({from: 60, oct: 2, inp: !st, marks: st ? Object.assign({[st.val]: st.ok ? "ok" : "bad"}, st.ok ? {} : {[60 + TL[l]]: "ok", [72 + TL[l]]: "ok"}) : {}}),
      exp: `${TRU[l][0].toUpperCase() + TRU[l].slice(1)}: ${["слева от двух чёрных", "между двумя чёрными", "справа от двух чёрных", "слева от трёх чёрных", "между первой и второй из трёх чёрных", "между второй и третьей из трёх чёрных", "справа от трёх чёрных"][l]}.`};
  },
  oct() {
    const cl = thR(["t", "b"]), s = cl === "t" ? thInt(26, 42) : thInt(12, 30), o = Math.floor(s / 7);
    const opts = cl === "t" ? [3, 4, 5, 6] : [1, 2, 3, 4];
    return {q: "В какой октаве эта нота?", v: st => stf({clef: cl, w: 150, items: [{s, d: "w", x: 82, c: st ? "ok" : ""}]}), play: [[sMidi(s), 0]],
      opts: opts.map(i => OCTNOM[i][0].toUpperCase() + OCTNOM[i].slice(1)), ok: opts.indexOf(o),
      exp: `${fl(sName(s))} ${OCTNOM[o].replace(/ая$/, "ой")} октавы. ${cl === "t" ? "В скрипичном ключе до первой октавы — на первой добавочной снизу." : "В басовом ключе до первой октавы — на первой добавочной сверху."}`};
  },
  tonSemi() {
    const a = thInt(60, 81), d = thR([1, 2]), b = a + d, ear = Math.random() < .35;
    const na = nName(nMk(a)), nb = nName(nMk(b));
    return {q: ear ? "Между звуками тон или полутон?" : `${fl(na)} — ${fl(nb)}: тон или полутон?`, play: [[a, 0], [b, .7]], auto: ear ? 1 : 0,
      v: st => ear && !st ? "" : kbd({from: 60, oct: 2, c: 1, top: 1, marks: {[a]: st ? "ok" : "hl", [b]: st ? "ok" : "hl"}}),
      opts: ["Полутон", "Тон"], ok: d - 1, exp: d === 1 ? "Соседние клавиши, между ними ничего нет — полутон." : "Через одну клавишу — два полутона, то есть тон."};
  },
  accRead() {
    let s, a; do { s = thInt(28, 39); a = thR([1, -1]); } while (!nOk({s, a}));
    const right = sName(s, a), w = [[s, -a], [s, 0], [s + 1, a], [s - 1, -a], [s + 1, -a]].filter(([x, y]) => nOk({s: x, a: y})).map(([x, y]) => sName(x, y)).filter(x => x !== right);
    return Object.assign(mcq("Какая это нота?", right, [...new Set(w)], `${a > 0 ? "Диез повышает" : "Бемоль понижает"} звук на полутон: ${fl(right)}.`),
      {v: st => stf({clef: "t", w: 150, items: [{s, a, d: "w", x: 82, c: st ? "ok" : ""}]}), play: [[sMidi(s, a), 0]]});
  },
  kbAcc() {
    const pc = thR([1, 3, 6, 8, 10]), sh = Math.random() < .5, l = sh ? TL.indexOf(pc - 1) : TL.indexOf(pc + 1), a = sh ? 1 : -1;
    const nm = TRU[l] + TACC[a];
    return {q: `Нажмите клавишу <b>${fl(nm)}</b>`, inp: "kb", chk: m => m % 12 === pc,
      v: st => kbd({from: 60, oct: 2, c: 1, inp: !st, marks: st ? Object.assign({[st.val]: st.ok ? "ok" : "bad"}, st.ok ? {} : {[60 + pc]: "ok", [72 + pc]: "ok"}) : {}}),
      exp: `${fl(nm)} — чёрная клавиша ${a > 0 ? "справа от " + TRU[l] : "слева от " + TRU[l]}.`};
  },
  enh() {
    const P = [["до♯", "ре♭"], ["ре♯", "ми♭"], ["фа♯", "соль♭"], ["соль♯", "ля♭"], ["ля♯", "си♭"], ["ми♯", "фа"], ["си♯", "до"], ["фа♭", "ми"], ["до♭", "си"]];
    const p = thR(P), i = thInt(0, 1), all = [...new Set(P.flat())].filter(x => x !== p[0] && x !== p[1]);
    return mcq(`Какой звук равен ${fl(p[i])}?`, p[1 - i], thShuf(all), `${fl(p[0])} и ${fl(p[1])} — одна и та же клавиша, разные названия.`);
  },
  semiKind() {
    const ch = Math.random() < .5;
    let s = thInt(28, 34), a1, a2, s2;
    if (ch) { a1 = thR([0, -1]); a2 = a1 + 1; s2 = s; if (!nOk({s, a: a1}) || !nOk({s, a: a2})) { a1 = 0; a2 = 1; if (!nOk({s, a: 1})) { a1 = -1; a2 = 0; } } }
    else { s2 = s + 1; a1 = 0; a2 = 0; const d = sMidi(s2) - sMidi(s); if (d === 2) { if (Math.random() < .5 && nOk({s, a: 1})) a1 = 1; else a2 = -1; } }
    const n1 = sName(s, a1), n2 = sName(s2, a2);
    return {q: `${fl(n1)} — ${fl(n2)}: какой это полутон?`, v: st => stf({clef: "t", w: 170, items: [{s, a: a1, d: "w", x: 70}, {s: s2, a: a2, as: a2 === 0 && s2 === s ? "n" : undefined, d: "w", x: 120}]}),
      play: [[sMidi(s, a1), 0], [sMidi(s2, a2), .7]], opts: ["Диатонический", "Хроматический"], ok: ch ? 1 : 0,
      exp: ch ? "Одно и то же название, меняется только знак — хроматический полутон." : "Соседние названия звуков — диатонический полутон."};
  },
  durName() {
    const d = thR(["w", "h", "q", "e"]), s = thR([31, 33, 35, 37]);
    return {q: "Какая это длительность?", v: st => stf({clef: "t", w: 150, items: [{s, d, x: 82, c: st ? "ok" : ""}]}), opts: ["Целая", "Половинная", "Четверть", "Восьмая"], ok: "whqe".indexOf(d),
      exp: {w: "Целая — пустая головка без штиля.", h: "Половинная — пустая головка со штилем.", q: "Четверть — закрашенная головка со штилем.", e: "Восьмая — закрашенная головка, штиль и флажок."}[d]};
  },
  durBeats() {
    const [d, dot] = thR([["w", 0], ["h", 0], ["h", 1], ["q", 0], ["q", 1], ["e", 0]]), v = DUR[d][1] * (dot ? 1.5 : 1);
    const opts = ["½", "1", "1½", "2", "3", "4"];
    return {q: "Сколько четвертей длится эта нота?", v: st => stf({clef: "t", w: 150, items: [{s: 33, d, dot, x: 78, c: st ? "ok" : ""}]}), opts, c4: 0, ok: opts.indexOf(frac(v)),
      exp: `${DUR[d][0]}${dot ? " с точкой" : ""} = ${frac(v)} ${v === 1 ? "четверть" : "четверти"}.${dot ? " Точка добавляет половину длительности." : ""}`};
  },
  durSum() {
    const T = thR([2, 3, 4]), items = []; let r = T * 2;
    while (r > 0) { const c = [8, 4, 2, 2, 1].filter(x => x <= r && (x !== 1 || r >= 2)); let e = thR(c); if (e === 1) { items.push("e", "e"); r -= 2; continue; } items.push(e === 8 ? "w" : e === 4 ? "h" : "q"); r -= e; }
    const opts = ["2", "3", "4", "5"];
    return {q: "Сколько всего четвертей в этих нотах?", v: () => stf({clef: "t", w: 60 + items.length * 30, gap: 30, items: items.map((d, i) => ({s: [31, 33, 35, 32, 34][i % 5], d}))}),
      opts, c4: 1, ok: opts.indexOf(String(T)), exp: items.map(d => frac(DUR[d][1])).join(" + ") + " = " + T + "."};
  },
  meterQ: () => bankQ("meter"),
  meter() {
    const [a, b] = thR([[2, 4], [3, 4], [4, 4], [3, 8]]);
    const L = (x, y) => `${x} доли, доля — ${{4: "четверть", 8: "восьмая", 2: "половинная"}[y]}`;
    const r = L(a, b), w = [L(a, 2), L(a, b === 4 ? 8 : 4), L(a === 3 ? 2 : 3, b), L(a + 1, b)].filter(x => x !== r);
    return Object.assign(mcq(`Размер ${a}/${b}: сколько долей в такте и какая доля?`, r, [...new Set(w)], `Верхняя цифра — ${a} доли, нижняя — каждая доля ${b === 4 ? "четверть" : "восьмая"}.`),
      {v: () => stf({clef: "t", w: 110, time: [a, b], items: []})});
  },
  barFill() {
    const [a, b] = thR([[2, 4], [3, 4], [4, 4]]), T = a * 2, miss = thR([1, 2, 4, 6].filter(x => x < T)), items = [];
    let r = T - miss;
    while (r > 0) { const c = [4, 2, 2].filter(x => x <= r); const e = c.length ? thR(c) : 1; items.push(e === 4 ? "h" : e === 2 ? "q" : "e"); r -= e; }
    const nm = {1: "Восьмая", 2: "Четверть", 4: "Половинная", 6: "Половинная с точкой"};
    const opts = ["Восьмая", "Четверть", "Половинная", "Половинная с точкой"];
    return {q: "Какой длительности не хватает до полного такта?", v: () => stf({clef: "t", w: 90 + items.length * 32 + 34, time: [a, b], gap: 32, items: items.map((d, i) => ({s: [33, 31, 35, 32][i % 4], d})).concat([{qm: 1, x: 60 + items.length * 32 + 24}]), end: 1}),
      opts, ok: opts.indexOf(nm[miss]), exp: `В такте ${a}/${b} — ${a} четверти. Не хватает ${frac(miss / 2)} — это ${nm[miss].toLowerCase()}.`};
  },
  meterEar() {
    const n = thR([2, 3]), m = thR([60, 62, 64, 65, 67]), list = [];
    for (let i = 0; i < n * 4; i++) { const t = i * .48; list.push([m, t]); if (i % n === 0) { list.push([m - 12, t]); list.push([m + 7, t]); } }
    return {q: "Сколько долей в такте: на 2 или на 3?", play: list, pdur: .35, auto: 1, opts: ["На 2 — размер 2/4", "На 3 — размер 3/4"], ok: n - 2,
      exp: `Сильная доля (аккорд) повторяется через ${n === 2 ? "одну" : "две"} слабые — это ${n === 2 ? "двудольный" : "трёхдольный"} размер.`};
  },
  ivStaff() {
    const n = thInt(0, 7), s = thInt(28, 39 - n), s2 = s + n, harm = Math.random() < .5;
    const opts = IVN.map(x => x[0].toUpperCase() + x.slice(1));
    const items = harm ? [{ch: [s, s2], d: "w", x: 80}] : [{s, d: "w", x: 60}, {s: s2, d: "w", x: 110}];
    return {q: "Какой это интервал?", v: st => stf({clef: "t", w: 160, items: items.map(x => Object.assign({}, x, {c: st ? "ok" : ""}))}), play: harm ? chP([sMidi(s), sMidi(s2)]) : [[sMidi(s), 0], [sMidi(s2), .7]],
      opts, c4: 0, ok: n, exp: `Считаем ступени вместе с крайними: ${Array.from({length: n + 1}, (_, i) => TRU[sL(s + i)]).join("–")} — ${n + 1}. Это ${IVN[n]}.`};
  },
  ivBuild() {
    const n = thInt(1, 7), up = true, s = thInt(28, 39 - n);
    return {q: `Постройте <b>${IVA[n]}</b> вверх от ${fl(sName(s))}`,
      inp: "stf", chk: x => x === s + n,
      v: st => stf({clef: "t", w: 170, big: 1, inp: st ? null : {x: 112, lo: s, hi: Math.min(43, s + 9)}, items: [{s, d: "w", x: 62}].concat(st ? [{s: st.val, d: "w", x: 112, c: st.ok ? "ok" : "bad"}].concat(st.ok ? [] : [{s: s + n, d: "w", x: 140, c: "ok"}]) : [])}),
      play: [[sMidi(s), 0], [sMidi(s + n), .7]],
      exp: `${IVN[n][0].toUpperCase() + IVN[n].slice(1)} — ${n + 1} ступеней: ${Array.from({length: n + 1}, (_, i) => TRU[sL(s + i)]).join("–")}.`};
  },
  scaleQ: () => bankQ("scale"),
  deg() {
    const K = thR(KEYS), i = thInt(0, 6), N = degNote(K, i);
    return {q: `${K.n[0].toUpperCase() + K.n.slice(1)}: какая ступень у ноты ${fl(N.name)}?`, opts: ROMAN.slice(), c4: 1, ok: i,
      exp: `Гамма: ${MAJ.map((_, j) => degNote(K, j).name).map((x, j) => j === i ? "<b>" + x + "</b>" : x).join(" ")} — ${N.name} стоит на ${ROMAN[i]} ступени.`.replace(/([♭♯])/g, '<span class="fl">$1</span>')};
  },
  stable() {
    const i = thInt(0, 6), st = [0, 2, 4].includes(i);
    return {q: `${ROMAN[i]} ступень — устойчивая или неустойчивая?`, opts: ["Устойчивая", "Неустойчивая"], ok: st ? 0 : 1,
      exp: st ? "I, III и V — устойчивые: из них складывается тоническое трезвучие." : `Неустойчивая — тянется в соседнюю устойчивую: ${ {1: "II → I или III", 3: "IV → III", 5: "VI → V", 6: "VII → I"}[i] }.`};
  },
  degEar() {
    const K = thR(KEYS.slice(0, 4)), base = 60 + TL[K.l] - (TL[K.l] > 5 ? 12 : 0), i = thInt(0, 6), m = base + MAJ[i];
    return {q: "Прозвучало тоническое трезвучие, потом звук. Какая это ступень?", play: [[base, 0], [base + 4, 0], [base + 7, 0], [m, 1.3]], auto: 1, opts: ROMAN.slice(), c4: 1, ok: i,
      exp: `${K.n[0].toUpperCase() + K.n.slice(1)}, звук ${fl(degNote(K, i).name)} — ${ROMAN[i]} ступень. Сравнивайте с тоникой и пропевайте ступени вниз до неё.`};
  },
  keySig() {
    const K = thR(KEYS), cl = thR(["t", "b"]);
    return Object.assign(mcq("Какая тональность (мажор)?", K.n[0].toUpperCase() + K.n.slice(1), KEYS.filter(x => x !== K).map(x => x.n[0].toUpperCase() + x.n.slice(1)), `Знаки: ${fl(keySigTxt(K.k))} — ${K.n}.${K.k > 0 ? " Тоника на полтона выше последнего диеза." : K.k < -1 ? " Тоника — предпоследний бемоль." : ""}`),
      {v: () => stf({clef: cl, w: 120, key: K.k, items: []})});
  },
  keyQ: () => bankQ("keyq"),
  term() {
    const [t, m] = thR(TERMS), rev = Math.random() < .4, oth = TERMS.filter(x => x[0] !== t);
    return rev ? mcq(`Как обозначить «${m}»?`, t, thShuf(oth).map(x => x[0]), `${t} — ${m}.`) : mcq(`Что значит <b>${t}</b>?`, m[0].toUpperCase() + m.slice(1), thShuf(oth).map(x => x[1][0].toUpperCase() + x[1].slice(1)), `${t} — ${m}.`);
  }
};
function thNear(s, l) { for (let d = 0; d < 7; d++) { if (sL(s + d) === l) return s + d; if (sL(s - d) === l) return s - d; } return s; }

/* ---------- Ступень 2: интервалы с качеством, тональности, минор, аккорды ---------- */
const cap = t => t[0].toUpperCase() + t.slice(1);
const IVQ = [["ч1", 0, 0, "чистая прима"], ["м2", 1, 1, "малая секунда"], ["б2", 1, 2, "большая секунда"], ["м3", 2, 3, "малая терция"], ["б3", 2, 4, "большая терция"],
  ["ч4", 3, 5, "чистая кварта"], ["ув4", 3, 6, "увеличенная кварта"], ["ум5", 4, 6, "уменьшённая квинта"], ["ч5", 4, 7, "чистая квинта"], ["м6", 5, 8, "малая секста"],
  ["б6", 5, 9, "большая секста"], ["м7", 6, 10, "малая септима"], ["б7", 6, 11, "большая септима"], ["ч8", 7, 12, "чистая октава"]];
const ivq = c => IVQ.find(x => x[0] === c);
const ivAcc = n => n.replace(/ая /g, "ую ").replace(/а$/, "у").replace(/ия$/, "ию");
const semiW = n => n + " " + plural(n, ["полутон", "полутона", "полутонов"]);
function ivUp(s, a, c) { const q = ivq(c), s2 = s + q[1]; return {s: s2, a: sMidi(s, a) + q[2] - sMidi(s2, 0)}; }
function ivPick(codes, lo = 28, hi = 33) {
  for (let k = 0; k < 400; k++) {
    const c = thR(codes), s = thInt(lo, hi), a = thR([0, 0, 0, 1, -1]);
    if (!nOk({s, a})) continue;
    const u = ivUp(s, a, c); if (Math.abs(u.a) <= 1 && nOk(u)) return {c, s, a, u};
  }
  return {c: "б3", s: 28, a: 0, u: {s: 30, a: 0}};
}
const IV12 = ["м2", "б2", "м3", "б3", "ч4", "ув4", "ч5", "м6", "б6", "м7", "б7", "ч8"];
const ivShort = c => c === "ув4" ? "тритон" : c;
// Все мажорные тональности квинтового круга
const MAJK = [["до", 0, 0, 0], ["соль", 4, 0, 1], ["ре", 1, 0, 2], ["ля", 5, 0, 3], ["ми", 2, 0, 4], ["си", 6, 0, 5], ["фа-диез", 3, 1, 6], ["до-диез", 0, 1, 7],
  ["фа", 3, 0, -1], ["си-бемоль", 6, -1, -2], ["ми-бемоль", 2, -1, -3], ["ля-бемоль", 5, -1, -4], ["ре-бемоль", 1, -1, -5], ["соль-бемоль", 4, -1, -6], ["до-бемоль", 0, -1, -7]]
  .map(([t, l, a, k]) => ({n: t + " мажор", t, l, a, k}));
const keyWord = (l, a) => TRU[l] + (a > 0 ? "-диез" : a < 0 ? "-бемоль" : "");
const relMinOf = K => { const N = degNote(K, 5); return {n: keyWord(N.l, N.a) + " минор", l: N.l, a: N.a, k: K.k}; };
const signsTxt = k => k === 0 ? "без знаков" : Math.abs(k) + " " + (k > 0 ? plural(k, ["диез", "диеза", "диезов"]) : plural(-k, ["бемоль", "бемоля", "бемолей"]));
const SHARPS = ["фа", "до", "соль", "ре", "ля", "ми", "си"], FLATS = ["си", "ми", "ля", "ре", "соль", "до", "фа"];
const signsList = k => k > 0 ? SHARPS.slice(0, k).map(x => x + "♯").join(", ") : k < 0 ? FLATS.slice(0, -k).map(x => x + "♭").join(", ") : "";
// Минор: 0 — натуральный, 1 — гармонический, 2 — мелодический (вверх)
const MIN = [0, 2, 3, 5, 7, 8, 10];
function minNote(l, a, i, kind) {
  const l2 = (l + i) % 7, add = (kind >= 1 && i === 6) || (kind === 2 && i === 5) ? 1 : 0, pc = (TL[l] + a + MIN[i] + add + 24) % 12;
  const ac = ((pc - TL[l2] + 18) % 12) - 6; return {l: l2, a: ac, name: TRU[l2] + TACC[ac]};
}
const MKIND = ["Натуральный", "Гармонический", "Мелодический"];
const MINT = [[5, 0], [2, 0], [1, 0], [4, 0], [0, 0], [6, 0]];   // ля, ми, ре, соль, до, си минор — для звука и нот
// Трезвучия
const TRI = [["Б53", [0, 4, 7], "Большое (мажорное)"], ["М53", [0, 3, 7], "Малое (минорное)"], ["Ув53", [0, 4, 8], "Увеличенное"], ["Ум53", [0, 3, 6], "Уменьшённое"]];
function triad(s, a, ti) { const r = sMidi(s, a); return [0, 2, 4].map((st, i) => { const s2 = s + st; return {s: s2, a: r + TRI[ti][1][i] - sMidi(s2, 0)}; }); }
function triPick(types, lo = 28, hi = 32) {
  for (let k = 0; k < 400; k++) { const ti = thR(types), s = thInt(lo, hi), a = thR([0, 0, 0, 1, -1]); if (!nOk({s, a})) continue; const n = triad(s, a, ti); if (n.every(x => Math.abs(x.a) <= 1 && nOk(x))) return {ti, n}; }
  return {ti: 0, n: triad(28, 0, 0)};
}
const invert = (n, k) => k === 0 ? n : k === 1 ? [n[1], n[2], {s: n[0].s + 7, a: n[0].a}] : [n[2], {s: n[0].s + 7, a: n[0].a}, {s: n[1].s + 7, a: n[1].a}];
const chItem = (n, c, x) => ({ch: n.map(q => q.s), as: n.map(q => q.a), d: "w", c, x});
const nMs = n => n.map(q => sMidi(q.s, q.a));
const arpCh = ms => ms.map((m, i) => [m, i * .45]).concat(ms.map(m => [m, ms.length * .45 + .2]));
// Ступени тональности как ноты на стане: буква → знак
const keyAcc = K => { const m = {}; for (let i = 0; i < 7; i++) { const N = degNote(K, i); m[N.l] = N.a; } return m; };
const degTri = (K, i) => [0, 2, 4].map(d => degNote(K, (i + d) % 7).name).join("–");
const KEYS2 = MAJK.filter(K => Math.abs(K.k) <= 4);
const TSD = [[0, "T", "тоника"], [3, "S", "субдоминанта"], [4, "D", "доминанта"]];
const BANK2 = {
  inv: [["Сумма интервала и его обращения (по числу ступеней) равна…", "9", ["8", "7", "12"], "Терция ↔ секста: 3 + 6 = 9. Секунда ↔ септима: 2 + 7 = 9."],
    ["Во что обращается малый интервал?", "В большой", ["В малый", "В чистый", "В увеличенный"], "Малые ↔ большие, чистые ↔ чистые, увеличенные ↔ уменьшённые."],
    ["Во что обращается увеличенная кварта?", "В уменьшённую квинту", ["В чистую квинту", "В увеличенную квинту", "В малую сексту"], "Тритоны обращаются друг в друга: ув4 ↔ ум5."],
    ["Во что обращается чистая кварта?", "В чистую квинту", ["В чистую кварту", "В большую сексту", "В уменьшённую квинту"], "4 + 5 = 9, чистые остаются чистыми."]],
  minor: [["Какая формула у натурального минора?", "Т – П – Т – Т – П – Т – Т", ["Т – Т – П – Т – Т – Т – П", "Т – П – Т – Т – Т – П – Т", "П – Т – Т – П – Т – Т – Т"], "Полутоны в миноре — между II–III и V–VI ступенями."],
    ["На каком расстоянии от тоники мажора стоит тоника параллельного минора?", "На малую терцию ниже", ["На большую терцию ниже", "На чистую квинту выше", "На тон ниже"], "Тоника минора — VI ступень мажора, на м3 ниже его тоники."],
    ["Что общего у параллельных тональностей?", "Одинаковые ключевые знаки", ["Одна тоника", "Одна и та же гамма вверх", "Одинаковое трезвучие на I"], "Звукоряд один, а тоники разные: до мажор и ля минор — без знаков."],
    ["Какая ступень повышается в гармоническом миноре?", "VII", ["VI", "III", "II"], "Повышенная VII становится вводным тоном к тонике."],
    ["Какие ступени повышаются в мелодическом миноре вверх?", "VI и VII", ["Только VII", "III и VII", "IV и VII"], "Вверх — VI и VII повышены, вниз поют натуральный минор."],
    ["Какой характерный интервал появляется в гармоническом миноре между VI и VII?", "Увеличенная секунда", ["Малая секунда", "Большая секунда", "Малая терция"], "VI осталась на месте, VII поднялась — между ними полтора тона, ув2."]],
  par: [["Чем одноимённые тональности отличаются друг от друга?", "Ладом: одна мажорная, другая минорная", ["Тоникой", "Только темпом", "Ничем"], "Тоника общая (до мажор — до минор), лад разный."],
    ["На сколько знаков отличаются одноимённые тональности?", "На 3", ["На 1", "На 2", "На 4"], "У минора на 3 бемоля больше (или на 3 диеза меньше): до мажор — 0, до минор — 3 бемоля."],
    ["Какая ступень понижается в гармоническом мажоре?", "VI", ["VII", "III", "II"], "Пониженная VI даёт мажору «минорную» краску субдоминанты."],
    ["Какой звук понижен в гармоническом до мажоре?", "Ля♭", ["Си♭", "Ми♭", "Ре♭"], "VI ступень до мажора — ля, в гармоническом мажоре — ля♭."]],
  d7: [["На какой ступени строится D7?", "На V", ["На IV", "На VII", "На I"], "Доминантсептаккорд — септаккорд на доминанте, V ступени."],
    ["Из чего складывается D7?", "Большое трезвучие + малая септима", ["Малое трезвучие + малая септима", "Большое трезвучие + большая септима", "Две малые терции"], "Б53 и сверху ещё м3: от баса до верха — м7."],
    ["Куда разрешается D7?", "В тоническое трезвучие", ["В субдоминанту", "В доминанту", "В VI ступень"], "Доминанта — напряжение, разрешение — тоника."],
    ["Куда идёт вводный тон (VII) при разрешении D7?", "Вверх в I", ["Вниз в VI", "Остаётся", "Вверх в II"], "VII на полутон ниже тоники и уходит в неё."],
    ["Куда идёт септима D7 (IV ступень) при разрешении?", "Вниз в III", ["Вверх в V", "Остаётся", "Вниз в II"], "Септима — диссонанс, разрешается вниз на ступень."],
    ["Как называется обращение D7 с терцией в басу?", "D65 — квинтсекстаккорд", ["D43 — терцквартаккорд", "D2 — секундаккорд", "D64 — квартсекстаккорд"], "Терция D7 — VII ступень. В басу — D65."],
    ["Как называется обращение D7 с квинтой в басу?", "D43 — терцквартаккорд", ["D65 — квинтсекстаккорд", "D2 — секундаккорд", "D6 — секстаккорд"], "Квинта D7 — II ступень. В басу — D43."],
    ["Как называется обращение D7 с септимой в басу?", "D2 — секундаккорд", ["D43 — терцквартаккорд", "D65 — квинтсекстаккорд", "D7 — септаккорд"], "Септима D7 — IV ступень. В басу — D2, разрешается в T6."]],
  trit: [["Сколько тонов в тритоне?", "3", ["2", "2½", "4"], "Тритон — три целых тона: и ув4, и ум5."],
    ["На какой ступени мажора строится увеличенная кварта?", "На IV", ["На VII", "На V", "На II"], "IV–VII: например, фа–си в до мажоре."],
    ["На какой ступени мажора строится уменьшённая квинта?", "На VII", ["На IV", "На II", "На VI"], "VII–IV: си–фа в до мажоре."],
    ["Как разрешается увеличенная кварта?", "Расходится в сексту", ["Сходится в терцию", "Расходится в октаву", "Сходится в приму"], "Оба звука идут в стороны (IV→III, VII→I) — получается секста."],
    ["Как разрешается уменьшённая квинта?", "Сходится в терцию", ["Расходится в сексту", "Сходится в секунду", "Расходится в октаву"], "VII→I вверх, IV→III вниз — звуки сходятся в терцию."],
    ["Какие интервалы в ладу называют устойчивыми?", "Построенные из звуков I, III и V", ["Все чистые", "Все большие", "Все интервалы от тоники"], "Например ч5 I–V, б3 I–III, м3 III–V."]],
  rhy: [["Что такое синкопа?", "Перенос ударения со сильной доли на слабую", ["Пауза на сильной доле", "Очень быстрый темп", "Три ноты вместо двух"], "Звук начинается на слабой доле и тянется через сильную — акцент смещается."],
    ["Что такое триоль?", "Три ноты на месте двух такой же длительности", ["Три ноты на месте четырёх", "Аккорд из трёх звуков", "Размер на три"], "Триоль восьмых занимает одну четверть — как две обычные восьмые."],
    ["Что такое дуоль?", "Две ноты на месте трёх", ["Две ноты на месте одной", "Две паузы подряд", "Двудольный размер"], "Дуоль встречается в размерах с делением на три: 3/8, 6/8."],
    ["Сколько нот в квинтоли?", "5", ["4", "3", "6"], "Квинтоль — пять нот на месте четырёх."],
    ["Какой размер сложный?", "6/8", ["3/4", "2/4", "5/4"], "Сложный размер — сумма одинаковых простых: 6/8 = 3/8 + 3/8."],
    ["Какой размер смешанный?", "5/4", ["6/8", "4/4", "3/8"], "Смешанный — из разных простых: 5/4 = 2/4 + 3/4 или 3/4 + 2/4."]]
};
const bank2 = k => { const [q, r, w, e] = thR(BANK2[k]); return mcq(q, r, w, e); };
Object.assign(GEN, {
  ivQual() {
    const P = ivPick(IV12.concat(["ум5", "ч8"]).filter(c => c !== "ч8" || Math.random() < .3)), q = ivq(P.c), harm = Math.random() < .5;
    const right = cap(q[3]), near = IVQ.filter(x => x[0] !== P.c && Math.abs(x[1] - q[1]) <= 1).map(x => cap(x[3]));
    const n1 = sName(P.s, P.a), n2 = sName(P.u.s, P.u.a);
    return Object.assign(mcq("Какой это интервал?", right, thShuf(near), `${n1}–${n2}: ${q[1] + 1} ${plural(q[1] + 1, ["ступень", "ступени", "ступеней"])} и ${semiW(q[2])} — ${q[3]}.`),
      {v: st => stf({clef: "t", w: 170, items: harm ? [Object.assign(chItem([{s: P.s, a: P.a}, P.u], st ? "ok" : ""), {x: 90})] : [{s: P.s, a: P.a, d: "w", x: 70, c: st ? "ok" : ""}, {s: P.u.s, a: P.u.a, d: "w", x: 120, c: st ? "ok" : ""}]}),
        play: harm ? chP([sMidi(P.s, P.a), sMidi(P.u.s, P.u.a)]) : [[sMidi(P.s, P.a), 0], [sMidi(P.u.s, P.u.a), .7]]});
  },
  ivSemi() {
    const q = thR(IVQ.slice(1)), opts = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
    return {q: `Сколько полутонов в интервале «${q[3]}»?`, opts, c4: 1, ok: q[2] - 1, exp: `${cap(q[3])} — ${semiW(q[2])}.`};
  },
  ivKb() {
    let base, c, t, nm;
    for (;;) { c = thR(IV12.concat(["ум5"])); base = thInt(60, 71); t = base + ivq(c)[2]; if (t <= 83) break; }
    const bn = nName(nMk(base));
    return {q: `Найдите на клавиатуре ${ivAcc(ivq(c)[3])} вверх от ${fl(bn)}`, inp: "kb", chk: m => m === t,
      v: st => kbd({from: 60, oct: 2, c: 1, inp: !st, marks: Object.assign({[base]: "hl"}, st ? {[st.val]: st.ok ? "ok" : "bad", [t]: "ok"} : {})}),
      play: [[base, 0]], exp: `${cap(ivq(c)[3])} — ${semiW(ivq(c)[2])}: от ${fl(bn)} отсчитываем ${ivq(c)[2]} клавиш вверх.`};
  },
  ivEar() {
    const c = thR(IV12), base = thInt(55, 67), t = base + ivq(c)[2], harm = Math.random() < .4;
    return {q: "Какой интервал прозвучал?", play: harm ? chP([base, t]) : [[base, 0], [t, .75]], auto: 1, opts: IV12.map(ivShort), c4: 1, ok: IV12.indexOf(c),
      exp: `Это ${ivq(c)[3]} (${semiW(ivq(c)[2])}). Пропойте его — так интервал запоминается быстрее.`};
  },
  ivInv() {
    if (Math.random() < .35) return bank2("inv");
    const INV = {"м2": "б7", "б2": "м7", "м3": "б6", "б3": "м6", "ч4": "ч5", "ув4": "ум5", "ум5": "ув4", "ч5": "ч4", "м6": "б3", "б6": "м3", "м7": "б2", "б7": "м2"};
    const c = thR(Object.keys(INV)), q = ivq(c), inv = ivq(INV[c]);
    const right = cap(inv[3]), w = IVQ.filter(x => x !== inv && x !== q && Math.abs(x[1] - inv[1]) <= 1).map(x => cap(x[3]));
    return mcq(`Во что обращается ${q[3]}?`, right, thShuf(w), `Ступени: ${q[1] + 1} + ${inv[1] + 1} = 9. Полутоны: ${q[2]} + ${inv[2]} = 12.`);
  },
  ivComp() {
    const N = [["Нона", "секунда"], ["Децима", "терция"], ["Ундецима", "кварта"], ["Дуодецима", "квинта"], ["Терцдецима", "секста"], ["Квартдецима", "септима"]], i = thInt(0, 5);
    return Math.random() < .5 ? mcq(`Как называется ${N[i][1]} через октаву?`, N[i][0], N.filter((_, j) => j !== i).map(x => x[0]), `${N[i][0]} — ${N[i][1]}, расширенная на октаву: ${i + 9} ступеней.`)
      : mcq(`${N[i][0]} — это…`, cap(N[i][1]) + " + октава", N.filter((_, j) => j !== i).map(x => cap(x[1]) + " + октава"), `${N[i][0]} — ${i + 9} ступеней: ${N[i][1]} через октаву.`);
  },
  cons() {
    const K = {"ч1": 0, "ч8": 0, "ч5": 0, "ч4": 0, "м3": 1, "б3": 1, "м6": 1, "б6": 1, "м2": 2, "б2": 2, "м7": 2, "б7": 2, "ув4": 2, "ум5": 2}, c = thR(Object.keys(K));
    const opts = ["Совершенный консонанс", "Несовершенный консонанс", "Диссонанс"];
    return {q: `${cap(ivq(c)[3])} — это…`, opts, ok: K[c], play: chP([60, 60 + ivq(c)[2]]),
      exp: ["Совершенные консонансы — чистые интервалы: ч1, ч8, ч5, ч4. Звучат пусто и слитно.", "Несовершенные консонансы — терции и сексты: мягко и полно.", "Диссонансы — секунды, септимы и тритоны: звучат напряжённо и требуют разрешения."][K[c]]};
  },
  consEar() {
    const c = thR(IV12), base = thInt(55, 64), dis = ["м2", "б2", "м7", "б7", "ув4"].includes(c);
    return {q: "Консонанс или диссонанс?", play: chP([base, base + ivq(c)[2]]), auto: 1, opts: ["Консонанс", "Диссонанс"], ok: dis ? 1 : 0,
      exp: `Прозвучала ${ivq(c)[3]} — ${dis ? "диссонанс: звуки «трутся» друг о друга" : "консонанс: звуки сливаются"}.`};
  },
  keyCount() {
    const K = thR(MAJK.slice(1)), right = signsTxt(K.k), w = [K.k + (K.k > 0 ? 1 : -1), K.k - (K.k > 0 ? 1 : -1), -K.k, K.k + (K.k > 0 ? 2 : -2)].filter(x => x !== K.k && Math.abs(x) <= 7).map(signsTxt);
    return mcq(`Сколько знаков в тональности ${K.n}?`, right, [...new Set(w)], `${cap(K.n)}: ${signsTxt(K.k)} — ${signsList(K.k)}.`);
  },
  keySig7() {
    const K = thR(MAJK.slice(1)), cl = thR(["t", "b"]), w = MAJK.filter(x => x !== K && Math.abs(x.k - K.k) <= 2 || x.k === -K.k).filter(x => x !== K).map(x => cap(x.n));
    return Object.assign(mcq("Какая мажорная тональность?", cap(K.n), [...new Set(w)], `${signsTxt(K.k)} (${signsList(K.k)}) — ${K.n}.${K.k > 0 ? " Тоника на полутон выше последнего диеза." : K.k < -1 ? " Тоника — предпоследний бемоль." : ""}`),
      {v: () => stf({clef: cl, w: 160, key: K.k, items: []})});
  },
  relMin() {
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 6)), m = relMinOf(K), rev = Math.random() < .4;
    const others = MAJK.filter(x => x !== K && Math.abs(x.k - K.k) <= 3);
    if (rev) return mcq(`Параллельный мажор к тональности ${m.n}?`, cap(K.n), others.map(x => cap(x.n)), `${cap(m.n)} и ${K.n} — ${signsTxt(K.k)}. Мажор на малую терцию выше минора.`);
    return mcq(`Параллельный минор к тональности ${K.n}?`, cap(m.n), others.map(x => cap(relMinOf(x).n)), `Тоника минора — VI ступень мажора, на м3 ниже: ${m.n}, ${signsTxt(K.k)}.`);
  },
  minSig() {
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 5)), m = relMinOf(K), w = MAJK.filter(x => x !== K && Math.abs(x.k - K.k) <= 2).map(x => cap(relMinOf(x).n)).concat([cap(K.n)]);
    return Object.assign(mcq("Какой это минор?", cap(m.n), w, `${signsTxt(K.k)}: мажор — ${K.n}, его VI ступень — тоника минора: ${m.n}.`), {v: () => stf({clef: "t", w: 150, key: K.k, items: []})});
  },
  minorQ: () => bank2("minor"),
  minKindEar() {
    const [l, a] = thR(MINT.slice(0, 4)), kind = thInt(0, 2), b = 57 + ((TL[l] + a - 9 + 12) % 12);
    const ms = []; for (let i = 0; i < 7; i++) { const N = minNote(l, a, i, kind); ms.push(b + MIN[i] + ((kind >= 1 && i === 6) || (kind === 2 && i === 5) ? 1 : 0)); } ms.push(b + 12);
    return {q: "Какой вид минора прозвучал (вверх)?", play: seqP(ms, .38), pdur: .5, auto: 1, opts: MKIND, ok: kind,
      exp: ["Натуральный: VI и VII не изменены — звучит строго.", "Гармонический: повышена только VII — слышна увеличенная секунда между VI и VII.", "Мелодический: повышены VI и VII — верх гаммы звучит как мажор."][kind]};
  },
  minKindStaff() {
    const [l, a] = thR(MINT.slice(0, 4)), kind = thInt(0, 2), s0 = 28 + l - (l > 4 ? 7 : 0);
    const items = []; for (let i = 0; i <= 7; i++) { const N = minNote(l, a, i % 7, kind); items.push({s: s0 + i, a: N.a, d: "w"}); }
    return {q: `${cap(keyWord(l, a))} минор: какой это вид?`, v: st => stf({clef: "t", w: 270, gap: 27, items: items.map(x => Object.assign({}, x, {c: st ? "ok" : ""}))}),
      play: seqP(items.map(x => sMidi(x.s, x.a)), .38), opts: MKIND, ok: kind,
      exp: `${MKIND[kind]}: ${["знаков, кроме ключевых, нет", "повышена VII — " + minNote(l, a, 6, 1).name, "повышены VI и VII — " + minNote(l, a, 5, 2).name + " и " + minNote(l, a, 6, 2).name][kind]}.`.replace(/([♭♯])/g, '<span class="fl">$1</span>')};
  },
  minRaise() {
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 4)), m = relMinOf(K), N = minNote(m.l, m.a, 6, 1), nat = minNote(m.l, m.a, 6, 0);
    const w = [nat.name, minNote(m.l, m.a, 5, 2).name, TRU[(N.l + 1) % 7] + TACC[N.a], TRU[N.l] + TACC[N.a > 0 ? -1 : 1]].filter(x => x !== N.name);
    return mcq(`Какой звук повышен в гармоническом ${m.n.replace(/ минор$/, " миноре")}?`, cap(N.name), [...new Set(w)].map(cap), `VII ступень ${m.n.replace(/ минор$/, " минора")} — ${nat.name}, повышенная — ${N.name}.`);
  },
  parallel() {
    if (Math.random() < .45) return bank2("par");
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 4 && x.a === 0)), mk = K.k - 3;
    const w = [relMinOf(K).n, keyWord((K.l + 1) % 7, 0) + " минор", keyWord(K.l, 1) + " минор", keyWord((K.l + 4) % 7, 0) + " мажор"].map(cap);
    return mcq(`Одноимённая тональность к ${K.n.replace(" мажор", " мажору")}?`, cap(K.t + " минор"), w, `Тоника та же — ${K.t}. ${cap(K.t)} минор: ${signsTxt(mk)}${mk ? " (" + signsList(mk) + ")" : ""}.`);
  },
  harmMaj: () => bank2("par"),
  triadType() {
    const P = triPick([0, 1, 2, 3]);
    return {q: "Какое это трезвучие?", v: st => stf({clef: "t", w: 150, items: [chItem(P.n, st ? "ok" : "", 82)]}), play: arpCh(nMs(P.n)),
      opts: TRI.map(x => x[2]), ok: P.ti, exp: `${TRI[P.ti][2]}: ${["б3 + м3", "м3 + б3", "б3 + б3", "м3 + м3"][P.ti]} (${P.n.map(x => sName(x.s, x.a)).join("–")}).`.replace(/([♭♯])/g, '<span class="fl">$1</span>')};
  },
  triadEar() {
    const ti = thR([0, 1, 0, 1, 2, 3]), r = thInt(55, 65), ms = TRI[ti][1].map(x => r + x);
    return {q: "Какое трезвучие прозвучало?", play: arpCh(ms), auto: 1, opts: TRI.map(x => x[2]), ok: ti,
      exp: ["Мажорное — светлое: внизу большая терция.", "Минорное — мягкое, тёмное: внизу малая терция.", "Увеличенное — «зависает», звучит тревожно: две большие терции.", "Уменьшённое — сжатое, напряжённое: две малые терции."][ti]};
  },
  triadInv() {
    const P = triPick([0, 1]), k = thInt(0, 2), n = invert(P.n, k), opts = ["Трезвучие (53)", "Секстаккорд (6)", "Квартсекстаккорд (64)"];
    return {q: "Какое это обращение?", v: st => stf({clef: "t", w: 150, items: [chItem(n, st ? "ok" : "", 82)]}), play: arpCh(nMs(n)), opts, ok: k,
      exp: ["Основной вид: внизу прима, звуки по терциям.", "Секстаккорд: в басу терция, между крайними звуками — секста.", "Квартсекстаккорд: в басу квинта, внизу кварта."][k]};
  },
  tsdNotes() {
    const K = thR(KEYS2), f = thR(TSD), right = degTri(K, f[0]), w = [0, 1, 2, 3, 4, 5].filter(i => i !== f[0]).map(i => degTri(K, i));
    return mcq(`${cap(K.n)}: из каких звуков ${f[1]} (${f[2]})?`, right, thShuf(w), `${f[1]} строится на ${ROMAN[f[0]]} ступени: ${right}.`.replace(/([♭♯])/g, '<span class="fl">$1</span>'));
  },
  tsdEar() {
    const K = thR(MAJK.slice(0, 5)), base = 60 + TL[K.l] + K.a - (TL[K.l] > 6 ? 12 : 0), f = thInt(0, 2);
    const chord = i => [0, 2, 4].map(d => { const j = i + d; return base + MAJ[j % 7] + (j >= 7 ? 12 : 0); });
    const tc = chord(0), fc = chord(TSD[f][0]).map(m => m > base + 14 ? m - 12 : m);
    return {q: "После тоники прозвучало трезвучие. Какое?", play: tc.map(m => [m, 0]).concat(fc.map(m => [m, 1.3])), pdur: 1.1, auto: 1, opts: ["T — тоника", "S — субдоминанта", "D — доминанта"], ok: f,
      exp: ["T — то же устойчивое звучание, ничего не тянет.", "S — мягкий отход от тоники, басы идут на кварту вверх.", "D — напряжение, хочется вернуться в тонику."][f]};
  },
  tsdStaff() {
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 3)), f = thInt(0, 2), i = TSD[f][0], acc = keyAcc(K);
    let s = 28 + (K.l + i) % 7; if (s < 30) s += 7;
    const ss = [s, s + 2, s + 4];
    return {q: "Какая это функция в тональности?", v: st => stf({clef: "t", w: 170, key: K.k, items: [{ch: ss, d: "w", x: 110, c: st ? "ok" : ""}]}),
      play: arpCh(ss.map(x => sMidi(x, acc[sL(x)]))), opts: ["T", "S", "D"], ok: f, exp: `${cap(K.n)}: ${TSD[f][1]} — трезвучие ${ROMAN[i]} ступени, ${degTri(K, i)}.`.replace(/([♭♯])/g, '<span class="fl">$1</span>')};
  },
  d7Notes() {
    const K = thR(KEYS2), d7 = k => [4, 6, 1, 3].map(i => degNote(k, i).name).join("–"), right = d7(K);
    const w = KEYS2.filter(x => x !== K && Math.abs(x.k - K.k) <= 2).map(d7).concat([[4, 6, 1].map(i => degNote(K, i).name).join("–") + "–" + degNote(K, 3).name.replace(/[♭♯]/, "") + (degNote(K, 3).a ? "" : "♯")]);
    return mcq(`${cap(K.n)}: из каких звуков D7?`, right, [...new Set(w)].filter(x => x !== right), `D7 на V ступени: V–VII–II–IV = ${right}.`.replace(/([♭♯])/g, '<span class="fl">$1</span>'));
  },
  d7Q: () => bank2("d7"),
  tritKey() {
    const K = thR(KEYS2), aug = Math.random() < .5, iv = aug ? [3, 6] : [6, 3], nm = iv.map(i => degNote(K, i).name).join("–");
    const w = [[4, 0], [6, 1], [1, 5], [3, 0], [0, 4]].map(p => p.map(i => degNote(K, i).name).join("–"));
    return mcq(`${cap(K.n)}: из каких звуков ${aug ? "ув4" : "ум5"}?`, nm, w, `${aug ? "Ув4 на IV ступени: IV–VII" : "Ум5 на VII ступени: VII–IV"} = ${nm}. ${aug ? "Разрешается расходясь в сексту." : "Разрешается сходясь в терцию."}`.replace(/([♭♯])/g, '<span class="fl">$1</span>'));
  },
  tritQ: () => bank2("trit"),
  meterKind() {
    const M = [["2/4", 0], ["3/4", 0], ["3/8", 0], ["4/4", 1], ["6/8", 1], ["9/8", 1], ["12/8", 1], ["6/4", 1], ["5/4", 2], ["7/8", 2], ["5/8", 2]], [m, k] = thR(M);
    return {q: `Размер ${m} — какой?`, opts: ["Простой", "Сложный", "Смешанный"], ok: k, v: () => stf({clef: "t", w: 100, time: m.split("/"), items: []}),
      exp: ["Простой: одна сильная доля в такте (2 или 3 доли).", "Сложный: несколько одинаковых простых, например 6/8 = 3/8 + 3/8.", "Смешанный: соединены разные простые, например 5/4 = 2/4 + 3/4."][k]};
  },
  rhyQ: () => bank2("rhy")
});
// D7 на слух: ответ — по тому, что реально прозвучало
GEN.d7Ear = function () {
  const base = thInt(57, 64), d7 = [7, 11, 14, 17].map(x => base + x - 12), t = [0, 4, 7, 12].map(x => base + x), wrong = [base - 5, base - 1, base + 2, base + 5].map(m => m + 2);
  if (Math.random() < .5) { const ok = Math.random() < .5;
    return {q: "Второй аккорд — разрешение D7 в тонику?", play: d7.map(m => [m, 0]).concat((ok ? t : wrong).map(m => [m, 1.4])), pdur: 1.2, auto: 1, opts: ["Да", "Нет"], ok: ok ? 0 : 1,
      exp: ok ? "Да: вводный тон ушёл вверх в тонику, септима — вниз в терцию." : "Нет: после D7 прозвучал аккорд не той тональности, напряжение не снято."}; }
  const is7 = Math.random() < .5;
  return {q: "Что прозвучало?", play: (is7 ? d7 : t).map(m => [m, 0]), pdur: 1.4, auto: 1, opts: ["D7", "Мажорное трезвучие"], ok: is7 ? 0 : 1,
    exp: is7 ? "D7: в аккорде слышна малая септима — он требует разрешения." : "Мажорное трезвучие звучит устойчиво, без напряжения."};
};

/* ---------- Ступень 3: характерные интервалы, септаккорды, лады, гармония ---------- */
const flS = t => String(t).replace(/([♭♯])/g, '<span class="fl">$1</span>');
const CHAR = [["ув2", 1, 3, "увеличенная секунда", [5, 6], "расходится в чистую кварту"], ["ум7", 6, 9, "уменьшённая септима", [6, 5], "сходится в чистую квинту"],
  ["ув5", 4, 8, "увеличенная квинта", [2, 6], "расходится в большую сексту"], ["ум4", 3, 4, "уменьшённая кварта", [6, 2], "сходится в малую терцию"]];
const SEV = [["Малый мажорный (как D7)", [0, 4, 7, 10]], ["Малый минорный", [0, 3, 7, 10]], ["Малый уменьшённый", [0, 3, 6, 10]], ["Уменьшённый", [0, 3, 6, 9]], ["Большой мажорный", [0, 4, 7, 11]]];
function sevPick(types) {
  for (let k = 0; k < 400; k++) {
    const ti = thR(types), s = thInt(28, 31), a = thR([0, 0, 0, 1, -1]); if (!nOk({s, a})) continue;
    const r = sMidi(s, a), n = [0, 2, 4, 6].map((st, i) => ({s: s + st, a: r + SEV[ti][1][i] - sMidi(s + st, 0)}));
    if (n.every(x => Math.abs(x.a) <= 1 && nOk(x))) return {ti, n};
  }
  return {ti: 0, n: [{s: 32, a: 0}, {s: 34, a: 0}, {s: 36, a: 0}, {s: 38, a: 0}]};
}
const MODES = [["Ионийский", [0, 2, 4, 5, 7, 9, 11], "это обычный мажор"], ["Дорийский", [0, 2, 3, 5, 7, 9, 10], "минор с высокой VI"], ["Фригийский", [0, 1, 3, 5, 7, 8, 10], "минор с низкой II"],
  ["Лидийский", [0, 2, 4, 6, 7, 9, 11], "мажор с высокой IV"], ["Миксолидийский", [0, 2, 4, 5, 7, 9, 10], "мажор с низкой VII"], ["Эолийский", [0, 2, 3, 5, 7, 8, 10], "это натуральный минор"]];
const C4 = {T: [48, 60, 64, 67], S: [53, 60, 65, 69], D: [55, 59, 62, 67], VI: [57, 60, 64, 69], K64: [55, 60, 64, 67], D7: [55, 59, 65, 67], T2: [48, 64, 67, 72]};
const prog = (seq, step = 1.05) => seq.flatMap((c, i) => C4[c].map(m => [m, i * step]));
const BANK3 = {
  char: [["В каком ладу появляются характерные интервалы?", "В гармоническом мажоре и миноре", ["В натуральном мажоре", "В натуральном миноре", "В пентатонике"], "Их дают повышенная VII в гармоническом миноре и пониженная VI в гармоническом мажоре."],
    ["Сколько пар характерных интервалов?", "Две: ув2–ум7 и ув5–ум4", ["Одна: ув4–ум5", "Три", "Четыре"], "Ув2 и ум7 — обращения друг друга, ув5 и ум4 — тоже."],
    ["Куда разрешается увеличенная секунда?", "Расходится в чистую кварту", ["Сходится в приму", "Расходится в сексту", "Сходится в терцию"], "VI ступень идёт вниз в V, VII — вверх в I: получается ч4."],
    ["Куда разрешается уменьшённая септима?", "Сходится в чистую квинту", ["Расходится в октаву", "Сходится в терцию", "Сходится в сексту"], "VII вверх в I, VI вниз в V — звуки сходятся в ч5."]],
  sev: [["Какой септаккорд строится на VII ступени натурального мажора?", "Малый вводный (малый уменьшённый)", ["Уменьшённый вводный", "Малый мажорный", "Большой мажорный"], "VII ступень мажора: уменьшённое трезвучие + большая терция сверху = м7."],
    ["Какой септаккорд строится на VII ступени гармонического минора?", "Уменьшённый вводный", ["Малый вводный", "Малый минорный", "Малый мажорный"], "Повышенная VII + три малые терции: уменьшённый септаккорд."],
    ["Какой септаккорд стоит на II ступени мажора?", "Малый минорный", ["Малый мажорный", "Уменьшённый", "Большой мажорный"], "II7 — малое трезвучие и малая септима."],
    ["Куда разрешается вводный септаккорд VII7?", "В тонику — сразу или через D7", ["Только в субдоминанту", "В VI ступень", "Не разрешается"], "VII7 — аккорд доминантовой группы, его путь — в T."],
    ["Сколько звуков в септаккорде?", "4", ["3", "5", "7"], "Четыре звука по терциям; от нижнего до верхнего — септима."]],
  mode: [["Какой звук делает дорийский лад особенным?", "Высокая VI ступень", ["Низкая II ступень", "Высокая IV ступень", "Низкая VII ступень"], "Дорийский — натуральный минор с большой секстой от тоники."],
    ["Чем отличается фригийский лад от натурального минора?", "Низкой II ступенью", ["Высокой VI", "Высокой VII", "Низкой V"], "Фригийский — минор с малой секундой над тоникой."],
    ["Чем отличается лидийский лад от мажора?", "Высокой IV ступенью", ["Низкой VII", "Низкой III", "Высокой V"], "Лидийский — мажор с увеличенной квартой от тоники."],
    ["Чем отличается миксолидийский лад от мажора?", "Низкой VII ступенью", ["Высокой IV", "Низкой VI", "Низкой II"], "Миксолидийский — мажор с малой септимой от тоники."],
    ["Сколько звуков в пентатонике?", "5", ["6", "7", "4"], "Пятиступенный лад без полутонов: например, до–ре–ми–соль–ля."],
    ["Что такое переменный лад?", "Лад, где роль тоники переходит от одного звука к другому", ["Лад без тоники", "Лад из двух октав", "Лад только из полутонов"], "Например, мелодия «колеблется» между мажором и параллельным минором."]],
  alt: [["Что такое альтерация?", "Повышение или понижение ступени лада без смены тональности", ["Переход в другую тональность", "Перенос звука на октаву", "Смена размера"], "Альтерированный звук остаётся ступенью той же тональности, только окрашенной."],
    ["Какие ступени мажора чаще всего альтерируются?", "Неустойчивые: II, IV, VI", ["Только I", "Только устойчивые", "Только V"], "Устойчивые ступени не альтерируют: тогда сменилась бы тональность."],
    ["Сколько звуков в хроматической гамме в пределах октавы?", "12", ["7", "8", "13"], "Все полутоны подряд."],
    ["Что такое хроматизм?", "Использование звуков, которых нет в диатоническом звукоряде", ["Игра только по белым клавишам", "Пение без сопровождения", "Пение в быстром темпе"], "Хроматические звуки появляются как альтерация или как отклонение в другую тональность."]],
  mod: [["Чем отклонение отличается от модуляции?", "Отклонение — кратковременное, без закрепления новой тоники", ["Ничем", "Отклонение — всегда в минор", "Модуляция — только в конце пьесы"], "При модуляции новая тональность закрепляется каденцией."],
    ["Какие тональности называют родственными первой степени?", "Отличающиеся не больше чем на один знак", ["Одноимённые", "Отличающиеся на три знака", "С одной тоникой"], "Для мажора: параллельный минор, доминантовая и субдоминантовая тональности и их параллели."],
    ["Сколько тональностей родственно данной в первой степени?", "6", ["2", "4", "12"], "Например, у до мажора: ля минор, соль мажор, ми минор, фа мажор, ре минор и фа минор (из гармонического мажора)."],
    ["Какой аккорд обычно ведёт в новую тональность при модуляции?", "Доминанта новой тональности", ["Субдоминанта старой", "Тоника старой", "Уменьшённое трезвучие"], "D (часто D7) новой тональности, а затем её T."]],
  form: [["Что такое мотив?", "Самая маленькая часть мелодии с одним сильным временем", ["Вся пьеса", "Аккорд в конце", "Половина такта"], "Мотивы складываются во фразы, фразы — в предложения."],
    ["Из скольких предложений обычно состоит период?", "Из двух", ["Из одного", "Из четырёх", "Из восьми"], "Типичный период — 8 тактов: два предложения по 4 такта."],
    ["Что такое каденция?", "Заключительный гармонический оборот", ["Самый высокий звук", "Пауза в начале", "Мелизм"], "Каденция завершает предложение или период."],
    ["Чем обычно заканчивается первое предложение периода?", "Половинной каденцией на D", ["Полной каденцией на T", "Модуляцией в минор", "Паузой"], "Остановка на доминанте оставляет вопрос, второе предложение отвечает тоникой."],
    ["Что такое цезура?", "Граница между частями мелодии", ["Ускорение", "Вид мелизма", "Аккорд"], "Цезуру слышно по остановке, паузе или повтору."]],
  mel: [["Что такое трель?", "Быстрое чередование звука с соседним верхним", ["Короткий звук перед основным", "Аккорд по звукам", "Скачок на октаву"], "Трель обозначают знаком tr."],
    ["Что такое мордент?", "Звук — соседний — снова основной, очень быстро", ["Долгое чередование звуков", "Опевание с двух сторон", "Пауза"], "Мордент бывает с верхним или нижним вспомогательным звуком."],
    ["Что такое группетто?", "Опевание: верхний — основной — нижний — основной", ["Быстрая трель", "Короткий форшлаг", "Скачок вниз"], "Обозначается знаком, похожим на лежащую S."],
    ["Что такое форшлаг?", "Короткий звук перед основным", ["Долгая нота в конце", "Аккорд", "Пауза перед нотой"], "Пишется маленькой нотой, часто перечёркнутой."]],
  voice: [["Как называются голоса четырёхголосия сверху вниз?", "Сопрано, альт, тенор, бас", ["Бас, тенор, альт, сопрано", "Сопрано, тенор, альт, бас", "Альт, сопрано, бас, тенор"], "Верхние два пишут в скрипичном ключе, нижние — в басовом."],
    ["Какой звук трезвучия обычно удваивают в основном виде?", "Основной тон (бас)", ["Терцию", "Квинту", "Никакой"], "В трезвучии три звука, а голосов четыре — удваивают приму."],
    ["Что запрещено в голосоведении?", "Параллельные квинты и октавы", ["Параллельные терции", "Противоположное движение", "Общие звуки"], "Параллельные чистые квинты и октавы лишают голоса самостоятельности."],
    ["Что такое гармоническое соединение аккордов?", "Общий звук остаётся в том же голосе", ["Все голоса прыгают", "Бас стоит на месте", "Все голоса идут вверх"], "Остальные голоса идут к ближайшим звукам."],
    ["Тесное расположение — это когда…", "Между верхними тремя голосами нельзя вставить звук аккорда", ["Бас и тенор рядом", "Все голоса в одной октаве", "Аккорд без терции"], "Между сопрано, альтом и тенором — меньше кварты."]],
  cad: [["Что такое кадансовый квартсекстаккорд?", "T64 перед D в каденции", ["S64 после T", "D64 в начале", "T6 в конце"], "Над басом V ступени звучат звуки тоники — потом они уходят в D."],
    ["На какой доле стоит кадансовый K64?", "На сильной", ["На слабой", "На любой", "Только на затакте"], "K64 подчёркивает подход к доминанте."],
    ["Какой оборот называют прерванным?", "D → VI вместо D → T", ["S → T", "T → D", "D → T"], "Ожидание тоники обмануто — звучит VI ступень."],
    ["Плагальный оборот — это…", "S → T", ["D → T", "T → D", "D → VI"], "Мягкое «аминь» в конце церковных песнопений."],
    ["Проходящий квартсекстаккорд стоит…", "Между двумя положениями одного аккорда, бас идёт по ступеням", ["Только в конце", "Только перед D", "После прерванного оборота"], "Например, T – D64 – T6: бас I – II – III."]],
  nct: [["Что такое проходящий звук?", "Неаккордовый звук между двумя аккордовыми, движение по ступеням в одну сторону", ["Звук, который повторяется", "Звук в басу", "Звук на сильной доле"], "Например, до–ре–ми: ре — проходящий между звуками трезвучия."],
    ["Что такое вспомогательный звук?", "Звук, отходящий на соседнюю ступень и возвращающийся обратно", ["Звук в конце", "Скачок на октаву", "Звук аккорда"], "Например, ми–фа–ми."],
    ["Что такое задержание?", "Звук предыдущего аккорда задерживается и разрешается в звук нового", ["Пауза в мелодии", "Ускорение", "Повтор аккорда"], "Звучит на сильной доле, разрешается вниз на ступень."],
    ["Что такое органный пункт?", "Долго выдержанный звук, обычно в басу, под сменой аккордов", ["Аккорд органа", "Самая высокая нота", "Быстрая трель"], "Чаще всего — на тонике или доминанте."],
    ["Что такое предъём?", "Звук следующего аккорда, взятый раньше времени", ["Задержанный звук", "Скачок вниз", "Повтор"], "Предъём часто встречается в каденциях: звук тоники звучит ещё на D."]],
  dd: [["Что такое двойная доминанта (DD)?", "Доминанта к доминанте", ["Две доминанты подряд", "D в басу", "Доминанта в миноре"], "Аккорд, который тянется в D так же, как D — в T."],
    ["На какой ступени строится DD7?", "На II, с повышенной IV", ["На IV", "На VI", "На VII с пониженной II"], "В до мажоре: ре–фа♯–ля–до."],
    ["Куда разрешается DD?", "В D или в кадансовый K64", ["В S", "В VI", "В T сразу"], "DD усиливает тяготение к доминанте."],
    ["Модуляция в тональность первой степени родства обычно идёт через…", "Общий аккорд, затем D и T новой тональности", ["Паузу", "Хроматическую гамму", "Прерванный оборот"], "Общий (посредствующий) аккорд принадлежит обеим тональностям."]]
};
const bank3 = k => { const [q, r, w, e] = thR(BANK3[k]); return mcq(q, r, w, flS(e)); };
const CH_ORD = (m, i, kind) => minNote(m.l, m.a, i, kind).name;
Object.assign(GEN, {
  charQ: () => bank3("char"),
  charKey() {
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 3)), m = relMinOf(K), C = thR(CHAR);
    const nm = i => minNote(m.l, m.a, i, i === 6 ? 1 : 0).name, pair = c => c[4].map(nm).join("–");
    const right = pair(C), w = CHAR.filter(x => x !== C).map(pair).concat([[5, 6].map(i => minNote(m.l, m.a, i, 0).name).join("–")]);
    return mcq(`Гармонический ${m.n}: из каких звуков ${C[0]}?`, right, [...new Set(w)].filter(x => x !== right), flS(`${cap(C[3])}: ${["VI–VII↑", "VII↑–VI", "III–VII↑", "VII↑–III"][CHAR.indexOf(C)]} = ${right}. ${cap(C[5])}.`));
  },
  charStaff() {
    const L = [[5, 0], [2, 0], [1, 0], [4, 0]], [l, a] = thR(L), C = thR(CHAR), m = {l, a};
    const s0 = 28 + l - (l > 3 ? 7 : 0), pos = i => { const N = minNote(l, a, i, i === 6 ? 1 : 0); return {s: s0 + i, a: N.a}; };
    let [lo, hi] = C[4].map(pos); if (hi.s < lo.s) hi = {s: hi.s + 7, a: hi.a}; if (hi.s - lo.s !== C[1]) hi = {s: lo.s + C[1], a: hi.a};
    const opts = CHAR.map(x => cap(x[3]));
    return {q: `${cap(keyWord(l, a))} минор гармонический. Какой это интервал?`, v: st => stf({clef: "t", w: 170, items: [{s: lo.s, a: lo.a, d: "w", x: 70, c: st ? "ok" : ""}, {s: hi.s, a: hi.a, d: "w", x: 120, c: st ? "ok" : ""}]}),
      play: [[sMidi(lo.s, lo.a), 0], [sMidi(hi.s, hi.a), .7]], opts, ok: CHAR.indexOf(C), exp: `${cap(C[3])} — ${C[1] + 1} ${plural(C[1] + 1, ["ступень", "ступени", "ступеней"])}, ${semiW(C[2])}. ${cap(C[5])}.`};
  },
  sevType() {
    const P = sevPick([0, 1, 2, 3, 4]);
    return {q: "Какой это септаккорд?", v: st => stf({clef: "t", w: 150, items: [chItem(P.n, st ? "ok" : "", 82)]}), play: arpCh(nMs(P.n)), opts: SEV.map(x => x[0]), ok: P.ti,
      exp: flS(`${SEV[P.ti][0]}: ${P.n.map(x => sName(x.s, x.a)).join("–")}. Терции снизу: ${SEV[P.ti][1].slice(1).map((x, i) => x - SEV[P.ti][1][i] === 4 ? "б3" : "м3").join(" + ")}.`)};
  },
  sevEar() {
    const ti = thR([0, 1, 2, 3]), r = thInt(55, 62), ms = SEV[ti][1].map(x => r + x);
    return {q: "Какой септаккорд прозвучал?", play: arpCh(ms), auto: 1, opts: SEV.slice(0, 4).map(x => x[0]), ok: ti,
      exp: ["Малый мажорный — мажорное трезвучие с малой септимой: звучит как D7.", "Малый минорный — минорное трезвучие с малой септимой: мягкий, «джазовый».", "Малый уменьшённый — уменьшённое трезвучие с малой септимой: таинственный.", "Уменьшённый — одни малые терции: острый, тревожный."][ti]};
  },
  sevQ: () => bank3("sev"),
  modeQ: () => bank3("mode"),
  modeStaff() {
    const i = thInt(0, 5), l = [0, 1, 2, 3, 4, 5][i], s0 = 28 + l - (l > 3 ? 7 : 0);
    return Object.assign(mcq(`Гамма по белым клавишам от ${TRU[l]}. Какой это лад?`, MODES[i][0], MODES.filter((_, j) => j !== i).map(x => x[0]), `От ${TRU[l]} по белым клавишам — ${MODES[i][0].toLowerCase()}: ${MODES[i][2]}.`),
      {v: () => stf({clef: "t", w: 270, gap: 27, items: Array.from({length: 8}, (_, k) => ({s: s0 + k, d: "w"}))}), play: seqP(Array.from({length: 8}, (_, k) => sMidi(s0 + k)), .36), pdur: .5});
  },
  modeEar() {
    const maj = Math.random() < .5, set = maj ? [0, 3, 4] : [5, 1, 2], i = thR(set), b = thInt(57, 62);
    return {q: `Какой лад прозвучал? (${maj ? "мажорного" : "минорного"} наклонения)`, play: seqP(MODES[i][1].concat([12]).map(x => b + x), .36), pdur: .5, auto: 1,
      opts: set.map(j => MODES[j][0]), ok: set.indexOf(i), exp: `${MODES[i][0]} — ${MODES[i][2]}.`};
  },
  altQ: () => bank3("alt"),
  relKey() {
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 4)), D = MAJK.find(x => x.k === K.k + 1), Sk = MAJK.find(x => x.k === K.k - 1);
    const rel = [relMinOf(K), D, relMinOf(D), Sk, relMinOf(Sk)].map(x => cap(x.n));
    const far = MAJK.filter(x => Math.abs(x.k - K.k) >= 3).flatMap(x => [cap(x.n), cap(relMinOf(x).n)]).filter(x => x !== cap(Sk.t + " минор"));
    return mcq(`Какая тональность родственна ${K.n.replace(" мажор", " мажору")} в первой степени?`, thR(rel), thShuf(far), flS(`Родственные первой степени — с разницей не больше одного знака: ${rel.join(", ")} и ${cap(Sk.t)} минор (из гармонического мажора).`));
  },
  modQ: () => bank3("mod"),
  transp() {
    const len = 4, deg = Array.from({length: len}, () => thInt(0, 6)), C = MAJK[0], K = thR(KEYS2.filter(x => x.k !== 0));
    const names = k => deg.map(i => degNote(k, i).name).join("–"), right = names(K);
    const w = [deg.map(i => TRU[(K.l + i) % 7]).join("–"), deg.map(i => degNote(MAJK.find(x => x.k === K.k + (K.k > 0 ? 1 : -1)) || C, i).name).join("–"), deg.map(i => degNote(K, (i + 1) % 7).name).join("–")];
    return mcq(`Мелодия ${names(C)} в до мажоре. Как она звучит в тональности ${K.n}?`, right, [...new Set(w)].filter(x => x !== right), flS(`Ступени ${deg.map(i => ROMAN[i]).join("–")} в ${K.n.replace(" мажор", " мажоре")}: ${right}.`));
  },
  formQ: () => bank3("form"),
  cadOpen() {
    const full = Math.random() < .5;
    return {q: "Мелодия-оборот закончилась завершённо или нет?", play: prog(full ? ["T", "S", "D", "T"] : ["T", "S", "T", "D"]), pdur: 1, auto: 1, opts: ["Завершённо — на T", "Незавершённо — на D"], ok: full ? 0 : 1,
      exp: full ? "Полная каденция: D → T, вопрос закрыт." : "Половинная каденция: остановка на D, хочется продолжения."};
  },
  melQ: () => bank3("mel"),
  melEar() {
    const m = thR([67, 69, 72]), k = thInt(0, 3);
    const P = [Array.from({length: 14}, (_, i) => [i % 2 ? m + 2 : m, i * .08]).concat([[m, 1.15]]), [[m, 0], [m + 2, .09], [m, .18]], [[m + 2, 0], [m, .12], [m - 1, .24], [m, .36]], [[m + 2, 0], [m, .1]]][k];
    return {q: "Какой мелизм прозвучал?", play: P, pdur: .35, auto: 1, opts: ["Трель", "Мордент", "Группетто", "Форшлаг"], ok: k,
      exp: ["Трель — долгое быстрое чередование с верхним соседом.", "Мордент — один быстрый «взмах» на соседний звук и обратно.", "Группетто — опевание: сверху, основной, снизу, основной.", "Форшлаг — короткий звук перед основным."][k]};
  },
  voiceQ: () => bank3("voice"),
  parFind() {
    for (let k = 0; k < 400; k++) {
      const type = thInt(0, 2), s1 = thInt(28, 31), d = thR([1, -1, 2, -2]), s2 = s1 + d;
      const iv = type === 0 ? 4 : type === 1 ? 7 : thR([2, 5]), iv2 = type === 2 ? thR([2, 5]) : iv;
      const a = [{s: s1, a: 0}, {s: s1 + iv, a: 0}], b = [{s: s2, a: 0}, {s: s2 + iv2, a: 0}];
      if (type === 0 && (sMidi(a[1].s) - sMidi(a[0].s) !== 7 || sMidi(b[1].s) - sMidi(b[0].s) !== 7)) continue;
      if (b[1].s > 40 || b[0].s < 27) continue;
      const opts = ["Параллельные квинты", "Параллельные октавы", "Ошибки нет"];
      return {q: "Два голоса переходят от аккорда к аккорду. Есть ли ошибка?", v: st => stf({clef: "t", w: 170, items: [Object.assign(chItem(a, st ? "ok" : ""), {x: 70}), Object.assign(chItem(b, st ? "ok" : ""), {x: 120})]}),
        play: [[sMidi(a[0].s), 0], [sMidi(a[1].s), 0], [sMidi(b[0].s), 1], [sMidi(b[1].s), 1]], opts, ok: type,
        exp: ["Оба голоса идут в одну сторону, и между ними дважды чистая квинта — параллельные квинты.", "Дважды октава при движении в одну сторону — параллельные октавы.", "Параллельные терции и сексты разрешены — ошибки нет."][type]};
    }
    return bank3("voice");
  },
  cadEar() {
    const k = thInt(0, 3), P = [["T", "S", "D", "T"], ["T", "D", "S", "T"], ["T", "S", "T", "D"], ["T", "S", "D", "VI"]][k];
    return {q: "Какой оборот прозвучал в конце?", play: prog(P), pdur: 1, auto: 1, opts: ["Полный D → T", "Плагальный S → T", "Половинный → D", "Прерванный D → VI"], ok: k,
      exp: ["Доминанта разрешилась в тонику — полная каденция.", "Субдоминанта перешла в тонику — плагальный оборот, мягкое завершение.", "Остановка на доминанте — половинная каденция.", "После D прозвучала VI ступень — ожидание тоники обмануто."][k]};
  },
  cadQ: () => bank3("cad"),
  harmMel() {
    const K = thR(KEYS2), i = thInt(0, 6), A = ["T или S", "D", "T", "S", "T или D", "S", "D"], opts = ["T", "S", "D", "T или S", "T или D"];
    return {q: `${cap(K.n)}: звук мелодии ${flS(degNote(K, i).name)}. Каким главным трезвучием его гармонизовать?`, opts, ok: opts.indexOf(A[i]),
      exp: flS(`${degNote(K, i).name} — ${ROMAN[i]} ступень. Он входит в: ${TSD.filter(f => [0, 2, 4].map(d => (f[0] + d) % 7).includes(i)).map(f => f[1] + " (" + degTri(K, f[0]) + ")").join(", ")}.`)};
  },
  invKey() {
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 3)), f = thInt(0, 2), k = thInt(0, 2), i = TSD[f][0], acc = keyAcc(K);
    let s = 28 + (K.l + i) % 7; if (s < 28) s += 7;
    const n = invert([0, 2, 4].map(d => ({s: s + d, a: 0})), k), nm = TSD[f][1] + ["", "6", "64"][k];
    const all = TSD.flatMap(x => ["", "6", "64"].map(y => x[1] + y)).filter(x => x !== nm);
    return Object.assign(mcq(`${cap(K.n)}: какой это аккорд?`, nm, thShuf(all), `${TSD[f][1]} — ${ROMAN[i]} ступень (${flS(degTri(K, i))}). ${["Основной вид: в басу прима.", "Секстаккорд: в басу терция.", "Квартсекстаккорд: в басу квинта."][k]}`),
      {v: st => stf({clef: "t", w: 170, key: K.k, items: [{ch: n.map(x => x.s), d: "w", x: 115, c: st ? "ok" : ""}]}), play: arpCh(n.map(x => sMidi(x.s, acc[sL(x.s)])))});
  },
  sideQ() {
    const minor = Math.random() < .35, i = thInt(0, 6), T = minor ? [1, 3, 0, 1, 1, 0, 0] : [0, 1, 1, 0, 0, 1, 3];
    return {q: `Какое трезвучие на ${ROMAN[i]} ступени ${minor ? "натурального минора" : "мажора"}?`, opts: TRI.map(x => x[2]), ok: T[i],
      exp: minor ? "Натуральный минор: I, IV, V — малые; III, VI, VII — большие; II — уменьшённое." : "Мажор: I, IV, V — большие; II, III, VI — малые; VII — уменьшённое."};
  },
  sideNotes() {
    const K = thR(KEYS2), i = thR([1, 2, 5, 6]), right = degTri(K, i), w = [0, 1, 2, 3, 4, 5, 6].filter(j => j !== i).map(j => degTri(K, j));
    return mcq(`${cap(K.n)}: из каких звуков трезвучие ${ROMAN[i]} ступени?`, right, thShuf(w), flS(`${ROMAN[i]} ступень — ${degNote(K, i).name}, трезвучие по звукам гаммы: ${right}.`));
  },
  nctQ: () => bank3("nct"),
  ddNotes() {
    const K = thR(MAJK.filter(x => Math.abs(x.k) <= 3)), IV = degNote(K, 3), up = TRU[IV.l] + TACC[IV.a + 1];
    const right = [degNote(K, 1).name, up, degNote(K, 5).name, degNote(K, 0).name].join("–");
    const w = [[1, 3, 5, 0].map(i => degNote(K, i).name).join("–"), [4, 6, 1, 3].map(i => degNote(K, i).name).join("–"), [degNote(K, 1).name, up, degNote(K, 5).name].join("–") + "–" + degNote(K, 6).name];
    return mcq(`${cap(K.n)}: из каких звуков DD7?`, right, w, flS(`DD7 — септаккорд II ступени с повышенной IV (${IV.name} → ${up}): ${right}. Он ведёт в D.`));
  },
  ddQ: () => bank3("dd")
});

/* ---------- Уроки ---------- */
const P = t => `<p>${t}</p>`;
const THEORY = [
 {n: 1, name: "Начальная", sub: "Нотная грамота: звук, ноты, ключи, ритм, мажор", tsrc: "Вопросы и упражнения к главам 1–5 Вахромеева", lessons: [
  {id: "1.1", t: "Звук и его свойства", src: "Вахромеев §1–2 · Красинская–Уткин §1–2 · Способин гл. I", gens: ["hilo", "prop", "hilo", "prop"], pages: [
    () => `<h3>Что такое звук</h3>${P("Звук — это колебание: струны, воздуха в трубе, голосовых складок. Колебание доходит до уха волной.")}${P("В музыке нужны звуки с <b>определённой высотой</b> — их можно спеть или сыграть. У шума (стук, шорох) высоты нет.")}${pb("Музыкальный звук", [[69, 0]], 1.6)}`,
    () => `<h3>Четыре свойства</h3><table class="thtbl"><tr><td>Высота</td><td>частота колебаний: чаще — выше</td></tr><tr><td>Длительность</td><td>сколько звук длится</td></tr><tr><td>Громкость</td><td>сила (размах) колебаний</td></tr><tr><td>Тембр</td><td>окраска: по ней мы узнаём голос или инструмент</td></tr></table>${P("Для настройки берут <b>ля первой октавы — 440 колебаний в секунду</b>.")}`,
    () => `<h3>Выше или ниже</h3>${P("Главный навык слуха — сравнивать высоту. Послушайте пары звуков и скажите про себя: второй выше или ниже?")}${pb("Вверх", [[60, 0], [67, .7]])}${pb("Вниз", [[67, 0], [62, .7]])}${pb("Чуть выше", [[64, 0], [65, .7]])}${P("Тембр складывается из <b>обертонов</b> — призвуков, которые звучат вместе с основным тоном. Поэтому одна и та же нота у скрипки и флейты звучит по-разному.")}`
  ]},
  {id: "1.2", t: "Нотный стан и скрипичный ключ", src: "Вахромеев §9–10 · Красинская–Уткин §6, §10 · Способин гл. I", gens: ["readT", "placeT", "readT", "placeT"], pages: [
    () => `<h3>Пять линеек</h3>${P("Ноты пишут на <b>нотном стане</b> — пять линий. Считают их <b>снизу вверх</b>. Ноты стоят на линиях и между ними: чем выше нота на стане, тем выше звук.")}${stf({clef: "t", w: 240, items: [30, 31, 32, 33, 34, 35, 36, 37, 38].map(s => ({s, d: "q"})), gap: 21, noClef: 0})}`,
    () => `<h3>Скрипичный ключ</h3>${P("Ключ стоит в начале строки и говорит, где какая нота. <b>Скрипичный ключ</b> завитком обводит вторую линию — на ней <b>соль первой октавы</b>. Отсюда и другое название — ключ соль.")}${stf({clef: "t", w: 150, items: [{s: 32, d: "w", c: "hl", x: 82}]})}${pb("Соль", [[67, 0]])}`,
    () => `<h3>Ноты первой октавы</h3>${P("Если ноте не хватает места, добавляют короткие <b>добавочные линии</b>. До первой октавы стоит на первой добавочной снизу.")}${stf({clef: "t", w: 250, lb: 1, gap: 26, items: [28, 29, 30, 31, 32, 33, 34, 35].map(s => ({s, d: "w", lb: TRU[sL(s)]}))})}${pb("Сыграть гамму", seqP([60, 62, 64, 65, 67, 69, 71, 72], .4))}`,
    () => `<h3>Как запомнить</h3><ul><li>На линиях: <b>ми, соль, си, ре, фа</b></li><li>Между линиями: <b>фа, ля, до, ми</b></li><li>Соль — там, где начинается ключ</li></ul>${stf({clef: "t", w: 250, lb: 1, gap: 26, items: [30, 32, 34, 36, 38].map(s => ({s, d: "w", lb: TRU[sL(s)]}))})}${stf({clef: "t", w: 220, lb: 1, gap: 26, items: [31, 33, 35, 37].map(s => ({s, d: "w", lb: TRU[sL(s)], c: "hl"}))})}`
  ]},
  {id: "1.3", t: "Октавы и клавиатура", src: "Вахромеев §4 · Красинская–Уткин §6", gens: ["kbName", "kbFind", "oct", "kbFind"], pages: [
    () => `<h3>Семь названий</h3>${P("Белых клавиш много, а названий всего семь: <b>до, ре, ми, фа, соль, ля, си</b>. Потом всё повторяется.")}${kbd({from: 60, oct: 1, names: 1, top: 1})}${P("Чёрные клавиши идут группами по две и по три. <b>До</b> — белая клавиша слева от двух чёрных.")}`,
    () => `<h3>Октава</h3>${P("От одного до до следующего — <b>октава</b>. У каждой октавы своё имя. Звуки в соседних октавах звучат «одинаково», только выше или ниже.")}${pb("До в разных октавах", seqP([48, 60, 72, 84], .6))}<table class="thtbl"><tr><td>Большая</td><td>до–си ниже малой</td></tr><tr><td>Малая</td><td>низкие голоса</td></tr><tr><td>Первая</td><td>от до в середине клавиатуры</td></tr><tr><td>Вторая</td><td>высокие голоса</td></tr><tr><td>Третья</td><td>очень высоко</td></tr></table>`,
    () => `<h3>Вся клавиатура</h3>${P("У рояля 88 клавиш. Снизу вверх: <b>субконтроктава</b> (три звука), <b>контроктава, большая, малая, первая, вторая, третья, четвёртая</b> и одно до пятой октавы.")}${P("Первая октава — в середине. Мужские голоса поют в основном в большой и малой, женские — в первой и второй.")}${kbd({from: 48, oct: 3, c: 1, top: 1})}`
  ]},
  {id: "1.4", t: "Басовый ключ", src: "Вахромеев §10 · Красинская–Уткин §10", gens: ["readB", "placeB", "readB", "placeB"], pages: [
    () => `<h3>Ключ фа</h3>${P("Низкие звуки удобнее писать в <b>басовом ключе</b>. Его две точки обнимают четвёртую линию — на ней <b>фа малой октавы</b>.")}${stf({clef: "b", w: 150, items: [{s: 24, d: "w", c: "hl", x: 82}]})}${pb("Фа малой октавы", [[53, 0]])}`,
    () => `<h3>Ноты в басовом ключе</h3>${P("На линиях: <b>соль, си, ре, фа, ля</b>. Между линиями: <b>ля, до, ми, соль</b>.")}${stf({clef: "b", w: 250, lb: 1, gap: 26, items: [18, 20, 22, 24, 26].map(s => ({s, d: "w", lb: TRU[sL(s)]}))})}${stf({clef: "b", w: 220, lb: 1, gap: 26, items: [19, 21, 23, 25].map(s => ({s, d: "w", lb: TRU[sL(s)], c: "hl"}))})}`,
    () => `<h3>Где встречаются ключи</h3>${P("<b>До первой октавы</b> в басовом ключе — на первой добавочной <b>сверху</b>, в скрипичном — на первой добавочной <b>снизу</b>. Это одна и та же нота.")}<div style="display:flex;gap:10px">${stf({clef: "b", w: 120, items: [{s: 28, d: "w", c: "hl", x: 70}]})}${stf({clef: "t", w: 120, items: [{s: 28, d: "w", c: "hl", x: 70}]})}</div>${P("Басы и баритоны поют по басовому ключу, тенора — обычно по скрипичному октавой ниже.")}`
  ]},
  {id: "1.5", t: "Тон и полутон. Диез, бемоль, бекар", src: "Вахромеев §5, §11 · Красинская–Уткин §7 · Способин гл. II", sing: "1.1", gens: ["tonSemi", "accRead", "kbAcc", "tonSemi"], pages: [
    () => `<h3>Полутон</h3>${P("<b>Полутон</b> — самое маленькое расстояние между звуками: соседние клавиши, белая и чёрная или две белые без чёрной между ними.")}${kbd({from: 60, oct: 1, c: 1, top: 1, marks: {64: "hl", 65: "hl", 71: "hl", 72: "hl"}})}${P("Ми–фа и си–до — полутоны на белых клавишах.")}${pb("Ми – фа", [[64, 0], [65, .6]])}${pb("Си – до", [[71, 0], [72, .6]])}`,
    () => `<h3>Тон</h3>${P("<b>Тон</b> — два полутона: через одну клавишу. До–ре, ре–ми, фа–соль — тоны.")}${kbd({from: 60, oct: 1, c: 1, top: 1, marks: {60: "hl", 62: "hl"}})}${pb("До – ре", [[60, 0], [62, .6]])}${pb("Ми – фа", [[64, 0], [65, .6]])}`,
    () => `<h3>Знаки альтерации</h3><table class="thtbl"><tr><td><span class="fl">♯</span> диез</td><td>повышает на полутон</td></tr><tr><td><span class="fl">♭</span> бемоль</td><td>понижает на полутон</td></tr><tr><td><span class="fl">♮</span> бекар</td><td>отменяет диез или бемоль</td></tr></table>${stf({clef: "t", w: 220, gap: 46, items: [{s: 31, a: 1, d: "w"}, {s: 34, a: -1, d: "w"}, {s: 34, as: "n", d: "w"}]})}${pb("Фа♯ · си♭ · си", seqP([66, 70, 71], .7))}${P("Знак у ключа действует на всю пьесу (ключевой). Знак перед нотой — до конца такта (случайный).")}`
  ]},
  {id: "1.6", t: "Энгармонизм", src: "Вахромеев §6–7 · Красинская–Уткин §8", gens: ["enh", "semiKind", "enh", "semiKind"], pages: [
    () => `<h3>Один звук — два имени</h3>${P("Чёрная клавиша между до и ре — это и <b>до♯</b>, и <b>ре♭</b>. Звуки, одинаковые по высоте, но разные по названию, — <b>энгармонически равные</b>.")}${kbd({from: 60, oct: 1, c: 1, top: 1, marks: {61: "hl"}})}${stf({clef: "t", w: 170, items: [{s: 28, a: 1, d: "w", x: 70}, {s: 29, a: -1, d: "w", x: 120}]})}`,
    () => `<h3>Белые клавиши тоже</h3>${P("<b>Ми♯ = фа</b>, <b>си♯ = до</b>, <b>фа♭ = ми</b>, <b>до♭ = си</b>. Бывают и двойные знаки: дубль-диез <span class=\"fl\">𝄪</span> повышает на тон, дубль-бемоль <span class=\"fl\">𝄫</span> понижает на тон.")}`,
    () => `<h3>Два вида полутона</h3>${P("<b>Диатонический</b> — между соседними названиями: до–ре♭, ми–фа.")}${P("<b>Хроматический</b> — одно название, разные знаки: до–до♯, си♭–си.")}${stf({clef: "t", w: 240, gap: 44, items: [{s: 28, d: "w"}, {s: 29, a: -1, d: "w"}, {bar: 1}, {s: 28, d: "w"}, {s: 28, a: 1, d: "w"}]})}${P("На слух они одинаковы, разница только в записи.")}`
  ]},
  {id: "1.7", t: "Длительности и паузы", src: "Вахромеев §9, §12–13 · Красинская–Уткин §11–13", gens: ["durName", "durBeats", "durSum", "durName"], pages: [
    () => `<h3>Длительности</h3>${P("Каждая следующая длительность вдвое короче предыдущей.")}${stf({clef: "t", w: 250, lb: 1, gap: 50, items: [["w", "целая"], ["h", "половинная"], ["q", "четверть"], ["e", "восьмая"]].map(([d, lb]) => ({s: 33, d, lb}))})}${P("Целая = 2 половинные = 4 четверти = 8 восьмых.")}${pb("Четверти и восьмые", [[67, 0], [67, .5], [67, 1], [67, 1.25], [67, 1.5], [67, 1.75]], .3)}`,
    () => `<h3>Точка и лига</h3>${P("<b>Точка</b> справа от ноты удлиняет её на половину: половинная с точкой = 3 четверти, четверть с точкой = 1½.")}${stf({clef: "t", w: 200, gap: 60, items: [{s: 33, d: "h", dot: 1}, {s: 33, d: "q", dot: 1}, {s: 33, d: "e"}]})}${P("<b>Лига</b> — дуга между двумя одинаковыми нотами: они звучат как одна, длительности складываются.")}`,
    () => `<h3>Паузы</h3>${P("Пауза — молчание той же длительности. Целая пауза висит под четвёртой линией, половинная лежит на третьей.")}${stf({clef: "t", w: 230, gap: 46, items: [{rest: "w"}, {rest: "h"}, {rest: "q"}, {rest: "e"}]})}${P("Слева направо: целая, половинная, четвертная, восьмая.")}`
  ]},
  {id: "1.8", t: "Метр, размер, такт", src: "Вахромеев §17 · Красинская–Уткин §15, §17 · Способин гл. III", gens: ["meter", "barFill", "meterEar", "meterQ"], pages: [
    () => `<h3>Сильные и слабые доли</h3>${P("Музыка движется равными <b>долями</b>, как шаги. Одни доли звучат с упором — <b>сильные</b>, другие легче — <b>слабые</b>. Такое чередование называют <b>метром</b>.")}${pb("Раз-два", [[48, 0], [60, 0], [60, .5], [48, 1], [60, 1], [60, 1.5], [48, 2], [60, 2], [60, 2.5]], .35)}${pb("Раз-два-три", [[48, 0], [60, 0], [60, .5], [60, 1], [48, 1.5], [60, 1.5], [60, 2], [60, 2.5], [48, 3], [60, 3]], .35)}`,
    () => `<h3>Размер и такт</h3>${P("<b>Размер</b> пишут дробью после ключа: верх — сколько долей, низ — какой длительностью доля. 3/4 — три четверти.")}${stf({clef: "t", w: 250, time: [3, 4], gap: 30, items: [{s: 33, d: "q"}, {s: 32, d: "q"}, {s: 31, d: "q"}, {bar: 1}, {s: 30, d: "h", dot: 1, w: 1.4}], end: 1})}${P("От сильной доли до следующей — <b>такт</b>. Такты отделяют <b>тактовые черты</b>.")}`,
    () => `<h3>Частые размеры и затакт</h3><table class="thtbl"><tr><td>2/4</td><td>раз-два: марш, полька</td></tr><tr><td>3/4</td><td>раз-два-три: вальс</td></tr><tr><td>4/4</td><td>сильная — 1-я, относительно сильная — 3-я</td></tr><tr><td>3/8</td><td>три восьмых, быстрое движение</td></tr></table>${P("Если мелодия начинается со слабой доли, первый неполный такт — <b>затакт</b>.")}`
  ]},
  {id: "1.9", t: "Интервал: сколько ступеней", src: "Вахромеев §27 · Красинская–Уткин §25 · Способин гл. IV", sing: "1.1", gens: ["ivStaff", "ivBuild", "ivStaff", "ivBuild"], pages: [
    () => `<h3>Что такое интервал</h3>${P("<b>Интервал</b> — расстояние между двумя звуками. Звуки по очереди — <b>мелодический</b> интервал, вместе — <b>гармонический</b>.")}${stf({clef: "t", w: 220, gap: 40, items: [{s: 28, d: "w"}, {s: 32, d: "w"}, {bar: 1}, {ch: [28, 32], d: "w", x: 150}]})}${pb("По очереди", [[60, 0], [67, .7]])}${pb("Вместе", chP([60, 67]))}`,
    () => `<h3>Считаем ступени</h3>${P("Название зависит от числа ступеней, <b>включая оба звука</b>. До–ми: до, ре, ми — три ступени, терция.")}<table class="thtbl">${IVN.map((x, i) => `<tr><td>${i + 1}</td><td>${x}</td></tr>`).join("")}</table>`,
    () => `<h3>Как видно на стане</h3>${P("Терция, квинта, септима: обе ноты на линиях или обе между линиями. Секунда, кварта, секста, октава: одна на линии, другая между.")}${stf({clef: "t", w: 260, lb: 1, gap: 30, items: [1, 2, 3, 4, 5, 6, 7].map(n => ({ch: [28, 28 + n], d: "w", lb: String(n + 1)}))})}${pb("Секунда → октава", [1, 2, 4, 5, 7, 9, 11, 12].flatMap((x, i) => [[60, i * 1.1], [60 + x, i * 1.1]]), .9)}`
  ]},
  {id: "1.10", t: "Мажорная гамма и ступени", src: "Вахромеев §33–35 · Красинская–Уткин §29–32 · Способин гл. VI–VII", sing: "8.1", gens: ["scaleQ", "deg", "stable", "degEar"], pages: [
    () => `<h3>Лад и тоника</h3>${P("Звуки в музыке тянутся друг к другу. Главный, самый устойчивый звук — <b>тоника</b>. Звуки вместе с тоникой и их тяготения — <b>лад</b>.")}${P("Самые распространённые лады — мажор и минор. Мажор обычно звучит светло.")}${pb("До мажор", seqP([60, 62, 64, 65, 67, 69, 71, 72], .4))}`,
    () => `<h3>Формула мажора</h3>${P("Тон – тон – <b>полутон</b> – тон – тон – тон – <b>полутон</b>. Полутоны — между III–IV и VII–I ступенями.")}${stf({clef: "t", w: 260, lb: 1, gap: 27, items: [28, 29, 30, 31, 32, 33, 34, 35].map((s, i) => ({s, d: "w", lb: ROMAN[i % 7], c: [2, 3, 6, 7].includes(i) ? "hl" : ""}))})}`,
    () => `<h3>Устойчивые и неустойчивые</h3>${P("<b>I, III, V</b> — устойчивые, вместе это тоническое трезвучие. <b>II, IV, VI, VII</b> — неустойчивые и тянутся в соседние устойчивые:")}<ul><li>VII → I (вводный тон)</li><li>II → I или III</li><li>IV → III</li><li>VI → V</li></ul>${pb("Тоническое трезвучие", chP([60, 64, 67]))}${pb("VII → I", [[71, 0], [72, .7]])}${pb("IV → III", [[65, 0], [64, .7]])}`
  ]},
  {id: "1.11", t: "Тональности до двух знаков", src: "Вахромеев §36 · Красинская–Уткин §33", gens: ["keySig", "keyQ", "deg", "keySig"], pages: [
    () => `<h3>Тональность</h3>${P("Мажорную гамму можно построить от любого звука. Чтобы сохранить формулу Т–Т–П–Т–Т–Т–П, нужны диезы или бемоли. Лад на определённой высоте — <b>тональность</b>.")}${P("До мажор — без знаков. Соль мажор — фа♯, иначе между VI и VII был бы полутон.")}${pb("Соль мажор", seqP([67, 69, 71, 72, 74, 76, 78, 79], .4))}`,
    () => `<h3>Ключевые знаки</h3><table class="thtbl">${KEYS.map(K => `<tr><td>${K.n[0].toUpperCase() + K.n.slice(1)}</td><td>${fl(keySigTxt(K.k))}</td></tr>`).join("")}</table><div style="display:flex;gap:10px">${stf({clef: "t", w: 110, key: 2, items: []})}${stf({clef: "t", w: 110, key: -2, items: []})}</div>`,
    () => `<h3>Порядок знаков</h3>${P("Диезы всегда в одном порядке: <b>фа, до, соль, ре, ля, ми, си</b>. Бемоли — наоборот: <b>си, ми, ля, ре, соль, до, фа</b>.")}${P("Как найти тонику: при диезах — на полутон выше последнего диеза; при бемолях — предпоследний бемоль (у фа мажора с одним бемолем это надо просто запомнить).")}`
  ]},
  {id: "1.12", t: "Темп и динамика", src: "Вахромеев §22, §61 · Красинская–Уткин §21, §23–24", gens: ["term", "term", "term", "term"], pages: [
    () => `<h3>Темп</h3>${P("<b>Темп</b> — скорость. Обозначения пишут по-итальянски над нотами.")}<table class="thtbl">${TERMS.slice(0, 6).map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`,
    () => `<h3>Динамика</h3>${P("<b>Динамика</b> — громкость. p (piano) — тихо, f (forte) — громко.")}<table class="thtbl">${TERMS.slice(6, 14).map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`,
    () => `<h3>Изменения темпа</h3><table class="thtbl">${TERMS.slice(14).map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>${P("В пении эти слова — подсказка не только для скорости, но и для дыхания: crescendo требует запаса воздуха.")}`
  ]}
 ]},
 {n: 2, name: "Средняя", sub: "Интервалы полностью, минор, аккорды", tsrc: "Вопросы и упражнения к главам 4–7 Вахромеева", lessons: [
  {id: "2.1", t: "Интервалы: чистые, большие, малые", src: "Вахромеев §27–29 · Красинская–Уткин §25–26 · Способин гл. IV", sing: "2.1", gens: ["ivQual", "ivSemi", "ivKb", "ivEar"], pages: [
    () => `<h3>Два числа у интервала</h3>${P("<b>Ступеневая величина</b> — сколько ступеней. Она даёт имя: терция, квинта.")}${P("<b>Тоновая величина</b> — сколько тонов и полутонов. Она даёт качество: <b>малая, большая, чистая, увеличенная, уменьшённая</b>.")}${stf({clef: "t", w: 200, gap: 60, items: [{ch: [28, 30], d: "w"}, {ch: [28, 30], as: [0, -1], d: "w"}]})}${P("До–ми и до–ми♭ — обе терции. Но в первой 4 полутона (большая), во второй 3 (малая).")}${pb("Б3", chP([60, 64]))}${pb("М3", chP([60, 63]))}`,
    () => `<h3>Сколько полутонов</h3><table class="thtbl">${IVQ.map(q => `<tr><td>${q[0]}</td><td>${q[3]}</td><td style="text-align:right">${q[2]}</td></tr>`).join("")}</table>${P("Прима, кварта, квинта, октава бывают <b>чистыми</b>. Секунды, терции, сексты, септимы — <b>малыми и большими</b>.")}`,
    () => `<h3>Как построить</h3><ul><li>Отсчитайте нужное число ступеней — получите название.</li><li>Посчитайте полутоны.</li><li>Не хватает или лишний — поправьте верхний звук знаком.</li></ul>${P("Б3 от ре: ре–фа — 3 полутона, нужно 4. Значит, <b>ре–фа♯</b>.")}${stf({clef: "t", w: 160, items: [{ch: [29, 31], as: [0, 1], d: "w", x: 90}]})}${P("Подсказка: от <b>до</b> вверх по белым клавишам все интервалы большие или чистые.")}${pb("От до: б2, б3, ч4, ч5, б6, б7", [2, 4, 5, 7, 9, 11].flatMap((x, i) => [[60, i * 1.1], [60 + x, i * 1.1]]), .9)}`
  ]},
  {id: "2.2", t: "Обращение и составные интервалы", src: "Вахромеев §30–31 · Красинская–Уткин §25, §28", sing: "5.2", gens: ["ivInv", "ivComp", "ivInv", "ivQual"], pages: [
    () => `<h3>Обращение</h3>${P("Перенесите нижний звук на октаву вверх (или верхний — вниз). Получится <b>обращение</b>.")}${stf({clef: "t", w: 200, gap: 60, items: [{ch: [28, 30], d: "w"}, {ch: [30, 35], d: "w"}]})}${P("Б3 до–ми → м6 ми–до.")}${pb("Б3 → м6", [[60, 0], [64, 0], [64, 1.2], [72, 1.2]], 1)}`,
    () => `<h3>Правило девяти</h3><ul><li>Ступени в сумме дают <b>9</b>: секунда ↔ септима, терция ↔ секста, кварта ↔ квинта, прима ↔ октава.</li><li>Полутоны — <b>12</b>.</li><li>Качество меняется: малый ↔ большой, увеличенный ↔ уменьшённый, чистый остаётся чистым.</li></ul>`,
    () => `<h3>Составные интервалы</h3>${P("Интервалы шире октавы — <b>составные</b>. Это простой интервал плюс октава.")}<table class="thtbl"><tr><td>Нона</td><td>секунда + октава (9 ступеней)</td></tr><tr><td>Децима</td><td>терция + октава</td></tr><tr><td>Ундецима</td><td>кварта + октава</td></tr><tr><td>Дуодецима</td><td>квинта + октава</td></tr><tr><td>Терцдецима</td><td>секста + октава</td></tr><tr><td>Квартдецима</td><td>септима + октава</td></tr><tr><td>Квинтдецима</td><td>две октавы</td></tr></table>${pb("Б9 и б10", [[48, 0], [62, 0], [48, 1.3], [64, 1.3]], 1.1)}`
  ]},
  {id: "2.3", t: "Консонансы и диссонансы", src: "Вахромеев §32 · Красинская–Уткин §27 · Холопов, гл. 2", gens: ["cons", "consEar", "cons", "consEar"], pages: [
    () => `<h3>Слитно или напряжённо</h3>${P("<b>Консонанс</b> — звуки сливаются, интервал звучит спокойно. <b>Диссонанс</b> — звуки «трутся», интервал звучит резко и тянется к разрешению.")}${pb("Консонанс: б3", chP([60, 64]), 1.6)}${pb("Диссонанс: м2", chP([64, 65]), 1.6)}`,
    () => `<h3>Три группы</h3><table class="thtbl"><tr><td>Совершенные консонансы</td><td>ч1, ч8, ч5, ч4</td></tr><tr><td>Несовершенные консонансы</td><td>м3, б3, м6, б6</td></tr><tr><td>Диссонансы</td><td>м2, б2, м7, б7, тритоны (ув4, ум5)</td></tr></table>${pb("ч5", chP([60, 67]), 1.4)}${pb("м6", chP([60, 68]), 1.4)}${pb("б7", chP([60, 71]), 1.4)}${pb("тритон", chP([60, 66]), 1.4)}`,
    () => `<h3>Как это слышать</h3>${P("Совершенные звучат пусто и прозрачно. Терции и сексты — тепло и полно. Секунды и септимы — колко, тритон — неустойчиво, «повисает».")}${P("Ч4 в учебниках относят к совершенным консонансам, но в многоголосии её иногда трактуют как диссонанс — например, когда она над басом.")}`
  ]},
  {id: "2.4", t: "Квинтовый круг", src: "Вахромеев §36 · Красинская–Уткин §33–34 · Способин гл. VII", gens: ["keyCount", "keySig7", "keyCount", "keySig7"], pages: [
    () => `<h3>Диезные тональности</h3>${P("Каждая следующая тональность — <b>на квинту выше</b> и получает <b>новый диез</b>. Новый диез — VII ступень новой тональности.")}<table class="thtbl">${MAJK.slice(0, 8).map(K => `<tr><td>${cap(K.n)}</td><td>${fl(signsList(K.k) || "без знаков")}</td></tr>`).join("")}</table>`,
    () => `<h3>Бемольные тональности</h3>${P("В другую сторону — <b>на квинту вниз</b>, каждый раз новый бемоль. Новый бемоль — IV ступень новой тональности.")}<table class="thtbl">${MAJK.slice(8).map(K => `<tr><td>${cap(K.n)}</td><td>${fl(signsList(K.k))}</td></tr>`).join("")}</table>`,
    () => `<h3>Круг замыкается</h3>${P("Внизу круга тональности совпадают на слух: <b>си = до-бемоль</b>, <b>фа-диез = соль-бемоль</b>, <b>до-диез = ре-бемоль</b>. Это энгармонически равные тональности.")}<div style="display:flex;gap:10px">${stf({clef: "t", w: 150, key: 6, items: []})}${stf({clef: "t", w: 150, key: -6, items: []})}</div>${P("Как быстро найти: при диезах тоника на полутон выше последнего диеза, при бемолях — предпоследний бемоль.")}`
  ]},
  {id: "2.5", t: "Натуральный минор, параллельные тональности", src: "Вахромеев §37–38 · Красинская–Уткин §30, §36–38 · Способин гл. VIII", sing: "8.5", gens: ["relMin", "minSig", "minorQ", "relMin"], pages: [
    () => `<h3>Минор</h3>${P("Минор — второй главный лад. Его трезвучие на тонике малое, поэтому звучание мягче и темнее, чем у мажора.")}${P("Формула натурального минора: <b>Т – П – Т – Т – П – Т – Т</b>.")}${stf({clef: "t", w: 260, lb: 1, gap: 27, items: [26, 27, 28, 29, 30, 31, 32, 33].map((s, i) => ({s, d: "w", lb: ROMAN[i % 7], c: [1, 2, 4, 5].includes(i) ? "hl" : ""}))})}${pb("Ля минор", seqP([57, 59, 60, 62, 64, 65, 67, 69], .4))}`,
    () => `<h3>Параллельные тональности</h3>${P("У каждого мажора есть минор с <b>теми же знаками</b> — параллельный. Его тоника — VI ступень мажора, на малую терцию ниже.")}<table class="thtbl">${MAJK.filter(K => Math.abs(K.k) <= 3).map(K => `<tr><td>${cap(K.n)}</td><td>${cap(relMinOf(K).n)}</td><td>${signsTxt(K.k)}</td></tr>`).join("")}</table>`,
    () => `<h3>Мажор или минор?</h3>${P("Одни и те же знаки — две тональности. Решают тоника и устойчивые звуки: на чём мелодия начинается, заканчивается, какое трезвучие слышно.")}${pb("До мажор", seqP([60, 64, 67, 72], .45))}${pb("Ля минор", seqP([57, 60, 64, 69], .45))}`
  ]},
  {id: "2.6", t: "Гармонический и мелодический минор", src: "Вахромеев §37 · Красинская–Уткин §36 · Способин гл. VIII", gens: ["minKindEar", "minKindStaff", "minorQ", "minRaise"], pages: [
    () => `<h3>Гармонический минор</h3>${P("Повышается <b>VII ступень</b>. Она становится вводным тоном — на полутон ниже тоники. Между VI и VII получается <b>увеличенная секунда</b>.")}${stf({clef: "t", w: 260, gap: 27, items: [26, 27, 28, 29, 30, 31, 32, 33].map((s, i) => ({s, a: i === 6 ? 1 : 0, d: "w", c: i === 6 ? "hl" : ""}))})}${pb("Ля гармонический", seqP([57, 59, 60, 62, 64, 65, 68, 69], .4))}`,
    () => `<h3>Мелодический минор</h3>${P("Вверх повышаются <b>VI и VII</b> — верх гаммы звучит как мажор. Вниз поют натуральный минор.")}${stf({clef: "t", w: 260, gap: 27, items: [26, 27, 28, 29, 30, 31, 32, 33].map((s, i) => ({s, a: i === 5 || i === 6 ? 1 : 0, d: "w", c: i === 5 || i === 6 ? "hl" : ""}))})}${pb("Ля мелодический вверх и вниз", seqP([57, 59, 60, 62, 64, 66, 68, 69, 67, 65, 64, 62, 60, 59, 57], .36))}`,
    () => `<h3>Сравните</h3>${pb("Натуральный", seqP([57, 59, 60, 62, 64, 65, 67, 69], .36))}${pb("Гармонический", seqP([57, 59, 60, 62, 64, 65, 68, 69], .36))}${pb("Мелодический", seqP([57, 59, 60, 62, 64, 66, 68, 69], .36))}${P("Натуральный — строгий, гармонический — «восточный» из-за ув2, мелодический — светлеет кверху.")}`
  ]},
  {id: "2.7", t: "Одноимённые тональности. Гармонический мажор", src: "Вахромеев §35, §39 · Красинская–Уткин §35, §37 · Способин гл. X", gens: ["parallel", "harmMaj", "parallel", "minSig"], pages: [
    () => `<h3>Одна тоника — два лада</h3>${P("<b>Одноимённые</b> тональности — с общей тоникой: до мажор и до минор, ре мажор и ре минор.")}${P("У минора на <b>3 бемоля больше</b> (или на 3 диеза меньше): до мажор — без знаков, до минор — 3 бемоля.")}${pb("До мажор", seqP([60, 62, 64, 65, 67, 69, 71, 72], .35))}${pb("До минор", seqP([60, 62, 63, 65, 67, 68, 70, 72], .35))}`,
    () => `<h3>Гармонический мажор</h3>${P("В мажоре можно понизить <b>VI ступень</b>. Субдоминанта становится минорной, звучание — мягче, с оттенком минора.")}${stf({clef: "t", w: 260, gap: 27, items: [28, 29, 30, 31, 32, 33, 34, 35].map((s, i) => ({s, a: i === 5 ? -1 : 0, d: "w", c: i === 5 ? "hl" : ""}))})}${pb("До гармонический мажор", seqP([60, 62, 64, 65, 67, 68, 71, 72], .4))}`
  ]},
  {id: "2.8", t: "Трезвучия и обращения", src: "Вахромеев §43 · Красинская–Уткин §57 · Способин гл. V", sing: "7.1", gens: ["triadType", "triadEar", "triadInv", "triadType"], pages: [
    () => `<h3>Трезвучие</h3>${P("Три звука по терциям. Нижний — <b>прима</b> (основной тон), средний — <b>терция</b>, верхний — <b>квинта</b>.")}${stf({clef: "t", w: 260, lb: 1, gap: 56, items: [[0, "Б53"], [1, "М53"], [2, "Ув53"], [3, "Ум53"]].map(([ti, lb]) => Object.assign(chItem(triad(28, 0, ti)), {lb}))})}<table class="thtbl"><tr><td>Б53</td><td>б3 + м3 — мажорное</td></tr><tr><td>М53</td><td>м3 + б3 — минорное</td></tr><tr><td>Ув53</td><td>б3 + б3</td></tr><tr><td>Ум53</td><td>м3 + м3</td></tr></table>`,
    () => `<h3>Как звучат</h3>${pb("Б53", arpCh([60, 64, 67]))}${pb("М53", arpCh([60, 63, 67]))}${pb("Ув53", arpCh([60, 64, 68]))}${pb("Ум53", arpCh([60, 63, 66]))}${P("Мажорное и минорное — консонансы. Увеличенное и уменьшённое — диссонирующие: в них нет чистой квинты.")}`,
    () => `<h3>Обращения</h3>${P("Перенесите нижний звук на октаву вверх — получится обращение.")}${stf({clef: "t", w: 240, lb: 1, gap: 66, items: [[0, "53"], [1, "6"], [2, "64"]].map(([k, lb]) => Object.assign(chItem(invert(triad(28, 0, 0), k)), {lb}))})}<ul><li><b>Секстаккорд (6)</b> — в басу терция.</li><li><b>Квартсекстаккорд (64)</b> — в басу квинта.</li></ul>${pb("53 → 6 → 64", [[60, 0], [64, 0], [67, 0], [64, 1.2], [67, 1.2], [72, 1.2], [67, 2.4], [72, 2.4], [76, 2.4]], 1)}`
  ]},
  {id: "2.9", t: "Главные трезвучия T, S, D", src: "Вахромеев §44 · Способин гл. IX · Красинская–Уткин §57", sing: "7.4", gens: ["tsdNotes", "tsdEar", "tsdStaff", "tsdNotes"], pages: [
    () => `<h3>Три главные ступени</h3>${P("На I, IV и V ступенях строятся главные трезвучия:")}<ul><li><b>T</b> — тоника (I)</li><li><b>S</b> — субдоминанта (IV)</li><li><b>D</b> — доминанта (V)</li></ul>${stf({clef: "t", w: 240, lb: 1, gap: 66, items: [[28, "T"], [31, "S"], [32, "D"]].map(([s, lb]) => ({ch: [s, s + 2, s + 4], d: "w", lb}))})}${P("В мажоре все три — большие. В натуральном миноре — малые, в гармоническом миноре D становится большим.")}`,
    () => `<h3>Что они делают</h3>${P("<b>T</b> — опора и покой. <b>S</b> — отход от тоники, мягкое движение. <b>D</b> — напряжение, которое хочет вернуться в T.")}${pb("T – S – D – T", [[60, 0], [64, 0], [67, 0], [60, 1.2], [65, 1.2], [69, 1.2], [59, 2.4], [62, 2.4], [67, 2.4], [60, 3.6], [64, 3.6], [67, 3.6]], 1.1)}${P("Этот оборот — основа огромного количества песен.")}`
  ]},
  {id: "2.10", t: "Доминантсептаккорд", src: "Вахромеев §46 · Красинская–Уткин §58, §60 · Способин гл. IX", sing: "7.3", gens: ["d7Notes", "d7Q", "d7Ear", "d7Q"], pages: [
    () => `<h3>D7</h3>${P("<b>Септаккорд</b> — четыре звука по терциям. Самый важный — <b>доминантсептаккорд</b> на V ступени: большое трезвучие и сверху малая терция. От баса до верха — малая септима.")}${stf({clef: "t", w: 150, items: [{ch: [32, 34, 36, 38], d: "w", x: 82}]})}${P("До мажор: <b>соль–си–ре–фа</b>.")}${pb("D7", arpCh([55, 59, 62, 65]))}`,
    () => `<h3>Разрешение</h3>${P("D7 тянется в тонику:")}<ul><li>VII (вводный тон) → вверх в I</li><li>IV (септима) → вниз в III</li><li>II → в I</li><li>V → в I</li></ul>${pb("D7 → T", [[55, 0], [59, 0], [62, 0], [65, 0], [48, 1.3], [60, 1.3], [60, 1.3], [64, 1.3]], 1.1)}`,
    () => `<h3>Обращения D7</h3><table class="thtbl"><tr><td>D65</td><td>квинтсекстаккорд, в басу терция (VII)</td></tr><tr><td>D43</td><td>терцквартаккорд, в басу квинта (II)</td></tr><tr><td>D2</td><td>секундаккорд, в басу септима (IV), разрешается в T6</td></tr></table>${pb("D65 → T", [[59, 0], [62, 0], [65, 0], [67, 0], [60, 1.3], [64, 1.3], [67, 1.3]], 1.1)}${pb("D2 → T6", [[53, 0], [55, 0], [59, 0], [62, 0], [52, 1.3], [55, 1.3], [60, 1.3]], 1.1)}`
  ]},
  {id: "2.11", t: "Интервалы в ладу. Тритоны", src: "Вахромеев §40, §42 · Красинская–Уткин §49–52 · Способин гл. IX", sing: "4.2", gens: ["tritKey", "tritQ", "ivQual", "tritQ"], pages: [
    () => `<h3>Устойчивые и неустойчивые</h3>${P("Интервалы между звуками I, III и V — <b>устойчивые</b>: ч1, ч8, ч5, ч4, б3, м3, б6, м6 на этих звуках.")}${P("Если в интервале есть неустойчивая ступень, он тянется к разрешению: неустойчивый звук идёт в ближайший устойчивый.")}${pb("б2: VII–I → I–I", [[71, 0], [72, 0], [72, 1.2]], 1)}`,
    () => `<h3>Тритоны</h3>${P("<b>Тритон</b> — три целых тона: <b>ув4</b> и <b>ум5</b>. В мажоре: ув4 на IV ступени (IV–VII), ум5 на VII (VII–IV).")}${stf({clef: "t", w: 220, gap: 50, items: [{ch: [31, 34], d: "w"}, {ch: [30, 35], d: "w"}, {bar: 1}, {ch: [27, 31], d: "w"}, {ch: [28, 30], d: "w"}]})}${pb("ув4 → м6", [[65, 0], [71, 0], [64, 1.2], [72, 1.2]], 1)}${pb("ум5 → б3", [[59, 0], [65, 0], [60, 1.2], [64, 1.2]], 1)}`,
    () => `<h3>Правило</h3><ul><li><b>Ув4 расходится</b> в сексту.</li><li><b>Ум5 сходится</b> в терцию.</li></ul>${P("В гармоническом миноре и мажоре появляется ещё одна пара тритонов, а с ними — ув2, ум7, ув5, ум4. Это тема ступени 3.")}`
  ]},
  {id: "2.12", t: "Синкопа, триоль, сложные размеры", src: "Вахромеев §18–20 · Красинская–Уткин §16, §18–20 · Способин гл. III", gens: ["rhyQ", "meterKind", "rhyQ", "meterKind"], pages: [
    () => `<h3>Синкопа</h3>${P("Звук начинается на слабой доле и тянется через сильную. Ударение смещается — ритм становится «упругим».")}${stf({clef: "t", w: 230, time: [2, 4], gap: 32, items: [{s: 33, d: "e"}, {s: 33, d: "q", c: "hl"}, {s: 33, d: "e"}, {bar: 1}, {s: 32, d: "h", w: 1.3}], end: 1})}${pb("Послушать", [[67, 0], [67, .3], [67, .9], [65, 1.2]], .5)}`,
    () => `<h3>Особое деление</h3><table class="thtbl"><tr><td>Триоль</td><td>3 ноты на месте 2</td></tr><tr><td>Дуоль</td><td>2 ноты на месте 3</td></tr><tr><td>Квартоль</td><td>4 на месте 3</td></tr><tr><td>Квинтоль</td><td>5 на месте 4</td></tr><tr><td>Секстоль</td><td>6 на месте 4</td></tr></table>${pb("Восьмые → триоли", [0, .3, .6, .9, 1.2, 1.4, 1.6, 1.8, 2, 2.2].map((t, i) => [67, t]), .25)}`,
    () => `<h3>Простые, сложные, смешанные</h3><table class="thtbl"><tr><td>Простые</td><td>2/4, 3/4, 3/8 — одна сильная доля</td></tr><tr><td>Сложные</td><td>4/4, 6/8, 9/8, 12/8 — из одинаковых простых</td></tr><tr><td>Смешанные</td><td>5/4, 7/8 — из разных простых</td></tr></table>${P("В сложных и смешанных размерах кроме сильной доли есть относительно сильные — начала «внутренних» простых тактов.")}`
  ]}
 ]},

 {n: 3, name: "Продвинутая", sub: "Хроматизм, лады, модуляция, введение в гармонию", tsrc: "Вопросы и упражнения к главам 8–12 Вахромеева и к темам Абызовой", lessons: [
  {id: "3.1", t: "Характерные интервалы", src: "Вахромеев §41 · Красинская–Уткин §51–52", gens: ["charKey", "charStaff", "charQ", "charStaff"], pages: [
    () => `<h3>Откуда они берутся</h3>${P("В натуральном ладу все интервалы «обычные». Но стоит повысить VII ступень в миноре или понизить VI в мажоре — и между этими звуками и соседями появляются <b>увеличенные и уменьшённые</b> интервалы.")}${P("Их называют <b>характерными</b>: по ним сразу слышно гармонический лад.")}<ul><li><b>ув2</b> и обращение <b>ум7</b> — между VI и VII↑.</li><li><b>ув5</b> и обращение <b>ум4</b> — между III и VII↑.</li></ul>`,
    () => `<h3>Ля минор гармонический</h3>${stf({clef: "t", w: 300, gap: 50, items: [{s: 31, d: "w", x: 60}, {s: 32, a: 1, d: "w", x: 100}, {bar: 1, x: 135}, {s: 30, d: "w", x: 175}, {s: 33, d: "w", x: 215}]})}${P("Фа–соль♯ — увеличенная секунда (3 полутона). Фа идёт вниз в ми, соль♯ — вверх в ля: получается <b>чистая кварта</b>.")}${pb("ув2 → ч4", [[65, 0], [68, 0], [64, 1.1], [69, 1.1]], 1)}${P("Обращение — соль♯–фа, уменьшённая септима. Она сходится в <b>чистую квинту</b> ля–ми.")}${pb("ум7 → ч5", [[56, 0], [65, 0], [57, 1.1], [64, 1.1]], 1)}`,
    () => `<h3>Вторая пара</h3>${stf({clef: "t", w: 300, gap: 50, items: [{ch: [28, 32], as: [0, 1], d: "w", x: 70}, {ch: [28, 33], d: "w", x: 130}, {bar: 1, x: 170}, {ch: [32, 35], as: [1, 0], d: "w", x: 210}, {ch: [33, 35], d: "w", x: 260}]})}${P("До–соль♯ — увеличенная квинта (III–VII↑). Соль♯ уходит в ля: получается <b>большая секста</b>.")}${pb("ув5 → б6", [[60, 0], [68, 0], [60, 1.1], [69, 1.1]], 1)}${P("Соль♯–до — уменьшённая кварта. Она сходится в <b>малую терцию</b> ля–до.")}${pb("ум4 → м3", [[68, 0], [72, 0], [69, 1.1], [72, 1.1]], 1)}${P("Общее правило: неустойчивые звуки идут в ближайшие устойчивые. Увеличенные интервалы расходятся, уменьшённые — сходятся.")}`
  ]},
  {id: "3.2", t: "Вводные септаккорды, II7", src: "Вахромеев §47 · Красинская–Уткин §58, §61", gens: ["sevType", "sevEar", "sevQ", "sevType"], pages: [
    () => `<h3>Пять септаккордов</h3>${P("Септаккорд — четыре звука по терциям. Его вид зависит от трезвучия внизу и от септимы между крайними звуками.")}<table class="thtbl"><tr><td>Малый мажорный</td><td>б3+м3+м3</td></tr><tr><td>Малый минорный</td><td>м3+б3+м3</td></tr><tr><td>Малый уменьшённый</td><td>м3+м3+б3</td></tr><tr><td>Уменьшённый</td><td>м3+м3+м3</td></tr><tr><td>Большой мажорный</td><td>б3+м3+б3</td></tr></table>`,
    () => `<h3>Вводные септаккорды</h3>${P("Септаккорд на VII ступени называют <b>вводным</b> — его нижний звук стоит прямо под тоникой.")}${stf({clef: "t", w: 260, gap: 70, items: [{ch: [34, 36, 38, 40], d: "w", x: 80}, {ch: [32, 34, 36, 38], as: [1, 0, 0, 0], d: "w", x: 180}]})}${P("В до мажоре си–ре–фа–ля — <b>малый вводный</b> (снизу уменьшённое трезвучие, септима малая).")}${pb("Малый вводный", arpCh([59, 62, 65, 69]))}${P("В ля миноре гармоническом соль♯–си–ре–фа — <b>уменьшённый вводный</b>: одни малые терции.")}${pb("Уменьшённый вводный", arpCh([56, 59, 62, 65]))}`,
    () => `<h3>II7 и разрешения</h3>${P("На II ступени мажора — <b>малый минорный</b> септаккорд: ре–фа–ля–до в до мажоре. Это аккорд субдоминантовой группы.")}${stf({clef: "t", w: 160, items: [{ch: [29, 31, 33, 35], d: "w", x: 95}]})}${pb("II7 → D7 → T", [62, 65, 69, 72].map(m => [m, 0]).concat([[59, 1.2], [65, 1.2], [67, 1.2], [74, 1.2], [60, 2.4], [64, 2.4], [67, 2.4], [72, 2.4]]), 1.1)}${P("Вводные септаккорды тяготеют в тонику: сразу или через D7. Все неустойчивые звуки идут на ступень к ближайшему устойчивому.")}`
  ]},
  {id: "3.3", t: "Лады народной музыки, пентатоника", src: "Вахромеев §48–50 · Красинская–Уткин §41–47", gens: ["modeStaff", "modeEar", "modeQ", "modeStaff"], pages: [
    () => `<h3>Семь ладов на белых клавишах</h3>${P("Сыграйте гамму по белым клавишам от разных звуков — каждый раз получится свой лад. У них старинные греческие имена.")}<table class="thtbl"><tr><td>от до</td><td>ионийский</td><td>мажор</td></tr><tr><td>от ре</td><td>дорийский</td><td>минор, VI высокая</td></tr><tr><td>от ми</td><td>фригийский</td><td>минор, II низкая</td></tr><tr><td>от фа</td><td>лидийский</td><td>мажор, IV высокая</td></tr><tr><td>от соль</td><td>миксолидийский</td><td>мажор, VII низкая</td></tr><tr><td>от ля</td><td>эолийский</td><td>натуральный минор</td></tr></table>`,
    () => `<h3>Как их узнать на слух</h3>${P("Сравнивайте с обычным мажором или минором и ищите один «непривычный» звук.")}${pb("Дорийский от ре", seqP([62, 64, 65, 67, 69, 71, 72, 74], .36), .5)}${pb("Фригийский от ми", seqP([64, 65, 67, 69, 71, 72, 74, 76], .36), .5)}${pb("Лидийский от фа", seqP([65, 67, 69, 71, 72, 74, 76, 77], .36), .5)}${pb("Миксолидийский от соль", seqP([67, 69, 71, 72, 74, 76, 77, 79], .36), .5)}${P("Эти лады часто звучат в народных песнях, в джазе и в музыке для кино.")}`,
    () => `<h3>Пентатоника и переменный лад</h3>${stf({clef: "t", w: 260, gap: 34, items: [28, 29, 30, 32, 33, 35].map(s => ({s, d: "w"}))})}${P("<b>Пентатоника</b> — пять звуков без полутонов: до–ре–ми–соль–ля. Её легко найти на чёрных клавишах.")}${pb("Пентатоника", seqP([60, 62, 64, 67, 69, 72], .36), .5)}${P("<b>Переменный лад</b> — когда опорой становится то один звук, то другой. Например, мелодия начинается в мажоре, а заканчивается на тонике параллельного минора.")}`
  ]},
  {id: "3.4", t: "Хроматизм и альтерация", src: "Вахромеев §52–53 · Красинская–Уткин §55–56", gens: ["altQ", "altQ", "semiKind", "enh"], pages: [
    () => `<h3>Хроматическая гамма</h3>${P("Двенадцать звуков октавы подряд, по полутонам. Вверх её обычно пишут с диезами, вниз — с бемолями.")}${pb("Вверх и вниз", seqP([60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60], .2), .3)}${P("<b>Хроматизм</b> — звуки, которых нет в диатоническом звукоряде тональности.")}`,
    () => `<h3>Альтерация</h3>${P("<b>Альтерация</b> — повышение или понижение ступени без ухода из тональности. Тоника остаётся прежней, меняется только краска.")}${stf({clef: "t", w: 300, gap: 40, items: [{s: 30, d: "q"}, {s: 31, a: 1, d: "q"}, {s: 32, d: "q"}, {s: 33, d: "q"}, {s: 33, a: -1, d: "q"}, {s: 32, d: "h"}]})}${P("Фа♯ тянется в соль, ля♭ — тоже в соль. Повышенный звук стремится вверх, пониженный — вниз.")}${pb("Послушать", seqP([64, 66, 67, 69, 68, 67], .5), .5)}<ul><li>Альтерируют неустойчивые ступени: II, IV, VI.</li><li>Устойчивые не трогают — иначе изменится сама тональность.</li></ul>`
  ]},
  {id: "3.5", t: "Родство тональностей, модуляция", src: "Вахромеев §51, §56–57 · Способин гл. XII", gens: ["relKey", "modQ", "relMin", "relKey"], pages: [
    () => `<h3>Родственные тональности</h3>${P("Тональности, у которых почти одинаковые звуки, называют <b>родственными</b>. В первой степени родства — шесть тональностей.")}<table class="thtbl"><tr><td>Параллельная</td><td>ля минор</td></tr><tr><td>Доминантовая и её параллель</td><td>соль мажор, ми минор</td></tr><tr><td>Субдоминантовая и её параллель</td><td>фа мажор, ре минор</td></tr><tr><td>Минорная субдоминанта</td><td>фа минор</td></tr></table>${P("Это родство до мажора. Все они отличаются не больше чем на один знак (фа минор — из гармонического мажора).")}`,
    () => `<h3>Отклонение и модуляция</h3>${P("<b>Модуляция</b> — переход в новую тональность с закреплением: новая тоника подтверждается каденцией.")}${P("<b>Отклонение</b> — короткий заход в другую тональность без закрепления, после чего музыка возвращается.")}${P("Чаще всего модулируют через <b>общий аккорд</b>, который есть в обеих тональностях, а затем звучат D и T новой.")}${pb("До мажор → соль мажор", [[48, 0], [60, 0], [64, 0], [67, 0], [45, 1.1], [60, 1.1], [64, 1.1], [69, 1.1], [50, 2.2], [60, 2.2], [66, 2.2], [69, 2.2], [43, 3.3], [59, 3.3], [62, 3.3], [67, 3.3]], 1)}${P("До–ми–соль, ля–до–ми (общий аккорд: VI в до мажоре и II в соль мажоре), ре–фа♯–ля–до (D7 соль мажора), соль–си–ре.")}`
  ]},
  {id: "3.6", t: "Определение тональности, транспозиция", src: "Вахромеев §54–55 · Красинская–Уткин §39, §48", gens: ["transp", "keySig7", "minSig", "transp"], pages: [
    () => `<h3>Как определить тональность</h3><ul><li>Посмотрите на ключевые знаки: они дают пару — мажор и параллельный минор.</li><li>Найдите последний звук и устойчивые звуки в начале и в сильных долях.</li><li>Ищите случайные знаки: повышенная VII (например, соль♯ при пустом ключе) говорит о миноре.</li></ul>${stf({clef: "t", w: 300, gap: 40, items: [{s: 33, d: "q"}, {s: 35, d: "q"}, {s: 34, d: "q"}, {s: 32, a: 1, d: "q"}, {s: 33, d: "h"}]})}${P("Знаков нет, есть соль♯, мелодия кончается на ля — значит, ля минор.")}${pb("Послушать", seqP([69, 72, 71, 68, 69], .5), .5)}`,
    () => `<h3>Транспозиция</h3>${P("<b>Транспозиция</b> — перенос мелодии в другую тональность. Интервалы и ступени сохраняются, меняются звуки.")}${P("Способ: запишите мелодию ступенями (I, III, V…), затем возьмите эти ступени в новой тональности.")}${stf({clef: "t", w: 300, gap: 34, items: [{s: 28, d: "q"}, {s: 30, d: "q"}, {s: 32, d: "h"}, {bar: 1}, {s: 32, d: "q"}, {s: 34, d: "q"}, {s: 36, d: "h"}]})}${P("До–ми–соль (I–III–V) в соль мажоре станет соль–си–ре.")}${pb("До мажор", seqP([60, 64, 67], .5), .5)}${pb("Соль мажор", seqP([67, 71, 74], .5), .5)}`
  ]},
  {id: "3.7", t: "Мелодия и форма: мотив, фраза, период", src: "Вахромеев §58–62 · Красинская–Уткин §70–74", gens: ["formQ", "cadOpen", "formQ", "cadOpen"], pages: [
    () => `<h3>Из чего строится мелодия</h3><ul><li><b>Мотив</b> — короткая ячейка с одним сильным временем.</li><li><b>Фраза</b> — несколько мотивов, обычно 2 такта.</li><li><b>Предложение</b> — законченная мысль, часто 4 такта, с каденцией в конце.</li><li><b>Период</b> — два предложения, обычно 8 тактов.</li></ul>${P("Граница между частями — <b>цезура</b>: её слышно по остановке, паузе или повтору.")}`,
    () => `<h3>Вопрос и ответ</h3>${P("Первое предложение периода часто кончается на доминанте — это <b>половинная каденция</b>, как вопрос.")}${pb("Вопрос: → D", prog(["T", "S", "T", "D"]), 1)}${P("Второе отвечает тоникой — <b>полная каденция</b>.")}${pb("Ответ: D → T", prog(["T", "S", "D", "T"]), 1)}${P("Если второе предложение начинается так же, как первое, период называют <b>повторным</b>.")}`
  ]},
  {id: "3.8", t: "Мелизмы", src: "Вахромеев §63 · Красинская–Уткин §66–69", gens: ["melEar", "melQ", "melEar", "melQ"], pages: [
    () => `<h3>Украшения мелодии</h3>${P("Мелизмы — короткие украшения звука. Их обозначают знаками над нотой или маленькими нотами.")}<table class="thtbl"><tr><td>Форшлаг</td><td>короткий звук перед основным</td></tr><tr><td>Мордент</td><td>основной — соседний — основной</td></tr><tr><td>Группетто</td><td>верхний — основной — нижний — основной</td></tr><tr><td>Трель</td><td>быстрое чередование с верхним соседом</td></tr></table>`,
    () => `<h3>Послушайте</h3>${pb("Форшлаг", [[74, 0], [72, .1]], .6)}${pb("Мордент", [[72, 0], [74, .09], [72, .18]], .6)}${pb("Группетто", [[74, 0], [72, .12], [71, .24], [72, .36]], .6)}${pb("Трель", Array.from({length: 14}, (_, i) => [i % 2 ? 74 : 72, i * .08]).concat([[72, 1.15]]), .4)}${P("В пении мелизмы делают голос подвижным: начните медленно, точно по звукам, и только потом ускоряйте.")}`
  ]},
  {id: "3.9", t: "Четырёхголосие, соединение главных трезвучий", src: "Абызова т. 1–2 · Алексеев ч. I · Холопов гл. 7", sing: "7.2", gens: ["voiceQ", "parFind", "voiceQ", "parFind"], pages: [
    () => `<h3>Четыре голоса</h3>${P("Гармонию учат на хоровом четырёхголосии: <b>сопрано, альт, тенор, бас</b>. Сопрано и альт пишут в скрипичном ключе, тенор и бас — в басовом.")}${P("В трезвучии три звука, а голосов четыре — один звук удваивают. В основном виде удваивают <b>основной тон</b>.")}${pb("T в четырёх голосах", C4.T.map(m => [m, 0]), 1.4)}<ul><li><b>Тесное</b> расположение: между верхними тремя голосами нельзя вставить звук аккорда.</li><li><b>Широкое</b> — можно.</li></ul>`,
    () => `<h3>Соединение аккордов</h3>${P("<b>Гармоническое</b> соединение: общий звук остаётся в том же голосе, остальные идут к ближайшим звукам.")}${pb("T – S – T", prog(["T", "S", "T"]), 1)}${pb("T – D – T", prog(["T", "D", "T"]), 1)}${P("Главный запрет: <b>параллельные квинты и октавы</b> — когда два голоса идут в одну сторону и дважды подряд образуют ч5 или ч8.")}${stf({clef: "t", w: 220, gap: 60, items: [{ch: [28, 32], d: "w"}, {ch: [29, 33], d: "w"}]})}${P("До–соль → ре–ля: параллельные квинты. Так писать нельзя.")}`
  ]},
  {id: "3.10", t: "Каденции, кадансовый квартсекстаккорд", src: "Абызова т. 7 · Алексеев", sing: "7.6", gens: ["cadEar", "cadQ", "cadEar", "cadQ"], pages: [
    () => `<h3>Виды каденций</h3><table class="thtbl"><tr><td>Полная (автентическая)</td><td>D → T</td></tr><tr><td>Плагальная</td><td>S → T</td></tr><tr><td>Половинная</td><td>остановка на D</td></tr><tr><td>Прерванная</td><td>D → VI</td></tr></table>${pb("Полная", prog(["T", "S", "D", "T"]), 1)}${pb("Плагальная", prog(["T", "D", "S", "T"]), 1)}${pb("Прерванная", prog(["T", "S", "D", "VI"]), 1)}`,
    () => `<h3>Кадансовый квартсекстаккорд</h3>${P("Перед доминантой в каденции часто звучит <b>K64</b>: в басу V ступень, а сверху — звуки тоники. Это не настоящая тоника, а «задержание» к доминанте.")}${stf({clef: "t", w: 240, gap: 60, items: [{ch: [28, 30, 32], d: "w"}, {ch: [27, 29, 32], d: "w"}]})}${P("Соль–до–ми → соль–си–ре: до и ми уходят вниз в си и ре.")}${pb("T – S – K64 – D – T", prog(["T", "S", "K64", "D", "T"]), 1)}${P("K64 стоит на сильной доле.")}`
  ]},
  {id: "3.11", t: "Гармонизация мелодии и баса", src: "Абызова т. 3, 5", gens: ["harmMel", "harmMel", "tsdNotes", "harmMel"], pages: [
    () => `<h3>Какой звук в каком аккорде</h3>${P("Чтобы подобрать аккорды к мелодии, посмотрите, в какие главные трезвучия входит каждый звук.")}<table class="thtbl"><tr><td>I</td><td>T или S</td></tr><tr><td>II</td><td>D</td></tr><tr><td>III</td><td>T</td></tr><tr><td>IV</td><td>S</td></tr><tr><td>V</td><td>T или D</td></tr><tr><td>VI</td><td>S</td></tr><tr><td>VII</td><td>D</td></tr></table>`,
    () => `<h3>Порядок работы</h3><ul><li>Отметьте сильные доли — аккорд меняют обычно на них.</li><li>Под каждым звуком выберите T, S или D.</li><li>Следите за логикой: T → S → D → T. После D не ставят S.</li><li>В конце — каденция.</li></ul>${stf({clef: "t", lb: 1, w: 300, gap: 40, items: [{s: 32, d: "q", lb: "T"}, {s: 33, d: "q", lb: "S"}, {s: 34, d: "q", lb: "D"}, {s: 35, d: "q", lb: "T"}]})}${pb("Мелодия с аккордами", [[67, 0], [48, 0], [64, 0], [69, 1], [53, 1], [65, 1], [71, 2], [55, 2], [62, 2], [72, 3], [48, 3], [64, 3]], 1)}`
  ]},
  {id: "3.12", t: "Секстаккорды и квартсекстаккорды", src: "Абызова т. 12–15 · Алексеев", sing: "7.5", gens: ["invKey", "invKey", "cadQ", "triadInv"], pages: [
    () => `<h3>Три положения трезвучия</h3>${stf({clef: "t", lb: 1, w: 300, gap: 60, items: [{ch: [28, 30, 32], d: "w", lb: "T"}, {ch: [30, 32, 35], d: "w", lb: "T6"}, {ch: [32, 35, 37], d: "w", lb: "T64"}]})}${P("<b>T6</b> — в басу терция, звучит мягче основного вида. <b>T64</b> — в басу квинта, звучит неустойчиво.")}${pb("T – T6 – T64", [[60, 0], [64, 0], [67, 0], [64, 1], [67, 1], [72, 1], [67, 2], [72, 2], [76, 2]], 1)}`,
    () => `<h3>Где стоят квартсекстаккорды</h3><ul><li><b>Кадансовый</b> — K64 перед D в каденции.</li><li><b>Проходящий</b> — между двумя положениями одного аккорда, бас идёт по ступеням: T – D64 – T6.</li><li><b>Вспомогательный</b> — над выдержанным басом: T – S64 – T.</li></ul>${pb("Проходящий D64", [[48, 0], [64, 0], [67, 0], [72, 0], [50, 1], [62, 1], [67, 1], [71, 1], [52, 2], [60, 2], [67, 2], [72, 2]], 1)}${pb("Вспомогательный S64", [[48, 0], [64, 0], [67, 0], [72, 0], [48, 1], [65, 1], [69, 1], [72, 1], [48, 2], [64, 2], [67, 2], [72, 2]], 1)}`
  ]},
  {id: "3.13", t: "Побочные ступени", src: "Абызова т. 8–11, 18, 21–23, 27", gens: ["sideQ", "sideNotes", "sideQ", "sideNotes"], pages: [
    () => `<h3>Трезвучия всех ступеней</h3>${stf({clef: "t", lb: 1, w: 340, gap: 38, items: [0, 1, 2, 3, 4, 5, 6].map(i => ({ch: [28 + i, 30 + i, 32 + i], d: "w", lb: ROMAN[i]}))})}${P("В мажоре: I, IV, V — большие; II, III, VI — малые; VII — уменьшённое.")}${pb("Все ступени до мажора", [0, 2, 4, 5, 7, 9, 11].flatMap((_, i) => [0, 1, 2].map(k => [60 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17][i + k * 2] , i * .9])), .8)}`,
    () => `<h3>Зачем побочные ступени</h3>${P("Побочные трезвучия — II, III, VI, VII — добавляют гармонии красок. Каждое похоже на главное, с которым у него два общих звука.")}<ul><li><b>II</b> и <b>VI</b> часто заменяют S или ведут к D.</li><li><b>VI</b> — главный герой прерванной каденции.</li><li><b>III</b> — между T и D, звучит мягко.</li><li><b>VII</b> — уменьшённое, работает как D.</li></ul>${pb("T – VI – II – D – T", [[48, 0], [60, 0], [64, 0], [67, 0], [45, 1], [60, 1], [64, 1], [69, 1], [50, 2], [62, 2], [65, 2], [69, 2], [43, 3], [62, 3], [67, 3], [71, 3], [48, 4], [60, 4], [64, 4], [72, 4]], 1)}`
  ]},
  {id: "3.14", t: "Неаккордовые звуки, органный пункт", src: "Абызова т. 35, 37 · Холопов гл. 5–6", gens: ["nctQ", "nctQ", "nctQ", "nctQ"], pages: [
    () => `<h3>Звуки между аккордами</h3>${P("В мелодии бывают звуки, которых нет в аккорде. Их называют <b>неаккордовыми</b>.")}<table class="thtbl"><tr><td>Проходящий</td><td>по ступеням между двумя звуками аккорда</td></tr><tr><td>Вспомогательный</td><td>шаг в сторону и обратно</td></tr><tr><td>Задержание</td><td>звук старого аккорда на сильной доле нового</td></tr><tr><td>Предъём</td><td>звук нового аккорда раньше времени</td></tr></table>${pb("Проходящий: до–ре–ми", [[48, 0], [72, 0], [74, .5], [76, 1]], .5)}${pb("Вспомогательный: ми–фа–ми", [[48, 0], [76, 0], [77, .5], [76, 1]], .5)}`,
    () => `<h3>Задержание и органный пункт</h3>${pb("Задержание: до → си над D", [[48, 0], [64, 0], [72, 0], [43, 1], [62, 1], [72, 1], [71, 1.6]], .6)}${P("До звучит уже над доминантой и только потом опускается в си.")}${P("<b>Органный пункт</b> — долгий звук в басу, над которым меняются аккорды. Обычно это тоника или доминанта.")}${pb("Органный пункт на до", [[36, 0], [48, 0], [64, 0], [67, 0], [65, 1], [69, 1], [62, 2], [67, 2], [71, 2], [64, 3], [67, 3], [72, 3]], 1)}`
  ]},
  {id: "3.15", t: "Двойная доминанта, отклонения, модуляция", src: "Абызова т. 29–34 · Алексеев ч. II", gens: ["ddNotes", "ddQ", "modQ", "ddNotes"], pages: [
    () => `<h3>Двойная доминанта</h3>${P("<b>DD</b> — доминанта к доминанте. В до мажоре доминанта — соль, а её доминанта — ре. Поэтому DD7 — ре–фа♯–ля–до.")}${stf({clef: "t", lb: 1, w: 240, gap: 70, items: [{ch: [29, 31, 33, 35], as: [0, 1, 0, 0], d: "w", lb: "DD7"}, {ch: [27, 29, 32, 34], d: "w", lb: "D"}]})}${P("Фа♯ — повышенная IV ступень, она тянется вверх в соль.")}${pb("DD7 → D → T", [[50, 0], [60, 0], [66, 0], [69, 0], [43, 1.1], [59, 1.1], [67, 1.1], [71, 1.1], [48, 2.2], [60, 2.2], [64, 2.2], [72, 2.2]], 1)}`,
    () => `<h3>Отклонения и модуляция в гармонии</h3>${P("Любую мажорную или минорную ступень можно на миг сделать тоникой, поставив перед ней её доминанту. Так получается <b>отклонение</b>.")}${pb("Отклонение в VI ступень", [[48, 0], [60, 0], [64, 0], [67, 0], [52, 1], [59, 1], [62, 1], [68, 1], [45, 2], [60, 2], [64, 2], [69, 2], [43, 3], [62, 3], [65, 3], [71, 3], [48, 4], [60, 4], [64, 4], [72, 4]], 1)}${P("Модуляция идёт дольше: общий аккорд → D новой тональности → её T, закреплённая каденцией.")}`
  ]}
 ]}
];
const THSTEPS = THEORY.filter(s => !s.soon);
THSTEPS.forEach(st => {
  st.lessons.forEach(l => { l.step = st.n; });
  st.test = {id: st.n + ".T", t: "Контрольная ступени " + st.n, step: st.n, test: 1, src: st.tsrc, gens: [...new Set(st.lessons.flatMap(l => l.gens))], pages: []};
});
const THL = THSTEPS.flatMap(s => s.lessons);
const thStep = n => THSTEPS.find(s => s.n === n);
const thLes = id => THL.find(l => l.id === id) || (THSTEPS.find(s => s.test.id === id) || {}).test;

/* ---------- Состояние ---------- */
const THS = () => S.thr || (S.thr = {done: {}, runs: []});
const thOwner = () => { try { return !!(lic() || {}).owner; } catch (e) { return false; } };
const thPass = id => THS().done[id] >= 80;
const thTestOpen = st => thOwner() || st.lessons.every(l => thPass(l.id));
function thLock(L) {   // почему урок закрыт ("" — открыт)
  if (thOwner()) return "";
  const st = thStep(L.step);
  if (L.test) return thTestOpen(st) ? "" : "Сначала пройдите все уроки ступени " + st.n;
  const i = st.lessons.indexOf(L);
  if (i > 0) return thPass(st.lessons[i - 1].id) ? "" : "Сначала пройдите урок " + st.lessons[i - 1].id + " на 80%";
  const prev = thStep(L.step - 1);
  return !prev || thPass(prev.test.id) ? "" : "Сначала напишите контрольную ступени " + prev.n;
}
let TH = {v: "home", open: 1};

function renderThr() {
  const v = $("#v-thr");
  if (TH.v === "les") return thLesson(v);
  if (TH.v === "quiz" || TH.v === "trn") return thQuiz(v);
  if (TH.v === "res") return thResult(v);
  const D = THS().done, nd = THL.filter(l => thPass(l.id)).length;
  const lock = `<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
  const chev = `<svg class="ic"><use href="#i-chev"/></svg>`;
  const row = (L, n, nm) => { const ok = !thLock(L), d = D[L.id];
    return `<button class="thr ${ok ? "" : "lk"}" data-les="${L.id}"><span class="n">${n}</span><span class="nm">${nm}</span>${d != null ? `<span class="ok">${d >= 80 ? "✓ " : ""}${d}%</span>` : ok ? chev : lock}</button>`; };
  const steps = THEORY.map(st => {
    const open = TH.open === st.n;
    let rows = "";
    if (open && !st.soon) rows = st.lessons.map(l => row(l, l.id, esc(l.t))).join("") + row(st.test, "✓", "<b>Контрольная ступени</b>");
    else if (open) rows = st.lessons.map(([id, t]) => `<button class="thr lk" data-soon="${id}"><span class="n">${id}</span><span class="nm">${esc(t)}</span><span class="tag">скоро</span></button>`).join("");
    const cnt = st.soon ? "скоро" : thPass(st.test.id) ? "✓ пройдена" : `${st.lessons.filter(l => thPass(l.id)).length} из ${st.lessons.length}`;
    return `<div class="thstep"><button class="lv-h" data-st="${st.n}"><b><small>${String(st.n).padStart(2, "0")}</small>${esc(st.name)}<small class="s">${esc(st.sub)}</small></b><span>${cnt}</span></button>${rows}</div>`;
  }).join("");
  v.innerHTML = `<div class="ttl">Теория</div><div class="sub">Нотная грамота шаг за шагом: объяснение, проверка, тренажёр</div>
    <div class="tot"><span class="v">${nd}</span><span class="sub" style="margin:0">${plural(nd, ["урок пройден", "урока пройдено", "уроков пройдено"])} из ${THL.length}</span></div>${steps}`;
  v.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { TH.open = TH.open === +b.dataset.st ? 0 : +b.dataset.st; renderThr(); });
  v.querySelectorAll("[data-les]").forEach(b => b.onclick = () => {
    const L = thLes(b.dataset.les), why = thLock(L);
    if (why) return toast(why);
    if (L.test) return thStart("quiz", L);
    TH = {v: "les", id: L.id, pg: 0, open: TH.open}; renderThr(); v.scrollTop = 0;
  });
  v.querySelectorAll("[data-soon]").forEach(b => b.onclick = () => { const st = THEORY.find(s => s.soon && s.lessons.some(l => l[0] === b.dataset.soon)), l = st.lessons.find(x => x[0] === b.dataset.soon);
    openSheet(`<div class="k">Ступень ${st.n} · ${esc(st.name)}</div><div class="ttl" style="font-size:26px;margin-top:6px">${esc(l[0] + " " + l[1])}</div><div class="sub">Урок готовится. Будет: объяснение, «Проверь себя» и тренажёр.</div><div class="thsrc"><b>Источники:</b> ${esc(l[2])}</div><button class="sbtn" id="shOk">Понятно</button>`, () => { $("#shOk").onclick = closeSheet; }); });
}
const thHead = cap => `<div class="thh"><button id="thBack" aria-label="Назад"><svg class="ic"><use href="#i-chev"/></svg></button><span class="cap0">${cap}</span></div>`;
const thToLesson = L => ({v: "les", id: L.id, pg: L.pages.length - 1, open: TH.open});
function thBind(v) {
  const b = v.querySelector("#thBack"); if (b) b.onclick = () => { thLeaveRun(); TH = TH.v !== "les" && TH.les && !TH.les.test ? thToLesson(TH.les) : {v: "home", open: TH.open}; renderThr(); };
  v.querySelectorAll("[data-play]").forEach(x => x.onclick = () => { pianoStop(); pianoPlay(JSON.parse(x.dataset.play), +x.dataset.dur || 1.1); });
}
function thLesson(v) {
  const L = thLes(TH.id), n = L.pages.length, last = TH.pg === n - 1, d = THS().done[L.id];
  const sing = L.sing && ex(L.sing);
  v.innerHTML = `${thHead("Ступень " + L.step + " · Урок " + L.id)}<div class="hl" style="margin-top:0">${esc(L.t)}</div>
    <div class="card thpg">${L.pages[TH.pg]()}</div>
    <div class="thdots">${L.pages.map((_, i) => `<i class="${i === TH.pg ? "on" : ""}"></i>`).join("")}</div>
    <div class="thnav">${TH.pg ? `<button class="sbtn2" id="thPrev">Назад</button>` : ""}${last ? "" : `<button class="sbtn2" id="thNext" style="border-color:var(--acc)">Дальше</button>`}</div>
    ${last ? `<button class="sbtn" id="thQuiz">Проверь себя · 10 заданий</button>
      <button class="sbtn2" id="thTrn">Тренажёр по теме</button>
      ${sing ? `<button class="sbtn2" id="thSing">Спеть это: ${esc(sing.id + " " + sing.name)}</button>` : ""}
      ${d != null ? `<div class="sub" style="text-align:center;margin-top:10px">Лучший результат: ${d}%${d >= 80 ? " · урок пройден" : " · нужно 80%"}</div>` : ""}` : ""}
    <div class="thsrc"><b>Подробнее:</b> ${esc(L.src)}</div>`;
  thBind(v);
  const go2 = p => { TH.pg = p; renderThr(); v.scrollTop = 0; };
  if ($("#thPrev")) $("#thPrev").onclick = () => go2(TH.pg - 1);
  if ($("#thNext")) $("#thNext").onclick = () => go2(TH.pg + 1);
  if ($("#thQuiz")) $("#thQuiz").onclick = () => thStart("quiz", L);
  if ($("#thTrn")) $("#thTrn").onclick = () => thStart("trn", L);
  if ($("#thSing")) $("#thSing").onclick = () => openExercise(L.sing);
}
function thStart(mode, L) {
  const N = mode === "quiz" ? (L.test ? 20 : 10) : 0;
  TH = {v: mode, les: L, open: TH.open, n: 0, ok: 0, N, t0: Date.now(), order: thShuf(L.gens), task: null, st: null};
  thNext(); renderThr(); $("#v-thr").scrollTop = 0;
}
function thNext() {
  if (TH.n && TH.n % TH.order.length === 0) TH.order = thShuf(TH.les.gens);
  const g = TH.order[TH.n % TH.order.length];
  TH.task = GEN[g](); TH.st = null;
  if (TH.task.auto) setTimeout(() => thPlayTask(), 250);
}
function thPlayTask() { const t = TH.task; if (t && t.play) { pianoStop(); pianoPlay(t.play, t.pdur || 1.1); } }
function thQuiz(v) {
  const t = TH.task, st = TH.st, q = TH.v === "quiz", L = TH.les;
  const vis = t.v ? t.v(st) : "";
  const opts = t.opts ? `<div class="thopts ${t.c4 ? "c4" : t.opts.length === 3 && Math.max(...t.opts.map(o => o.length)) <= 12 ? "c3" : ""}">${t.opts.map((o, i) => `<button class="thopt ${st ? (i === t.ok ? "ok" : i === st.val ? "bad" : "") : ""}" data-o="${i}" ${st ? "disabled" : ""}>${fl(o)}</button>`).join("")}</div>` : "";
  const pc = TH.n ? Math.round(TH.ok / TH.n * 100) : 0;
  v.innerHTML = `${thHead((q ? "Проверь себя · " : "Тренажёр · ") + esc(L.test ? L.t : L.id + " " + L.t))}
    ${q ? `<div class="thbar"><i style="width:${(TH.n + (st ? 1 : 0)) / TH.N * 100}%"></i></div><div class="thstat"><span>Задание ${Math.min(TH.n + 1, TH.N)} из ${TH.N}</span><span>верно ${TH.ok}</span></div>`
        : `<div class="thstat"><span>верно ${TH.ok} · ошибок ${TH.n + (st ? 1 : 0) - TH.ok}</span><span>${TH.n + (st ? 1 : 0) ? Math.round(TH.ok / (TH.n + (st ? 1 : 0)) * 100) + "%" : ""}</span></div>`}
    <div class="thqq">${t.q}</div>
    ${t.play ? `<button class="thpl" id="thRep">${thPlayIc}${t.auto ? "Послушать ещё раз" : "Послушать"}</button>` : ""}
    <div class="thvis">${vis}</div>${t.inp === "stf" && !st ? `<div class="sub" style="text-align:center">Коснитесь стана и ведите палец — нота двигается. Отпустите на нужном месте.</div>` : ""}${opts}
    ${st ? `<div class="thexp ${st.ok ? "" : "bad"}"><b>${st.ok ? "Верно." : "Неверно."}</b> ${t.exp || ""}</div><button class="sbtn" id="thGo">${q && TH.n + 1 >= TH.N ? "Результат" : "Дальше"}</button>` : ""}
    ${!q ? `<button class="sbtn2" id="thEnd">Завершить</button>` : ""}`;
  thBind(v);
  if ($("#thRep")) $("#thRep").onclick = thPlayTask;
  v.querySelectorAll("[data-o]").forEach(b => b.onclick = () => thAnswer(+b.dataset.o, +b.dataset.o === t.ok));
  const sv = v.querySelector("svg.stf[data-inp]"); if (sv) thStaffInput(sv, s => { pianoStop(); pianoPlay([[sMidi(s), 0]], .9); thAnswer(s, t.chk(s)); });
  const kb = v.querySelector("svg.kbd[data-kb]"); if (kb) kb.querySelectorAll("[data-m]").forEach(r => r.onclick = () => { const m = +r.dataset.m; pianoStop(); pianoPlay([[m, 0]], .9); thAnswer(m, t.chk(m)); });
  if ($("#thGo")) $("#thGo").onclick = thGoOn;
  if ($("#thEnd")) $("#thEnd").onclick = () => { thLeaveRun(); TH = thToLesson(L); renderThr(); };
}
function thAnswer(val, ok) {
  if (TH.st) return;
  TH.st = {val, ok}; TH.ok += ok ? 1 : 0;
  buzz(ok ? 25 : [40, 60, 40]);
  renderThr();
  const ex = $("#thGo"); if (ex) ex.scrollIntoView({block: "nearest", behavior: "smooth"});
}
function thGoOn() {
  TH.n++;
  if (TH.v === "quiz" && TH.n >= TH.N) {
    const pc = Math.round(TH.ok / TH.N * 100), id = TH.les.id, D = THS().done, was = D[id];
    D[id] = Math.max(was || 0, pc); THS().runs.push({id, ts: Date.now(), n: TH.N, ok: TH.ok, q: 1}); save();
    TH = {v: "res", les: TH.les, pc, first: pc >= 80 && !(was >= 80), open: TH.open}; renderThr(); return;
  }
  thNext(); renderThr(); $("#v-thr").scrollTop = 0;
}
function thLeaveRun() { if (TH.v === "trn" && TH.n > 0) { THS().runs.push({id: TH.les.id, ts: Date.now(), n: TH.n, ok: TH.ok, ms: Date.now() - TH.t0}); save(); toast("Тренажёр: " + TH.n + " " + plural(TH.n, ["задание", "задания", "заданий"]) + ", " + Math.round(TH.ok / TH.n * 100) + "%"); } }
function thResult(v) {
  const L = TH.les, ok = TH.pc >= 80, st = thStep(L.step);
  let nx = null, msg;
  if (L.test) { nx = (thStep(L.step + 1) || {lessons: []}).lessons[0] || null; msg = ok ? "Ступень " + L.step + " пройдена" + (nx ? ". Открыта ступень " + nx.step : "") : ""; }
  else { const i = st.lessons.indexOf(L); nx = st.lessons[i + 1] || null; msg = ok ? (nx ? "Открыт следующий урок: " + esc(nx.id + " " + nx.t) : "Все уроки ступени пройдены — можно писать контрольную") : ""; }
  if (ok && !nx && !L.test) nx = st.test;
  v.innerHTML = `${thHead(L.test ? L.t : "Урок " + L.id)}
    <div class="thres"><div class="big ${ok ? "ok" : "bad"}">${TH.pc}%</div>
    <div class="hl" style="font-size:26px">${ok ? (TH.first ? (L.test ? "Контрольная сдана" : "Урок пройден") : "Отлично") : "Почти"}</div>
    <div class="sub">${ok ? msg : "Нужно 80%. Перечитайте урок или потренируйтесь и попробуйте снова."}</div></div>
    ${ok && nx ? `<button class="sbtn" id="thNx">${nx.test ? "Контрольная ступени" : "Урок " + nx.id}</button>` : ""}
    <button class="${ok && nx ? "sbtn2" : "sbtn"}" id="thAg">Ещё раз</button>
    ${!L.test ? `<button class="sbtn2" id="thTr">Тренажёр по теме</button>` : ""}`;
  thBind(v);
  if ($("#thNx")) $("#thNx").onclick = () => { if (nx.test) return thStart("quiz", nx); TH = {v: "les", id: nx.id, pg: 0, open: nx.step}; renderThr(); };
  $("#thAg").onclick = () => thStart("quiz", L);
  if ($("#thTr")) $("#thTr").onclick = () => thStart("trn", L);
}
function thrLeave() { if (TH.v === "trn") { thLeaveRun(); TH = thToLesson(TH.les); } pianoStop(); }
