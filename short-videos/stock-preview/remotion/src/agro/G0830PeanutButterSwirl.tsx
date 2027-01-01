// @ts-nocheck
import React from 'react';
import {W, TAU} from '../lib';
import {Scene, sin, abs, min, max, fr, ss, al, LG, RG, pt, P, M, C, E, R, L, at, clip, N, rn, fill} from './G0801CaneRollers';

/* pita mentega kacang berlipat dalam balang */
const X0 = 1180;
const BG = (c) => { fill(c, RG(c, 1180, 420, 1300, '#bfe8ff', '#7cc8f2', '#4aa4dc')); N(9, (i) => C(c, 120 + i * 90 - (i % 3) * 40, 180 + (i * 211) % 760, 26 + (i % 3) * 18, al('#ffffff', 0.2))); R(c, 0, 930, W, 160, '#fff3df'); R(c, 0, 930, W, 12, '#ffffff'); E(c, X0 + 30, 962, 330, 30, al('#b88a5a', 0.45)); };
const DRAW = (c, t) => {
  const jar = (c) => c.roundRect(X0 - 260, 470, 520, 480, 66); c.beginPath(); jar(c); pt(c, al('#ffffff', 0.35));
  // lapisan lingkaran: 5 gelung bergerak ke bawah satu period
  clip(c, (c) => c.roundRect(X0 - 242, 400, 484, 534, 54), () => { R(c, X0 - 250, 690, 500, 260, LG(c, X0 - 250, 0, X0 + 250, 0, '#a8641e', '#e6a552', '#c98234', '#8a4c12')); const q = fr(t * 4); for (let i = 7; i >= -1; i--) { const y = 560 + (i + q) * 52, s = ss(-1, 0.4, i + q), w = 224 * s ** 0.6; [[6, '#8a4c12'], [0, '#d9933f'], [-10, '#f0b766']].forEach(([d, k], j) => { c.beginPath(); c.ellipse(X0, y + d, max(0, w - j * 7), 44 - j * 5, 0, 0, TAU); pt(c, k); }); E(c, X0 - w * 0.34, y - 22, w * 0.4, 8, al('#fff3d6', 0.75), null, 0, -0.06); } });
  // pita jatuh dengan pusing
  c.beginPath(); const rb = (s) => N(30, (k) => { const v = k / 29, y = 330 + v * 250, a = v * 1.2 * TAU - t * TAU * 4; return [X0 + sin(a) * 86 * v ** 1.6 + s * (40 - 9 * v), y]; }); const L1 = rb(-1), R1 = rb(1); M(c, [...L1, ...R1.slice().reverse()], LG(c, X0 - 90, 0, X0 + 90, 0, '#a8641e', '#f0b766', '#d08a38', '#9a5a1a')); M(c, L1.map(([x, y]) => [x + 22, y]), null, al('#fff3d6', 0.8), 12, true);
  // dinding kaca & label kosong
  c.beginPath(); jar(c); pt(c, null, al('#ffffff', 0.85), 12); R(c, X0 - 228, 520, 30, 360, al('#ffffff', 0.45), 15); R(c, X0 + 196, 540, 14, 300, al('#ffffff', 0.35), 7); R(c, X0 - 236, 446, 472, 46, al('#eafaff', 0.75), 16, '#ffffff', 7); M(c, [[X0 - 150, 720], [X0, 706], [X0 + 150, 720], [X0 + 160, 800], [X0 + 150, 880], [X0, 894], [X0 - 150, 880], [X0 - 160, 800]], '#fffaf0', '#e2553a', 9); at(c, X0, 800, 0.5, 1, () => { M(c, [[-66, 0], [-46, -32], [-8, -22], [40, -34], [68, 0], [40, 34], [-8, 22], [-46, 32]], '#e0a458', '#8a4c12', 6); N(8, (i) => L(c, -44 + i * 13, -10 + (i % 2) * 14, -36 + i * 13, -2 + (i % 2) * 14, '#a8641e', 4)); });
  // pengisar
  P(c, [[X0 - 210, 10], [X0 + 210, 10], [X0 + 110, 170], [X0 - 110, 170]], LG(c, X0 - 210, 0, X0 + 210, 0, '#d8452e', '#ff8266', '#c23a24', '#8f2414')); R(c, X0 - 226, -6, 452, 30, '#ffd8c9', 15); R(c, X0 - 120, 166, 240, 100, LG(c, X0 - 120, 0, X0 + 120, 0, '#8296a2', '#ffffff', '#9fb2bd', '#5a6c77'), 14); R(c, X0 - 62, 262, 124, 74, LG(c, X0 - 62, 0, X0 + 62, 0, '#6d808c', '#f2f8fa', '#5a6c77'), 12);
  at(c, X0 + 120, 216, 0, 1, () => { const a = t * TAU * 4; R(c, 0, -11, 56, 22, '#8296a2', 8); const ex = 56, k = sin(a) * 84; R(c, 48, min(0, k) - 9, 20, abs(k) + 18, '#5a6c77', 9); R(c, 58, k - 17, 86, 34, '#d8452e', 16); });
  rn(16, 5).forEach((d) => { const u = fr(d.a + t * 2), x = X0 + (d.b - 0.5) * 200 * (1 - u * 0.4), y = -80 + u * 150; if (y < 30) at(c, x, y, d.c * 6 + u * 5, 1, () => { M(c, [[-34, 0], [-22, -15], [0, -10], [22, -15], [34, 0], [22, 15], [0, 10], [-22, 15]], '#e6ae66', '#a8641e', 4); }); });
};
export const G0830PeanutButterSwirl = () => <Scene bg={BG} d={DRAW} />;
