// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, sin, cos, abs, floor, fr, lp, win, sh, al, pal, pt, M, C, E, R, L, at, N, Sp, put, fill} from './G0801CaneRollers';

/* payung pasar dari atas, buka tutup dalam gelombang */
const UC = [['#d8243c', '#fff6ea'], ['#f4a81d', '#fff6ea'], ['#0f8f8c', '#fff6ea'], ['#d8243c', '#f4a81d'], ['#fff6ea', '#0f8f8c']];
const U = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) U.push({x: 20 + i * 268 + (j % 2) * 134, y: 60 + j * 242, i, j, k: (i * 2 + j * 3) % 5});
const tab = N(4, (k) => Sp(260, 260, (c) => { R(c, -84, -84, 180, 180, al('#6b4a2c', 0.35), 6); R(c, -92, -92, 184, 184, '#e9d3ac', 6); N(4, (q) => { const x = -86 + (q % 2) * 90, y = -86 + floor(q / 2) * 90; R(c, x, y, 82, 82, '#a8743f', 4); const col = [['#e6352e', '#ff8a3c', '#7fbf3c', '#8a3a8f'], ['#f7c92a', '#5fa83a', '#e6352e', '#f2efe2'], ['#ff8a3c', '#c9e05a', '#5b2f6b', '#e6352e'], ['#5fa83a', '#f7c92a', '#ff6a7a', '#ffb066']][k][q]; N(9, (i) => C(c, x + 15 + (i % 3) * 26, y + 15 + floor(i / 3) * 26, 12.5, sh(col, -0.2))); N(9, (i) => C(c, x + 13 + (i % 3) * 26, y + 13 + floor(i / 3) * 26, 9, sh(col, 0.12))); }); }));
const BG = (c) => { fill(c, '#d9cfc0'); const r = mulberry32(3); for (let y = 0; y < H; y += 36) for (let x = -40; x < W; x += 54) R(c, x + ((y / 36) % 2) * 27, y, 50, 32, pal(['#cfc3b0', '#e2d8c8', '#c4b7a2'], r()), 5); U.forEach((u) => put(c, tab[(u.i + u.j) % 4], u.x, u.y)); };
const DRAW = (c, t) => {
  U.forEach((u) => { const p = fr(t - u.i * 0.06 - u.j * 0.045), o = 0.2 + 0.8 * (1 - win(p, 0.1, 0.26, 0.5, 0.68)), R0 = 150 * o, n = 8, [a, b] = UC[u.k], rot = u.k * 0.2 + (1 - o) * 1.2; E(c, u.x + 26 * (1.4 - o * 0.4), u.y + 34, R0 * 1.02, R0 * 1.02, al('#4a3420', 0.28)); at(c, u.x, u.y, rot, 1, () => { N(n, (i) => { const q = (i / n) * TAU, q2 = ((i + 1) / n) * TAU, m = (q + q2) / 2, k = i % 2 ? a : b, l = cos(m + rot + 2.2); c.beginPath(); c.moveTo(0, 0); c.lineTo(cos(q) * R0, sin(q) * R0); c.quadraticCurveTo(cos(m) * R0 * 0.9, sin(m) * R0 * 0.9, cos(q2) * R0, sin(q2) * R0); c.closePath(); pt(c, sh(k, l * 0.16 - 0.04)); L(c, 0, 0, cos(q) * R0, sin(q) * R0, al('#3a2413', 0.22), 3); }); N(n, (i) => { const q = (i / n) * TAU; C(c, cos(q) * R0, sin(q) * R0, 5, '#fff6ea', al('#3a2413', 0.4), 2); }); C(c, 0, 0, 24 * (0.5 + o * 0.5), sh(a, -0.12)); C(c, -2, -3, 10, '#fff6ea'); }); });
  // merpati merentas
  N(5, (i) => { const v = fr(t + i * 0.2), x = lp(-120, W + 120, v), y = 200 + i * 160 + 60 * sin(TAU * (v + i * 0.3)), f = 0.4 + 0.6 * abs(sin(TAU * (t * 10 + i * 0.3))); const d = (ox, oy, k) => at(c, x + ox, y + oy, 0.1, 1, () => { M(c, [[32, 0], [8, -9], [-26, -5], [-44, 0], [-26, 5], [8, 9]], k); M(c, [[10, 0], [2, -52 * f], [-16, -44 * f], [-12, 0], [-16, 44 * f], [2, 52 * f]], k); }); d(40, 70, al('#3a2413', 0.2)); d(0, 0, '#ffffff'); });
};
export const G0854MarketUmbrellas = () => <Scene bg={BG} d={DRAW} />;
