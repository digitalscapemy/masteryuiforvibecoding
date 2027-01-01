// @ts-nocheck
import React from 'react';
import {W, pulse, wave} from '../lib';
import {Scene, PI, sin, floor, fr, lp, ss, win, al, pt, P, C, E, R, at, clip, ball, N, rn, fill} from './G0801CaneRollers';

/* cawan yogurt comel di bawah muncung, pilin beri */
const BG = (c) => { fill(c, '#e9dcff'); N(13, (i) => N(7, (j) => C(c, i * 160 + (j % 2) * 80, 40 + j * 130, 10, '#dccbfb'))); E(c, 960, 1010, 1500, 250, '#cdb6f5'); R(c, 0, 850, W, 70, '#ffffff'); R(c, 0, 906, W, 30, '#b99af0'); R(c, 0, 936, W, 144, '#8f6bd6'); R(c, 0, 0, W, 96, '#8f6bd6'); R(c, 0, 92, W, 16, '#b99af0'); };
const pot = (c, x, fillk, t, i, lid) => { const w = 118, g = ss(0, 1, fillk); at(c, x, 850, 0.02 * wave(t, 4, i * 0.3), 1, () => { E(c, 0, 2, 124, 14, al('#6a47b0', 0.25)); const body = (c) => { c.moveTo(-w, -210); c.lineTo(-w * 0.8, -14); c.quadraticCurveTo(-w * 0.78, 0, -w * 0.64, 0); c.lineTo(w * 0.64, 0); c.quadraticCurveTo(w * 0.78, 0, w * 0.8, -14); c.lineTo(w, -210); c.closePath(); }; c.beginPath(); body(c); pt(c, '#ffffff'); clip(c, body, () => { const top = -14 - 176 * g; g > 0.01 && R(c, -130, top, 260, 300, '#fff4f8'); g > 0.01 && N(9, (k) => { const y = -6 - k * 27 + 0 * t; if (y > top - 12) { c.beginPath(); c.moveTo(-130, y); for (let q = -130; q <= 130; q += 10) c.lineTo(q, y + 13 * sin(q / 28 + k * 1.3)); pt(c, null, '#c2367f', 13); } }); R(c, -130, top - 30, 260, 30, '#ffffff'); R(c, -84, -210, 20, 210, al('#ffffff', 0.55)); });
    if (g > 0.98) { N(4, (k) => E(c, 0, -206 - k * 24, 94 - k * 25, 24 - k * 3, k % 2 ? '#e0559b' : '#fff4f8')); ball(c, 10, -300, 20, '#4a4fb8', 0.5); } R(c, -w - 8, -222, w * 2 + 16, 22, '#f3e9ff', 11); [[-34, 1], [34, 1]].forEach(([e]) => { const bl = pulse(fr(t * 2 + i * 0.37), 0.5, 0.025); E(c, e, -96, 9, 12 * (1 - bl * 0.9), '#4a2b7a'); C(c, e + 3, -101, 3.5 * (1 - bl), '#fff'); E(c, e * 1.75, -74, 13, 8, '#ff9fc4'); }); c.beginPath(); c.arc(0, -86, 13, 0.25, PI - 0.25); pt(c, null, '#4a2b7a', 5); if (lid < 1) at(c, 0, -228 - 330 * (1 - lid) - (1 - lid) * 0, 0.2 * (1 - lid), 1, () => 0); }); };
const DRAW = (c, t) => {
  const s = t * 4, n = floor(s), u = s - n, mv = ss(0.68, 1, u), sp = 312, f = ss(0.06, 0.62, u);
  for (let i = -4; i <= 4; i++) { const x = 960 + (i + mv) * sp; pot(c, x, i < 0 ? 0 : i === 0 ? f : 1, t, ((i - n) % 4 + 4) % 4, 1); }
  N(26, (i) => { const x = fr(i / 26 + (t * 4 - n + n) / 26 * 0 + (n + mv) * sp / (26 * 78)) * 2028 - 50; R(c, x, 918, 30, 8, '#8f6bd6', 4); });
  // muncung dengan pilin jatuh
  const open = win(u, 0.04, 0.1, 0.58, 0.64); R(c, 870, 90, 180, 150, '#ffffff', 26); R(c, 890, 110, 60, 110, '#fff4f8', 12); R(c, 970, 110, 60, 110, '#e0559b', 12); P(c, [[900, 236], [1020, 236], [984, 320], [936, 320]], '#b99af0'); R(c, 930, 312, 60, 22, '#8f6bd6', 8);
  if (open > 0.01) { const end = 850 - 14 - 176 * f; R(c, 960 - 21 * open, 330, 42 * open, end - 330, '#fff4f8', 10); clip(c, (c) => c.rect(960 - 21 * open, 332, 42 * open, end - 332), () => N(20, (k) => { const y = 300 + k * 30 + fr(t * 20) * 30; P(c, [[930, y], [990, y - 26]], null, '#e0559b', 11, true); })); }
  // penutup turun di stesen kanan
  const ly = lp(300, 640, win(u, 0.05, 0.35, 0.45, 0.66)); R(c, 960 + sp * 2 - 14, 90, 28, ly - 130, '#b99af0'); R(c, 960 + sp * 2 - 90, ly - 74, 180, 30, '#8f6bd6', 12); E(c, 960 + sp * 2, 90, 60, 20, '#b99af0');
  N(9, (i) => { const r = rn(1, i + 40)[0], x = (r.a * W + t * W * (r.b > 0.5 ? 1 : -1) + W * 2) % W; }); 
};
const FG = (c) => { };
export const G0811YogurtSwirls = () => <Scene bg={BG} d={DRAW} fg={FG} />;
