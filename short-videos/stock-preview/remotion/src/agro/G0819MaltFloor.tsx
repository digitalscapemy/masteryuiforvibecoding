// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, mk, PI, sin, cos, min, max, floor, atan2, fr, lp, al, pal, LG, pt, P, C, E, R, at, N, shadow, once, rn, line, fill} from './G0801CaneRollers';

/* lantai malt: garisan garuk gaya zen, garuk bergerak */
const SP2 = 46, PER = W;
const yy = (x, j) => j * SP2 + 60 * sin((x / PER) * TAU) + 22 * sin((x / PER) * TAU * 2 + 1);
const tex = once(() => { const c = mk(W, SP2 * 8 + 400, 2); const r = mulberry32(4); c.fillStyle = '#c98f3c'; c.fillRect(0, 0, W, 900); return c.canvas; });
const GR2 = once(() => { const c = mk(); const r = mulberry32(9); fill(c, '#d49b45'); for (let i = 0; i < 52000; i++) { const x = r() * W, j = floor(r() * 30) - 3, q = r(), y = yy(x, j) + q * SP2, hi = sin(q * PI), a = 0.06 * cos((x / PER) * TAU) + (r() - 0.5) * 1.3; const k = pal(['#7f4f1a', '#b9782c', '#e6b45c', '#ffe3a0'], hi * 0.72 + r() * 0.28); c.fillStyle = k; at(c, x, y, a, 1, () => { c.beginPath(); c.ellipse(0, 0, 6.4, 2.7, 0, 0, TAU); c.fill(); }); if (r() > 0.93) { c.beginPath(); c.moveTo(x + 5, y); c.quadraticCurveTo(x + 11, y - 2, x + 14, y - 7); pt(c, null, '#f6f0cf', 1.8); } } return c.canvas; });
const BG = (c) => { c.drawImage(GR2(), 0, 0, W, H); N(30, (j) => line(c, (x) => yy(x, j - 3) + 2, al('#4f2d0c', 0.38), 7)); fill(c, LG(c, 0, 0, W, H, al('#fff0c0', 0.3), al('#fff0c0', 0), al('#3a1f08', 0.45))); };
const DRAW = (c, t) => {
  // garuk kayu merentas: di belakangnya bijirin segar berkilau
  const X = lp(-660, W + 1200, t), j0 = 7, n = 7, Yc = (x, k) => yy(x, j0 + k);
  for (let k = 0; k < n; k++) { const g = (x) => Yc(x, k) + SP2 * 0.5; c.beginPath(); for (let x = max(0, X - 900); x <= min(W, X - 20); x += 16) x === max(0, X - 900) ? c.moveTo(x, g(x)) : c.lineTo(x, g(x)); pt(c, null, LG(c, X - 900, 0, X, 0, al('#fff3c4', 0), al('#fff3c4', 0.62)), 20); c.beginPath(); for (let x = max(0, X - 900); x <= min(W, X - 20); x += 16) x === max(0, X - 900) ? c.moveTo(x, g(x) + 22) : c.lineTo(x, g(x) + 22); pt(c, null, LG(c, X - 900, 0, X, 0, al('#3f2208', 0), al('#3f2208', 0.55)), 12); }
  rn(150, 3).forEach((d) => { const u = fr(d.a + t * 9), x = X - 10 + u * 46 - 20, k = floor(d.b * n), y = Yc(x, k) + d.c * SP2 - sin(PI * u) * 26; E(c, x, y, 7, 3, pal(['#b9782c', '#ffe3a0'], d.d), null, 0, d.e * 6); });
  const a = atan2(yy(X + 8, 10) - yy(X - 8, 10), 16), y = Yc(X, n / 2); at(c, X, y, a, 1, () => { shadow(c, al('#2a1404', 0.55), 20, -18, 26, () => { R(c, -17, -176, 36, 352, '#8a5426', 8); R(c, 0, -14, 560, 28, '#a86a34', 14); }); R(c, -17, -176, 36, 352, LG(c, -17, 0, 19, 0, '#c98a4c', '#e6b070', '#8a5426'), 8); R(c, 0, -14, 560, 26, LG(c, 0, -14, 0, 12, '#e6b070', '#b0733a', '#7a4a20'), 13); N(n, (k) => { const q = -SP2 * (n / 2) + (k + 0.5) * SP2; C(c, 2, q, 13, '#5e3513'); C(c, -1, q - 3, 8, '#d99e5c'); }); });
  // jalur cahaya tingkap
  N(3, (i) => { const x = fr(t + i / 3) * 2900 - 500; P(c, [[x, 0], [x + 190, 0], [x - 190, H], [x - 380, H]], al('#fff6d2', 0.12)); });
};
export const G0819MaltFloor = () => <Scene bg={BG} d={DRAW} />;
