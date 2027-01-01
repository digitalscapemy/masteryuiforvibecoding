// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, abs, min, max, fr, lp, sh, al, RG, pt, P, M, C, E, R, L, at, leaf, grain, N, rn, hill, band, fill} from './G0801CaneRollers';

/* cat air: gerai tepi jalan dengan tabung jujur */
const wcb = (c, pts, k, a = 0.5, seed = 1, edge = 0.35) => { const r = mulberry32(seed); N(4, () => { M(c, pts.map(([x, y]) => [x + (r() - 0.5) * 14, y + (r() - 0.5) * 14]), al(k, a * 0.5)); }); M(c, pts, null, al(sh(k, -0.3), edge), 3); };
const rect = (x, y, w, h) => [[x, y], [x + w * 0.5, y - 2], [x + w, y], [x + w + 2, y + h * 0.5], [x + w, y + h], [x + w * 0.5, y + h + 2], [x, y + h], [x - 2, y + h * 0.5]];
const BG = (c) => { fill(c, '#fbf7ee'); const r = mulberry32(4); [['#9fd0e6', 300, 160, 700], ['#bfe0ea', 1100, 120, 640], ['#f7cdb0', 1700, 330, 420], ['#fbe0c4', 900, 420, 520]].forEach(([k, x, y, q]) => N(3, () => { const X = x + (r() - 0.5) * 90, Y = y + (r() - 0.5) * 60; C(c, X, Y, q, RG(c, X, Y, q, al(k, 0.45), al(k, 0.22), al(k, 0))); })); N(7, (j) => band(c, (x) => 590 + 46 * hill(x, j + 2) + j * 6, al(j % 2 ? '#a8c79a' : '#8fb58a', 0.17), 900, 14)); N(6, (j) => band(c, (x) => 742 + 26 * hill(x, j + 7) + j * 5, al('#86ab62', 0.24), H, 14)); N(5, (j) => P(c, [[120 + j * 8, H], [560 - j * 8, 752], [700 + j * 6, 752], [980 - j * 9, H]], al('#d9b58a', 0.24))); N(240, (i) => { const x = r() * W, y = 770 + r() * 310; L(c, x, y, x + (r() - 0.5) * 12, y - 14 - r() * 26, al(r() > 0.5 ? '#5f8f4a' : '#a9c46a', 0.45), 3); });
  // pokok belakang
  N(60, (i) => { const q = rn(1, i + 20)[0]; C(c, 1640 + (q.a - 0.5) * 420, 380 + (q.b - 0.5) * 320, 34 + q.c * 54, al(['#7fae6a', '#9cc47a', '#5f9460'][i % 3], 0.22)); }); wcb(c, [[1620, 520], [1660, 520], [1672, 800], [1606, 800]], '#8a6a4c', 0.6);
  // gerai
  wcb(c, rect(980, 700, 660, 40), '#b98a5c', 0.9, 2); wcb(c, rect(1000, 740, 620, 190), '#c99a6c', 0.8, 3); N(9, (i) => L(c, 1010 + i * 70, 744, 1012 + i * 70, 926, al('#8a5f3a', 0.4), 3)); [[1000], [1600]].forEach(([x]) => wcb(c, rect(x, 400, 22, 320), '#a87a50', 0.9, 4)); N(3, (i) => { const x = 1030 + i * 200; wcb(c, [[x, 636], [x + 170, 636], [x + 158, 706], [x + 12, 706]], '#d9ab74', 0.9, 6 + i); }); };
