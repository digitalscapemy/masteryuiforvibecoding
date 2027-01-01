// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, floor, fr, lp, sh, al, pt, M, C, E, R, L, at, N, shadow, Sp, put, rn, fill} from './G0801CaneRollers';

/* papercut dari atas: petak delta dan sampan */
const CAN = [['h', 540, 128], ['v', 620, 86], ['v', 1390, 78], ['h', 150, 54], ['h', 930, 58]];
const PLOT = []; { const xs = [[-20, 577], [663, 1351], [1429, W + 20]], ys = [[-20, 123], [177, 476], [604, 901], [959, H + 20]]; const r = mulberry32(6); xs.forEach(([a, b]) => ys.forEach(([p, q]) => { const n = b - a > 600 ? 3 : 2, m = q - p > 200 ? 2 : 1; N(n, (i) => N(m, (j) => PLOT.push({x: a + 12 + (i * (b - a - 12)) / n, y: p + 12 + (j * (q - p - 12)) / m, w: (b - a - 12) / n - 12, h: (q - p - 12) / m - 12, k: floor(r() * 5), s: r()}))); })); }
const GC = ['#57a86a', '#8cc46a', '#3f8f5f', '#c2d468', '#e0c45a'];
const sdw = (c, f, d = 8) => shadow(c, al('#3a2a12', 0.45), 12, d * 0.6, d, f);
const BG = (c) => { fill(c, '#a87a48'); N(40, (i) => { const r = rn(1, i)[0]; E(c, r.a * W, r.b * H, 120, 30, al(r.c > 0.5 ? '#c09058' : '#936638', 0.3)); }); const isl = [[-20, -20, 597, 143], [663, -20, 688, 143], [1429, -20, 520, 143], [-20, 177, 597, 299], [663, 177, 688, 299], [1429, 177, 520, 299], [-20, 604, 597, 297], [663, 604, 688, 297], [1429, 604, 520, 297], [-20, 959, 597, 140], [663, 959, 688, 140], [1429, 959, 520, 140]]; isl.forEach(([x, y, w, h]) => { sdw(c, () => R(c, x, y, w, h, '#2f6f4a', 22), 10); sdw(c, () => R(c, x + 7, y + 7, w - 14, h - 14, '#d9b878', 17), 4); }); PLOT.forEach((p) => { sdw(c, () => R(c, p.x, p.y, p.w, p.h, GC[p.k], 9), 4); }); };
const palm = Sp(190, 190, (c) => { sdw(c, () => N(9, (i) => at(c, 0, 0, (i / 9) * TAU, 1, () => { M(c, [[0, -7], [34, -17], [78, 0], [34, 17], [0, 7]], i % 2 ? '#1f6b45' : '#2f8a58'); L(c, 4, 0, 72, 0, '#8fce8a', 2.6); })), 12); N(3, (i) => C(c, cos(i * 2.1) * 9, sin(i * 2.1) * 9, 7, '#c98a3a')); });
const samp = (k) => Sp(200, 90, (c) => { sdw(c, () => M(c, [[-88, 0], [-46, -21], [40, -21], [90, 0], [40, 21], [-46, 21]], '#7a4a26'), 7); M(c, [[-70, 0], [-40, -13], [36, -13], [68, 0], [36, 13], [-40, 13]], '#b8804a'); N(8, (i) => C(c, -26 + (i % 4) * 17, -5 + floor(i / 4) * 11, 7.5, [['#f2b02a', '#ffd76a'], ['#e0452f', '#ff8a6a'], ['#7fc04a', '#c6ea8a'], ['#f4efe0', '#ffffff']][k][i % 2])); R(c, -66, -11, 15, 22, '#e8d2a0', 3); });
const SM = N(4, samp);
const PAL = (() => { const r = mulberry32(11), o = []; N(34, () => { const h = r() > 0.5; if (h) { const y = [470, 612, 128, 968][floor(r() * 4)]; o.push([r() * W, y + (r() - 0.5) * 16, r()]); } else { const x = [570, 672, 1344, 1436][floor(r() * 4)]; o.push([x, r() * H, r()]); } }); return o; })();
const DRAW = (c, t) => {
  // alir dan kilau
  CAN.forEach(([d, p, w], i) => N(3, (k) => { c.setLineDash([46 + k * 14, 60]); c.lineDashOffset = (i % 2 ? 1 : -1) * t * (106 + k * 14) * 4; const o = (k - 1) * w * 0.28; d === 'h' ? L(c, -20, p + o, W + 20, p + o, al('#e6c48a', 0.7), 5) : L(c, p + o, -20, p + o, H + 20, al('#e6c48a', 0.7), 5); c.setLineDash([]); }));
  // petak: baris padi beralun
  PLOT.forEach((p, n) => { const hz = p.s > 0.5, m = floor((hz ? p.h : p.w) / 16), g = pulse(t, p.s, 0.14); if (g > 0.02) R(c, p.x, p.y, p.w, p.h, al('#fff6b0', 0.22 * g), 9); for (let i = 0; i < m; i++) { c.beginPath(); const L0 = hz ? p.w : p.h; for (let q = 8; q <= L0 - 8; q += 22) { const o = 3.2 * sin(q / 38 + TAU * 2 * t + n + i * 0.3), X = hz ? p.x + q : p.x + 12 + i * 16 + o, Y = hz ? p.y + 12 + i * 16 + o : p.y + q; q === 8 ? c.moveTo(X, Y) : c.lineTo(X, Y); } pt(c, null, al(i % 2 ? sh(GC[p.k], 0.36) : sh(GC[p.k], -0.22), 0.75), 5); } });
  // sampan
  [[540, 'h', 1, -26, 0, 1.25, 0], [540, 'h', -1, 32, 0.3, 1.1, 1], [540, 'h', 1, -26, 0.5, 1.2, 2], [620, 'v', 1, 0, 0.2, 0.9, 3], [1390, 'v', -1, 0, 0.6, 0.85, 0], [150, 'h', -1, 0, 0.1, 0.62, 2], [930, 'h', 1, 0, 0.7, 0.66, 1]].forEach(([p, d, s, o, ph, z, k]) => { const Ln = (d === 'h' ? W : H) + 300, u = fr(ph + t), q = (s > 0 ? u : 1 - u) * Ln - 150, x = d === 'h' ? q : p + o, y = d === 'h' ? p + o : q, a = (d === 'h' ? 0 : PI / 2) + (s > 0 ? 0 : PI); at(c, x, y, a + 0.03 * wave(t, 3, ph), z, () => { N(4, (j) => { c.beginPath(); c.moveTo(-96 - j * 34, -12 - j * 7); c.quadraticCurveTo(-80 - j * 34, 0, -96 - j * 34, 12 + j * 7); pt(c, null, al('#f2dcae', 0.9 - j * 0.2), 5); }); put(c, SM[k], 0, 0); }); });
  PAL.forEach(([x, y, r]) => put(c, palm, x, y, r * 6 + 0.06 * wave(t, 2, r), 0.6 + r * 0.35));
  N(3, (i) => { const u = fr(t + i / 3), x = lp(-300, W + 300, u), y = 180 + i * 330; c.globalAlpha = 0.93; shadow(c, al('#3a2a12', 0.3), 18, 24, 40, () => { M(c, N(10, (k) => { const a = (k / 10) * TAU; return [x + cos(a) * (110 + 24 * sin(k * 2.2)), y + sin(a) * (48 + 12 * cos(k * 3))]; }), '#fffaf0'); }); c.globalAlpha = 1; });
};
export const G0909MekongCanals = () => <Scene bg={BG} d={DRAW} />;
