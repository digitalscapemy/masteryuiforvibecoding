// @ts-nocheck
import React from 'react';
import {TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, max, floor, lp, sh, al, LG, RG, pt, P, M, C, E, R, L, at, leaf, grain, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* seni label peti lama: karusel peti dan pancaran matahari */
const RB = '#1f4aa8', TG = '#f28a1e', LF = '#2f8a4a', CR = '#fdf0d0', RD = '#d83a28';
const scr2 = (c, w, h, k, o) => { c.beginPath(); c.moveTo(-w, -h * 0.5); c.bezierCurveTo(-w * 0.8, -h, -w * 0.3, -h * 0.7, 0, -h); c.bezierCurveTo(w * 0.3, -h * 0.7, w * 0.8, -h, w, -h * 0.5); c.bezierCurveTo(w * 1.12, 0, w * 1.12, 0, w, h * 0.5); c.bezierCurveTo(w * 0.8, h, w * 0.3, h * 0.7, 0, h); c.bezierCurveTo(-w * 0.3, h * 0.7, -w * 0.8, h, -w, h * 0.5); c.bezierCurveTo(-w * 1.12, 0, -w * 1.12, 0, -w, -h * 0.5); pt(c, k, o, 9); };
const LB = [
  (c) => { N(3, (i) => { const x = -210 + i * 74, y = 96 - (i % 2) * 40; C(c, x, y, 62, RG(c, x - 20, y - 22, 92, '#ffd08a', TG, '#b8500c')); C(c, x, y, 62, null, '#7a2f08', 4); }); leaf(c, -150, 30, -0.9, 120, 32, LF, CR); leaf(c, -170, 34, -2.2, 110, 30, '#4fae5c', CR); },
  (c) => { N(3, (i) => { const x = 130 + i * 62, y = 100 - (i % 2) * 44; M(c, [[x - 50, y + 20], [x - 42, y - 34], [x - 6, y - 24], [x + 34, y - 36], [x + 50, y + 10], [x + 24, y + 54], [x - 26, y + 52]], RG(c, x - 14, y - 16, 84, '#ff9a7a', RD, '#8f140f'), '#5f0f0c', 4); }); leaf(c, 190, 30, -0.7, 110, 28, LF, CR); },
  (c) => { N(12, (i) => { const r = floor(i / 4), q = i % 4; const x = -220 + q * 38 + r * 19, y = 46 + r * 34; C(c, x, y, 23, RG(c, x - 7, y - 8, 34, '#b98af0', '#6a3fb0', '#331a66')); }); leaf(c, -170, 26, -0.5, 120, 46, '#4fae5c', CR); },
  (c) => { N(4, (i) => at(c, 120 + i * 44, 110, -0.3 + i * 0.16, 1, () => { M(c, [[0, 60], [-26, -40], [0, -66], [26, -40]], '#f7c12e', '#a8760c', 4); leaf(c, 0, -60, -PI / 2, 60, 16, LF, CR); })); }];
const CRT = LB.map((f, k) => Sp(880, 640, (c) => { const bg = [RB, LF, TG, RD][k]; R(c, -400, -280, 800, 560, '#b8824a', 6); N(4, (i) => R(c, -400, -280 + i * 141, 800, 134, LG(c, 0, -280 + i * 141, 0, -146 + i * 141, '#e0b074', '#c48d50', '#a87038'), 4)); N(60, (i) => { const r = rn(1, i)[0]; L(c, -390 + r.a * 700, -270 + r.b * 540, -350 + r.a * 700 + r.c * 90, -268 + r.b * 540, al('#7a4a1c', 0.3), 2); }); [-388, 354].forEach((x) => R(c, x, -280, 34, 560, LG(c, x, 0, x + 34, 0, '#d9a566', '#96612e'), 3)); N(8, (i) => C(c, i % 2 ? 371 : -371, -240 + floor(i / 2) * 160, 6, '#4a2c10')); c.save(); c.beginPath(); c.roundRect(-336, -228, 672, 456, 14); c.clip(); R(c, -340, -230, 680, 460, bg); N(26, (i) => at(c, 0, 90, (i / 26) * TAU, 1, () => i % 2 && P(c, [[0, 0], [700, -84], [700, 84]], al('#fff3c0', 0.22)))); E(c, 0, 250, 420, 120, sh(bg, -0.3)); N(9, (i) => E(c, -330 + i * 84, 184 - (i % 2) * 8, 50, 30, sh(LF, -0.1 - (i % 2) * 0.16))); f(c); c.restore(); R(c, -336, -228, 672, 456, null, 14, CR, 9); R(c, -322, -214, 644, 428, null, 8, '#f2c14a', 4); at(c, 0, -70, 0, 1, () => { scr2(c, 228, 76, CR, [RD, '#f2c14a', RB, '#f2c14a'][k]); scr2(c, 204, 58, null, al('#7a4a1c', 0.5)); }); }));
const BG = (c) => { fill(c, '#f7c25a'); };
const DRAW = (c, t) => {
  at(c, 960, 600, t * TAU / 12 * 1, 1, () => N(24, (i) => at(c, 0, 0, (i / 24) * TAU, 1, () => P(c, [[0, 0], [1500, -98], [1500, 98]], i % 2 ? '#f7c25a' : '#f2a02e')))); C(c, 960, 600, 560, al('#fff0b8', 0.4));
  E(c, 960, 960, 1100, 150, '#8f4a1c'); E(c, 960, 944, 1080, 136, '#c9782f'); 
  const n = 8, it = N(n, (i) => { const a = (i / n) * TAU + t * TAU / 2; return {i, a, z: cos(a), x: sin(a)}; }).sort((a, b) => a.z - b.z); it.forEach((o) => { const s = lp(0.34, 0.98, (o.z + 1) / 2) , X = 960 + o.x * 800, Y = lp(430, 560, (o.z + 1) / 2) + 6 * wave(t, 2, o.i / 4), w = max(0.1, 1 - abs(o.x) * 0.55); E(c, X, lp(860, 975, (o.z + 1) / 2), 380 * s * w, 30 * s, al('#4a1f08', 0.4)); if (o.z > -0.95) { put(c, CRT[o.i % 4], X, lp(770, 690, (o.z + 1) / 2), 0, s * w, s); if (o.z < 0.9) at(c, X, lp(770, 690, (o.z + 1) / 2), 0, [s * w, s], () => R(c, -402, -282, 804, 564, al('#7a3a10', 0.4 * (1 - (o.z + 1) / 2)), 6)); } });
};
const FG = (c) => grain(c, 0.18, 5);
export const G0898CrateLabels = () => <Scene bg={BG} d={DRAW} fg={FG} />;
