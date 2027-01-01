// @ts-nocheck
import React from 'react';
import {W, H, wave} from '../lib';
import {Scene, PI, sin, abs, fr, mix, al, pal, LG, P, M, E, R, L, at, grain, N, rn, fill} from './G0801CaneRollers';

/* ukiyo-e: tong cedar dengan kon batu sungai */
const INK = '#1f2a44', r0 = rn(200, 5);
const STN = (() => { const o = []; for (let j = 0; j < 7; j++) { const n = 9 - j; for (let i = 0; i < n; i++) o.push({x: (i - (n - 1) / 2) * 92 + (r0[j * 9 + i].a - 0.5) * 12, y: -j * 66, w: 56 + r0[j * 9 + i].b * 10, h: 42 + r0[j * 9 + i].c * 8, j, k: r0[j * 9 + i].d}); } return o; })();
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, [0, '#1d4a7a'], [0.34, '#8fb6c4'], [0.6, '#f2e2b8'], [1, '#f2e2b8'])); R(c, 0, 0, W, 54, INK); N(14, (i) => { R(c, i * 150 - 30, 54, 26, 796, '#9a5f34', 0, INK, 5); N(5, (j) => L(c, i * 150 - 24 + j * 5, 60, i * 150 - 24 + j * 5, 845, al(INK, 0.16), 2)); }); N(2, (i) => R(c, 0, 210 + i * 320, W, 30, '#b87844', 0, INK, 5)); R(c, 0, 850, W, 230, '#c89a5a'); N(8, (i) => L(c, 0, 850 + i * i * 4 + i * 10, W, 850 + i * i * 4 + i * 10, al(INK, 0.55), 4)); N(12, (i) => L(c, 960 + (i - 6) * 150, 850, 960 + (i - 6) * 330, H, al(INK, 0.35), 3)); [[-40, 0.62], [1560, 0.72]].forEach(([x, s]) => barrel(c, x + 200, 930, s)); };
const barrel = (c, x, y, s) => at(c, x, y, 0, s, () => { P(c, [[-440, -430], [440, -430], [390, 0], [-390, 0]], '#d99d56', INK, 8); N(14, (i) => { const u = (i - 7) / 7; L(c, u * 440, -430, u * 390, 0, INK, 4); N(3, (j) => L(c, u * 440 + 14 + j * 14, -420, u * 390 + 12 + j * 13, -6, al('#9a5f34', 0.5), 2.5)); }); [-360, -210, -70].forEach((yy) => { const w = 440 - (yy + 430) * 0.116; R(c, -w - 6, yy, w * 2 + 12, 44, '#7fa04a', 8, INK, 6); N(30, (i) => L(c, -w + i * (w / 15), yy + 40, -w + 24 + i * (w / 15), yy + 4, al(INK, 0.7), 3)); }); });
const stone = (c, o, f) => { const w = o.w * f, h = o.h, k = pal(['#8fa1a8', '#b9b6a6', '#6f8796', '#cfc8b2'], o.k); M(c, [[-w, 4], [-w * 0.82, -h * 0.66], [-w * 0.1, -h], [w * 0.74, -h * 0.74], [w, 0], [w * 0.66, h * 0.7], [-w * 0.6, h * 0.74]], k, INK, 6); M(c, [[-w * 0.6, h * 0.72], [w * 0.66, h * 0.68], [w, 0], [w * 0.4, h * 0.36], [-w * 0.3, h * 0.42]], al(INK, 0.24)); E(c, -w * 0.2, -h * 0.56, w * 0.4, h * 0.1, al('#ffffff', 0.45)); };
const DRAW = (c, t) => {
  const br = wave(t, 2); barrel(c, 800, 960, 1);
  E(c, 800, 528, 436, 30, '#6b3d1c', INK, 6);
  STN.forEach((o) => { const d = 5 * br * (1 - o.j * 0.09); at(c, 800 + o.x * (1 + 0.006 * br), 498 + o.y * 0.98 + d, 0.03 * wave(t, 2, o.k), 1, () => stone(c, o, 1)); });
  // wap bergaya
  N(5, (i) => { const x = 420 + i * 190, u0 = t + i * 0.21; [0, 0.5].forEach((q) => { const u = fr(u0 + q), a = sin(PI * u); c.globalAlpha = a; P(c, N(30, (k) => { const v = k / 29, y = 520 - u * 330 - v * 170; return [x + 34 * sin(v * 7 + u * 5 + i) * (0.4 + v), y]; }), null, '#fbf3dc', 15 * (1 - u * 0.5), true); c.globalAlpha = 1; }); });
  // burung walet / cahaya lantera
  const sw = 0.05 * wave(t, 2, 0.2); at(c, 1560, 54, sw, 1, () => { L(c, 0, 0, 0, 120, INK, 6); M(c, [[-60, 130], [60, 130], [86, 210], [60, 300], [-60, 300], [-86, 210]], mix('#e9622c', '#f59a4a', 0.5 + 0.5 * wave(t, 3)), INK, 7); N(5, (i) => c.beginPath() || E(c, 0, 158 + i * 28, 82 - abs(i - 2) * 9, 7, null, al(INK, 0.5), 3)); R(c, -52, 112, 104, 22, INK, 4); R(c, -52, 296, 104, 20, INK, 4); });
};
const FG = (c) => grain(c, 0.1, 3);
export const G0813MisoStones = () => <Scene bg={BG} d={DRAW} fg={FG} />;
