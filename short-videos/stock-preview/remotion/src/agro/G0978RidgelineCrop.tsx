// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, PI, sin, abs, pow, cl, al, LG, E, glow, line, fill} from './G0801CaneRollers';

/* plot rabung: gelombang gandum sebagai banjaran data */
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#050506', '#0c0a07', '#141008')); glow(c, 960, 620, 900, '#4a3410', 0.35); };
const DRAW = (c, t) => { const n = 34; for (let j = 0; j < n; j++) { const v = j / (n - 1), y0 = 400 + pow(v, 1.35) * 720, am = 36 + 190 * pow(v, 1.1), st = 5, f = (x) => { const X = (x - 960) / (0.62 + 0.55 * v) + 960, e = 0.45 + 0.55 * sin(X / 310 + j * 0.42 + TAU * t) * sin(X / 173 - j * 0.23 - TAU * t), m = pow(abs(sin(X / 47 + j * 1.9 + 0.35 * sin(TAU * t + j * 0.3))), 7), q = 0.06 * sin(X / 7.3 + j) * m; return y0 - am * (0.12 + e * e * 0.36 + e * m * 0.62 + q); }; c.beginPath(); c.moveTo(-10, H + 20); for (let x = -10; x <= W + 10; x += st) c.lineTo(x, f(x)); c.lineTo(W + 10, H + 20); c.closePath(); c.fillStyle = LG(c, 0, y0 - am, 0, y0 + 60, '#171106', '#070604'); c.fill(); line(c, f, LG(c, 0, y0 - am, 0, y0, '#fff8e2', '#f0cf86', al('#9a7428', 0.75)), 1.5 + 2.1 * v, -10, W + 10, st);
  const sc = 0.62 + 0.55 * v; for (let k = -24; k < 48; k++) { const X = (k * PI + PI / 2 - j * 1.9 - 0.35 * sin(TAU * t + j * 0.3)) * 47, x = (X - 960) * sc + 960; if (x < -20 || x > W + 20) continue; const e = 0.45 + 0.55 * sin(X / 310 + j * 0.42 + TAU * t) * sin(X / 173 - j * 0.23 - TAU * t), y = f(x), s = (3 + 7 * v) * cl(e * 1.3); if (s < 1.2) continue; for (let i = 0; i < 4; i++) for (const d of [-1, 1]) E(c, x + d * s * 0.62, y + i * s * 1.5 - s, s * 0.42, s * 0.92, i < 2 ? '#fff4d2' : '#e9c272', null, 0, d * 0.45); } } };
export const G0978RidgelineCrop = () => <Scene bg={BG} d={DRAW} />;
