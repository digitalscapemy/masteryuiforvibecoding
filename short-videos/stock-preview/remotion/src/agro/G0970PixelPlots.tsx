// @ts-nocheck
import React from 'react';
import {TAU, mulberry32} from '../lib';
import {Scene, mk, sin, cos, floor, fr, pix, N, once} from './G0801CaneRollers';

/* petak tanaman piksel membesar berperingkat */
const GW = 320, GH = 180;
const px = (c, x, y, w, h, k) => { c.fillStyle = k; c.fillRect(floor(x), floor(y), w, h); };
const spr = (c, x, y, kd, s) => { const g = '#3fa33a', d = '#25702c', X = x + 8, Y = y + 13; if (s === 0) { px(c, X - 1, Y - 1, 2, 2, '#f3e2b0'); return; } if (s === 1) { px(c, X, Y - 3, 1, 4, g); px(c, X - 2, Y - 4, 2, 1, g); px(c, X + 1, Y - 5, 2, 1, '#7fd452'); return; }
  const h = s === 2 ? 6 : 10;
  if (kd === 0) { px(c, X, Y - h, 1, h + 1, d); [2, 5, 8].forEach((q) => { if (q < h) { px(c, X - 3, Y - q - 1, 3, 1, g); px(c, X + 1, Y - q - 2, 3, 1, '#63c44a'); } }); if (s > 2) { px(c, X + 1, Y - 9, 2, 5, '#ffd23a'); px(c, X + 2, Y - 8, 1, 3, '#fff08a'); px(c, X - 2, Y - 7, 2, 4, '#f2b41e'); } }
  if (kd === 1) { px(c, X - 3, Y - h + 2, 7, h - 2, g); px(c, X - 2, Y - h + 1, 5, 1, '#63c44a'); px(c, X - 3, Y - 2, 7, 2, d); if (s > 2) [[-2, -6], [1, -7], [2, -3], [-1, -3]].forEach(([a, b]) => { px(c, X + a, Y + b, 2, 2, '#ef3f3a'); px(c, X + a, Y + b, 1, 1, '#ffb0a0'); }); }
  if (kd === 2) { [-3, -1, 1, 3].forEach((a, i) => px(c, X + a, Y - h + (i % 2), 1, h, i % 2 ? d : g)); px(c, X - 2, Y - h + 2, 5, 2, '#63c44a'); if (s > 2) { px(c, X - 2, Y - 3, 5, 3, '#ff8a2a'); px(c, X - 1, Y, 3, 2, '#e86a14'); px(c, X - 1, Y - 3, 1, 2, '#ffc07a'); } }
  if (kd === 3) { px(c, X - 4, Y - 2, 9, 2, d); px(c, X - 4, Y - 4, 3, 2, g); if (s === 2) px(c, X, Y - 4, 3, 3, '#a9d85a'); else { px(c, X - 3, Y - 7, 8, 7, '#f0801e'); px(c, X - 4, Y - 5, 10, 4, '#f0801e'); [-2, 1, 4].forEach((a) => px(c, X + a, Y - 7, 1, 7, '#c95a10')); px(c, X - 1, Y - 6, 1, 3, '#ffc070'); px(c, X, Y - 9, 2, 2, d); } }
  if (kd === 4) { px(c, X - 5, Y - 4, 11, 4, d); px(c, X - 4, Y - (s > 2 ? 7 : 5), 9, 5, s > 2 ? '#a84fc0' : g); if (s > 2) { px(c, X - 2, Y - 8, 5, 6, '#c878dc'); px(c, X - 1, Y - 7, 2, 2, '#f0c0f8'); } } };
