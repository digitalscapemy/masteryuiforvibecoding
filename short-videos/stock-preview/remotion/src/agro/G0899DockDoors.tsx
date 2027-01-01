// @ts-nocheck
import React from 'react';
import {W, TAU, wave} from '../lib';
import {Scene, PI, fr, cl, lp, ss, win, al, P, C, E, R, L, at, clip, glow, N, fill} from './G0801CaneRollers';

/* dok pemuatan: pintu gulung naik, palet masuk lori */
const SL = '#5d6b7a', OR = '#ff8a2a', N5 = 5;
const BG = (c) => { fill(c, '#d9e1e8'); R(c, 0, 0, W, 300, '#eef2f5'); N(40, (i) => R(c, i * 48, 0, 3, 300, al('#b4c0cb', 0.5))); R(c, 0, 292, W, 20, OR); R(c, 0, 312, W, 560, '#c3ced8'); N(12, (j) => R(c, 0, 320 + j * 46, W, 2, al('#9fadba', 0.5))); R(c, 0, 860, W, 220, '#8a97a4'); R(c, 0, 860, W, 14, '#6b7886'); N(6, (i) => R(c, i * 340 + 80, 980, 180, 12, '#f2d24a', 4)); };
const veg = (c, x, y, k) => { N(6, (i) => C(c, x - 50 + i * 20, y - 4 - (i % 2) * 8, 15, k)); };
const DRAW = (c, t) => {
  for (let d = 0; d < N5; d++) { const x = 100 + d * 360, w = 280, y0 = 400, h = 440, p = fr(t - [0, 0.4, 0.8, 0.2, 0.6][d] + 0.1), op = win(p, 0.06, 0.2, 0.74, 0.88);
    R(c, x - 34, y0 - 34, w + 68, h + 54, '#333d48', 8); R(c, x, y0, w, h, '#1f262e');
    // dalam lori
    P(c, [[x + 14, y0 + 20], [x + w - 14, y0 + 20], [x + w - 56, y0 + 76], [x + 56, y0 + 76]], '#f2f5f7'); P(c, [[x + 14, y0 + 20], [x + 56, y0 + 76], [x + 56, y0 + 336], [x + 14, y0 + h]], '#c9d3db'); P(c, [[x + w - 14, y0 + 20], [x + w - 56, y0 + 76], [x + w - 56, y0 + 336], [x + w - 14, y0 + h]], '#b4c0cb'); R(c, x + 56, y0 + 76, w - 112, 260, '#dfe6eb'); P(c, [[x + 14, y0 + h], [x + w - 14, y0 + h], [x + w - 56, y0 + 336], [x + 56, y0 + 336]], '#8a6a4a'); R(c, x + w / 2 - 40, y0 + 34, 80, 9, '#fff6c8', 4);
    // palet menggelongsor masuk
    clip(c, (c) => c.rect(x, y0, w, h + 30), () => { N(2, (m) => { const q = cl((p - 0.24 - m * 0.2) / 0.2), e = ss(0, 1, q); if (q <= 0) return; const s = lp(1.25, 0.66, e), X = x + w / 2 + (m ? 34 : -34) * e, Y = lp(y0 + h + 180, y0 + 350 + m * 18, e), k = [['#e0452f', '#8fc03a'], ['#f2a02e', '#e0452f'], ['#8a4a9a', '#f2c12e'], ['#8fc03a', '#f2a02e'], ['#f2c12e', '#8fc03a']][d][m]; at(c, X, Y, 0, s, () => { R(c, -84, -12, 168, 18, '#a8743f', 3); N(3, (j) => { R(c, -76, -66 - j * 54, 152, 50, j % 2 ? '#d9a05c' : '#c98a46', 4); N(2, (b) => L(c, -72, -50 - j * 54 + b * 17, 72, -50 - j * 54 + b * 17, '#8f5f2c', 4)); }); veg(c, 0, -176, k); }); }); });
    // pintu gulung
    const dh = h * (1 - op); if (dh > 4) { clip(c, (c) => c.rect(x, y0, w, dh), () => { N(13, (j) => { const y = y0 + dh - (j + 1) * 36; R(c, x, y, w, 34, j % 2 ? '#8fa0b0' : '#9dadbc'); R(c, x, y + 28, w, 6, al('#3f4c59', 0.35)); }); R(c, x + w / 2 - 34, y0 + dh - 150, 68, 40, '#333d48', 6); R(c, x, y0 + dh - 12, w, 12, '#f2d24a'); N(10, (j) => P(c, [[x + j * 30, y0 + dh], [x + j * 30 + 14, y0 + dh], [x + j * 30 + 26, y0 + dh - 12], [x + j * 30 + 12, y0 + dh - 12]], '#333d48')); }); } R(c, x - 20, y0 - 42, w + 40, 46, OR, 12); R(c, x - 20, y0 - 42, w + 40, 14, '#ffb06a', 7); at(c, x - 2, y0 - 19, op * TAU * 2, 1, () => { C(c, 0, 0, 11, '#333d48'); R(c, -8, -2, 16, 4, '#ffffff'); });
    R(c, x - 32, y0 + h - 40, 26, 96, '#1f262e', 5); R(c, x + w + 6, y0 + h - 40, 26, 96, '#1f262e', 5); P(c, [[x - 4, y0 + h], [x + w + 4, y0 + h], [x + w + 20, y0 + h + 32], [x - 20, y0 + h + 32]], '#f2d24a'); N(9, (j) => P(c, [[x + j * 32, y0 + h], [x + j * 32 + 14, y0 + h], [x + j * 32 + 8, y0 + h + 32], [x + j * 32 - 8, y0 + h + 32]], '#333d48'));
    // lampu
    R(c, x + w / 2 - 44, 318, 88, 36, '#333d48', 18); const gr = op > 0.9; C(c, x + w / 2 - 20, 336, 11, gr ? '#5a2f2c' : '#ff5a4a'); C(c, x + w / 2 + 20, 336, 11, gr ? '#4af08a' : '#254a34'); glow(c, x + w / 2 + (gr ? 20 : -20), 336, 44, gr ? '#4af08a' : '#ff5a4a', 0.45 + 0.2 * wave(t, 6)); }
  // forklif kecil lalu
  const u = fr(t + 0.1), x = lp(-300, W + 300, u), b = 2 * wave(t, 20); at(c, x, 1010 + b, 0, 1, () => { E(c, 10, 44, 170, 12, al('#333d48', 0.35)); R(c, -110, -60, 150, 84, OR, 14); R(c, -110, -60, 150, 22, '#ffb06a', 11); P(c, [[-74, -60], [-60, -150], [26, -150], [36, -60]], null, '#333d48', 11, true); R(c, 46, -170, 14, 200, '#333d48', 4); R(c, 58, 10, 110, 10, '#333d48', 3); R(c, 66, -6, 100, 15, '#a8743f', 3); R(c, 72, -62, 88, 56, '#c98a46', 4); veg(c, 116, -66, '#e0452f'); [-70, 12].forEach((w) => { C(c, w, 24, 27, '#1f262e'); at(c, w, 24, t * TAU * 13, 1, () => N(4, (k) => at(c, 0, 0, k * PI / 2, 1, () => R(c, 4, -3, 12, 6, '#d9e1e8')))); }); C(c, -90, -78, 9 + 3 * wave(t, 9), '#ffd24a'); });
};
export const G0899DockDoors = () => <Scene bg={BG} d={DRAW} />;
