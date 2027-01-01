// @ts-nocheck
import React from 'react';
import {W, TAU, pulse, mulberry32} from '../lib';
import {Scene, PI, sin, cos, max, floor, atan2, sqrt, fr, lp, ss, al, pt, P, M, C, E, R, L, at, leaf, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* gulungan pelekat bujur kosong melekat pada buah */
const MN = '#8fd9c0', TM = '#f0503c';
const FV = [
  (c) => { M(c, [[-8, -190], [34, -150], [52, -70], [112, 20], [118, 110], [56, 172], [-56, 172], [-118, 110], [-112, 20], [-60, -70], [-44, -150]], '#c9d84a'); M(c, [[-8, -190], [-44, -150], [-60, -70], [-112, 20], [-118, 110], [-56, 172], [-10, 176], [-64, 100], [-50, 0], [-10, -80], [-14, -160]], '#e2ec7a'); N(20, (i) => { const r = rn(1, i)[0]; C(c, -70 + r.a * 150, -20 + r.b * 160, 3.5, '#9fb02c'); }); P(c, [[-4, -186], [6, -236]], null, '#7a5228', 13, true); leaf(c, 2, -214, -0.5, 100, 26, '#4fa85a', '#c9efb0'); },
  (c) => { E(c, 0, 20, 122, 150, '#9a6b3a'); E(c, -24, -4, 80, 112, '#b8864c'); const r = mulberry32(3); N(120, () => { const a = r() * TAU, q = sqrt(r()); const x = cos(a) * q * 114, y = 20 + sin(a) * q * 142; L(c, x, y, x + 3, y + 8, '#7a5228', 2); }); E(c, 0, -126, 15, 8, '#5f3f1c'); },
  (c) => { C(c, 0, 20, 140, '#6a3f9a'); M(c, [[-20, -118], [-110, -60], [-132, 40], [-80, 130], [-60, 60], [-50, -30]], '#8f62c4'); c.beginPath(); c.moveTo(6, -118); c.bezierCurveTo(44, -40, 40, 90, 10, 158); pt(c, null, '#4c2a78', 8); P(c, [[4, -112], [10, -170]], null, '#7a5228', 11, true); leaf(c, 8, -140, -0.35, 90, 24, '#4fa85a', '#c9efb0'); }];
const FS = FV.map((f) => Sp(330, 460, (c) => { c.translate(0, 20); f(c); }));
const stk = (c, x, y, a, s, sh0) => at(c, x, y, a, s, () => { if (sh0) E(c, 7, 11, 50, 33, al('#2c4a40', 0.25)); E(c, 0, 0, 50, 33, '#ffffff'); E(c, 0, 0, 50, 33, null, TM, 6); E(c, 0, 0, 38, 22, null, al(TM, 0.5), 2.5); E(c, -16, -12, 14, 5, al('#ffffff', 0.9), null, 0, -0.4); });
const BG = (c) => { fill(c, '#f5fbf8'); C(c, 1420, 380, 420, '#dff5ec'); R(c, 0, 830, W, 250, MN); R(c, 0, 830, W, 18, '#b4ecd8'); N(3, (i) => R(c, 0, 890 + i * 60, W, 4, al('#5fb89a', 0.4))); };
const DRAW = (c, t) => {
  const s = t * 3, n = floor(s), u = s - n, mv = ss(0.66, 1, u), land = 0.4, HX = 1180, HY = 590;
  // buah bergerak setapak ke kanan
  for (let i = -4; i <= 4; i++) { const x = HX + (i + mv) * 430, k = (((i - n) % 3) + 3) % 3, b = i === 0 ? pulse(u, land + 0.05, 0.05) * 0.06 : 0; E(c, x, 850, 140, 18, al('#3f9a7c', 0.4)); at(c, x, 850, 0.03 * sin(mv * PI) * (i % 2 ? 1 : -1), [1 + b, 1 - b], () => put(c, FS[k], 0, -184)); const on = i > 0 || (i === 0 && u >= land); if (on) stk(c, x - 30, 850 - 240 * (1 - b), -0.2, 1, true); }
  // gulungan dan jalur
  const RX = 400, RY = 330, rot = (s * 0.6667 + (ss(0.66, 1, u) - u) * 0.6667) ; const adv = fr(0) + mv; c.beginPath(); c.moveTo(RX, RY - 190); c.lineTo(960, RY - 190 + 50); c.lineTo(1000, RY - 120); c.lineTo(RX, RY - 176); pt(c, '#e8dcc4'); // jalur atas
  const ang = atan2(50, 560); const PX = (q) => [lp(RX, 985, q), lp(RY - 190, RY - 138, q)]; L(c, ...PX(0), ...PX(1), '#d9c9a4', 78); L(c, ...PX(0), ...PX(1), '#efe4cc', 68); for (let i = 0; i < 6; i++) { const q = (i + mv) / 5 - 0.0; if (q <= 1.001 && q > 0.02) { const p = PX(q); if (i < 4) stk(c, p[0], p[1], ang, 0.82, false); } }
  C(c, RX, RY, 196, '#efe4cc'); N(7, (i) => C(c, RX, RY, 186 - i * 15, null, i % 2 ? '#d9c9a4' : '#f7efdc', 5)); C(c, RX, RY, 82, TM); at(c, RX, RY, (n + mv) * (TAU / 3), 1, () => { N(3, (i) => at(c, 0, 0, (i / 3) * TAU, 1, () => R(c, 20, -12, 46, 24, '#ffffff', 8))); }); C(c, RX, RY, 24, '#ffffff'); R(c, RX - 26, RY, 52, 520, '#5fb89a', 12); C(c, RX, RY, 34, '#3f9a7c'); C(c, RX, RY, 13, '#ffffff');
  P(c, [[950, 120], [1060, 150], [1010, 232], [960, 226]], '#3f9a7c'); C(c, 992, 196, 15, '#ffffff'); { const p = PX((4 + mv) / 5); stk(c, p[0], p[1], ang, 0.82, false); }
  // pelekat terbang melompat
  if (u < land) { const v = u / land, x = lp(985, HX - 30, v), y = lp(RY - 138, 610, v * v * 0.7 + v * 0.3) - 90 * sin(PI * v); stk(c, x, y, lp(ang, -0.2 + TAU, v), lp(0.82, 1, v) * (1 + 0.3 * sin(PI * v)), false); N(3, (k) => C(c, lp(985, HX - 30, max(0, v - 0.06 * (k + 1))), lp(RY - 138, 610, max(0, v - 0.06 * (k + 1)) ** 1.5) - 90 * sin(PI * max(0, v - 0.06 * (k + 1))), (7 - k * 2) * ss(0, 0.2, v) * (1 - ss(0.85, 1, v)), al(TM, 0.5 - k * 0.14))); }
  const q = (u - land) / 0.16; if (q > 0 && q < 1) N(9, (i) => at(c, HX - 30, 610, (i / 9) * TAU, 1, () => R(c, 62 + q * 50, -4, 26 * (1 - q), 8, TM, 4)));
};
export const G0895FruitStickers = () => <Scene bg={BG} d={DRAW} />;
