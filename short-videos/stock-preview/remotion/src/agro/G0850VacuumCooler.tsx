// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, PI, sin, cos, fr, cl, lp, win, mix, al, RG, pt, P, M, C, R, L, at, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* x-ray: tiub vakum, palet salad sejuk, wap keluar */
const BL = '#9fdcff', BGK = '#031526';
const gl = (c, f, k = BL, w = 4, a = 1) => { [[w * 4, 0.08], [w * 2, 0.16], [w, 0.95]].forEach(([q, o]) => { c.beginPath(); f(c); pt(c, null, al(k, o * a), q); }); };
const head = Sp(150, 130, (c) => { N(3, (j) => N(7, (i) => { const a = (i / 7) * TAU + j, r = 48 - j * 14; M(c, N(9, (k) => { const q = (k / 9) * TAU; return [cos(a) * r * 0.55 + cos(q) * (26 - j * 4) * (1 + 0.14 * sin(q * 5)), sin(a) * r * 0.48 + sin(q) * (23 - j * 4) * (1 + 0.14 * cos(q * 4))]; }), al('#4fe0b0', 0.1), al('#a8ffe0', 0.65), 2.4); })); });
const BG = (c) => { fill(c, RG(c, 1080, 540, 1300, '#0c3a5e', '#062440', BGK)); N(34, (i) => L(c, i * 58, 0, i * 58, H, al(BL, 0.05), 1.5)); N(20, (i) => L(c, 0, i * 58, W, i * 58, al(BL, 0.05), 1.5)); R(c, 420, 190, 1320, 660, al(BL, 0.07), 330); gl(c, (c) => c.roundRect(420, 190, 1320, 660, 330), BL, 7); gl(c, (c) => c.roundRect(446, 216, 1268, 608, 304), BL, 3, 0.7); [640, 900, 1160, 1420].forEach((x) => gl(c, (c) => c.ellipse(x, 520, 60, 330, 0, 0, TAU), BL, 2.5, 0.5)); gl(c, (c) => { c.moveTo(560, 850); c.lineTo(530, 960); c.lineTo(690, 960); c.lineTo(660, 850); c.moveTo(1460, 850); c.lineTo(1430, 960); c.lineTo(1590, 960); c.lineTo(1560, 850); }, BL, 4); gl(c, (c) => { c.moveTo(0, 962); c.lineTo(W, 962); }, BL, 3, 0.6); gl(c, (c) => { c.moveTo(560, 742); c.lineTo(1610, 742); }, BL, 4); gl(c, (c) => { c.moveTo(1180, 190); c.lineTo(1180, 110); c.lineTo(1640, 110); c.moveTo(1250, 190); c.lineTo(1250, 160); c.lineTo(1640, 160); }, BL, 4); gl(c, (c) => c.arc(1710, 134, 74, 0, TAU), BL, 5); };
const DRAW = (c, t) => {
  const cool = win(t, 0.1, 0.55, 0.82, 0.97), kk = (a) => mix('#ff8a5a', '#4fe0ff', a);
  // tiga palet
  N(3, (q) => { const x0 = 610 + q * 330; gl(c, (c) => { c.rect(x0, 712, 284, 24); c.moveTo(x0 + 94, 712); c.lineTo(x0 + 94, 736); c.moveTo(x0 + 190, 712); c.lineTo(x0 + 190, 736); }, BL, 3); N(3, (j) => { const y = 588 - j * 124; R(c, x0, y, 284, 118, al(kk(cl(cool * 1.5 - q * 0.15 - (2 - j) * 0.1)), 0.24), 8); gl(c, (c) => c.roundRect(x0, y, 284, 118, 8), BL, 2.6, 0.8); N(2, (i) => put(c, head, x0 + 76 + i * 132, y + 62, i + j, 0.98)); N(4, (i) => R(c, x0 + 22 + i * 68, y + 6, 36, 7, al(BL, 0.5), 3)); }); });
  // gelang tekanan
  const pw = win(t, 0.04, 0.12, 0.6, 0.72); N(5, (i) => { const u = fr(i / 5 + t * 3); gl(c, (c) => c.ellipse(1080, 520, 620 * (1 - u) + 20, 300 * (1 - u) + 10, 0, 0, TAU), '#ffffff', 2, 0.35 * sin(PI * u) * pw); });
  // wap
  rn(190, 7).forEach((d) => { const u = fr(d.a + t * (1 + (d.i % 2))), xs = 620 + d.b * 960, ys = 360 + d.c * 340, e = u * u; const x = lp(xs, 1215, e), y = lp(ys, 150, e) - 40 * sin(PI * u) * d.d; C(c, x, y, 5 + 4 * d.e, al('#e6fbff', 0.8 * sin(PI * u) * (0.15 + pw)), null); });
  c.setLineDash([22, 24]); c.lineDashOffset = -t * 46 * 14; P(c, [[1215, 180], [1215, 135], [1640, 135]], null, al('#ffffff', 0.2 + 0.75 * pw), 9, true); c.setLineDash([]);
  at(c, 1710, 134, t * TAU * 6, 1, () => N(5, (i) => at(c, 0, 0, (i / 5) * TAU, 1, () => M(c, [[8, -8], [36, -26], [60, -12], [44, 8]], al(BL, 0.45), BL, 2.5))));
  // termometer kiri
  gl(c, (c) => { c.arc(230, 800, 50, -1.1, PI + 1.1); c.lineTo(207, 330); c.arc(230, 330, 23, PI, 0); c.closePath(); }, BL, 4); C(c, 230, 800, 34, kk(cool)); R(c, 217, lp(390, 690, cool), 26, 800 - lp(390, 690, cool), kk(cool), 13); N(9, (i) => L(c, 270, 360 + i * 46, i % 2 ? 296 : 318, 360 + i * 46, al(BL, 0.8), 4)); const sf = cool; at(c, 360, 800, t * TAU, 0.3 + 0.7 * sf, () => N(6, (i) => at(c, 0, 0, (i / 6) * TAU, 1, () => { L(c, 0, 0, 0, -58, '#e6fbff', 5); L(c, 0, -36, 15, -52, '#e6fbff', 4); L(c, 0, -36, -15, -52, '#e6fbff', 4); })));
};
export const G0850VacuumCooler = () => <Scene bg={BG} d={DRAW} />;
