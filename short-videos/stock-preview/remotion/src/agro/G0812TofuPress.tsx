// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, sin, min, floor, fr, lp, ss, win, al, pt, M, C, E, R, L, clip, leaf, N, line, fill} from './G0801CaneRollers';

/* minimal jepun: kotak cedar, tindih, blok tauhu */
const ind = '#24395c';
const BG = (c) => { fill(c, '#f4ecd9'); const r = mulberry32(2); N(1500, () => L(c, r() * W, r() * H, r() * W, r() * H, 'rgba(0,0,0,0)', 1)); N(900, () => { const x = r() * W, y = r() * H; L(c, x, y, x + 8 + r() * 26, y + r() * 6 - 3, al('#c9b78f', 0.28), 1.2); }); C(c, 1260, 430, 330, '#e9b9a0'); R(c, 0, 850, W, 230, ind); N(8, (i) => L(c, 0, 880 + i * 26, W, 880 + i * 26, al('#f4ecd9', 0.1), 3)); };
const wd = (c, x, y, w, h, k = '#d9a86a') => { R(c, x, y, w, h, k, 5); clip(c, (c) => c.rect(x, y, w, h), () => N(ceil(h / 13), (i) => { c.beginPath(); c.moveTo(x, y + 7 + i * 13); c.bezierCurveTo(x + w * 0.3, y + 1 + i * 13, x + w * 0.6, y + 15 + i * 13, x + w, y + 6 + i * 13); pt(c, null, al('#a8733a', 0.5), 2); })); R(c, x, y, w, h, null, 5, ind, 7); };
const ceil = Math.ceil;
const DRAW = (c, t) => {
  const s = win(t, 0.06, 0.34, 0.42, 0.52), lift = win(t, 0.5, 0.64, 0.86, 0.97), h = lp(360, 232, ss(0.06, 0.34, t) * (1 - ss(0.93, 1, t))), top = 782 - h, X = 920;
  N(8, (i) => line(c, (x) => 880 + i * 26 + 5 * sin(TAU * (x / 480 - 2 * t + i * 0.13)), al('#f4ecd9', 0.16), 3)); N(6, (i) => { const u = fr(i / 6 + t), x = 120 + i * 130 + 60 * sin(TAU * (u + i * 0.3)); leaf(c, x, -40 + u * 900, u * 9 + i, 34, 13, '#d8694a', null); });
  // dulang
  wd(c, X - 90, 800, 860, 56, '#c99255'); E(c, X + 340, 800, 0, 0, ind);
  // blok tauhu
  const cut = ss(0.66, 0.8, t) * (1 - ss(0.9, 0.97, t)); N(4, (i) => { const x = X + 40 + i * 150 + (i - 1.5) * 20 * cut; R(c, x, top, 150, h, '#fffaf0', cut * 16, cut > 0.02 ? ind : null, 6 * min(1, cut * 4)); N(3, (k) => C(c, x + 34 + k * 38, top + 44 + ((i + k) % 3) * 40, 4, '#e7dcc4')); R(c, x + 12, top + 10, 126, 12, al('#ffffff', 0.9), 6); });
  if (cut < 0.02) R(c, X + 40, top, 600, h, null, 2, ind, 6);
  // rangka kotak (naik untuk dedah)
  const by = -330 * lift; N(4, (i) => wd(c, X, 428 + i * 90 + by, 680, 76)); [[X + 20], [X + 626]].forEach(([x]) => { wd(c, x, 412 + by, 34, 372, '#c08a4e'); });
  // penutup dan batu
  const ly = lp(top, 300, 0) + by * (lift > 0 ? 1 : 1) - 46 - 250 * (1 - ss(0, 0.07, t)) * 0 - 180 * ss(0.44, 0.56, t) * (1 - ss(0.94, 1, t)) ; wd(c, X + 58, ly, 564, 44, '#e7bd84'); N(3, (i) => wd(c, X + 130 + i * 180, ly - 34, 60, 34, '#c08a4e'));
  const st = (x, y, w, h, k) => { M(c, [[x - w, y], [x - w * 0.9, y - h * 0.7], [x - w * 0.2, y - h], [x + w * 0.7, y - h * 0.86], [x + w, y - h * 0.2], [x + w * 0.8, y + 4]], k, ind, 7); E(c, x - w * 0.3, y - h * 0.72, w * 0.34, h * 0.09, al('#ffffff', 0.4), null, 0, -0.1); }; st(X + 340, ly - 32, 200, 120, '#8b97a6'); st(X + 320, ly - 148, 130, 84, '#a9b3bd');
  // air keluar antara bilah
  const wa = win(t, 0.08, 0.16, 0.38, 0.5); N(14, (i) => { const side = i % 2 ? 1 : -1, u = fr(i / 14 + t * 5), x0 = side > 0 ? X + 684 : X - 4, y0 = 512 + (floor(i / 2) % 3) * 90, x = x0 + side * u * 74, y = y0 + u * u * (790 - y0); if (wa > 0.02) E(c, x, y, 8 * wa, 13 * wa, '#7fb3cc', ind, 4 * wa); });
  const pool = 20 + 300 * win(t, 0.12, 0.44, 0.7, 0.99); E(c, X - 60, 872, pool * 0.45, 12, '#7fb3cc'); E(c, X + 750, 872, pool * 0.45, 12, '#7fb3cc');
};
const FG = (c) => { N(7, (i) => { const x = 110 + i * 30; c.beginPath(); }); };
export const G0812TofuPress = () => <Scene bg={BG} d={DRAW} fg={FG} />;