const PLOT = [[6, 2, 6, 3, 0], [13, 1, 6, 4, 3], [1, 6, 4, 4, 1], [6, 6, 6, 4, 2], [13, 6, 3, 4, 4]];
const LO = once(() => { const c = mk(GW, GH, 1), r = mulberry32(5); px(c, 0, 0, GW, GH, '#6cc04a'); N(700, () => px(c, r() * GW, r() * GH, 1 + (r() > 0.7), 1, r() > 0.5 ? '#5aad3e' : '#82d45c')); N(40, () => { const x = r() * GW, y = r() * GH; px(c, x, y, 2, 2, ['#ffffff', '#ffe05a', '#ff9ac0'][floor(r() * 3)]); px(c, x, y, 1, 1, '#fff'); });
  px(c, 0, 96 - 4, GW, 0, '#000'); [[0, 84, GW, 9], [92, 0, 0, 0], [197, 0, 9, GH]].forEach(([x, y, w, h]) => { px(c, x, y, w, h, '#e3c27e'); N(w * h / 9, () => px(c, x + r() * w, y + r() * h, 1, 1, r() > 0.5 ? '#cba661' : '#f3dca0')); });
  PLOT.forEach(([x, y, w, h]) => { px(c, x * 16 - 2, y * 16 - 2, w * 16 + 4, h * 16 + 4, '#4a2a16'); N(h, (j) => N(w, (i) => { px(c, (x + i) * 16, (y + j) * 16, 16, 16, '#8a5430'); [3, 8, 13].forEach((q) => { px(c, (x + i) * 16, (y + j) * 16 + q, 16, 1, '#6d3f22'); px(c, (x + i) * 16, (y + j) * 16 + q + 1, 16, 1, '#a56a3e'); }); })); });
  // kolam & pagar
  px(c, 266, 102, 46, 58, '#2f78c8'); px(c, 262, 108, 54, 46, '#2f78c8'); px(c, 268, 104, 42, 4, '#5fa8ec'); N(5, (i) => px(c, 268 + i * 8, 122 + (i % 3) * 9, 6, 1, '#8fd0ff')); N(20, (i) => { px(c, i * 16 + 2, 168, 3, 10, '#b9824a'); px(c, i * 16 + 2, 168, 3, 1, '#e8b87a'); }); px(c, 0, 170, GW, 2, '#a06c38'); px(c, 0, 174, GW, 2, '#a06c38'); return c.canvas; });
const DRAW = (c, t) => pix(c, GW, GH, (g) => { g.drawImage(LO(), 0, 0); PLOT.forEach(([x, y, w, h, kd], n) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = fr(t + 0.0031 + n * 0.21 + (i * h + j) / (w * h) * 0.5), s = u < 0.12 ? 0 : u < 0.3 ? 1 : u < 0.5 ? 2 : u < 0.93 ? 3 : -1, X = (x + i) * 16, Y = (y + j) * 16; if (fr(u * 4) < 0.35 && u < 0.6) { g.fillStyle = 'rgba(50,22,8,0.4)'; g.fillRect(X, Y, 16, 16); } if (s >= 0) spr(g, X + 0, Y - (u > 0.9 ? floor((u - 0.9) * 200) : 0), kd, s); if (fr(u * 4) < 0.1 && u < 0.6) [[3, 2], [9, 5], [6, 9], [12, 1]].forEach(([a, b], q) => px(g, X + a, Y + b + floor(fr(u * 40 + q * 0.3) * 5), 1, 2, '#9fe0ff')); if (u > 0.9) { const q = floor((u - 0.9) * 60); [[-q, 0], [q, 0], [0, -q], [0, q]].forEach(([a, b]) => px(g, X + 8 + a, Y + 4 + b, 1, 1, '#fff6a0')); } } });
  // itik di kolam, awan bayang
  const a = TAU * t, dx = 289 + 14 * cos(a), dy = 133 + 10 * sin(a), f = sin(a) > 0 ? -1 : 1; px(g, dx - 4, dy, 8, 4, '#fff'); px(g, dx + f * 3 - 1, dy - 3, 3, 4, '#fff'); px(g, dx + f * 5 - (f < 0 ? 1 : 0), dy - 2, 2, 1, '#ffa02a'); px(g, dx - 6, dy + 4, 12, 1, '#a9dcff'); N(5, (i) => px(g, 264 + fr(t + i * 0.2 + 0.007) * 46, 120 + i * 7, 5, 1, '#6fb8f0')); N(3, (i) => { const u = fr(t + i / 3), X = -60 + u * 440 + 0.37 + i * 0.3; g.fillStyle = 'rgba(20,60,40,0.16)'; [[0, 0, 44, 10], [6, -5, 26, 20]].forEach(([p, q, w, h]) => g.fillRect(floor(X + p), 24 + i * 58 + q, w, h)); }); });
export const G0970PixelPlots = () => <Scene d={DRAW} />;
