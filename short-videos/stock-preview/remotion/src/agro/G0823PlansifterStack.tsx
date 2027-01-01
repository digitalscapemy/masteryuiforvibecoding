// @ts-nocheck
import React from 'react';
import {TAU, wave} from '../lib';
import {Scene, PI, sin, cos, min, fr, lp, al, LG, P, C, E, R, L, at, leaf, iso, box, N, rn, fill} from './G0801CaneRollers';

/* kilang tepung isometrik: penggelek keluli, ayak bergoyang, tepung putih */
const I = iso(1210, 575, 54);
const B = (c, x, y, z, w, d, h, k) => box(c, I, x, y, z, w, d, h, k);
const fl = (c, x, y, z, k, s = 5) => { const q = I(x, y, z); C(c, q[0], q[1], s, k); };
const BG = (c) => { fill(c, '#dfe7ee'); P(c, [I(-6, -6), I(9.5, -6), I(9.5, 9.5), I(-6, 9.5)], '#c9d5df'); N(16, (i) => { L(c, ...I(-6 + i, -6), ...I(-6 + i, 9.5), al('#ffffff', 0.5), 2); L(c, ...I(-6, -6 + i), ...I(9.5, -6 + i), al('#ffffff', 0.5), 2); }); [[-2.4, -2.4, 3.6, 3.6], [-3.8, 2.6, 2.6, 4], [2.2, -3, 4, 3.4]].forEach(([x, y, w, d]) => P(c, [I(x + 0.3, y + 0.5), I(x + w + 0.5, y + 0.5), I(x + w + 0.5, y + d + 0.5), I(x + 0.3, y + d + 0.5)], al('#4a5f73', 0.25))); };
const DRAW = (c, t) => {
  const gx = 0.2 * cos(TAU * t * 5), gy = 0.2 * sin(TAU * t * 5);
  // menara ayak (belakang)
  [[-2.3, -2.3], [1, -2.3], [-2.3, 1]].forEach(([x, y]) => B(c, x, y, 0, 0.2, 0.2, 6.6, '#5b6f84')); B(c, -2.3, -2.3, 6.5, 3.5, 3.5, 0.2, '#6d8298');
  N(7, (i) => { const x = -1.9 + gx, y = -1.9 + gy, z = 1.1 + i * 0.66; B(c, x, y, z, 2.7, 2.7, 0.44, i % 2 ? '#f0b04a' : '#f6c979'); const m = (a, b) => I(x + a, y + b, z + 0.44); P(c, [m(0.14, 0.14), m(2.56, 0.14), m(2.56, 2.56), m(0.14, 2.56)], i === 6 ? '#e6b866' : '#fff8ea'); });
  rn(60, 4).forEach((d) => { const u = fr(d.a + t * 3), a = d.b * TAU + u * 5; fl(c, -0.55 + gx + cos(a) * 1.1 * d.c, -0.55 + gy + sin(a) * 1.1 * d.c, 5.55 + 0.1 * sin(PI * u), d.d > 0.5 ? '#b97a24' : '#fff3d8', 5); });
  B(c, 1, 1, 0, 0.2, 0.2, 6.6, '#5b6f84'); N(4, (i) => { const a = [[-1.9, -1.9], [0.8, -1.9], [-1.9, 0.8], [0.8, 0.8]][i]; L(c, ...I(a[0], a[1], 6.5), ...I(a[0] + gx, a[1] + gy, 5.5), '#3c4f62', 6); });
  // penggelek (kanan)
  B(c, 2.4, -2.6, 0, 3.4, 2.7, 1.9, '#3f8f9c'); B(c, 2.7, -2.3, 1.9, 2.8, 2.1, 0.3, '#2f6d78'); [[3.3, 1], [4.5, -1]].forEach(([x, s]) => { const q = I(x + 0.25, 0.12, 1.1); at(c, q[0], q[1], 0, 1, () => { c.transform(0.71, 0.41, 0, 0.82, 0, 0); C(c, 0, 0, 44, '#20424a'); C(c, 0, 0, 38, '#dfe8ec'); at(c, 0, 0, s * t * TAU * 6, 1, () => { N(6, (i) => at(c, 0, 0, (i / 6) * TAU, 1, () => R(c, 8, -4, 26, 8, '#7d95a0', 3))); }); C(c, 0, 0, 9, '#f0b04a'); }); });
  P(c, [I(3, -2.1, 3.9), I(5.2, -2.1, 3.9), I(4.7, -1.6, 2.2), I(3.5, -1.6, 2.2)], '#c9d5df'); P(c, [I(5.2, -2.1, 3.9), I(5.2, -0.3, 3.9), I(4.7, -0.8, 2.2), I(4.7, -1.6, 2.2)], '#90a5b5'); P(c, [I(3, -0.3, 3.9), I(5.2, -0.3, 3.9), I(4.7, -0.8, 2.2), I(3.5, -0.8, 2.2)], '#aebfcc'); P(c, [I(3, -2.1, 3.9), I(5.2, -2.1, 3.9), I(5.2, -0.3, 3.9), I(3, -0.3, 3.9)], '#7d4f14'); rn(90, 8).forEach((d) => fl(c, 3.15 + d.a * 1.9, -1.95 + d.b * 1.5, 3.95 + 0.06 * wave(t, 4, d.c), ['#e0a53c', '#c98a24', '#f2c56a'][d.i % 3], 8));
  // bijirin jatuh dari paip atas ke corong
  const top = I(4.1, -1.2, 9.3); P(c, [[top[0] - 24, -40], [top[0] + 24, -40], [top[0] + 24, top[1] + 60], [top[0] - 24, top[1] + 60]], LG(c, top[0] - 24, 0, top[0] + 24, 0, '#eef3f6', '#8fa3b3')); rn(50, 3).forEach((d) => { const u = fr(d.a + t * 4); const q = I(4.1, -1.2, lp(8.3, 4, u * u)); E(c, q[0] + (d.b - 0.5) * 34, q[1], 5, 8, '#e0a53c'); });
  // tali sawat tepung ke guni
  B(c, -3.6, 3, 0.5, 2.1, 4.6, 0.25, '#5b6f84'); N(9, (i) => { const u = fr(i / 9 + t * 2); P(c, [I(-3.5, 3.1 + u * 4.3, 0.76), I(-1.6, 3.1 + u * 4.3, 0.76), I(-1.6, 3.2 + u * 4.3, 0.76), I(-3.5, 3.2 + u * 4.3, 0.76)], '#8fa3b5'); }); N(3, (i) => { const u = fr(i / 3 + t), y = 2.9 + u * 3.9, s = min(1, u * 8, (1 - u) * 8); if (s > 0.05) { B(c, -3.2, y, 0.76, 1.3 * s, 0.95 * s, 1.35 * s, '#fff6e2'); const q = I(-2.55, y + 0.96 * s, 1.4); at(c, q[0], q[1], 0, s * 0.82, () => { c.transform(0.87, 0.5, 0, 1, 0, 0); N(5, (k) => { leaf(c, 0, 20 - k * 9, -0.6, 17, 6, '#e0a53c'); leaf(c, 0, 20 - k * 9, PI + 0.6, 17, 6, '#e0a53c'); }); }); } });
  P(c, [I(-1.4, 0.9, 1.1), I(-0.7, 0.9, 1.1), I(-2, 3.4, 2.6), I(-2.7, 3.4, 2.6)], null); const a = I(-1.3, 1.3, 1.1), b = I(-2.5, 3.5, 2.5); L(c, a[0], a[1], b[0], b[1], '#8fa3b5', 34); L(c, a[0] - 3, a[1] - 6, b[0] - 3, b[1] - 6, '#eef3f6', 12); rn(26, 9).forEach((d) => { const u = fr(d.a + t * 4); C(c, b[0] + (d.b - 0.5) * 30, b[1] + 10 + u * u * 60, 7, al('#ffffff', 0.9 * (1 - u))); });
};
export const G0823PlansifterStack = () => <Scene bg={BG} d={DRAW} />;
