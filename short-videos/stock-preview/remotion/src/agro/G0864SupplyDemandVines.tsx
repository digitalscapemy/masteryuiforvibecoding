// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, sin, cos, abs, min, atan2, lp, sh, al, RG, pt, P, M, C, E, L, at, leaf, glow, N, fill} from './G0801CaneRollers';

/* dua sulur bersilang seperti keluk permintaan dan penawaran */
const CRM = '#fbf5e3', X0 = 380, Y0 = 900, X1 = 1650, Y1 = 150;
const BG = (c) => { fill(c, RG(c, 1000, 500, 1200, '#fffdf3', CRM, '#efe3c4')); const r = mulberry32(4); N(700, () => C(c, r() * W, r() * H, r() * 2.4, al('#c9b382', 0.22))); N(7, (i) => { c.setLineDash([4, 14]); L(c, X0, Y0 - 105 * (i + 1), X1, Y0 - 105 * (i + 1), al('#8a9a6a', 0.5), 4); L(c, X0 + 158 * (i + 1), Y0, X0 + 158 * (i + 1), Y1, al('#8a9a6a', 0.5), 4); c.setLineDash([]); }); [[[X0, Y0 + 30], [X0, Y1 - 20]], [[X0 - 30, Y0], [X1 + 40, Y0]]].forEach(([a, b]) => { N(3, (k) => P(c, N(20, (i) => [lp(a[0], b[0], i / 19) + 3 * sin(i * 1.7 + k * 2), lp(a[1], b[1], i / 19) + 3 * cos(i * 2.1 + k)]), null, ['#6b4a2c', '#8f6a42', '#543718'][k], 13 - k * 4, true)); }); P(c, [[X0 - 20, Y1 + 10], [X0, Y1 - 36], [X0 + 20, Y1 + 10]], '#6b4a2c'); P(c, [[X1 + 30, Y0 - 20], [X1 + 76, Y0], [X1 + 30, Y0 + 20]], '#6b4a2c'); };
const DRAW = (c, t) => {
  const sh1 = 90 * wave(t, 1), sh2 = 70 * wave(t, 1, 0.33); const S1 = (u) => [lp(X0 + 60, X1 - 90, u), lp(820, 210, u ** 1.35) + sh1 * (0.4 + 0.6 * u)], D1 = (u) => [lp(X0 + 60, X1 - 90, u), lp(210, 810, 1 - (1 - u) ** 1.5) + sh2 * (1 - 0.3 * u)];
  // cari titik silang
  let u0 = 0.5, lo = 0, hi = 1; for (let i = 0; i < 24; i++) { u0 = (lo + hi) / 2; if (S1(u0)[1] > D1(u0)[1]) lo = u0; else hi = u0; } const X = S1(u0);
  c.setLineDash([14, 14]); c.lineDashOffset = -t * 28 * 4; L(c, X[0], X[1], X[0], Y0, '#d9402c', 6); L(c, X[0], X[1], X0, X[1], '#d9402c', 6); c.setLineDash([]); C(c, X[0], Y0, 13, '#d9402c'); C(c, X0, X[1], 13, '#d9402c');
  const vine = (F, k, lk, sd) => { M(c, N(40, (i) => { const u = i / 39, p = F(u); return [p[0], p[1] + 7 * sin(u * 30 + sd)]; }), null, sh(k, -0.3), 17, true); M(c, N(40, (i) => { const u = i / 39, p = F(u); return [p[0], p[1] - 3 + 7 * sin(u * 30 + sd)]; }), null, k, 9, true); N(19, (i) => { const u = (i + 0.6) / 19.4, p = F(u), q = F(min(1, u + 0.01)), a = atan2(q[1] - p[1], q[0] - p[0]), s = i % 2 ? 1 : -1, w = 0.13 * wave(t, 2, i * 0.11 + sd * 0.2); if (abs(u - u0) < 0.035) return; at(c, p[0], p[1] + 7 * sin(u * 30 + sd), a + s * 1.05 + w, 0.9 + 0.2 * sin(i * 3), () => { L(c, 0, 0, 24, 0, k, 5); M(c, [[20, 0], [34, -32], [70, -38], [66, -18], [112, 0], [66, 18], [70, 38], [34, 32]], lk[i % 3]); L(c, 22, 0, 100, 0, al('#fffbe0', 0.6), 3.5); [-1, 1].forEach((m) => L(c, 40, 0, 62, m * 24, al('#fffbe0', 0.5), 2.5)); }); if (i % 4 === 1) { c.beginPath(); for (let v = 0; v < 40; v++) { const an = v * 0.3, rr = 3 + v * 0.55; const xx = p[0] + s * 8 + cos(an + s) * rr * 0.6 + v * 0.8, yy = p[1] - s * 30 - v * s * 0.6 + sin(an) * rr * 0.6; v ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } pt(c, null, k, 4); } }); };
  vine(D1, '#2f6b3c', ['#3f8f4c', '#57a85c', '#2c7340'], 1); vine(S1, '#8a9a2c', ['#a8bc3c', '#c6d45a', '#8fa52e'], 2);
  const g = 0.5 + 0.5 * wave(t, 2); glow(c, X[0], X[1], 190 + 30 * g, '#ffb04a', 0.55); at(c, X[0], X[1] + 6, 0.05 * wave(t, 2, 0.2), 1, () => { C(c, 0, 0, 66, RG(c, -20, -24, 100, '#ff9a7a', '#e63a28', '#8f140f')); N(5, (i) => leaf(c, 0, -54, (i / 5) * TAU + 0.3, 44, 11, '#3f8f4c', '#c6e08a')); E(c, -24, -22, 16, 10, al('#ffffff', 0.7), null, 0, -0.6); });
};
export const G0864SupplyDemandVines = () => <Scene bg={BG} d={DRAW} />;
