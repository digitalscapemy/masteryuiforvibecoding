// @ts-nocheck
import React from 'react';
import {W, H, pulse, wave} from '../lib';
import {Scene, PI, sin, cos, max, hypot, fr, win, al, pt, P, M, C, R, L, at, N, rn, fill} from './G0801CaneRollers';

/* pop art: pistachio melantun, kulit terbuka */
const INK = '#1c1430', PT = rn(17, 4);
const BG = (c) => { fill(c, '#ff8ac0'); for (let y = 0; y < H; y += 27) for (let x = 0; x < W; x += 27) { const d = hypot(x - 960, y - 900) / 1100; C(c, x + ((y / 27) % 2) * 13.5, y, max(0, 11.5 * (1 - d) + 1.5), '#ffb7d8'); } N(20, (i) => at(c, 960, 930, -PI + (i / 19) * PI, 1, () => i % 2 && P(c, [[340, -14], [1500, -74], [1500, 74], [340, 14]], al('#fff3b0', 0.55)))); };
const nut = (c, op, k) => { const a = 0.1 + 0.34 * op; [-1, 1].forEach((s) => at(c, -52, 0, s * a, 1, () => { if (s < 0) { at(c, 0, 0, a * 1, 1, () => 0); } })); // isi hijau
  M(c, [[-44, 0], [-8, -30], [36, -24], [56, 0], [36, 24], [-8, 30]], '#7fc83a', INK, 6); M(c, [[-20, -14], [6, -22], [34, -14], [10, -8]], '#c6f27a'); [-1, 1].forEach((s) => at(c, -58, 0, s * a, 1, () => { M(c, [[0, 0], [16, s * 32], [64, s * 46], [112, s * 26], [128, s * 4], [90, s * 10], [44, s * 12]], '#fff0d0', INK, 7); M(c, [[20, s * 28], [62, s * 41], [104, s * 24], [64, s * 28]], al('#e0a86a', 0.7)); N(3, (i) => C(c, 50 + i * 20, s * (30 - i * 2), 4, '#d98a5a')); })); };
const DRAW = (c, t) => {
  const sh0 = 7 * wave(t, 20); // dulang bergetar
  at(c, 960 + sh0, 930, 0, 1, () => { N(3, (i) => [-1, 1].forEach((s) => { c.beginPath(); c.arc(s * (800 + i * 34), -10, 40 + i * 12, s > 0 ? -0.7 : PI - 0.7, s > 0 ? 0.7 : PI + 0.7); pt(c, null, INK, 8 - i * 1.5); })); P(c, [[-760, -40], [760, -40], [690, 90], [-690, 90]], '#3fc8c8', INK, 10); for (let x = -680; x < 690; x += 26) for (let y = 0; y < 84; y += 26) C(c, x + (y % 52 ? 13 : 0), y, 7, '#1f8f9a'); R(c, -780, -62, 1560, 34, '#fff3b0', 17, INK, 9); });
  [-500, 500].forEach((x) => { P(c, N(9, (i) => [960 + x + (i % 2 ? 30 : -30), 1020 + i * 9]), null, INK, 10, true); });
  PT.slice().sort((a, b) => a.b - b.b).forEach((d, j) => { const k = 2 + (d.i % 2), u = fr(t * k * 2 + d.a), hh = 260 + d.c * 420, x = 300 + ((d.i * 82.5) % 1320), y = 846 - hh * 4 * u * (1 - u), sq = 1 - 0.28 * (pulse(u, 0, 0.05)), op = win(fr(t * k + d.a / 2), 0.1, 0.3, 0.6, 0.9); at(c, x, y, (d.d - 0.5) * 1.2 + 0.5 * wave(t, k, d.e), [(0.95 + 0.25 * d.c) / sq, (0.95 + 0.25 * d.c) * sq], () => nut(c, op, d.i)); if (u < 0.12) N(4, (q) => { const a = PI + 0.5 + q * 0.7; L(c, x + cos(a) * 70, 860 + sin(a) * 26, x + cos(a) * (90 + u * 500), 860 + sin(a) * (40 + u * 260), INK, 7); }); });
};
export const G0833PistachioPop = () => <Scene bg={BG} d={DRAW} />;
