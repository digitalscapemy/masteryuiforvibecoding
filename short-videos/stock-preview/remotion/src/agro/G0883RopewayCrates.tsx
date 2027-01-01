// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, PI, sin, cos, abs, floor, fr, mix, al, LG, RG, C, R, L, at, N, Sp, put, rn, hill, band, line, fill} from './G0801CaneRollers';

/* kabus berlapis: peti epal melalui lembah */
const MT = [['#f7c9c0', 430, 120, 3], ['#e0a4ae', 520, 130, 6], ['#9f7f9c', 620, 120, 2], ['#4f6f86', 730, 110, 8], ['#27556a', 850, 80, 5]];
const rd = (x, s, a) => a * (abs(((x / 420 + s) % 1) * 2 - 1) * 0.9 + abs(((x / 170 + s * 2.3) % 1) * 2 - 1) * 0.28 + 0.06 * sin(x / 23));
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#ffb9a8', '#ffdcc4', '#fff0dc')); C(c, 1390, 250, 320, RG(c, 1390, 250, 320, al('#fff8e0', 0.95), al('#fff0cc', 0))); C(c, 1390, 250, 66, '#fffdf0'); };
const crate = Sp(360, 360, (c) => { L(c, 0, -170, 0, -84, '#3a3038', 8); L(c, 0, -90, -104, 0, '#3a3038', 6); L(c, 0, -90, 104, 0, '#3a3038', 6); N(13, (i) => { const r = i < 7 ? 0 : 1, q = r ? i - 7 : i, x = -96 + q * 32 + r * 16, y = -4 - r * 26; C(c, x, y, 21, RG(c, x - 7, y - 8, 30, '#ff8a6a', ['#e0332e', '#c9242c', '#e8503a'][i % 3], '#7f0f1c')); C(c, x - 7, y - 8, 4, al('#ffffff', 0.7)); }); N(3, (j) => R(c, -122, 6 + j * 34, 244, 29, LG(c, 0, 6 + j * 34, 0, 35 + j * 34, '#e6b886', '#a8703f'), 3)); [-122, -14, 94].forEach((x) => R(c, x, 0, 28, 110, LG(c, x, 0, x + 28, 0, '#b87f4c', '#7f4f28'), 3)); N(9, (i) => C(c, [-108, 0, 108][i % 3], 20 + floor(i / 3) * 34, 3, '#3f2410')); });
const DRAW = (c, t) => {
  MT.forEach(([k, y, a, s], i) => { const f = (x) => y - rd(x, s * 0.17, a); band(c, f, LG(c, 0, y - a, 0, y + 260, k, mix(k, '#ffeede', 0.75)), H, 8); if (i < 2) N(0, () => 0); N(5, (j) => { const d = rn(1, i * 9 + j)[0], x = fr(d.a + t * (i % 2 ? 1 : 1)) * (W + 1000) - 500, yy = y + 46 + d.b * 70, rx = 300 + d.c * 200; c.save(); c.translate(x, yy); c.scale(1, 0.17); C(c, 0, 0, rx, RG(c, 0, 0, rx, al('#fff6ee', 0.75), al('#fff6ee', 0.35), al('#fff6ee', 0))); c.restore(); }); if (i === 2) { cab(c, t, 0.5, 372, -0.5, 1); } });
  // pokok epal di cerun depan
  N(20, (i) => { const d = rn(1, i + 40)[0], x = 30 + i * 100, y = 960 + 40 * sin(i * 1.7); L(c, x, y + 60, x, y, '#1c2f38', 9); N(7, (k) => C(c, x + cos(k * 0.9) * 30, y - 16 + sin(k * 0.9) * 24, 25, k % 2 ? '#1f4a4c' : '#2c6360')); N(5, (k) => C(c, x - 30 + k * 15, y - 30 + ((k * 7 + i) % 4) * 13, 5, '#e0433a')); }); band(c, (x) => 1010 + 20 * hill(x, 3), '#173a44', H, 12); cab(c, t, 1, 250, 0.09, -1);
};
const cab = (c, t, s, y0, sl, d) => { const y = (x) => y0 + (s > 0.8 ? 120 : 26) * sin((x / W) * PI) + (s > 0.8 ? x * 0.03 : x * -0.02); [0, 26 * s].forEach((o) => line(c, (x) => y(x) - o, al('#3a3038', s > 0.8 ? 0.95 : 0.6), 6 * s, -20, W + 20, 20)); N(4, (i) => { const u = fr(i / 4 + t * d + 0.1), x = -220 + u * (W + 440), sw = 0.05 * sin(TAU * (2 * t + i * 0.3)); at(c, x, y(x), 0, s, () => { [-13, 13].forEach((q) => at(c, q, -6, u * 80 * d, 1, () => { C(c, 0, 0, 12, '#3a3038'); L(c, -8, 0, 8, 0, '#e6b886', 4); })); at(c, 0, 0, sw, 1, () => put(c, crate, 0, 170)); }); if (s < 0.8) at(c, x, y(x) + 100, 0, 1, () => C(c, 0, 0, 130, RG(c, 0, 0, 130, al('#ffdccb', 0.35), al('#ffdccb', 0)))); }); };
export const G0883RopewayCrates = () => <Scene bg={BG} d={DRAW} />;
