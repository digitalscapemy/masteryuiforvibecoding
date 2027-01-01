// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, abs, pow, sh, LG, P, L, at, grain, N, fill} from './G0801CaneRollers';

/* kobis dan lobak daripada gulungan kertas quilling */
const ceil_ = Math.ceil;
const coil = (c, x, y, r, k, n, rot, f = () => 1, w = 5) => { const m = 34 * ceil_(n), p = []; for (let i = 0; i <= m; i++) { const u = i / m, a = u * n * TAU, q = r * (0.1 + 0.9 * u), A = a - n * TAU; p.push([q * f(A) * cos(A), q * f(A) * sin(A)]); } p.push(...N(26, (i) => { const A = ((i + 1) / 26) * TAU; return [r * f(A) * cos(A), r * f(A) * sin(A)]; })); at(c, x, y, rot, 1, () => { c.save(); c.translate(5 * cos(-rot + 0.9), 5 * sin(-rot + 0.9)); P(c, p, null, 'rgba(60,60,50,0.24)', w + 2, true); c.restore(); P(c, p, null, sh(k, -0.28), w, true); c.save(); c.translate(-1.2 * cos(-rot + 0.9), -1.4 * sin(-rot + 0.9)); P(c, p, null, k, w * 0.66, true); c.restore(); }); };

const tearF = (A) => { const v = abs(((A % TAU) + TAU * 2) % TAU - PI) / PI; return 0.62 + 0.95 * pow(v, 7); };
const eyeF = (A) => 0.5 + 0.62 * pow(abs(cos(A)), 5);
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#fbf7ee', '#eee7d8')); grain(c, 0.16, 4); const r = mulberry32(5); N(60, () => { const x = r() * W, y = r() * H; L(c, x, y, x + 20 * (r() - 0.5), y + 20 * (r() - 0.5), 'rgba(150,130,100,0.16)', 1.4); }); };
const DRAW = (c, t) => {
  const o = (p, a = 0.6) => a * wave(t, 1, p), X = 1210, Y = 470;
  [[11, 322, 78, '#8fd0a4', 0], [11, 236, 78, '#aee0b4', 0.28], [9, 158, 68, '#c9edc2', 0.1]].forEach(([n, d, r, k, b], j) => N(n, (i) => { const a = (i / n) * TAU + b + 0.02 * wave(t, 1, j * 0.2); coil(c, X + d * cos(a), Y + d * 0.98 * sin(a), r, i % 3 === 1 ? sh(k, 0.18) : i % 3 ? k : sh(k, -0.12), 5.2 + o(i / n + j * 0.3, 1.1), a + PI, tearF, 5); }));
  N(6, (i) => { const a = (i / 6) * TAU + 0.3; coil(c, X + 84 * cos(a), Y + 84 * sin(a), 46, '#e2f6cf', 4.4 + o(i / 6), a + PI, tearF, 4.6); }); coil(c, X, Y, 46, '#f3fbdc', 6 + o(0.2, 1.4), TAU * 0.06 * wave(t, 1), undefined, 4.6);
  at(c, 1640, 560, 0.42, 1, () => { N(5, (i) => N(4, (j) => coil(c, (i - 2) * (17 + j * 17), -226 - j * 62 + abs(i - 2) * 14, 34, ['#5fae5f', '#8fce6f', '#4f9a5a'][(i + j) % 3], 3.4 + o((i + j) * 0.12, 0.7), -PI / 2 + (i - 2) * 0.22, eyeF, 4.4))); let y = -150; [4, 4, 3, 3, 2, 2, 1, 1].forEach((n, j) => { const r = [33, 32, 33, 29, 32, 26, 31, 20][j]; N(n, (i) => coil(c, (i - (n - 1) / 2) * r * 2.02, y, r, ['#f28a2c', '#f7a548', '#e8741c'][(i + j) % 3], 4.2 + o(j * 0.1 + i * 0.2, 1.2), i + j + 0.5 * wave(t, 1, j * 0.1), undefined, 4.8)); y += r * 1.86; }); });
  [[820, 160, 30, '#f6c05a'], [900, 860, 36, '#f6a0a0'], [1480, 930, 30, '#f6c05a'], [1830, 130, 34, '#8fd0a4'], [800, 760, 22, '#8fd0a4'], [1520, 110, 22, '#f6a0a0']].forEach(([x, y, r, k], i) => { N(6, (j) => coil(c, x + r * 1.35 * cos(j * PI / 3), y + r * 1.35 * sin(j * PI / 3), r * 0.66, k, 3 + o(i * 0.17 + j * 0.05), j * PI / 3 + PI, tearF, 3.8)); coil(c, x, y, r * 0.5, '#fff3c4', 3, TAU * (i % 2 ? t : -t), undefined, 3.8); });
};
export const G0966QuilledCabbage = () => <Scene bg={BG} d={DRAW} />;
