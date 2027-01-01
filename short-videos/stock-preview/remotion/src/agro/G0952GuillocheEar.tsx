// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, pow, al, RG, pt, R, N, line, fill} from './G0801CaneRollers';

/* tangkai gandum daripada garis guilloche */
const BG = (c) => { fill(c, RG(c, 1300, 500, 1300, '#1b2a5c', '#0d1738', '#070c22')); N(46, (i) => line(c, (x) => i * 26 - 40 + 16 * sin((x / W) * TAU * 3 + i * 0.35) + 9 * sin((x / W) * TAU * 7 - i * 0.2), al('#8fa4e0', 0.085), 1.3)); N(3, (i) => R(c, 34 + i * 9, 34 + i * 9, W - 68 - i * 18, H - 68 - i * 18, null, 0, al('#d8b25a', 0.55), 1.4)); };
const au = ['#f6dd94', '#d9b04c', '#b98a2e', '#fff1c0'];
const ros = (c, x, y, r, q, n, m, t, k, w) => { for (let i = 0; i < n; i++) { c.beginPath(); for (let j = 0; j <= 240; j++) { const a = (j / 240) * TAU, R0 = r + q * sin(m * a + (i / n) * TAU + TAU * t) * (0.7 + 0.3 * cos(3 * a)); j ? c.lineTo(x + R0 * cos(a), y + R0 * sin(a)) : c.moveTo(x + R0, y + 0); } pt(c, null, k, w); } };
const DRAW = (c, t) => {
  ros(c, 1330, 500, 350, 78, 26, 12, t, al('#7f95d8', 0.42), 1.1); ros(c, 1330, 500, 222, 42, 16, 18, -t, al('#d9b04c', 0.3), 1);
  N(2, (e) => N(40, (i) => { const y = 60 + e * 960; return 0; }));
  const ax = (k) => [1330 + 46 * sin(k * 2.2 - 0.6) + 10 * k * wave(t, 1, 0), 1040 - k * 860];
  N(14, (i) => { c.beginPath(); for (let j = 0; j <= 90; j++) { const k = j / 90 * 0.5, p = ax(k); c.lineTo(p[0] + 15 * sin(k * 34 + (i / 14) * TAU + TAU * t), p[1]); } pt(c, null, au[i % 4], 1.6); });
  for (const s of [-1, 1]) N(22, (i) => { const b = ax(s > 0 ? 0.16 : 0.27), f = cos((i / 22) * TAU + TAU * t * s); c.beginPath(); for (let j = 0; j <= 60; j++) { const k = j / 60, X = b[0] + s * (k * 330), Y = b[1] - 190 * sin(k * 2.5) + 60 * k + 42 * f * sin(PI * pow(k, 0.7)) + 7 * k * wave(t, 1, 0.2); c.lineTo(X, Y); } pt(c, null, al(au[i % 4], 0.9), 1.5); });
  for (let j = 0; j < 13; j++) { const k = 0.47 + j * 0.0405, p = ax(k), sc = 1 - abs(j - 4.5) * 0.045; for (const s of j === 12 ? [0] : [-1, 1]) { const a = -PI / 2 + s * 0.62, l = 150 * sc, w = 40 * sc, X = p[0] + s * 8, Y = p[1] + (s > 0 ? 16 : 0), ca = cos(a), sa = sin(a); c.beginPath(); for (let m = 0; m <= 20; m++) { const q = m / 20, v = w * pow(sin(PI * pow(q, 0.8)), 0.9); c.lineTo(X + ca * l * q - sa * v, Y + sa * l * q + ca * v); } for (let m = 20; m >= 0; m--) { const q = m / 20, v = -w * pow(sin(PI * pow(q, 0.8)), 0.9); c.lineTo(X + ca * l * q - sa * v, Y + sa * l * q + ca * v); } pt(c, '#0d1738', '#f6dd94', 1.8);
      N(13, (i) => { const f = cos((i / 13) * TAU + TAU * t + j * 0.5); c.beginPath(); for (let m = 0; m <= 24; m++) { const q = m / 24, v = w * f * pow(sin(PI * pow(q, 0.8)), 0.9) * (0.85 + 0.15 * cos(q * 9)); c.lineTo(X + ca * l * q - sa * v, Y + sa * l * q + ca * v); } pt(c, null, au[i % 4], 1.25); });
      N(3, (i) => { c.beginPath(); const L0 = 210 * sc + i * 26; for (let m = 0; m <= 12; m++) { const q = m / 12; c.lineTo(X + ca * (l + L0 * q) + s * 34 * q * q + (i - 1) * 9 * q, Y + sa * (l + L0 * q) - 46 * q * q + 5 * q * wave(t, 2, j * 0.07)); } pt(c, null, al('#f6dd94', 0.6), 1.2); }); } }
};
export const G0952GuillocheEar = () => <Scene bg={BG} d={DRAW} />;
