// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, sin, min, max, floor, round, fr, lp, mix, al, LG, E, R, L, at, glow, N, fill} from './G0801CaneRollers';

/* ladang berjalur kod bar dari atas */
const r0 = mulberry32(12), RW = (() => { const o = []; let x = 150; while (x < 1740) { const w = 9 + floor(r0() * 4) * 13, g = 11 + floor(r0() * 3) * 12; if (x + w > 1770) break; o.push([x, w]); x += w + g; } return o; })();
const BG = (c) => { fill(c, '#f1f4e4'); const r = mulberry32(3); N(1600, () => { const x = r() * W, y = r() * H; E(c, x, y, 2 + r() * 8, 1 + r() * 2, al(r() > 0.5 ? '#dfe6c6' : '#ffffff', 0.5)); }); R(c, 0, 850, W, 60, '#d9cfae'); N(2, (i) => L(c, 0, 868 + i * 24, W, 868 + i * 24, al('#b8a878', 0.6), 7)); };
const DRAW = (c, t) => {
  const sx = lp(-160, W + 160, t);
  RW.forEach(([x, w], i) => { const d = sx - x, near = Math.exp(-((d / 120) ** 2)), y0 = 130 + 5 * sin(i * 7), y1 = 800; R(c, x + 7, y0 + 9, w, y1 - y0, al('#6b7a4a', 0.22), 4); R(c, x, y0, w, y1 - y0, mix('#17240f', '#7fe02a', near), 4); const m = max(1, round(w / 13)); for (let k = 0; k < m; k++) for (let j = 0; j < 46; j++) { const xx = x + (k + 0.5) * (w / m) + 2.5 * sin(TAU * (t * 2 + j * 0.06 + i * 0.1)), yy = y0 + 10 + j * 14.3; E(c, xx, yy, min(7.5, w / m * 0.55), 6, mix(mix('#24401a', '#3f6b26', (i * 5 + j * 3) % 4 / 4), '#d2ff6a', near)); } });
  const g = LG(c, sx - 130, 0, sx + 130, 0, al('#ff3b2f', 0), al('#ff3b2f', 0.16), al('#ff3b2f', 0)); R(c, sx - 130, 60, 260, 790, g); R(c, sx - 5, 60, 10, 790, '#ff3b2f'); glow(c, sx, 60, 60, '#ff3b2f', 0.7); glow(c, sx, 850, 60, '#ff3b2f', 0.7);
  // jentuai kecil di jalan bawah
  const hx = lp(W + 200, -260, t); at(c, hx, 880, 0, [-1, 1], () => { R(c, -76, -32, 156, 76, al('#6b7a4a', 0.35), 10); R(c, -84, -40, 130, 76, '#e6452f', 10); R(c, -72, -28, 60, 52, '#f2785f', 6); R(c, 8, -28, 32, 52, '#26323a', 6); R(c, 46, -56, 30, 108, '#f2c14a', 5); N(8, (i) => R(c, 76, -52 + i * 13, 12, 6, '#8a5f12')); at(c, 60, 0, 0, 1, () => N(4, (i) => R(c, 48 + fr(i / 4 + t * 20) * 26, -54, 4, 104, '#a87a1a'))); [-62, 10].forEach((q) => { R(c, q, -50, 40, 14, '#20262a', 4); R(c, q, 32, 40, 14, '#20262a', 4); }); });
};
export const G0861BarcodeField = () => <Scene bg={BG} d={DRAW} />;
