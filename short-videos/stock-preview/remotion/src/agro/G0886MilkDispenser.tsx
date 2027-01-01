// @ts-nocheck
import React from 'react';
import {TAU, wave} from '../lib';
import {Scene, PI, sin, max, floor, fr, lp, ss, win, sh, al, LG, pt, M, C, E, R, at, clip, glow, N, shadow, rn, band, fill} from './G0801CaneRollers';

/* UI lembut: mesin susu segar mengisi botol */
const WB = '#eef4fa';
const soft = (c, x, y, w, h, r, k = WB, d = 1) => { shadow(c, al('#a8bdd2', 0.75), 34 * d, 16 * d, 18 * d, () => R(c, x, y, w, h, k, r)); shadow(c, al('#ffffff', 1), 30 * d, -14 * d, -14 * d, () => R(c, x, y, w, h, k, r)); R(c, x, y, w, h, LG(c, x, y, x + w, y + h, sh(k, 0.35), k, sh(k, -0.05)), r); };
const inset = (c, x, y, w, h, r, k) => { R(c, x, y, w, h, LG(c, x, y, x + w, y + h, '#c9d8e6', k, '#ffffff'), r); R(c, x + 8, y + 8, w - 8, h - 8, k, r - 4); };
const BG = (c) => { fill(c, WB); glow(c, 400, 200, 800, '#ffffff', 0.9); soft(c, 1020, 80, 640, 900, 70); inset(c, 1090, 380, 500, 520, 48, '#dfeaf4'); soft(c, 1090, 140, 300, 170, 40, '#f6fafe', 0.6); R(c, 980, 980, 720, 26, al('#a8bdd2', 0.35), 13); inset(c, 1130, 856, 420, 30, 15, '#cfdde9'); N(9, (i) => R(c, 1160 + i * 42, 866, 24, 9, '#a8bdd2', 4)); soft(c, 1262, 350, 156, 96, 30, '#f6fafe', 0.6); M(c, [[1180, 250], [1196, 196], [1240, 186], [1284, 196], [1300, 250], [1274, 284], [1206, 284]], '#8fc4ee'); };
const DRAW = (c, t) => {
  const u = fr(t + 0.3), f = ss(0.12, 0.62, u), on = win(u, 0.08, 0.12, 0.6, 0.64), out = ss(0.76, 0.92, u), inn = ss(0.0, 0.07, u), x = 1340 + lp(0, -820, out), y = 852; 
  const bot = (X, ff, a) => { c.globalAlpha = a; const P0 = (c, e = 0) => { c.moveTo(X - 96 + e, y - 20); c.quadraticCurveTo(X - 96 + e, y - e, X - 76, y - e); c.lineTo(X + 76, y - e); c.quadraticCurveTo(X + 96 - e, y - e, X + 96 - e, y - 20); c.lineTo(X + 96 - e, y - 230); c.bezierCurveTo(X + 96 - e, y - 290, X + 48 - e, y - 296, X + 46 - e, y - 350 + e); c.lineTo(X - 46 + e, y - 350 + e); c.bezierCurveTo(X - 48 + e, y - 296, X - 96 + e, y - 290, X - 96 + e, y - 230); c.closePath(); }; E(c, X + 14, y + 6, 110, 16, al('#8fa8bf', 0.5)); c.beginPath(); P0(c); pt(c, al('#ffffff', 0.5)); clip(c, (c) => P0(c, 9), () => { const top = y - 9 - 300 * ff; if (ff > 0.005) { band(c, (q) => top + 5 * on * sin(TAU * (q / 90 - t * 7)), LG(c, X - 90, 0, X + 90, 0, '#ffffff', '#f4f8fb', '#dfe8f0'), y, 6, X - 100, X + 100); N(9, (i) => { const v = fr(i / 9 + t * 5); C(c, X + 30 * sin(i * 2.3) + (i - 4) * 12, top + 6 - 10 * v, 9 * sin(PI * v) * on, '#ffffff', al('#b8cbdb', 0.7), 2.5); }); } }); c.beginPath(); P0(c); pt(c, null, '#a8c9e6', 6); R(c, X - 76, y - 220, 18, 180, al('#ffffff', 0.85), 9); R(c, X - 50, y - 362, 100, 20, '#a8c9e6', 9); c.globalAlpha = 1; };
  // tiub susu
  if (on > 0.01) { const top = y - 9 - 300 * f, x0 = 1340; R(c, x0 - 13 * on, 440, 26 * on, top - 440, LG(c, x0 - 13, 0, x0 + 13, 0, '#ffffff', '#ffffff', '#d9e4ee'), 10); N(7, (i) => { const v = fr(i / 7 + t * 12); E(c, x0 + 3, 440 + v * (top - 440), 6, 20, al('#c9d8e6', 0.6 * on)); }); }
  R(c, 1320, 430, 40, 30, '#8fc4ee', 8); if (out < 1) bot(x, f, 1); const nb = ss(0.9, 1, u); if (nb > 0 || u < 0.001) bot(lp(1700 + 0, 1340, nb), 0, nb); 
  // pelitup tetingkap & bar kemajuan
  inset(c, 1420, 160, 190, 24, 12, '#dfeaf4'); R(c, 1426, 166, max(12, 178 * f * (1 - ss(0.8, 0.95, u))), 12, '#ff9ab8', 6); N(3, (i) => { const g = i === floor(fr(t * 3) * 3) ? 1 : 0.25; soft(c, 1424 + i * 64, 214, 48, 48, 24, '#f6fafe', 0.35); C(c, 1448 + i * 64, 238, 11, al('#ff9ab8', g)); });
  // titisan hati di skrin
  const hb = 1 + 0.07 * wave(t, 4); at(c, 1240, 236, 0, hb, () => { c.beginPath(); c.moveTo(0, -56); c.bezierCurveTo(40, -6, 44, 20, 0, 44); c.bezierCurveTo(-44, 20, -40, -6, 0, -56); pt(c, '#ffffff'); C(c, 14, 12, 7, '#cfe6f8'); });
  // gelembung lembut di kiri
  N(7, (i) => { const d = rn(1, i + 6)[0], v = fr(d.a + t), X = 120 + d.b * 560, Y = 1120 - v * 1240, q = 24 + d.c * 46; c.globalAlpha = sin(PI * v); soft(c, X - q, Y - q, q * 2, q * 2, q, i % 3 ? '#f2f8fd' : '#ffe3ec', 0.4); c.globalAlpha = 1; });
};
export const G0886MilkDispenser = () => <Scene bg={BG} d={DRAW} />;
