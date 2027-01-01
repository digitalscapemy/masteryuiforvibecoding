// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, sin, cos, abs, max, floor, sqrt, fr, cl, lp, mix, sh, al, LG, pt, M, C, E, R, at, N, rn, hill, band, fill, puff} from './G0801CaneRollers';

/* medan warna minimal: jalur bunga mengalir seperti reben */
const BD = ['#8a63c9', '#f2f0ea', '#e8384a', '#ff8fb4', '#6fbf4a', '#ffd23c', '#6a47b0', '#ff7a3c', '#f7f4ee', '#3f9a5a', '#c04aa8', '#8fd05a'];
const F = (x, u) => 470 + u * 620 + (70 - 44 * u) * sin(x / 330 + u * 2.6 + 0.5) + 26 * sin(x / 150 + u * 4);
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 620, '#7cc8f0', '#bfe6f7', '#f0faf7')); band(c, (x) => 430 + 30 * hill(x, 3), '#9fc9d4', H, 12); band(c, (x) => 460 + 24 * hill(x, 6), '#7fb49f', H, 12); };
const DRAW = (c, t) => {
  N(4, (i) => { const x = fr(t + i / 4) * (W + 700) - 350; c.globalAlpha = 0.95; puff(c, x, 130 + (i % 2) * 120, 0.9 + (i % 3) * 0.25, '#ffffff', '#e6f4fb'); c.globalAlpha = 1; });
  const n = 12, ph = fr(t * 1); for (let k = -1; k <= n; k++) { const kk = ((k - 0) % n + n) % n, u0 = (k + ph * 0) / n; } // jalur pegun; gelombang warna mengalir di dalamnya
  for (let k = 0; k < n; k++) { const u0 = (k / n) ** 1.35, u1 = ((k + 1) / n) ** 1.35, col = BD[k]; c.beginPath(); for (let x = 0; x <= W; x += 20) x ? c.lineTo(x, F(x, u0)) : c.moveTo(x, F(x, u0)); for (let x = W; x >= 0; x -= 20) c.lineTo(x, F(x, u1) + 2); c.closePath(); pt(c, col); const th = (u1 - u0) * 620, rows = max(2, floor(th / 13)); for (let j = 0; j < rows; j++) { const u = lp(u0, u1, (j + 0.5) / rows), s = 2.2 + u * 6.5, st = 9 + u * 17; for (let x = -((j * 7) % st) ; x < W + st; x += st) { const w = sin(TAU * 2 * t - x / 260 + k * 0.7 + j * 0.3), y = F(x, u) - s * 0.8 * w; c.fillStyle = w > 0.25 ? sh(col, 0.3) : w < -0.45 ? sh(col, -0.18) : sh(col, 0.08); c.beginPath(); c.ellipse(x + w * s * 0.5, y, s, s * 0.72, 0, 0, TAU); c.fill(); } } }
  // pokok tunggal
  const tx = 1290, ty = F(1290, 0.13); E(c, tx + 110, ty + 12, 170, 15, al('#2c1f4a', 0.3)); M(c, [[tx - 17, ty + 10], [tx - 11, ty - 90], [tx - 52, ty - 170], [tx - 40, ty - 176], [tx, ty - 120], [tx + 32, ty - 186], [tx + 44, ty - 180], [tx + 13, ty - 90], [tx + 19, ty + 10]], '#5a3f33'); N(34, (i) => { const r = rn(1, i + 2)[0], a = r.a * TAU, q = sqrt(r.b), x = tx + cos(a) * q * 138 + 5 * wave(t, 2, r.c) * (1 - r.b * 0.3), y = ty - 236 + sin(a) * q * 104; C(c, x, y, 34 + r.d * 22, mix('#2f8a4a', '#7fce5a', cl(0.5 - (x - tx) / 340 - (y - ty + 236) / 260))); });
  N(5, (i) => { const u = fr(t * 2 + i / 5), x = lp(200, 1700, fr(i * 0.37)) + 60 * sin(TAU * (u + i * 0.2)), y = 700 + i * 50 + 40 * cos(TAU * (u * 2)), f = abs(wave(t, 14, i * 0.3)); at(c, x, y, 0.2, 1, () => { E(c, -8, -6, 12 * f + 2, 15, '#ffffff'); E(c, 8, -6, 12 * f + 2, 15, '#ffffff'); R(c, -1.5, -12, 3, 20, '#3a2f4a'); }); });
};
export const G0913BieiPatchwork = () => <Scene bg={BG} d={DRAW} />;
