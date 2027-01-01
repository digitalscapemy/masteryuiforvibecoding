// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse} from '../lib';
import {Scene, sin, cos, max, floor, sqrt, fr, lp, ss, al, P, M, C, E, R, L, at, clip, N, rn, fill} from './G0801CaneRollers';

/* komik: kentang melepasi grid pisau jadi jejari kentang */
const IK = '#16233f', YL = '#ffd23c', n = 6;
const BG = (c) => { fill(c, '#3fa4f0'); N(64, (i) => { const r = rn(1, i)[0], y = r.a * H, h = 3 + r.b * 15; P(c, [[r.c * 900, y], [W, y - h * 0.4], [W, y + h * 0.4]], al('#ffffff', 0.32)); P(c, [[0, y + 9], [500 + r.d * 800, y + 9 + h * 0.3], [0, y + 9 + h * 0.6]], al('#1f74c4', 0.35)); }); R(c, 0, 880, W, 200, '#1f57a8'); R(c, 0, 880, W, 12, IK); for (let x = 0; x < W; x += 24) for (let y = 900; y < H; y += 24) C(c, x + ((y / 24) % 2) * 12, y, 5, al('#16233f', 0.35)); };
const pot = (c, x, y, a) => at(c, x, y, a, 1, () => { const p = N(22, (i) => { const q = (i / 22) * TAU; return [cos(q) * 200 * (1 + 0.05 * sin(q * 3 + 1)), sin(q) * 138 * (1 + 0.06 * cos(q * 2))]; }); M(c, p, '#d9964a', IK, 11); M(c, p.map(([X, Y]) => [X * 0.86 - 12, Y * 0.8 - 12]), '#efb565'); N(9, (i) => { const r = rn(1, i + 2)[0]; E(c, (r.a - 0.5) * 280, (r.b - 0.5) * 170, 11, 5, '#a8662a', null, 0, r.c * 3); }); M(c, [[-130, -50], [-60, -96], [30, -104], [-50, -74]], al('#ffffff', 0.8)); });
const DRAW = (c, t) => {
  const GX = 840, GY = 500, cyc = 3; // tiga kentang setiap gelung
  for (let m = 0; m < cyc; m++) { const u = fr(t + m / cyc), x = lp(-380, GX + 1500, ss(0, 1, u) * 0.25 + u * 0.75);
    clip(c, (c) => c.rect(-500, 0, GX + 500, H), () => { if (x < GX + 260) { N(5, (k) => L(c, x - 260 - k * 40, GY - 90 + k * 45, x - 420 - k * 40, GY - 90 + k * 45, '#ffffff', 9)); pot(c, x, GY + 8 * sin(u * 40), 0); } });
    clip(c, (c) => c.rect(GX, -50, 1400, H + 100), () => { const f = ss(GX, GX + 1000, x); N(n * n, (q) => { const j = floor(q / n) - (n - 1) / 2, i = (q % n) - (n - 1) / 2, rr = rn(1, q + 4)[0], lim = sqrt(max(0, 1 - (j / 3.3) ** 2)), len = 170 * lim * (0.8 + 0.3 * rr.a), sp = f * f, X = x + (rr.b - 0.5) * 330 * sp + i * 12, Y = GY + j * 42 + i * 5 + (j * 90 + (rr.c - 0.5) * 120) * sp, a = (rr.d - 0.5) * 1.1 * sp; at(c, X, Y, a, 1, () => { P(c, [[-len, -15], [-len + 16, -27], [len + 16, -27], [len, -15]], '#fff0a8', IK, 5); R(c, -len, -15, len * 2, 30, YL, 2, IK, 5); P(c, [[len, -15], [len + 16, -27], [len + 16, 3], [len, 15]], '#e6a81f', IK, 5); }); }); }); }
  // blok pisau
  R(c, GX - 44, GY - 230, 88, 460, '#dfe8f2', 16, IK, 11); clip(c, (c) => c.roundRect(GX - 32, GY - 170, 64, 340, 8), () => { R(c, GX - 40, GY - 180, 80, 360, al('#ffffff', 0.15)); N(8, (i) => L(c, GX - 40, GY - 168 + i * 48, GX + 40, GY - 168 + i * 48, IK, 7)); N(8, (i) => L(c, GX - 40, GY - 172 + i * 48, GX + 40, GY - 172 + i * 48, '#ffffff', 4)); }); R(c, GX - 70, GY + 222, 140, 170, '#e8452e', 10, IK, 11); R(c, GX - 70, GY - 268, 140, 54, '#e8452e', 14, IK, 11); R(c, GX - 54, GY - 258, 70, 12, al('#ffffff', 0.6), 6);
  // letupan di grid
  const hit = max(...N(3, (m) => pulse(t, fr(0.43 - m / 3), 0.05))); at(c, GX + 20, GY, t * TAU, 1, () => { N(14, (i) => at(c, 0, 0, (i / 14) * TAU, 1, () => { const q = 250 + 90 * hit + (i % 2) * 40; P(c, [[q, -10], [q + 70 * hit + 6, 0], [q, 10]], '#ffffff', IK, 4); })); });
  rn(26, 8).forEach((d) => { const u = fr(d.a + t * 3), x = GX + u * (300 + d.b * 700), y = GY + (d.c - 0.5) * 300 + (u * u * 300 - 120 * u) * d.d; C(c, x, y, (6 + d.e * 10) * (1 - u), '#bfe8ff', IK, 3.5); });
};
export const G0836FryCutter = () => <Scene bg={BG} d={DRAW} />;