const blob = (c, x, y, q, k, s) => { C(c, x, y, q, al(k, 0.55)); C(c, x + q * 0.15, y + q * 0.2, q * 0.8, al(sh(k, -0.15), 0.35)); C(c, x - q * 0.3, y - q * 0.3, q * 0.3, al('#ffffff', 0.5)); C(c, x, y, q, null, al(sh(k, -0.35), 0.4), 2.5); };
const DRAW = (c, t) => {
  // awan
  N(3, (i) => { const x = fr(t + i / 3) * (W + 700) - 350, y = 150 + i * 66; N(8, (k) => { const q = 50 + (k % 3) * 26; C(c, x + (k - 4) * 44, y + (k % 2) * 16, q, RG(c, x + (k - 4) * 44, y + (k % 2) * 16, q, al('#ffffff', 0.55), al('#ffffff', 0))); }); });
  // kanopi berjalur beralun
  N(11, (i) => { const x = 960 + i * 64, f = (q) => 420 + 12 * sin(TAU * (t * 2 + (i + q) * 0.09)); P(c, [[x + (1280 - x) * 0.12, 312], [x + 64 + (1216 - x) * 0.12, 312], [x + 64, f(1)], [x, f(0)]], al(i % 2 ? '#fdf3e4' : '#e88f74', 0.88)); c.beginPath(); c.arc(x + 32, f(0.5) - 2, 32, 0, PI); pt(c, al(i % 2 ? '#fdf3e4' : '#e07a5e', 0.9)); });
  // hasil
  N(3, (b) => N(7, (i) => blob(c, 1052 + b * 200 + (i % 4) * 40 + (i > 3 ? 20 : 0), 634 - (i > 3 ? 32 : 0), 25, [['#d9543c', '#e8795a'], ['#f2b84a', '#e89a3a'], ['#8fb04a', '#b4c95e']][b][i % 2], i))); N(5, (i) => { leaf(c, 1060 + i * 26, 606, -1.5 + 0.1 * wave(t, 2, i * 0.2) + (i - 2) * 0.2, 54, 13, al('#6f9f4a', 0.7), al('#4a7a34', 0.5)); });
  // papan kosong berayun
  at(c, 1300, 470, 0.06 * wave(t, 2), 1, () => { L(c, -70, -50, -70, 6, '#8a6a4c', 4); L(c, 70, -50, 70, 6, '#8a6a4c', 4); wcb(c, rect(-100, 6, 200, 84), '#f7e9cf', 1.2, 8, 0.6); });
  // tabung dan syiling melompat masuk
  const bx = 870; wcb(c, rect(bx - 62, 770, 124, 150), '#7fa8b8', 1.3, 9, 0.6); R(c, bx - 26, 764, 52, 9, '#3f5a66', 4); wcb(c, rect(bx - 12, 918, 24, 90), '#a87a50', 0.9, 4); M(c, [[bx, 860], [bx - 26, 838], [bx - 15, 818], [bx, 830], [bx + 15, 818], [bx + 26, 838]], al('#e07a5e', 0.85)); N(3, (i) => { const u = fr(t * 2 + i / 3), x = lp(bx - 210, bx, min(1, u * 1.5)), y = lp(860, 764, min(1, u * 1.5)) - 210 * sin(PI * min(1, u * 1.5)), k = u < 0.667 ? min(1, u * 8) : 0; if (k > 0) { E(c, x, y, 21 * k, 21 * k * max(0.2, abs(cos(u * 14))), '#e8b84a', '#a8761e', 3); } });
  // ayam mematuk
  [[620, 930, 1, 0], [480, 1000, -1, 0.4]].forEach(([x, y, d, p]) => { const q = pulse(fr(t * 4 + p), 0.5, 0.13); at(c, x, y, 0, [d, 1], () => { M(c, [[-78, -40], [-96, -92], [-56, -76], [0, -78], [44, -60], [50, -20], [10, 12], [-44, 4]], al('#c9744a', 0.8), al('#7a3f22', 0.5), 3); leaf(c, -40, -40, 0.3, 66, 20, al('#8f4a2a', 0.6)); at(c, 34, -52, q * 1.5, 1, () => { M(c, [[-14, 10], [-4, -46], [18, -66], [40, -48], [30, -10]], al('#d98a5a', 0.95)); N(3, (k) => C(c, 8 + k * 9, -66 - (k % 2) * 5, 8, al('#d9402c', 0.9))); P(c, [[38, -50], [58, -42], [37, -37]], '#e8a83a'); C(c, 24, -50, 4, '#2c1a12'); }); L(c, -14, 8, -16, 44, '#d99a3a', 5); L(c, 8, 8, 10, 44, '#d99a3a', 5); }); });
};
const FG = (c) => grain(c, 0.1, 5);
export const G0853HonestyStall = () => <Scene bg={BG} d={DRAW} fg={FG} />;
