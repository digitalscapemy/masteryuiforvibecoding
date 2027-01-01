// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, sin, cos, floor, fr, lp, ss, mix, sh, al, P, C, E, R, at, leaf, iso, box, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* isometrik: barisan anggur, dulang kertas hijau -> ungu perang; bayang lori berlalu */
const I = iso(960, -330, 104);
const vine = Sp(190, 190, (c) => { R(c, -5, -6, 10, 66, '#6d4a2a', 3); N(26, (i) => { const r = rn(1, i + 3)[0]; leaf(c, (r.a - 0.5) * 90, -14 - r.b * 62, r.c * TAU, 42, 17, ['#4c8a2e', '#6caa3a', '#8cc24a', '#3d7528'][i % 4]); }); N(3, (i) => { N(7, (j) => C(c, -26 + i * 26 + ((j % 3) - 1) * 7, 4 + floor(j / 3) * 9, 5.5, '#7f9c3a')); }); });
const TR = []; for (let v = 0; v < 7; v++) for (let u = 0; u < 15; u++) TR.push([u * 1.3 - 1, v * 2.6 + 1.02]);
const BG = (c) => { fill(c, '#d9b57e'); const r = mulberry32(5); N(2600, () => { const x = r() * W, y = r() * H; E(c, x, y, 2 + r() * 8, 1 + r() * 3, al(r() > 0.5 ? '#f0d6a4' : '#b98a54', 0.35)); }); for (let v = -2; v < 9; v++) { const a = (x, y) => I(x, v * 2.6 + y); P(c, [a(-9, 0.1), a(26, 0.1), a(26, 0.75), a(-9, 0.75)], al('#a8743f', 0.5)); P(c, [a(-9, 0.3), a(26, 0.3), a(26, 1.1), a(-9, 1.1)], al('#7a4f2a', 0.35)); } };
const DRAW = (c, t) => {
  TR.forEach(([x, y], n) => { const p = fr(t - x * 0.045 - y * 0.02), k = ss(0.1, 0.55, p) * (1 - ss(0.86, 0.97, p)), g = (a, b, z = 0) => I(x + a, y + b, z); P(c, [g(0.06, 0.1), g(1.16, 0.1), g(1.16, 1.3), g(0.06, 1.3)], al('#7a4f2a', 0.4)); P(c, [g(0, 0, 0.06), g(1.1, 0, 0.06), g(1.1, 1.2, 0.06), g(0, 1.2, 0.06)], '#f6ead0', '#cdb488', 2);
    rn(46, n + 1).forEach((d) => { const q = g(0.1 + d.a * 0.9, 0.1 + d.b * 1, 0.1), s = lp(8.5, 5.2, k), kk = mix(d.c > 0.5 ? '#a9c84a' : '#8db33a', d.c > 0.5 ? '#5b2f45' : '#43213a', k); E(c, q[0], q[1], s, s * 0.82, sh(kk, -0.25)); E(c, q[0] - 1, q[1] - 1.5, s * 0.8, s * 0.62, kk); C(c, q[0] - 2.5, q[1] - 3, 1.7, al('#ffffff', 0.6 * (1 - k * 0.7))); }); });
  // traktor kecil merentas lorong, bergelung
  const y = 2.6 * 3 + 0.9, X = lp(-9, 27, fr(t));
  for (let v = -2; v < 9; v++) { if (v === 4) tractor(c, X, y + 0.05, t); for (let u = -8; u < 26; u++) { const q = I(u * 1.0 + 0.3, v * 2.6 + 0.1, 0.3); if (q[0] > -90 && q[0] < W + 90 && q[1] > -60 && q[1] < H + 90) put(c, vine, q[0], q[1] - 6, 0.03 * wave(t, 2, u * 0.07 + v * 0.13), 1.05); } }
};
const tractor = (c, x, y, t) => { const b = (a, d, z, w, e, h, k) => box(c, I, x + a, y + d, z, w, e, h, k); const sdw = [[-0.2, 1], [2, 1], [2, 1.7], [-0.2, 1.7]].map(([a, d]) => I(x + a, y + d)); P(c, sdw, al('#6b431f', 0.4)); const wh = (a, d, r) => { const q = I(x + a, y + d, r); at(c, q[0], q[1], 0, [0.87, 1], () => { c.transform(1, 0.5, 0, 1, 0, 0); C(c, 0, 0, r * 104, '#26292d'); C(c, 0, 0, r * 62, '#f2c033'); at(c, 0, 0, t * TAU * 8, 1, () => N(5, (i) => C(c, cos(i * 1.257) * r * 26, sin(i * 1.257) * r * 26, 4, '#9a6a10'))); }); }; b(0, 0.15, 0.35, 1.7, 0.7, 0.34, '#d8432c'); b(0.1, 0.2, 0.69, 0.75, 0.6, 0.06, '#3a3f45'); b(0.12, 0.22, 0.75, 0.7, 0.55, 0.5, '#8fc4d4'); b(0.05, 0.15, 1.25, 0.84, 0.7, 0.08, '#f4f0e6'); b(1.25, 0.35, 0.69, 0.12, 0.12, 0.45, '#3a3f45'); wh(0.45, 0.95, 0.42); wh(1.45, 0.95, 0.28); };
export const G0804RaisinTrays = () => <Scene bg={BG} d={DRAW} />;
