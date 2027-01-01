// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, round, fr, lp, ss, al, pt, P, M, C, E, L, at, N, rn, fill} from './G0801CaneRollers';

/* lukisan garis mekanikal: dram kad dan gentian */
const NV = '#1c2c4a', CR = '#f5efe0';
const DRM = [[900, 560, 300, 1], [560, 395, 92, -3], [706, 236, 92, -3], [930, 190, 84, -3], [1140, 262, 88, -3], [1320, 640, 170, -2]];
const BG = (c) => { fill(c, CR); N(48, (i) => L(c, i * 40, 0, i * 40, H, al('#9fb2c8', 0.2), 1.5)); N(27, (i) => L(c, 0, i * 40, W, i * 40, al('#9fb2c8', 0.2), 1.5)); L(c, 0, 960, W, 960, NV, 6); N(60, (i) => L(c, i * 34, 960, i * 34 - 22, 990, NV, 2.5)); P(c, [[520, 960], [600, 720], [1400, 720], [1480, 960]], al('#dfe6ee', 0.8), NV, 5); [[640, 800], [1360, 800]].forEach(([x, y]) => C(c, x, y, 14, CR, NV, 4)); };
const dr = (c, [x, y, r, d], t) => { C(c, x, y, r, '#ffffff', NV, 5); const n = round(r / 3.4) * 2; at(c, x, y, t * TAU * d, 1, () => { c.beginPath(); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, s = d > 0 ? 0.045 : -0.045; c.moveTo(cos(a) * r, sin(a) * r); c.lineTo(cos(a + s * 90 / r) * (r + 13), sin(a + s * 90 / r) * (r + 13)); } pt(c, null, NV, 2.4); C(c, 0, 0, r * 0.8, null, NV, 2.5); const m = r > 200 ? 6 : 4; N(m, (i) => at(c, 0, 0, (i / m) * TAU, 1, () => { L(c, r * 0.18, -r * 0.05, r * 0.8, -r * 0.03, NV, 3); L(c, r * 0.18, r * 0.05, r * 0.8, r * 0.03, NV, 3); })); C(c, 0, 0, r * 0.18, '#c9dcec', NV, 4); C(c, 0, 0, r * 0.07, NV); }); };
const DRAW = (c, t) => {
  // gumpalan bulu masuk
  L(c, 0, 640, 560, 640, NV, 5); L(c, 0, 690, 560, 690, NV, 5); N(8, (i) => { at(c, 36 + i * 72, 665, t * TAU * 3, 1, () => { C(c, 0, 0, 22, CR, NV, 4); L(c, -14, 0, 14, 0, NV, 3); }); });
  N(8, (i) => { const u = fr(i / 8 + t), x = -130 + u * 720, s = 1 - 0.5 * ss(0.7, 1, u); at(c, x, 618 - 20 * s, 0, s, () => { M(c, N(14, (k) => { const a = (k / 14) * TAU, q = 54 + 12 * sin(k * 2.7 + i * 2); return [cos(a) * q, sin(a) * q * 0.72 - 8]; }), '#ffffff', NV, 4); N(5, (k) => { c.beginPath(); c.arc(-28 + k * 14, -12 + ((k * 7) % 18), 11, 0.4 + k, 4.6 + k); pt(c, null, al(NV, 0.7), 2.6); }); }); });
  DRM.forEach((d) => dr(c, d, t));
  // gentian mengikut dram besar
  N(54, (i) => { const r = rn(1, i + 9)[0], a = PI * 0.95 + fr(r.a + t * 2) * PI * 1.18, q = 318 + r.b * 16, l = 0.1 + r.c * 0.1, al0 = sin(PI * fr(r.a + t * 2)); c.beginPath(); for (let k = 0; k <= 8; k++) { const b = a + (k / 8) * l, z = q + 5 * sin(k * 1.4 + i); k ? c.lineTo(900 + cos(b) * z, 560 + sin(b) * z) : c.moveTo(900 + cos(b) * z, 560 + sin(b) * z); } pt(c, null, al('#d0703a', al0), 3); });
  // web ke corong lalu sliver ke tong
  const pth = (q, k) => { const u = k / 24; return [lp(1478, 1640, u), lp(600 + q * 110, 470 + q * 9, ss(0, 1, u)) + 3 * sin(TAU * (u * 2 - t * 4 + q))]; }; N(19, (i) => P(c, N(25, (k) => pth((i - 9) / 9, k)), null, i % 3 ? NV : '#d0703a', 2.2, true)); P(c, [[1632, 430], [1690, 455], [1690, 487], [1632, 512]], CR, NV, 5);
  const sl = N(30, (k) => { const u = k / 29; return [1690 + 70 * sin(u * PI * 0.5), 471 + u * u * 250]; }); N(2, () => 0); M(c, sl, null, NV, 36, true); M(c, sl, null, '#ffffff', 27, true); N(16, (i) => { const u = fr(i / 16 + t * 4), x = 1690 + 70 * sin(u * PI * 0.5), y = 471 + u * u * 250; L(c, x - 11, y - 8, x + 11, y + 8, '#d0703a', 3); });
  N(6, (i) => { const y = 740 + i * 34, o = 10 * wave(t, 2, i * 0.16); E(c, 1760 + o * 0.6, y, 84, 20, '#ffffff', NV, 4); N(7, (k) => L(c, 1690 + k * 22 + o, y + 2, 1700 + k * 22 + o, y + 16, al('#d0703a', 0.8), 2.5)); }); P(c, [[1650, 730], [1870, 730], [1850, 960], [1670, 960]], al('#c9dcec', 0.45), NV, 5); E(c, 1760, 730, 110, 22, null, NV, 5);
  c.setLineDash([18, 14]); c.lineDashOffset = -t * 32 * 10; C(c, 900, 560, 380, null, al('#d0703a', 0.5), 2.5); c.setLineDash([]);
};
export const G0822WoolCarding = () => <Scene bg={BG} d={DRAW} />;
