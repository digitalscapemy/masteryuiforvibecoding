// @ts-nocheck
import React from 'react';
import {W, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, max, pow, fr, cl, ss, pt, C, L, leaf, grain, N, fill} from './G0801CaneRollers';

/* kebun fraktal: dahan tumbuh, berbuah, luruh dan menyusut */
const BG = (c) => { fill(c, '#faf8f3'); grain(c, 0.1, 3); L(c, 120, 962, W - 120, 962, '#1d2430', 5); const r = mulberry32(3); N(260, () => { const x = 130 + r() * (W - 260); L(c, x, 962, x + (r() - 0.5) * 12, 962 - 6 - r() * 16, '#1d2430', 2); }); N(40, () => { const x = 130 + r() * 1660; L(c, x, 980 + r() * 50, x + 20 + r() * 90, 980 + r() * 50, 'rgba(29,36,48,0.13)', 2); }); };
const TR = [[330, 9, 0.9, 0, 11], [700, 9, 1.06, 0.34, 5], [1100, 9, 0.96, 0.68, 23], [1490, 9, 1.1, 0.2, 8], [1790, 8, 0.7, 0.52, 31]];
const tree = (c, x, n, s, t, seed) => { const g = ss(0, 0.36, t) * (1 - ss(0.8, 1, t)), fr_ = ss(0.34, 0.5, t) * (1 - ss(0.76, 0.84, t)), D = g * (n + 1), F = ss(0.62, 0.76, t), lvl = N(n + 1, () => []), lv = [], fu = []; let id = seed * 1000;
  const go = (X, Y, a, l, d) => { const k = cl(D - d); if (k <= 0) return; id++; const h = fr(sin(id * 12.9898) * 43758.5453), q = a + 0.02 * (d + 1) * wave(t, 3, d * 0.05), X2 = X + cos(q) * l * k, Y2 = Y + sin(q) * l * k; lvl[d].push([X, Y, X2, Y2]); if (d >= n - 1) { lv.push([X2, Y2, q, k, h]); if (h > 0.62 && d === n) fu.push([X2, Y2, h]); } if (d < n) { const sp = 0.42 + 0.16 * h; go(X2, Y2, a - sp, l * (0.7 + 0.1 * h), d + 1); go(X2, Y2, a + sp * (1.3 - 0.5 * h), l * (0.8 - 0.1 * h), d + 1); } };
  go(x, 962, -PI / 2, 160 * s, 0); lvl.forEach((o, d) => { c.beginPath(); o.forEach(([a, b, e, f]) => { c.moveTo(a, b); c.lineTo(e, f); }); pt(c, null, '#1d2430', max(1.3, 17 * s * pow(0.66, d))); });
  lv.forEach(([X, Y, q, k, h], i) => { const f = cl(F * 1.7 - h * 0.7), y = Y + (955 - Y) * f * f, z = (1 - ss(0.94, 1, f)) * k; if (z > 0.02) leaf(c, X + 40 * sin(f * 6 + h * 9) * f, y, q + f * 5 * (h - 0.5), 13 * s * z, 5 * s * z, i % 3 ? '#8fa79a' : '#5f8074'); });
  fu.forEach(([X, Y, h]) => { const r = 9.5 * s * fr_; if (r > 0.3) { C(c, X, Y + r, r, '#ff6b57'); C(c, X - r * 0.3, Y + r * 0.6, r * 0.28, '#ffd0c4'); } }); };
const DRAW = (c, t) => TR.forEach(([x, n, s, p, e]) => tree(c, x, n, s, fr(t + p + 0.04), e));
export const G0976FractalOrchard = () => <Scene bg={BG} d={DRAW} />;
