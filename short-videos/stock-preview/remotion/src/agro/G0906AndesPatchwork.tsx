// @ts-nocheck
import React from 'react';
import {W, H, pulse} from '../lib';
import {Scene, mk, sin, cos, abs, min, floor, fr, sh, al, R, L, once} from './G0801CaneRollers';

/* tenunan Andes: petak kentang di bawah puncak salji */
const PX = 12, CW2 = W / PX, CH2 = H / PX; const KA = ['#c9246a', '#7a9a2a', '#d98a1e', '#8a3a1e', '#4f7a34', '#e6c04a', '#a81f4f', '#5f8f6a'];
const mtn = (x) => 21 + 9 * abs(sin(x / 15 + 0.6)) + 6 * abs(sin(x / 7.3)) + 2.5 * abs(sin(x / 3.1)) - 5 * exp(-(((x - 46) / 14) ** 2)) - 8 * exp(-(((x - 118) / 16) ** 2));
const exp = Math.exp;
const fld = (i, j, t) => { const y = j, m = mtn(i), fl = 52 + 5 * sin(i / 19) + 3 * sin(i / 8 + 1); if (y < m) { const s = 0.5 + 0.5 * sin(j * 0.9); return ['#2f6a9a', '#3f82b0', '#6aa8c8', '#a8d0dc'][min(3, floor(j / 9))]; } if (y < fl) { const d = y - m, edge = 7 + 3 * sin(i * 1.3) + 2 * sin(i * 2.9); if (d < edge) return (i + j) % 2 ? '#ffffff' : d < edge - 3 ? '#f2f6fa' : '#c9dcea'; const lit = sin(i / 7.3) * cos(i / 7.3) > 0; return lit ? ['#8a6f8a', '#9a7f92'][(i + j) % 2] : ['#5f4a6f', '#6a5478'][(i + j) % 2]; } const v = y - fl, d = 1 + v / 26, a = floor((i + 0.7 * v + 400) / (9 + d * 4)), b = floor((v * 1.5 + 3 * sin(i / 14)) / (6 + d * 3)), k = ((a * 7 + b * 13) % 8 + 8) % 8, s = (a + b) % 2 ? (i % 2) : (j % 2); return sh(KA[k], (s ? 0.13 : -0.08) + 0.26 * pulse(t, fr((a * 0.13 + b * 0.21)), 0.09)); };
const TX = once(() => { const c = mk(PX * 2, PX * 2, 2); c.fillStyle = 'rgba(0,0,0,0)'; [[0, 0], [PX, PX]].forEach(([x, y]) => { R(c, x + 0.8, y + 0.8, PX - 1.6, PX - 1.6, null, 3.4, al('#000000', 0.25), 1.6); L(c, x + 2.5, y + 3, x + PX - 2.5, y + 3, al('#ffffff', 0.35), 1.7); L(c, x + 2.5, y + 7.5, x + PX - 2.5, y + 7.5, al('#000000', 0.12), 1.4); }); [[PX, 0], [0, PX]].forEach(([x, y]) => { R(c, x + 0.8, y + 0.8, PX - 1.6, PX - 1.6, null, 3.4, al('#000000', 0.25), 1.6); L(c, x + 3, y + 2.5, x + 3, y + PX - 2.5, al('#ffffff', 0.3), 1.7); L(c, x + 7.5, y + 2.5, x + 7.5, y + PX - 2.5, al('#000000', 0.14), 1.4); }); return c.canvas; });
const CLD = [[0, 30, 0.9], [0.27, 41, 1.2], [0.55, 26, 0.7], [0.78, 47, 1]];
const LL = ['...##......', '...###.....', '...#.......', '...#.......', '..###......', '..########.', '..########.', '..########.', '..#.#..#.#.', '..#.#..#.#.', '..#.#..#.#.'];
const DRAW = (c, t) => {
  for (let j = 0; j < CH2; j++) for (let i = 0; i < CW2; i++) { let k = fld(i, j, t); for (const [p, y, s] of CLD) { const x = fr(p + t) * (CW2 + 70) - 35, d = ((i - x) / (17 * s)) ** 2 + ((j - y) / (3.2 * s)) ** 2 + 0.25 * sin(i * 0.9) * sin(j * 1.3); if (d < 1) k = (i + j) % 2 ? '#fff8ea' : '#ffe6c8'; } c.fillStyle = k; c.fillRect(i * PX, j * PX, PX + 0.5, PX + 0.5); }
  // llama menunduk makan
  const g = floor(fr(t * 2) * 2); [[30, 72, 1], [118, 76, -1], [132, 70, -1]].forEach(([x, y, f], n) => { const dn = (floor(t * 8 + n * 3) % 4) < 2; LL.forEach((r, q) => [...r].forEach((ch, p) => { if (ch !== '#') return; let pp = p, qq = q; if (q < 4 && dn) { pp = p - 1 - (4 - q) * 0.6; qq = q + 5 - q * 0.6; } c.fillStyle = (p + q) % 2 ? '#fff6e6' : '#f0dcc0'; c.fillRect(floor(x + f * pp) * PX, floor(y + qq) * PX, PX + 0.5, PX + 0.5); })); });
  c.fillStyle = c.createPattern(TX(), 'repeat'); c.save(); c.scale(0.5, 0.5); c.fillRect(0, 0, W * 2, H * 2); c.restore();
};
export const G0906AndesPatchwork = () => <Scene d={DRAW} />;
