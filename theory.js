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
  ss.forEach((s, i) => {
    const off = i > 0 && s - ss[i - 1] === 1 ? hw - 1 : 0;   // секунда в созвучии — верхний звук сдвигается вправо
    const aa = Array.isArray(as) ? as[i] : (i === 0 ? a : 0);
    if (aa) g += thU(aa > 0 ? "E262" : aa < 0 ? "E260" : "E261", x - 11, Y(s));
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
    const r = L(a, b), w = [L(b, a), L(a, b === 4 ? 8 : 4), L(a === 3 ? 2 : 3, b), L(a + 1, b)].filter(x => x !== r);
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

/* ---------- Уроки ---------- */
const P = t => `<p>${t}</p>`;
const THEORY = [
 {n: 1, name: "Начальная", sub: "Нотная грамота: звук, ноты, ключи, ритм, мажор", lessons: [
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
 {n: 2, name: "Средняя", sub: "Интервалы полностью, минор, аккорды", soon: 1, lessons: [
  ["2.1", "Интервалы: чистые, большие, малые", "Вахромеев §27–28 · Красинская–Уткин §26"], ["2.2", "Обращение и составные интервалы", "Вахромеев §30–31 · Красинская–Уткин §28"],
  ["2.3", "Консонансы и диссонансы", "Вахромеев §32 · Красинская–Уткин §27 · Холопов гл. 2"], ["2.4", "Квинтовый круг", "Вахромеев §36 · Красинская–Уткин §34"],
  ["2.5", "Натуральный минор, параллельные тональности", "Вахромеев §37–38 · Красинская–Уткин §36–38"], ["2.6", "Гармонический и мелодический минор", "Вахромеев §37 · Красинская–Уткин §36"],
  ["2.7", "Одноимённые тональности. Гармонический мажор", "Вахромеев §35, §39 · Красинская–Уткин §35"], ["2.8", "Трезвучия и обращения", "Вахромеев §43 · Красинская–Уткин §57"],
  ["2.9", "Главные трезвучия T, S, D", "Вахромеев §44 · Способин гл. IX"], ["2.10", "Доминантсептаккорд", "Вахромеев §46 · Красинская–Уткин §58, §60"],
  ["2.11", "Интервалы в ладу. Тритоны", "Вахромеев §40, §42 · Красинская–Уткин §49–52"], ["2.12", "Синкопа, триоль, сложные размеры", "Вахромеев §18–20 · Красинская–Уткин §16, §18–20"]
 ]},
 {n: 3, name: "Продвинутая", sub: "Хроматизм, лады, модуляция, введение в гармонию", soon: 1, lessons: [
  ["3.1", "Характерные интервалы", "Вахромеев §41 · Красинская–Уткин §51–52"], ["3.2", "Вводные септаккорды, II7", "Вахромеев §47 · Красинская–Уткин §58, §61"],
  ["3.3", "Лады народной музыки, пентатоника", "Вахромеев §48–50 · Красинская–Уткин §41–47"], ["3.4", "Хроматизм и альтерация", "Вахромеев §52–53 · Красинская–Уткин §55–56"],
  ["3.5", "Родство тональностей, модуляция", "Вахромеев §51, §56–57 · Способин гл. XII"], ["3.6", "Определение тональности, транспозиция", "Вахромеев §54–55 · Красинская–Уткин §39, §48"],
  ["3.7", "Мелодия и форма: мотив, фраза, период", "Вахромеев §58–62 · Красинская–Уткин §70–74"], ["3.8", "Мелизмы", "Вахромеев §63 · Красинская–Уткин §66–69"],
  ["3.9", "Четырёхголосие, соединение главных трезвучий", "Абызова т. 1–2 · Алексеев ч. I · Холопов гл. 7"], ["3.10", "Каденции, кадансовый квартсекстаккорд", "Абызова т. 7 · Алексеев"],
  ["3.11", "Гармонизация мелодии и баса", "Абызова т. 3, 5"], ["3.12", "Секстаккорды и квартсекстаккорды", "Абызова т. 12–15 · Алексеев"],
  ["3.13", "Побочные ступени", "Абызова т. 8–11, 18, 21–23, 27"], ["3.14", "Неаккордовые звуки, органный пункт", "Абызова т. 35, 37 · Холопов гл. 5–6"],
  ["3.15", "Двойная доминанта, отклонения, модуляция", "Абызова т. 29–34 · Алексеев ч. II"]
 ]}
];
const THL = THEORY[0].lessons;
const thLes = id => THL.find(l => l.id === id);
const THTEST = {id: "1.T", t: "Контрольная ступени 1", src: "Вопросы и упражнения в конце глав 1–5 Вахромеева", gens: [...new Set(THL.flatMap(l => l.gens))], pages: []};

/* ---------- Состояние ---------- */
const THS = () => S.thr || (S.thr = {done: {}, runs: []});
const thOwner = () => { try { return !!(lic() || {}).owner; } catch (e) { return false; } };
const thOpen = i => thOwner() || i === 0 || THS().done[THL[i - 1].id] >= 80;
const thTestOpen = () => thOwner() || THL.every(l => THS().done[l.id] >= 80);
let TH = {v: "home", open: 1};

function renderThr() {
  const v = $("#v-thr");
  if (TH.v === "les") return thLesson(v);
  if (TH.v === "quiz" || TH.v === "trn") return thQuiz(v);
  if (TH.v === "res") return thResult(v);
  const D = THS().done, nd = THL.filter(l => D[l.id] >= 80).length;
  const lock = `<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
  const chev = `<svg class="ic"><use href="#i-chev"/></svg>`;
  const steps = THEORY.map(st => {
    const open = TH.open === st.n;
    let rows = "";
    if (open && !st.soon) rows = st.lessons.map((l, i) => { const ok = thOpen(i), d = D[l.id];
      return `<button class="thr ${ok ? "" : "lk"}" data-les="${l.id}"><span class="n">${l.id}</span><span class="nm">${esc(l.t)}</span>${d != null ? `<span class="ok">${d >= 80 ? "✓ " : ""}${d}%</span>` : ok ? chev : lock}</button>`; }).join("")
      + `<button class="thr ${thTestOpen() ? "" : "lk"}" data-les="1.T"><span class="n">✓</span><span class="nm"><b>Контрольная ступени</b></span>${D["1.T"] != null ? `<span class="ok">${D["1.T"]}%</span>` : thTestOpen() ? chev : lock}</button>`;
    else if (open) rows = st.lessons.map(([id, t, src]) => `<button class="thr lk" data-soon="${id}"><span class="n">${id}</span><span class="nm">${esc(t)}</span><span class="tag">скоро</span></button>`).join("");
    const cnt = st.soon ? "скоро" : `${st.lessons.filter(l => D[l.id] >= 80).length} из ${st.lessons.length}`;
    return `<div class="thstep"><button class="lv-h" data-st="${st.n}"><b><small>${String(st.n).padStart(2, "0")}</small>${esc(st.name)}<small class="s">${esc(st.sub)}</small></b><span>${cnt}</span></button>${rows}</div>`;
  }).join("");
  v.innerHTML = `<div class="ttl">Теория</div><div class="sub">Нотная грамота шаг за шагом: объяснение, проверка, тренажёр</div>
    <div class="tot"><span class="v">${nd}</span><span class="sub" style="margin:0">${plural(nd, ["урок пройден", "урока пройдено", "уроков пройдено"])} из ${THL.length}</span></div>${steps}`;
  v.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { TH.open = TH.open === +b.dataset.st ? 0 : +b.dataset.st; renderThr(); });
  v.querySelectorAll("[data-les]").forEach(b => b.onclick = () => {
    const id = b.dataset.les;
    if (id === "1.T") { if (!thTestOpen()) return toast("Сначала пройдите все уроки ступени"); return thStart("quiz", THTEST); }
    const i = THL.findIndex(l => l.id === id); if (!thOpen(i)) return toast("Сначала пройдите урок " + THL[i - 1].id + " на 80%");
    TH = {v: "les", id, pg: 0, open: TH.open}; renderThr(); v.scrollTop = 0;
  });
  v.querySelectorAll("[data-soon]").forEach(b => b.onclick = () => { const st = THEORY.find(s => s.lessons.some(l => l[0] === b.dataset.soon)), l = st.lessons.find(x => x[0] === b.dataset.soon);
    openSheet(`<div class="k">Ступень ${st.n} · ${esc(st.name)}</div><div class="ttl" style="font-size:26px;margin-top:6px">${esc(l[0] + " " + l[1])}</div><div class="sub">Урок готовится. Будет: объяснение, «Проверь себя» и тренажёр.</div><div class="thsrc"><b>Источники:</b> ${esc(l[2])}</div><button class="sbtn" id="shOk">Понятно</button>`, () => { $("#shOk").onclick = closeSheet; }); });
}
const thHead = (cap, back) => `<div class="thh"><button id="thBack" aria-label="Назад"><svg class="ic"><use href="#i-chev"/></svg></button><span class="cap0">${cap}</span></div>`;
function thBind(v) {
  const b = v.querySelector("#thBack"); if (b) b.onclick = () => { thLeaveRun(); TH = TH.v === "les" ? {v: "home", open: TH.open} : TH.les && TH.les.id !== "1.T" ? {v: "les", id: TH.les.id, pg: TH.les.pages.length - 1, open: TH.open} : {v: "home", open: TH.open}; renderThr(); };
  v.querySelectorAll("[data-play]").forEach(x => x.onclick = () => { pianoStop(); pianoPlay(JSON.parse(x.dataset.play), +x.dataset.dur || 1.1); });
}
function thLesson(v) {
  const L = thLes(TH.id), n = L.pages.length, last = TH.pg === n - 1, d = THS().done[L.id];
  const sing = L.sing && ex(L.sing);
  v.innerHTML = `${thHead("Ступень 1 · Урок " + L.id)}<div class="hl" style="margin-top:0">${esc(L.t)}</div>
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
  const N = mode === "quiz" ? (L.id === "1.T" ? 20 : 10) : 0;
  TH = {v: mode, les: L, open: TH.open, n: 0, ok: 0, N, t0: Date.now(), order: thShuf(L.gens), task: null, st: null};
  thNext(); renderThr(); $("#v-thr").scrollTop = 0;
}
function thNext() {
  const g = TH.order[TH.n % TH.order.length];
  if (TH.n && TH.n % TH.order.length === 0) TH.order = thShuf(TH.les.gens);
  TH.task = GEN[g](); TH.st = null;
  if (TH.task.auto) setTimeout(() => thPlayTask(), 250);
}
function thPlayTask() { const t = TH.task; if (t && t.play) { pianoStop(); pianoPlay(t.play, t.pdur || 1.1); } }
function thQuiz(v) {
  const t = TH.task, st = TH.st, q = TH.v === "quiz", L = TH.les;
  const vis = t.v ? t.v(st) : "";
  const opts = t.opts ? `<div class="thopts ${t.c4 ? "c4" : ""}">${t.opts.map((o, i) => `<button class="thopt ${st ? (i === t.ok ? "ok" : i === st.val ? "bad" : "") : ""}" data-o="${i}" ${st ? "disabled" : ""}>${fl(o)}</button>`).join("")}</div>` : "";
  const pc = TH.n ? Math.round(TH.ok / TH.n * 100) : 0;
  v.innerHTML = `${thHead((q ? "Проверь себя · " : "Тренажёр · ") + esc(L.id === "1.T" ? "Контрольная" : L.id + " " + L.t))}
    ${q ? `<div class="thbar"><i style="width:${(TH.n + (st ? 1 : 0)) / TH.N * 100}%"></i></div><div class="thstat"><span>Задание ${Math.min(TH.n + 1, TH.N)} из ${TH.N}</span><span>верно ${TH.ok}</span></div>`
        : `<div class="thstat"><span>верно ${TH.ok} · ошибок ${TH.n - TH.ok}</span><span>${TH.n ? pc + "%" : ""}</span></div>`}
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
  if ($("#thEnd")) $("#thEnd").onclick = () => { thLeaveRun(); TH = {v: "les", id: L.id, pg: L.pages.length - 1, open: TH.open}; renderThr(); };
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
  const L = TH.les, ok = TH.pc >= 80, i = THL.findIndex(l => l.id === L.id), nx = THL[i + 1];
  v.innerHTML = `${thHead(L.id === "1.T" ? "Контрольная" : "Урок " + L.id)}
    <div class="thres"><div class="big ${ok ? "ok" : "bad"}">${TH.pc}%</div>
    <div class="hl" style="font-size:26px">${ok ? (TH.first ? "Урок пройден" : "Отлично") : "Почти"}</div>
    <div class="sub">${ok ? (nx ? "Открыт следующий урок: " + esc(nx.id + " " + nx.t) : L.id === "1.T" ? "Ступень 1 пройдена" : "Все уроки ступени пройдены — можно писать контрольную") : "Нужно 80%. Перечитайте урок или потренируйтесь и попробуйте снова."}</div></div>
    ${ok && nx ? `<button class="sbtn" id="thNx">Урок ${nx.id}</button>` : ""}
    <button class="${ok && nx ? "sbtn2" : "sbtn"}" id="thAg">Ещё раз</button>
    ${L.id !== "1.T" ? `<button class="sbtn2" id="thTr">Тренажёр по теме</button>` : ""}`;
  thBind(v);
  if ($("#thNx")) $("#thNx").onclick = () => { TH = {v: "les", id: nx.id, pg: 0, open: TH.open}; renderThr(); };
  $("#thAg").onclick = () => thStart("quiz", L);
  if ($("#thTr")) $("#thTr").onclick = () => thStart("trn", L);
}
function thrLeave() { if (TH.v === "trn") { thLeaveRun(); TH = {v: "les", id: TH.les.id, pg: TH.les.pages.length - 1, open: TH.open}; } pianoStop(); }
