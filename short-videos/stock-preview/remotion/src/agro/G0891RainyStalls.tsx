// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, mk, PI, sin, floor, fr, lp, mix, sh, al, LG, RG, pt, P, C, E, R, L, at, glow, N, once, rn, fill, vig} from './G0801CaneRollers';

/* pasar malam hujan: mentol berayun dan pantulan basah */
const GY = 690;
const ST = [[-40, 430, '#b8342c'], [430, 400, '#1f7a7c'], [870, 440, '#c9852a'], [1350, 420, '#8a2f4a'], [1800, 400, '#2f6a4a']];
const scene = (c, t) => {
  ST.forEach(([x, w, k], i) => { R(c, x, 300, w, GY - 300, LG(c, 0, 300, 0, GY, '#3a2418', '#8a4f22', '#4a2614')); glow(c, x + w / 2, 400, w * 0.62, '#ffb04a', 0.55 + 0.05 * wave(t, 3, i * 0.3)); N(2, (r) => { R(c, x + 14, 500 + r * 92, w - 28, 14, '#5f3a1c'); const n = floor((w - 50) / 34); N(n, (q) => { const cc = [['#e0452f', '#f0902a'], ['#8fc03a', '#4f9a3a'], ['#f2c12e', '#e07a2a'], ['#8a3f8f', '#d8342a']][(i + r) % 4][q % 2], X = x + 40 + q * 34, Y = 486 + r * 92; C(c, X, Y, 18, RG(c, X - 4, Y - 8, 28, sh(cc, 0.5), cc, sh(cc, -0.5))); if (q % 2) C(c, X - 16, Y - 24, 17, RG(c, X - 20, Y - 32, 26, sh(cc, 0.5), cc, sh(cc, -0.5))); }); }); R(c, x + 8, 640, w - 16, GY - 640, '#2c170c'); N(floor(w / 60), (q) => L(c, x + 30 + q * 60, 642, x + 30 + q * 60, GY, '#4a2a16', 4)); R(c, x, 230, 13, GY - 230, '#1c1410'); R(c, x + w - 13, 230, 13, GY - 230, '#1c1410');
    N(8, (q) => { const a = x - 22 + q * (w + 44) / 8, b = a + (w + 44) / 8, f = 5 * wave(t, 2, q * 0.13 + i * 0.3); P(c, [[lp(a, x + w / 2, 0.14), 214], [lp(b, x + w / 2, 0.14), 214], [b, 322 + f], [a, 322 + f]], LG(c, 0, 214, 0, 322, sh(q % 2 ? '#d9c9a8' : k, -0.45), q % 2 ? '#f2dcae' : sh(k, 0.1))); c.beginPath(); c.arc((a + b) / 2, 322 + f, (b - a) / 2, 0, PI); pt(c, q % 2 ? '#e0c690' : k); }); });
  ST.forEach(([x, w], i) => N(3, (q) => { const X = x + w * (0.22 + q * 0.28), a = 0.12 * wave(t, 2, i * 0.21 + q * 0.13); at(c, X, 318, a, 1, () => { L(c, 0, 0, 0, 54, '#120c0a', 4); R(c, -7, 50, 14, 12, '#2c221c'); C(c, 0, 76, 90, RG(c, 0, 76, 90, al('#ffd98a', 0.75), al('#ffb04a', 0.25), al('#ffb04a', 0))); C(c, 0, 76, 15, '#fff6d8'); }); }));
};
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#071a22', '#0d3038', '#08161c')); N(9, (i) => { const x = i * 230 - 40, h = 150 + ((i * 67) % 100); R(c, x, 0, 210, 300, mix('#0b2630', '#123a44', (i % 3) / 3)); N(3, (a) => N(2, (b) => (i + a * b) % 2 && R(c, x + 30 + a * 58, 50 + b * 90, 34, 52, al('#ffc46a', 0.2)))); }); };
const rf = once(() => mk(W, GY + 10, 1));
const DRAW = (c, t) => {
  scene(c, t); const q = rf(); q.clearRect(0, 0, W, GY + 10); scene(q, t);
  // pantulan: jalur mendatar beralun
  R(c, 0, GY, W, H - GY, '#071418'); for (let y = 0; y < H - GY; y += 3) { const sy = GY - 2 - y * 1.25, o = (3 + y * 0.055) * sin(y * 0.14 - TAU * t * 5) + (2 + y * 0.03) * sin(y * 0.061 + TAU * t * 3); if (sy < 3) break; c.globalAlpha = 0.82 * (1 - y / 520); c.drawImage(q.canvas, 0, sy - 3, W, 3.6, o - 20, GY + y, W + 40, 3.6); } c.globalAlpha = 1; fill2(c, t);
};
const fill2 = (c, t) => { R(c, 0, GY, W, H - GY, LG(c, 0, GY, 0, H, al('#0a262e', 0.25), al('#04101a', 0.62)));
  rn(36, 4).forEach((d) => { const u = fr(d.a + t * (4 + (d.i % 3))), x = d.b * W, y = GY + 24 + d.c * (H - GY - 30), s = 0.5 + d.c; E(c, x, y, u * 52 * s, u * 15 * s, null, al('#ffe2b0', 0.65 * (1 - u)), 2.6); if (u < 0.3) { L(c, x, y, x, y - 26 * s * sin(u * PI / 0.3), al('#e6f4f4', 0.7), 2.5); } });
  c.lineCap = 'butt'; rn(260, 9).forEach((d) => { const u = fr(d.a + t * (9 + (d.i % 4))), l = 40 + d.c * 70, x = d.b * (W + 200) - 40 - u * 120, y = -120 + u * 1260; L(c, x, y, x - l * 0.11, y + l, al('#cfe8ee', 0.16 + d.d * 0.28), 1.6 + d.e * 1.7); }); };
const FG = (c) => { fill(c, LG(c, 0, 0, 0, 260, al('#040d12', 0.6), al('#040d12', 0))); vig(c, 0.4); };
export const G0891RainyStalls = () => <Scene bg={BG} d={DRAW} fg={FG} />;
