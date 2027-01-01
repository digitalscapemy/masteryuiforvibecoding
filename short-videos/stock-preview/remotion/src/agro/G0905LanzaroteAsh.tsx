// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, cos, floor, fr, lp, al, pal, LG, RG, pt, P, M, C, E, at, N, rn, fill, steam, vig} from './G0801CaneRollers';

/* abu hitam: lekuk anggur dengan dinding bulan sabit */
const PT = []; for (let j = 0; j < 9; j++) { const z = j / 8, y = lp(470, 1040, z ** 1.5), s = lp(0.28, 1.3, z ** 1.4), n = ceil(W / (210 * s)) + 2; for (let i = 0; i < n; i++) PT.push({x: (i - 0.5 + (j % 2) * 0.5) * 210 * s * 1.02 + (W - n * 210 * s) / 2, y, s, j, i, r: rn(1, j * 30 + i)[0]}); }
const ceil = Math.ceil;
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 430, '#2b2e3c', '#6a4a4c', '#c9785a', '#f2b27a')); M(c, [[-40, 440], [160, 330], [300, 250], [380, 262], [450, 246], [600, 330], [820, 420], [1000, 440]], '#4a2f30'); M(c, [[300, 250], [380, 262], [450, 246], [480, 300], [400, 360], [330, 330]], '#6b3c34'); M(c, [[900, 440], [1180, 350], [1330, 300], [1440, 306], [1620, 370], [1980, 440]], '#3a2a30'); M(c, [[1330, 300], [1440, 306], [1480, 350], [1400, 400]], '#5a3634'); fill2(c); };
const fill2 = (c) => { P(c, [[0, 420], [W, 420], [W, H], [0, H]], LG(c, 0, 420, 0, H, '#3a3236', '#1f1c20', '#121013')); const r = mulberry32(3); N(9000, () => { const y = 425 + (r() ** 0.7) * 655, x = r() * W, s = (y - 400) / 680; C(c, x, y, 0.6 + r() * 2.3 * s, al(r() > 0.5 ? '#5a4f52' : '#000000', 0.5)); }); PT.forEach((p) => at(c, p.x, p.y, 0, p.s, () => { E(c, 0, 0, 96, 40, '#0c0a0d'); E(c, 0, 7, 84, 30, '#1c181c'); N(5, (k) => E(c, 0, 4, 88 - k * 11, 36 - k * 4.6, null, al('#3a3338', 0.7), 2.5)); N(15, (k) => { const a = PI * 1.02 + (k / 14) * PI * 0.98, q = rn(1, k + p.i * 20)[0]; const x = cos(a) * 99, y = sin(a) * 42; M(c, N(7, (m) => [x + cos(m * 0.9) * (12 + q.a * 4), y - 8 + sin(m * 0.9) * (10 + q.b * 4)]), pal(['#3c3437', '#5f5356', '#7a6a66'], q.c)); E(c, x - 3, y - 13, 6, 3, al('#a8938a', 0.5)); }); })); };
const DRAW = (c, t) => {
  const sun = sin(TAU * t); // arah bayang berayun
  PT.forEach((p) => at(c, p.x, p.y, 0, p.s, () => { const sx = 34 * sun; E(c, sx * 1.1, 10, 52, 17, al('#000000', 0.6)); c.beginPath(); c.ellipse(sx * 0.5, 2, 84, 33, 0, PI + 0.2 + sun * 0.5, TAU - 0.2 + sun * 0.5); pt(c, null, al('#000000', 0.5), 15); N(3, (k) => P(c, [[0, 12], [(k - 1) * 20, -2], [(k - 1) * 34, -10 + (k % 2) * -8]], null, '#5d4030', 5, true)); N(13, (k) => { const q = rn(1, k + p.i * 13 + p.j * 50)[0], a = (k / 13) * TAU, x = cos(a) * (18 + q.a * 28), y = -10 + sin(a) * (9 + q.b * 10), w = 3 * wave(t, 3, q.c); M(c, [[x - 15, y + w], [x - 9, y - 12 + w], [x, y - 8 + w], [x + 9, y - 13 + w], [x + 16, y + w], [x + 6, y + 9 + w], [x - 6, y + 9 + w]], pal(['#5f9a1e', '#8fd02a', '#c6f05a'], 0.5 + 0.35 * (q.d * 2 - 1) + 0.25 * sun * cos(a))); }); if (p.j > 4) N(5, (k) => C(c, -8 + (k % 3) * 8, 2 + floor(k / 3) * 7, 4.5, '#d9e88a')); }));
  N(4, (i) => { const x = fr(t + i / 4) * (W + 1000) - 500, y = 120 + i * 60; c.save(); c.translate(x, y); c.scale(1, 0.14); C(c, 0, 0, 420, RG(c, 0, 0, 420, al('#ffd2a8', 0.5), al('#ffd2a8', 0))); c.restore(); });
  steam(c, 410, 262, t, 8, 190, 60, '#d9b0a0', 0.3, 1, 2);
};
const FG = (c) => vig(c, 0.4);
export const G0905LanzaroteAsh = () => <Scene bg={BG} d={DRAW} fg={FG} />;
