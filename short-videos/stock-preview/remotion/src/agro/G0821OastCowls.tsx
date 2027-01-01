// @ts-nocheck
import React from 'react';
import {H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, abs, min, max, fr, al, LG, pt, P, M, C, E, R, L, at, clip, leaf, N, shadow, Sp, put, rn, hill, band, fill, puff} from './G0801CaneRollers';

/* kertas potong: rumah oast dengan kon putih berputar */
const SKY = ['#f6ead2', '#f3d9b5'];
const lay = (c, f, k) => shadow(c, al('#3c2a1e', 0.35), 16, 0, -6, () => band(c, f, k, H + 20, 12));
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#cfe3dc', '#f7ecd4')); shadow(c, al('#3c2a1e', 0.25), 14, 4, 8, () => C(c, 1560, 250, 110, '#fff8e6')); lay(c, (x) => 640 + 60 * hill(x, 1), '#b9cfae'); lay(c, (x) => 740 + 44 * hill(x, 3), '#93b58a'); };
const hopv = Sp(110, 330, (c) => { R(c, -4, -150, 8, 310, '#7a5a3c'); N(22, (i) => { const r = rn(1, i + 2)[0]; leaf(c, (r.a - 0.5) * 30, -140 + i * 13, r.b * TAU, 36, 15, ['#4f8a4a', '#6ba65a', '#3f7540'][i % 3]); }); N(9, (i) => E(c, (i % 2 ? 1 : -1) * (14 + (i % 3) * 7), -110 + i * 26, 9, 13, '#cfe08a')); });
const house = (c, x, y, s) => at(c, x, y, 0, s, () => { shadow(c, al('#3c2a1e', 0.45), 18, 10, 10, () => { R(c, -130, -300, 260, 310, '#b8573c'); }); clip(c, (c) => c.rect(-130, -300, 260, 310), () => N(15, (j) => N(8, (i) => R(c, -144 + i * 37 + (j % 2) * 18, -296 + j * 20, 32, 15, ['#c4634a', '#b04f36', '#cf7355'][(i * 3 + j) % 3], 2)))); R(c, -130, -300, 60, 310, al('#3c2a1e', 0.16)); R(c, 70, -300, 60, 310, al('#fff', 0.1)); R(c, -34, -150, 68, 90, '#fff5e0', 4); R(c, -26, -142, 52, 74, '#3f5a5c'); L(c, 0, -142, 0, -68, '#fff5e0', 6); L(c, -26, -105, 26, -105, '#fff5e0', 6); shadow(c, al('#3c2a1e', 0.4), 14, 6, 10, () => P(c, [[-152, -296], [152, -296], [26, -620], [-26, -620]], '#8a4a3a')); N(13, (j) => { const y0 = -300 - j * 25, w = 150 - j * 9.9; N(9, (i) => { c.beginPath(); c.arc(-w + (i + 0.5) * (w * 2 / 9), y0, w / 9, 0, PI); pt(c, ['#9c5644', '#854436', '#a8604c'][(i + j) % 3]); }); }); });
const cowl = (c, x, y, s, a) => at(c, x, y, 0, s, () => { const d = sin(a), f = cos(a); shadow(c, al('#3c2a1e', 0.4), 12, 6, 8, () => { M(c, [[-30, 0], [30, 0], [34, -40], [20 + d * 22, -104], [d * 34, -128], [-20 + d * 12, -100], [-34, -40]], '#ffffff'); }); if (f > -0.2) E(c, -d * 20, -58, 21 * max(0.15, abs(f)), 36, '#4a5a5e'); P(c, [[d * 30, -124], [d * 150, -140], [d * 150, -118], [d * 30, -106]], '#f3e3c4'); N(1, () => leaf(c, d * 150, -130, d > 0 ? 0 : PI, 34 * abs(d) + 4, 16, '#c4634a')); R(c, -36, -8, 72, 14, '#e6d9be', 4); });
const DRAW = (c, t) => {
  N(3, (i) => { const x = fr(t + i / 3) * 2700 - 400; shadow(c, al('#3c2a1e', 0.2), 12, 4, 8, () => puff(c, x, 150 + i * 90, 1.1 - i * 0.2, '#fffaf0')); });
  const A = (i) => 1.1 * sin(TAU * (t + i * 0.06)) + 0.35 * sin(TAU * (3 * t + i * 0.1)) + 0.9;
  [[420, 800, 0.82], [690, 830, 0.95], [1000, 860, 1.1]].forEach(([x, y, s], i) => { const a = A(i); N(7, (k) => { const u = fr(k / 7 + t * 2 + i * 0.2), q = (16 + 46 * u) * sin(PI * min(1, u * 1.4 + 0.05)) ; if (u < 0.7) shadow(c, al('#3c2a1e', 0.12), 8, 2, 4, () => C(c, x - sin(a) * (20 + 190 * u) * s, y - 690 * s - u * 120, q * s, al('#ffffff', 0.9 * (1 - u / 0.7)))); }); house(c, x, y, s); cowl(c, x, y - 616 * s, s, a); });
  // bangunan gudang penyambung
  at(c, 1290, 860, 0, 1, () => { shadow(c, al('#3c2a1e', 0.45), 18, 8, 8, () => P(c, [[-160, 10], [-160, -220], [330, -220], [330, 10]], '#5d4636')); N(12, (i) => R(c, -160, -216 + i * 19, 490, 3, al('#1d130b', 0.35))); P(c, [[-190, -210], [-130, -380], [300, -380], [360, -210]], '#8a4a3a'); clip(c, (c) => { c.moveTo(-190, -196); c.lineTo(-130, -380); c.lineTo(300, -380); c.lineTo(360, -196); }, () => N(7, (j) => N(24, (i) => { c.beginPath(); c.arc(-190 + (j % 2) * 12 + i * 24.4, -214 - j * 27, 13, 0, PI); pt(c, ['#9c5644', '#854436'][(i + j) % 2]); }))); R(c, 40, -130, 100, 140, '#2f4a46'); N(3, (i) => R(c, -120 + i * 54, -150, 36, 50, '#f5d78a')); });
  lay(c, (x) => 868 + 22 * hill(x, 5), '#6f9a62');
  N(26, (i) => put(c, hopv, 30 + i * 76, 910 + (i % 2) * 16, 0.05 * wave(t, 2, i * 0.07), 0.9)); lay(c, (x) => 1016 + 14 * hill(x, 8), '#4f7a4c'); };
export const G0821OastCowls = () => <Scene bg={BG} d={DRAW} />;
