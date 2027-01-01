// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, PI, sin, cos, min, max, floor, hypot, pow, round, fr, sh, M, C, N, rn, hill, band, fill} from './G0801CaneRollers';

/* langit berpusar tebal di atas gandum dan pokok sipres */
const VX = [[330, 250, 200], [900, 290, 250], [1330, 130, 120], [1760, 210, 150]];
const ink = (c, p, k, w) => M(c, p, null, k, w, true);
const SKY = ['#1d3f9c', '#2b5cc4', '#4f86dc', '#8fb8ea', '#16307a', '#cfe0ee'];
const BG = (c) => { fill(c, '#17348a'); const r = mulberry32(6); N(700, (i) => { const x = r() * W, y = r() * 620; ink(c, [[x - 46, y], [x, y - 8 + r() * 16], [x + 46, y]], SKY[floor(r() * 5)], 9); }); band(c, (x) => 600 + 36 * hill(x, 1.2), '#2f6f7a', H); N(300, () => { const x = r() * W, y = 590 + r() * 90; ink(c, [[x - 40, y + 10], [x, y - 10], [x + 40, y + 6]], ['#2b8a78', '#1f5f74', '#5fae8a', '#2a4f9a'][floor(r() * 4)], 9); }); band(c, (x) => 690 + 16 * hill(x, 3), '#b8862a', H); N(1500, () => { const x = r() * W, y = 690 + r() * 400, l = 30 + (y - 690) * 0.12; ink(c, [[x - l, y + 12], [x, y - 12], [x + l, y + 2]], ['#d9a52e', '#b87f22', '#f0c840', '#8a8a34', '#e07f2a'][floor(r() * 5)], 8); }); };
const FL = rn(1250, 8), CP = rn(230, 3);
const DRAW = (c, t) => {
  for (let j = 0; j < 27; j++) for (let i = -1; i < 23; i++) { const sp = 92, x = (i + fr(t * (1 + (j % 2)) + (j * 0.37) % 1)) * sp, f = (q) => j * 24 - 20 + 40 * sin((q / W) * TAU * 1.5 + j * 0.16) + 16 * sin((q / W) * TAU * 4 - j * 0.3); if (VX.some(([a, b, r]) => hypot(x - a, f(x) - b) < r * 0.98)) continue; ink(c, [[x - 32, f(x - 32)], [x, f(x)], [x + 32, f(x + 32)]], SKY[(i * 0 + j * 7 + j) % 6], 8.5); }
  VX.forEach(([a, b, r], v) => { const d = v % 2 ? -1 : 1, hot = v > 1; C(c, a, b, r * 0.9, hot ? '#f0c840' : '#2450b0'); for (let q = r; q > 5; q -= 13) { const n = max(3, round((q * TAU) / 62)), st = TAU / n, o = d * st * t * (1 + floor((r - q) / 40)) + q * 0.045; for (let i = 0; i < n; i++) { const A = o + i * st, g = (e) => [a + (q - 6 * e) * cos(A + e * st * 0.38), b + (q - 6 * e) * 0.93 * sin(A + e * st * 0.38)], u = q / r, k = hot ? ['#fff3b0', '#f9d84a', '#f0a830', '#cfe0a0', '#8fb8ea'][min(4, floor(u * 5))] : [ '#f6e68a', '#cfe0ee', '#8fb8ea', '#4f86dc', '#2b5cc4'][min(4, floor(u * 5))]; ink(c, [g(-1), g(0), g(1)], (round(q / 13)) % 3 === 0 ? sh(k, -0.18) : k, 8.5); } } });
  FL.slice().sort((a, b) => a.b - b.b).forEach((d) => { const v = pow(d.b, 1.3), x = d.a * (W + 120) - 60, y = 735 + v * 400, l = 42 + v * 66, s = (0.22 + 0.16 * sin(TAU * (t * 2 - x / 700 - v))) * l, k = ['#f4cf45', '#e0a32c', '#fbe58a', '#c8832a', '#9a9a3a', '#f0b838'][d.i % 6]; ink(c, [[x, y], [x + s * 0.25, y - l * 0.5], [x + s, y - l * 0.95], [x + s * 1.7, y - l * 0.82]], k, 4.5 + v * 4); });
  CP.forEach((d) => { const h = d.a, w = 105 * sin(PI * pow(1 - h, 0.62)) * (0.9 - h * 0.3) + 6, x = 1560 + (d.b - 0.5) * 2 * w, y = 1010 - h * 800, a = 9 * sin(TAU * (t - h * 1.4 + d.c * 0.2)); ink(c, [[x - a * 0.4, y + 46], [x + 13 * (d.b - 0.5) + a * 0.5, y + 8], [x - 12 * (d.b - 0.5) + a, y - 34], [x - 26 * (d.b - 0.5) + a * 1.5, y - 62]], ['#173f34', '#0f2c2c', '#2b6a48', '#3f8a4f', '#1c3a5a'][d.i % 5], 9); });
};
export const G0957SwirlWheat = () => <Scene bg={BG} d={DRAW} />;
