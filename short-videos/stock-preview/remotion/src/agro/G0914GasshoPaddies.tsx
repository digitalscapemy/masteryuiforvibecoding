// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, mk, PI, sin, fr, lp, mix, al, LG, RG, pt, P, M, C, E, R, L, at, grain, N, once, rn, band, line, fill} from './G0801CaneRollers';

/* shin hanga: rumah bumbung curam dan sawah mencermin */
const WL = 690;
const house = (c, x, s, t, i, ref) => at(c, x, 0, 0, [s, s], () => { P(c, [[-150, 0], [-150, -96], [150, -96], [150, 0]], '#5a4232'); R(c, -150, -96, 300, 96, LG(c, 0, -96, 0, 0, '#6b4f3a', '#3f2d24')); const g = 0.75 + 0.25 * wave(t, 2, i * 0.37); N(4, (k) => { R(c, -128 + k * 68, -78, 52, 62, mix('#c9782c', '#ffd98a', g), 2); N(3, (m) => L(c, -115 + k * 68 + m * 13, -78, -115 + k * 68 + m * 13, -16, '#4a3020', 2.5)); L(c, -128 + k * 68, -48, -76 + k * 68, -48, '#4a3020', 2.5); }); P(c, [[-212, -78], [0, -384], [212, -78]], LG(c, -200, 0, 200, 0, '#8a7458', '#b89a6a', '#6b5842')); N(34, (k) => { const u = k / 33; L(c, lp(-206, 206, u), -80, lp(-5, 5, u), -380, al(k % 2 ? '#4f3f2c' : '#d9be8a', 0.4), 2.6); }); P(c, [[-120, -96], [0, -290], [120, -96]], '#4f3a2c'); N(3, (r) => { const y = -116 - r * 52, n = 4 - r; N(n, (k) => R(c, (k - (n - 1) / 2) * 42 - 15, y - 34, 30, 34, mix('#b8682a', '#ffdf9a', g), 2, '#3f2d20', 3)); }); P(c, [[-16, -378], [16, -378], [24, -404], [-24, -404]], '#4f3f2c'); N(5, (k) => L(c, -12 + k * 6, -404, -18 + k * 9, -424, '#4f3f2c', 4)); });
const HS = [[420, 0.78], [900, 1.02], [1420, 0.86]];
const back = (c) => { fill(c, LG(c, 0, 0, 0, WL, '#1f3a63', '#4f6f94', '#c99a9a', '#f2c29a')); M(c, [[-60, 620], [140, 400], [360, 300], [560, 400], [760, 340], [1000, 430], [1300, 270], [1560, 390], [1760, 330], [1990, 500], [1990, 720], [-60, 720]], '#3a5578'); M(c, [[300, 330], [360, 300], [430, 334], [390, 352], [350, 338]], '#e6edf2'); M(c, [[1230, 308], [1300, 270], [1380, 310], [1330, 332], [1290, 312]], '#e6edf2'); N(70, (i) => { const r = rn(1, i)[0], x = i * 28.5, h = 70 + r.a * 90, y = 640; P(c, [[x - 24, y + 30], [x, y - h], [x + 24, y + 30]], mix('#1f3a44', '#2f5158', r.b)); }); R(c, 0, 640, W, 60, '#2f4a44'); };
const sc = (c, t) => { HS.forEach(([x, s], i) => at(c, 0, WL - 8, 0, 1, () => house(c, x, s, t, i))); HS.forEach(([x, s], i) => N(7, (k) => { const u = fr(k / 7 + t), y = WL - 420 * s - u * 210, X = x + 24 * sin(u * 6 + i) * u + u * 50; C(c, X, y, 14 + u * 44, RG(c, X, y, 14 + u * 44, al('#e6dfe0', 0.4 * sin(PI * u)), al('#e6dfe0', 0))); })); };
const BK = once(() => { const c = mk(W, WL + 4, 2); back(c); return c; }), RF = once(() => mk(W, WL + 4, 1));
const DRAW = (c, t) => {
  c.drawImage(BK().canvas, 0, 0, W, WL + 4); sc(c, t); const q = RF(); q.drawImage(BK().canvas, 0, 0, W, WL + 4); sc(q, t);
  for (let y = 0; y < H - WL; y += 3) { const sy = WL - 2 - y * 1.55, o = (1.5 + y * 0.022) * sin(y * 0.19 - TAU * t * 3) + (1 + y * 0.012) * sin(y * 0.07 + TAU * t * 2); if (sy > 2) c.drawImage(q.canvas, 0, sy - 3, W, 3.5, o - 15, WL + y, W + 30, 3.5); } R(c, 0, WL, W, H - WL, LG(c, 0, WL, 0, H, al('#1f3a63', 0.14), al('#16283f', 0.6)));
  // batas sawah & anak padi
  [[WL + 4, 9], [WL + 96, 13], [WL + 226, 18]].forEach(([y, h], j) => { band(c, (x) => y + 4 * sin(x / 160 + j), '#2c3f34', y + h, 20); line(c, (x) => y + 4 * sin(x / 160 + j), '#5f7a4a', 4); }); [[WL + 46, 0.42], [WL + 70, 0.5], [WL + 146, 0.74], [WL + 184, 0.86], [WL + 288, 1.12], [WL + 346, 1.3]].forEach(([y, s], j) => N(ceil(W / (70 * s)) + 1, (i) => { const x = i * 70 * s + (j % 2) * 35 * s, w = 5 * s * wave(t, 2, x / 800 + j * 0.2); N(4, (k) => { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (k - 1.5) * 5 * s, y - 16 * s, x + (k - 1.5) * 13 * s + w, y - 30 * s); pt(c, null, k % 2 ? '#a8c46a' : '#6f9a4a', 3 * s); }); E(c, x, y + 3, 15 * s, 2.5 * s, null, al('#e6edf2', 0.35), 1.5); }));
  N(6, (i) => { const r = rn(1, i + 4)[0], u = fr(t * 2 + r.a), x = 120 + r.b * 1700, y = WL + 60 + r.c * 290, s = 0.6 + r.c; N(2, (k) => E(c, x, y, (10 + u * 90 + k * 22) * s, (3 + u * 20 + k * 5) * s, null, al('#f2dcc4', 0.55 * (1 - u)), 3)); });
};
const ceil = Math.ceil;
const FG = (c) => { R(c, 0, 0, W, H, null, 0, '#f2e9d6', 34); grain(c, 0.12, 3); };
export const G0914GasshoPaddies = () => <Scene d={DRAW} fg={FG} />;
