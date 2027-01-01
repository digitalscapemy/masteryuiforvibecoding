// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, max, floor, sqrt, fr, cl, lp, mix, al, pal, LG, RG, P, M, C, E, R, L, at, clip, leaf, N, Sp, put, rn, hill, band, fill, puff} from './G0801CaneRollers';

/* cat digital subur: tasik kawah dan pagar hydrangea biru */
const CX = 1180, CY = 520;
const hfn = (x) => 690 + 46 * hill(x, 3.3);
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 420, '#6fb4e6', '#c4e4f4', '#f7f6e6')); R(c, 0, 230, W, 60, LG(c, 0, 230, 0, 290, '#4f9fd0', '#8fcbe6')); const rm = N(60, (i) => { const a = (i / 59) * PI + PI; return [CX + cos(a) * 900, CY - 40 + sin(a) * (230 + 16 * sin(i * 1.1) + 9 * sin(i * 2.7))]; }); P(c, [...rm, [W + 400, H], [0, H]], LG(c, 0, 260, 0, 760, '#8fc47a', '#4f9a54', '#2f7a44')); const r = mulberry32(5); clip(c, (c) => { rm.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.lineTo(W + 400, H); c.lineTo(0, H); }, () => { N(420, () => { const a = PI + r() * PI, q = 0.5 + r() * 0.5, x = CX + cos(a) * 900 * q, y = CY - 40 + sin(a) * 240 * q; L(c, x, y, x - cos(a) * 40, y + 30 + r() * 40, al(['#1f5f34', '#b4dc8a', '#3f8a4a'][floor(r() * 3)], 0.28), 6 + r() * 12); }); N(160, () => { const a = PI + r() * PI, q = 0.56 + r() * 0.3, x = CX + cos(a) * 900 * q, y = CY - 20 + sin(a) * 240 * q; C(c, x, y, 10 + r() * 16, pal(['#1f5a38', '#2f7a48', '#4f9a58'], r())); }); }); };
const hyd = N(4, (k) => Sp(130, 120, (c) => { const r = mulberry32(k + 2), K = [['#5f7ff0', '#a8bcff'], ['#7f6fe6', '#c4b8ff'], ['#4f9ff2', '#b0dcff'], ['#8f8af4', '#dcd8ff']][k]; E(c, 4, 10, 50, 42, al('#123a2c', 0.4)); N(5, (i) => leaf(c, 0, 10, i * 1.3, 58, 17, '#2f8a44', '#8fd07a')); N(46, () => { const a = r() * TAU, q = sqrt(r()) * 38, x = cos(a) * q, y = sin(a) * q * 0.88 - 3, z = 6; N(4, (i) => C(c, x + cos(i * 1.571 + a) * z * 0.8, y + sin(i * 1.571 + a) * z * 0.8, z * 0.72, mix(K[0], K[1], cl(0.5 - y / 70 + r() * 0.3)))); C(c, x, y, 1.9, '#ffffff'); }); }));
const DRAW = (c, t) => {
  N(3, (i) => { const x = fr(t + i / 3) * (W + 800) - 400; puff(c, x, 110 + (i % 2) * 54, 1, '#ffffff', '#dfeef6'); });
  // dua tasik: warna bertukar
  const k = 0.5 + 0.5 * sin(TAU * t); [[CX - 190, 520, 330, 78, k], [CX + 330, 540, 230, 56, 1 - k]].forEach(([x, y, rx, ry, q], j) => { const e = (z) => N(40, (i) => { const a = (i / 40) * TAU; return [x + cos(a) * rx * z * (1 + 0.06 * sin(a * 3 + j)), y + sin(a) * ry * z * (1 + 0.08 * cos(a * 2 + j))]; }); M(c, e(1.05), '#bfe0a0'); M(c, e(1), LG(c, 0, y - ry, 0, y + ry, mix('#8fe0dc', '#8fd0a0', q), mix('#1f8fb4', '#2f9a6a', q), mix('#0f5f9a', '#1f7a54', q))); clip(c, (c) => e(1).forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))), () => N(26, (i) => { const r = rn(1, i + j * 30)[0], u = fr(r.a + t), X = x + (r.b - 0.5) * rx * 2, Y = y + (r.c - 0.5) * ry * 1.9; L(c, X + u * 30, Y, X + u * 30 + 40, Y, al('#ffffff', 0.5 * sin(PI * u)), 2.6); })); });
  // padang bersekat pagar
  band(c, hfn, LG(c, 0, 680, 0, H, '#a8dc6a', '#6fbf4a', '#3f9a3c'), H); const ln = []; [[-40, 700, 560, 1090], [420, 690, 1000, 1120], [900, 720, 1330, 1120], [1300, 690, 1620, 1120], [1640, 680, 1990, 960]].forEach(([a, b, d, e]) => { const n = 17; N(n, (i) => { const u = i / (n - 1), v = u ** 1.3; ln.push([lp(a, d, v) + 30 * sin(u * 5 + a), max(hfn(lp(a, d, v)) + 4, lp(b, e, v)), lp(0.3, 1.3, v)]); }); }); [[780, 0.52], [900, 0.86]].forEach(([y, s], j) => N(ceil(W / (50 * s)), (i) => { const x = i * 50 * s; ln.push([x, y + 24 * sin(x / 230 + j * 2), s]); }));
  // lembu
  [[250, 850, 0.5, 1], [700, 842, 0.5, -1], [1140, 860, 0.55, 1], [1530, 850, 0.5, -1], [840, 1010, 0.9, 1], [330, 1030, 0.95, -1]].forEach(([x, y, s, d], i) => at(c, x, y, 0, [d * s, s], () => { const q = 0.5 + 0.5 * wave(t, 1, i * 0.23); E(c, 4, 4, 84, 10, al('#1f5a2c', 0.35)); [[-50], [-34], [36], [50]].forEach(([a]) => R(c, a, -40, 12, 44, '#f2efe6')); M(c, [[-68, -82], [0, -92], [60, -86], [68, -50], [14, -34], [-60, -38]], '#ffffff'); M(c, [[-44, -84], [-14, -90], [0, -60], [-30, -48]], '#22252a'); M(c, [[24, -86], [54, -84], [50, -56], [32, -54]], '#22252a'); at(c, 62, -76, 0.15 + q * 0.95, 1, () => { M(c, [[-10, 10], [0, -18], [30, -20], [50, 2], [40, 12]], '#22252a'); M(c, [[30, -12], [50, 2], [40, 12], [26, 6]], '#f2c4b8'); }); L(c, -68, -78, -78, -36 + 6 * wave(t, 3, i * 0.2), '#e6e2d6', 6); }));
  N(2, (i) => { const x = fr(t + i / 2) * (W + 1200) - 600; c.save(); c.translate(x, 880); c.scale(1, 0.4); C(c, 0, 0, 460, RG(c, 0, 0, 460, al('#0f3a24', 0.34), al('#0f3a24', 0))); c.restore(); });
  ln.sort((a, b) => a[1] - b[1]).forEach(([x, y, s], i) => put(c, hyd[i % 4], x, y - 20 * s, 0.07 * wave(t, 2, i * 0.07), s)); 
  // pagar besar hadapan
  N(22, (i) => put(c, hyd[(i * 3) % 4], i * 92, 1066 + (i % 2) * 20, 0.06 * wave(t, 2, i * 0.09), 1.7));
};
const ceil = Math.ceil;
export const G0949AzoresHedges = () => <Scene bg={BG} d={DRAW} />;
