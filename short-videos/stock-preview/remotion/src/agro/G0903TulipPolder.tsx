// @ts-nocheck
import React from 'react';
import {W, H, wave} from '../lib';
import {Scene, sin, max, fr, lp, sh, al, LG, P, E, R, L, N, rn, fill} from './G0801CaneRollers';

/* tepi tajam: jalur tulip perspektif dan terusan */
const HY = 420, VX = 960, BD = [['#e8287a', '#ff6aa8'], ['#ffce1f', '#ffe67a'], ['#e03222', '#ff6a4a'], null, ['#ffffff', '#f3e6f0'], ['#8a3ac4', '#b878e8'], ['#ff8a1e', '#ffb45c'], ['#e8287a', '#ff6aa8'], null, ['#ffce1f', '#ffe67a'], ['#e03222', '#ff6a4a'], ['#ffffff', '#f3e6f0']];
const X0 = -1560, BW = 260, pr = (x, z) => [VX + (x * 620) / z, HY + 620 / z * 100 * 1];
const BG = (c) => { fill(c, LG(c, 0, 0, 0, HY, '#3fa8e0', '#9fdcf2', '#e6f7f4')); R(c, 0, HY - 16, W, 20, '#3f8f6a'); N(44, (i) => { const r = rn(1, i)[0], x = i * 46; E(c, x, HY - 18, 20 + r.a * 16, 14 + r.b * 20, ['#2f7a5a', '#3f8f6a', '#57a87a'][i % 3]); }); R(c, 0, HY, W, H - HY, '#4f9a4a'); BD.forEach((b, i) => { if (b) return; const a = X0 + i * BW; }); };
const WN = N(13, (k) => k);
const DRAW = (c, t) => {
  N(4, (i) => { const x = fr(t + i / 4) * (W + 800) - 400, y = 90 + (i % 3) * 70; R(c, x - 150, y, 300, 34, '#ffffff', 17); R(c, x - 90, y - 32, 170, 50, '#ffffff', 25); R(c, x - 20, y - 56, 90, 60, '#ffffff', 28); });
  // jalur: baris bunga bergerak ke arah penonton
  const zN = 0.94, zF = 30; BD.forEach((b, i) => { const a = X0 + i * BW, e = a + BW - 26; if (b) { P(c, [pr(a, zF), pr(e, zF), pr(e, zN), pr(a, zN)], sh(b[0], -0.28)); } else { P(c, [pr(a - 26, zF), pr(e + 26, zF), pr(e + 26, zN), pr(a - 26, zN)], '#2f6f5a'); P(c, [pr(a, zF), pr(e, zF), pr(e, zN), pr(a, zN)], LG(c, 0, HY, 0, H, '#c9eef4', '#3f9fd0', '#1f6fa8')); N(26, (k) => { const q = fr(k / 26 - t * 2), z = 1 / lp(1 / zF, 1 / zN, q * q), r = rn(1, k + i * 30)[0], p = pr(lp(a + 20, e - 90, r.a), z), p2 = pr(lp(a + 20, e - 90, r.a) + 70, z); L(c, p[0], p[1], p2[0], p2[1], al('#ffffff', 0.7), max(1, 6 / z)); }); } });
  const rows = 40; for (let k = 0; k < rows; k++) { const q = fr((k + fr(t * 4)) / rows), qq = (k + fr(t * 4)) / rows, inv = lp(1 / zF, 1 / zN, qq ** 1.7), z = 1 / inv; BD.forEach((b, i) => { if (!b) return; const a = X0 + i * BW; const s = 620 / z; if (s < 24) return; const n = 6; for (let m = 0; m < n; m++) { const x = a + 16 + (m + 0.5) * ((BW - 46) / n), p = pr(x + 5 * sin(k * 2.3 + m), z); if (p[0] < -60 || p[0] > W + 60) continue; const w = (11 * s) / 300, sw = w * 0.3 * wave(t, 2, m * 0.13 + i * 0.2); L(c, p[0], p[1] + w * 1.2, p[0] + sw, p[1] - w * 1.2, '#2f7a3a', max(1, w * 0.3)); const X = p[0] + sw, Y = p[1] - w * 2; if (w < 5) { E(c, X, Y, w, w * 1.3, m % 2 ? b[0] : b[1]); } else { P(c, [[X - w, Y + w], [X - w * 1.1, Y - w * 1.3], [X - w * 0.45, Y - w * 0.5], [X, Y - w * 1.6], [X + w * 0.45, Y - w * 0.5], [X + w * 1.1, Y - w * 1.3], [X + w, Y + w], [X, Y + w * 1.5]], b[0]); P(c, [[X - w * 0.45, Y + w * 1.2], [X - w * 0.5, Y - w * 0.4], [X, Y - w * 1.6], [X + w * 0.5, Y - w * 0.4], [X + w * 0.45, Y + w * 1.2]], b[1]); } } }); }
  // tongkang melintas di ufuk
  const x = lp(W + 260, -260, fr(t)); P(c, [[x - 150, HY - 16], [x + 160, HY - 16], [x + 130, HY + 8], [x - 130, HY + 8]], '#1f3a5a'); R(c, x + 60, HY - 50, 60, 36, '#ffffff'); N(5, (i) => R(c, x - 124 + i * 34, HY - 32, 28, 18, ['#e8287a', '#ffce1f', '#e03222', '#ffffff', '#8a3ac4'][i])); L(c, x + 90, HY - 50, x + 90, HY - 90, '#1f3a5a', 5); P(c, [[x + 90, HY - 90], [x + 124, HY - 80 + 4 * wave(t, 8)], [x + 90, HY - 70]], '#ff8a1e');
};
export const G0903TulipPolder = () => <Scene bg={BG} d={DRAW} />;
