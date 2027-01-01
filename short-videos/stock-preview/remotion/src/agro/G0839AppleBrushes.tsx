// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, fr, ss, sh, al, LG, RG, P, M, C, E, R, L, at, leaf, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* epal berguling atas berus berputar */
const AP = N(3, (k) => Sp(300, 300, (c) => { M(c, N(40, (i) => { const a = (i / 40) * TAU - PI / 2, d = abs(((i / 40 + 0.5) % 1) - 0.5) * 2; const r = 118 * (1 - 0.13 * exp(-((d) ** 2) / 0.012) - 0.05 * exp(-((1 - d) ** 2) / 0.02)); return [cos(a) * r * 1.03, sin(a) * r]; }), RG(c, -40, -40, 190, ['#ff7a5a', '#ff8a5a', '#ff6a5a'][k], ['#e0263a', '#d8202e', '#e63a2e'][k], '#7d0c22')); N(40, (i) => { const a = (i / 40) * TAU; L(c, cos(a) * 20, -84 + sin(a) * 8, cos(a) * 104, sin(a) * 92, al('#ffc24a', 0.16), 5); }); N(26, (i) => { const r = rn(1, i + 9)[0]; C(c, (r.a - 0.5) * 170, (r.b - 0.3) * 150, 2.5, al('#fff3d0', 0.6)); }); E(c, 0, -98, 26, 11, '#6b1a14'); P(c, [[0, -98], [6, -120], [20, -138]], null, '#6b4423', 11, true); leaf(c, 8, -118, -0.3, 74, 20, '#5fb03c', '#c8f08a'); }));
const exp = Math.exp;
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#e6fbf8', '#aee6e2', '#5cbcc0')); N(8, (i) => { R(c, 60 + i * 250, 0, 110, 380, al('#ffffff', 0.35)); }); R(c, 0, 210, W, 54, LG(c, 0, 210, 0, 264, '#ffffff', '#8cc9cc', '#4f979e')); N(8, (i) => { const x = 150 + i * 230; R(c, x - 20, 260, 40, 36, '#4f979e', 6); P(c, [[x - 30, 292], [x + 30, 292], [x + 18, 318], [x - 18, 318]], '#2c6f78'); }); };
const brush = (c, x, y, r, a, k) => { at(c, x, y, a, 1, () => { for (let i = 0; i < 90; i++) { const q = (i / 90) * TAU; L(c, cos(q) * r * 0.5, sin(q) * r * 0.5, cos(q + 0.05) * r, sin(q + 0.05) * r, i % 3 ? sh(k, 0.3) : sh(k, -0.1), 7); } N(6, (i) => at(c, 0, 0, (i / 6) * TAU, 1, () => R(c, r * 0.3, -6, r * 0.24, 12, '#ffffff', 4))); }); C(c, x, y, r * 0.56, null, '#0f4a54', 8); C(c, x, y, r * 0.2, '#0f4a54'); C(c, x - 4, y - 5, r * 0.08, '#8cc9cc'); };
const DRAW = (c, t) => {
  N(8, (i) => { const x = 150 + i * 230; for (let j = 0; j < 9; j++) { const u = fr(j / 9 + t * 4 + i * 0.13), q = 18 + u * 60; E(c, x + ((j % 3) - 1) * u * 70, 320 + u * 250, q, q * 0.7, al('#ffffff', 0.34 * sin(PI * u))); } });
  // belakang: barisan kabur
  N(16, (i) => brush(c, i * 130 - 20, 660, 68, -t * TAU * 2, '#5cc0bf')); N(13, (i) => { const x = fr(i / 13 + t) * (W + 300) - 150; at(c, x, 560, ((fr(i / 13 + t) * (W + 300)) / 70) * 1, 0.58, () => { put(c, AP[i % 3], 0, 0); }); }); R(c, 0, 690, W, 60, al('#2c8f96', 0.4));
  N(10, (i) => brush(c, i * 222 - 30, 905, 112, -t * TAU * 2, '#1f9aa0'));
  const per = 1776, m = 4; N(6, (i) => { const u = fr(i / 6 + t), x = u * (W + 480) - 240, y = 905 - 190 - 12 * abs(sin((x / 222) * PI)) * 0 - 10 * cos(((x + 30) / 222) * TAU), wax = ss(0.3, 0.75, u); at(c, x, y, (u * (W + 480)) / 118, 1, () => put(c, AP[i % 3], 0, 0)); E(c, x - 42, y - 48, 34 * (0.4 + wax), 20 * (0.4 + wax), al('#ffffff', 0.35 + 0.55 * wax), null, 0, -0.6); if (wax > 0.4) { const q = 26 * (0.5 + 0.5 * wave(t, 4, i * 0.3)) * wax; at(c, x + 70, y - 74, 0.3, 1, () => P(c, [[0, -q], [4, -4], [q, 0], [4, 4], [0, q], [-4, 4], [-q, 0], [-4, -4]], '#ffffff')); } });
  R(c, 0, 1018, W, 70, LG(c, 0, 1018, 0, H, '#ffffff', '#4f979e')); N(24, (i) => C(c, 40 + i * 82, 1050, 8, '#2c6f78'));
};
export const G0839AppleBrushes = () => <Scene bg={BG} d={DRAW} />;
