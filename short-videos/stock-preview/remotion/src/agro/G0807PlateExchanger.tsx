// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, sin, cos, floor, lp, sh, al, LG, P, C, E, R, L, at, clip, glow, N, Sp, put, fill} from './G0801CaneRollers';

/* plat beralun terpisah dan rapat, aliran panas/sejuk berselang */
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#0f2f4a', '#17506b', '#3c8f9c')); glow(c, 1500, 180, 700, '#9fe8e6', 0.35); E(c, 860, 1000, 900, 90, al('#04141f', 0.45)); N(3, (i) => R(c, 0, 986 + i * 34, W, 3, al('#9fe8e6', 0.08))); };
const K = 11, sk = 0.34;
const plate = Sp(470, 900, (c) => { c.transform(1, -sk, 0, 1, 0, 0); R(c, -150, -330, 300, 660, LG(c, -150, -330, 150, 330, '#f4fafc', '#9db5bf', '#dfeaee', '#6f8a96'), 26); R(c, -134, -314, 268, 628, null, 20, al('#2b4552', 0.8), 7); clip(c, (c) => c.roundRect(-118, -236, 236, 472, 8), () => { for (let y = -420; y < 420; y += 24) { P(c, [[-118, y + 90], [0, y], [118, y + 90]], null, al('#3e5b68', 0.75), 6, true); P(c, [[-118, y + 98], [0, y + 8], [118, y + 98]], null, al('#ffffff', 0.9), 5, true); } }); [[-92, -276], [92, -276], [-92, 276], [92, 276]].forEach(([x, y]) => { C(c, x, y, 30, '#17323f'); C(c, x, y, 30, null, '#f7fcff', 5); }); });
const DRAW = (c, t) => {
  const gap = lp(66, 128, 0.5 - 0.5 * cos(TAU * t)), X = (i) => 860 + (i - (K - 1) / 2) * gap, Y = (i) => 540 - (i - (K - 1) / 2) * gap * 0.02;
  R(c, X(0) - 250, 196, X(K - 1) - X(0) + 500, 20, LG(c, 0, 196, 0, 216, '#dbe8ec', '#4f6873'), 10); R(c, X(0) - 250, 872, X(K - 1) - X(0) + 500, 20, LG(c, 0, 872, 0, 892, '#dbe8ec', '#4f6873'), 10);
  const end = (x, k) => at(c, x, 540, 0, 1, () => { c.transform(1, -sk, 0, 1, 0, 0); R(c, -182, -372, 364, 744, LG(c, -182, 0, 182, 0, sh(k, 0.25), k, sh(k, -0.4)), 30); [[-92, -276], [92, -276], [-92, 276], [92, 276]].forEach(([a, b]) => { C(c, a, b, 44, sh(k, -0.4)); C(c, a, b, 30, '#0d222d'); }); N(8, (i) => C(c, i % 2 ? 158 : -158, -330 + floor(i / 2) * 220, 13, '#e9f2f5', sh(k, -0.5), 4)); });
  const pipe = (x, side) => { [['#ff5a3c', -276, 1], ['#3cc4ff', 276, -1]].forEach(([k, y, d], j) => { const s = side * 1, xx = x + side * 92, yy = 540 + y - side * 92 * sk; R(c, side > 0 ? xx : xx - 420, yy - 30, 420, 60, LG(c, 0, yy - 30, 0, yy + 30, '#f2f8fa', '#8ea6b1', '#3d5662'), 6); c.setLineDash([40, 30]); c.lineDashOffset = -t * 70 * 6 * (j ? -1 : 1); L(c, side > 0 ? xx + 30 : xx - 420, yy, side > 0 ? xx + 420 : xx - 30, yy, k, 20); c.setLineDash([]); }); };
  pipe(X(K - 1) + gap + 30, 1); end(X(K - 1) + gap + 10, '#2f7fa8');
  for (let i = K - 1; i >= 0; i--) { put(c, plate, X(i), Y(i)); if (i > 0) { const hot = i % 2, k = hot ? '#ff5a3c' : '#3cc4ff', x = X(i) - gap * 0.5; N(7, (j) => { const q = -108 + j * 36; c.setLineDash([30, 26]); c.lineDashOffset = (hot ? -1 : 1) * t * 56 * 7 + j * 17; const A = (u) => [x + q + 16 * sin(u * 16 + j), 540 - q * sk + (u - 0.5) * 470]; P(c, N(16, (m) => A(m / 15)), null, al(k, 0.28), 15, true); P(c, N(16, (m) => A(m / 15)), null, al(sh(k, 0.35), 0.95), 6, true); }); c.setLineDash([]); } }
  end(X(0) - gap - 30, '#2f7fa8'); pipe(X(0) - gap - 30, -1);
};
export const G0807PlateExchanger = () => <Scene bg={BG} d={DRAW} />;
