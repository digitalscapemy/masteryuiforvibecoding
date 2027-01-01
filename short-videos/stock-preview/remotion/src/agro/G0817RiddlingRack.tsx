// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, floor, fr, ss, win, mix, al, LG, RG, pt, M, C, E, R, L, at, glow, N, rn, fill, vig} from './G0801CaneRollers';

/* botol sparkling terbalik dalam rak, putaran 1/8 berombak */
const BT = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) BT.push({x: 90 + i * 158 + (j % 2) * 79, y: 90 + j * 196, i, j});
const BG = (c) => { fill(c, RG(c, 960, 380, 1300, '#4a4030', '#1d1a16', '#0a0908')); N(70, (i) => { const r = rn(1, i)[0]; M(c, N(7, (k) => [r.a * W + cos(k * 0.9) * (60 + r.b * 90), r.c * H + sin(k * 0.9) * (30 + r.d * 50)]), al('#8a7a5c', 0.07)); }); glow(c, 960, 420, 900, '#ffcf6a', 0.34); N(5, (j) => { const y = 90 + j * 196; R(c, -10, y - 66, W + 20, 150, LG(c, 0, y - 66, 0, y + 84, '#6b4526', '#3f2714', '#23150a')); N(7, (k) => L(c, 0, y - 56 + k * 20, W, y - 52 + k * 20 + (k % 2) * 4, al('#1a0e05', 0.35), 2.5)); L(c, 0, y - 64, W, y - 64, al('#d9a86a', 0.5), 3); }); BT.forEach(({x, y}) => { E(c, x, y + 8, 50, 54, '#120a04'); }); };
const DRAW = (c, t) => {
  BT.forEach((b) => { const p = fr(t * 8 - b.i * 0.09 - b.j * 0.12), st = floor(t * 8 - b.i * 0.09 - b.j * 0.12 + 8), a = (st + ss(0, 0.34, p)) * (TAU / 8), tw = win(p, 0, 0.14, 0.2, 0.4), g = 0.5 + 0.5 * wave(t, 1, b.i * 0.05 + b.j * 0.08);
    at(c, b.x, b.y, 0, 1 + 0.05 * tw, () => { E(c, 8, 22, 54, 52, al('#000000', 0.5)); C(c, 0, 0, 54, RG(c, -14, -16, 78, mix('#8fd060', '#d8f08a', g), '#3f7a34', '#12301a')); C(c, 0, 0, 54, null, al('#d8ffb0', 0.4), 2.5); C(c, 0, 0, 40, RG(c, 10, 12, 50, mix('#f2d36a', '#fff3b0', g), '#6f9a3a', '#1d4422')); C(c, 0, 0, 24, RG(c, 4, 5, 28, '#16351c', '#2f6632')); C(c, 0, 0, 24, null, al('#e9ffc2', 0.35), 2);
      at(c, 0, 0, a, 1, () => { R(c, -5, -52, 10, 17, '#ffffff', 4); N(7, (k) => { const q = 0.5 + k * 0.17; C(c, cos(q) * 32, sin(q) * 32, 2.6, al('#fff3b0', 0.75)); }); }); c.beginPath(); c.arc(0, 0, 46, PI * 1.08, PI * 1.5); pt(c, null, al('#ffffff', 0.75), 5); }); });
  // cahaya lilin bergerak
  const x = 960 + 900 * sin(TAU * t); C(c, x, 500, 620, RG(c, x, 500, 620, al('#ffd27a', 0.2), al('#ffd27a', 0)));
};
const FG = (c) => { vig(c, 0.55); };
export const G0817RiddlingRack = () => <Scene bg={BG} d={DRAW} fg={FG} />;
