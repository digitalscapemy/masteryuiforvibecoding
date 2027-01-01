// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, wave, mulberry32} from '../lib';
import {Scene, mk, PI, sin, cos, floor, sqrt, fr, lp, mix, al, LG, RG, pt, P, M, C, R, L, at, glow, N, once, rn, hill, band, fill, vig} from './G0801CaneRollers';

/* malam gurun: ladang anggur dan kubah balai cerap bawah Bima Sakti */
const PX2 = 700, PY2 = 430, ST = rn(1500, 4), MW = rn(1500, 9);
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#050a24', '#10204f', '#2c4a8a', '#5f6ab0')); };
const MT = [[-20, 760], [160, 610], [330, 660], [520, 520], [700, 640], [860, 600], [1040, 700], [1190, 560], [1400, 440], [1600, 560], [1760, 500], [1940, 610], [1940, 900], [-20, 900]];
const sky = once(() => { const c = mk(2600, 2600, 1.5); c.translate(1300, 1300); const r = mulberry32(3); N(620, () => { const u = (r() - 0.5) * 2600, v = (r() + r() + r() - 1.5) * 300, q = 50 + r() * 120; const x = u * 0.8 - v * 0.6 + 120, y = u * 0.6 + v * 0.8 - 130; C(c, x, y, q, RG(c, x, y, q, al(['#8f8ae8', '#b48ae0', '#6fa8f0', '#f0b8d0'][floor(r() * 4)], 0.055), al('#6f8ae0', 0))); }); N(160, () => { const u = (r() - 0.5) * 2400, v = (r() - 0.5) * 130, q = 24 + r() * 60; const x = u * 0.8 - v * 0.6 + 120, y = u * 0.6 + v * 0.8 - 130; C(c, x, y, q, RG(c, x, y, q, al('#070c26', 0.16), al('#070c26', 0))); }); MW.forEach((d) => { const u = (d.a - 0.5) * 2600, v = (d.b + d.c - 1) * 260, x = u * 0.8 - v * 0.6 + 120, y = u * 0.6 + v * 0.8 - 130; C(c, x, y, 0.6 + d.d * 1.4, al('#ffffff', 0.35 + d.e * 0.6)); }); ST.forEach((d) => { const a = d.a * TAU, q = sqrt(d.b) * 1290; C(c, cos(a) * q, sin(a) * q, 0.7 + d.c ** 5 * 3.6, al(['#ffffff', '#cfe0ff', '#ffe6c4'][d.i % 3], 0.5 + d.d * 0.5)); }); return c.canvas; });
const DRAW = (c, t) => {
  // dua salinan langit berputar, disilang pudar supaya bersambung
  const A = 0.3; [0, 1].forEach((k) => { const u = fr(t + k / 2), w = sin(PI * u) ** 2; c.save(); c.globalAlpha = w; c.translate(PX2, PY2); c.rotate((u - 0.5) * A + k * 0.0); c.drawImage(sky(), -1300, -1300, 2600, 2600); c.restore(); }); c.globalAlpha = 1;
  ST.slice(0, 40).forEach((d) => { const s = pulse(t, d.e, 0.03), x = d.a * W, y = d.b * 560; if (s > 0.03) { L(c, x - 13 * s, y, x + 13 * s, y, al('#ffffff', s), 2); L(c, x, y - 13 * s, x, y + 13 * s, al('#ffffff', s), 2); } }); const m = fr(t * 2 + 0.2); if (m < 0.1) { const v = m / 0.1; L(c, 1250 + v * 420, 120 + v * 150, 1250 + v * 420 - 130, 120 + v * 150 - 46, al('#ffffff', sin(PI * v)), 4); }
  glow(c, 960, 800, 800, '#8f7ae0', 0.25); P(c, MT, '#1c1f4f'); P(c, [[1190, 560], [1400, 440], [1600, 560], [1760, 500], [1940, 610], [1940, 900], [1480, 900], [1380, 620]], '#151740'); P(c, MT.slice(0, 13), null, al('#8fa8ff', 0.55), 3.5, true); band(c, (x) => 770 - 40 * hill(x, 3), '#101236', H);
  // kubah
  [[1400, 452, 1, 0], [1310, 502, 0.7, 0.4], [1500, 516, 0.6, 0.7]].forEach(([x, y, s, p]) => at(c, x, y, 0, s, () => { R(c, -46, -40, 92, 46, '#c9d2f0'); c.beginPath(); c.arc(0, -40, 50, PI, 0); pt(c, LG(c, -50, 0, 50, 0, '#ffffff', '#8f9ad0', '#4a5496')); const a = 0.7 * sin(TAU * (t + p)), sx = sin(a) * 38; P(c, [[sx - 9, -40], [sx * 0.7 - 7, -84], [sx * 0.7 + 7, -84], [sx + 9, -40]], '#14163c'); const bx = sx * 0.7, bm = LG(c, bx, -80, bx + sin(a) * 700, -700, al('#4fffe0', 0.6), al('#4fffe0', 0)); P(c, [[bx - 3, -80], [bx + 3, -80], [bx + sin(a) * 700 + 26, -720], [bx + sin(a) * 700 - 26, -720]], bm); R(c, -12, -24, 24, 30, '#ffb04a'); }));
  // baris anggur bercahaya teal
  const V = [960, 700]; N(23, (i) => { const xb = (i - 11) * 250, q = (v) => { const y = lp(778, 1110, v ** 1.6), k = (y - V[1]) / 380; return [V[0] + xb * k, y, k]; }; c.beginPath(); N(20, (j) => { const p = q(j / 19); j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); pt(c, null, al('#2fd0c0', 0.3), 4); N(17, (j) => { const p = q((j + 0.5) / 17), s = p[2] * 40, g = 0.5 + 0.5 * sin(TAU * 2 * t - j * 0.7 + i * 0.4); if (p[0] < -60 || p[0] > W + 60) return; M(c, N(7, (k) => [p[0] + cos(k * 0.898) * s * (1 + 0.14 * sin(k * 3 + j)), p[1] - s * 0.7 + sin(k * 0.898) * s * 0.55]), mix('#0f3a5a', '#1f8f8a', g), al('#6ffff0', 0.35 + 0.5 * g), 1 + 1.6 * p[2]); }); });
  at(c, 330, 842, 0, 1, () => { R(c, -70, -60, 140, 66, '#0c0e2c'); P(c, [[-86, -56], [0, -104], [86, -56]], '#1f2458'); N(3, (k) => R(c, -52 + k * 38, -42, 24, 26, mix('#ffb04a', '#ffe0a0', 0.5 + 0.5 * wave(t, 2, k * 0.3)))); glow(c, 0, -30, 130, '#ffb04a', 0.35); });
};
const FG = (c) => vig(c, 0.4, '#03061a');
export const G0941ElquiStars = () => <Scene bg={BG} d={DRAW} fg={FG} />;
