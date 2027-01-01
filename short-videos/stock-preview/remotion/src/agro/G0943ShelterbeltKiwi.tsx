// @ts-nocheck
import React from 'react';
import {W, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, min, fr, lp, sh, al, P, C, E, L, at, iso, box, N, rn, fill, puff} from './G0801CaneRollers';

/* isometrik: blok kiwi berdinding pagar tinggi dekat pantai */
const I = iso(960, 60, 62);
const B = (c, x, y, z, w, d, h, k) => box(c, I, x, y, z, w, d, h, k);
const BL = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) BL.push([i * 3.7 - 3.6, j * 3.7 + 1.2, (i + j * 2) % 4]);
const BG = (c) => { fill(c, '#2fa8d0'); P(c, [I(-5, -0.2), I(12.4, -0.2), I(12.4, 17.4), I(-5, 17.4)], '#f2e0b0'); P(c, [I(-5, 0), I(11.8, 0), I(11.8, 17.2), I(-5, 17.2)], '#8fce5a'); N(18, (i) => { const r = rn(1, i)[0], p = I(-4.5 + r.a * 16, 0.2 + r.b * 16.6); E(c, p[0], p[1], 60, 26, al(r.c > 0.5 ? '#a8dc6a' : '#7ab848', 0.5)); }); };
const DRAW = (c, t) => {
  // laut: ombak ke pantai di kanan
  N(7, (i) => { const u = fr(i / 7 - t * 1), o = 12.5 + u * 5; P(c, N(40, (k) => I(o + 0.18 * sin(k * 0.7 + TAU * t + i), -2 + k * 0.55)), null, al('#ffffff', 0.8 * (1 - u) * min(1, u * 8)), 6 - 3 * u, true); }); N(30, (i) => { const r = rn(1, i + 8)[0], p = I(13.4 + r.a * 6, -4 + r.b * 20), q = 10 * wave(t, 2, r.c); L(c, p[0] + q, p[1], p[0] + 34 + q, p[1] + 2, al('#bfeef8', 0.7), 4); });
  const sa = TAU * t, sl = 1.1 + 0.5 * cos(sa), sd2 = 0.75 * sin(sa); BL.slice().sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(([x, y, k], n) => { const w = 3.1, hh = 1.5; // bayang pagar
    P(c, [I(x - 0.24, y - 0.24), I(x + w + 0.2, y - 0.24), I(x + w + 0.2 + sl, y + sd2), I(x + w + 0.2 + sl, y + w + 0.2 + sd2), I(x + w * 0.4 + sl, y + w + 0.2 + sd2 * 0.4), I(x - 0.24, y + w + 0.2)], al('#2f6a2c', 0.45)); // pagar belakang
    const hg = (a, b, ww, dd) => { B(c, a, b, 0, ww, dd, hh, '#2f7a3c'); const L0 = ww > dd; N(L0 ? 12 : 12, (q) => { const u = (q + 0.5) / 12, p = L0 ? I(a + ww * u, b + dd, hh * 0.5) : I(a + ww, b + dd * u, hh * 0.5); E(c, p[0], p[1] + 14 * ((q % 3) - 1), 7, 15, al(q % 2 ? '#4f9f4f' : '#1f5f30', 0.5)); const tp = L0 ? I(a + ww * u, b + dd / 2, hh) : I(a + ww / 2, b + dd * u, hh); E(c, tp[0], tp[1], 11, 6, al('#8fd06a', 0.55)); }); }; hg(x - 0.24, y - 0.24, w + 0.44, 0.24); hg(x - 0.24, y, 0.24, w);
    // kanopi pergola kiwi: baris
    N(5, (r) => { const yy = y + 0.2 + r * 0.58; N(2, (q) => L(c, ...I(x + 0.4 + q * 2, yy + 0.2, 0), ...I(x + 0.4 + q * 2, yy + 0.2, 0.55), '#7a5a3c', 5)); const col = ['#a8d84a', '#8fc43c', '#c0e462', '#9ad048'][k]; B(c, x + 0.15, yy, 0.5, w - 0.35, 0.4, 0.13, col); N(13, (q) => { const g = 0.05 * wave(t, 2, q * 0.1 + n * 0.13 + r * 0.1), p = I(x + 0.3 + q * 0.21, yy + 0.2 + g, 0.66); E(c, p[0], p[1], 10, 7, sh(col, q % 2 ? 0.2 : -0.14)); if (q % 3 === 0) { const f = I(x + 0.3 + q * 0.21, yy + 0.42, 0.42); E(c, f[0], f[1], 4.5, 6, '#8a5f34'); } }); }); hg(x + w - 0.04, y, 0.24, w); hg(x - 0.24, y + w, w + 0.44, 0.24); });
  // traktor mower di lorong antara blok
  const u = fr(t), X = lp(-5, 12.6, u), Y = 8.43; const s = min(1, u * 14, (1 - u) * 14); if (s > 0.05) { B(c, X - 0.9, Y - 0.02, 0.04, 0.42, 0.36, 0.12, '#f2b632'); B(c, X - 0.45, Y, 0.1, 0.7, 0.3, 0.2, '#e0452f'); B(c, X - 0.4, Y + 0.02, 0.3, 0.32, 0.26, 0.26, '#dff3fb'); B(c, X - 0.44, Y, 0.56, 0.4, 0.3, 0.05, '#e0452f'); [[-0.28, 15], [0.1, 10]].forEach(([a, r]) => { const p = I(X + a, Y + 0.32, r / 62); at(c, p[0], p[1], 0, 1, () => { c.transform(0.87, 0.5, 0, 1, 0, 0); C(c, 0, 0, r, '#23282c'); C(c, 0, 0, r * 0.5, '#f2b632'); }); }); N(6, (i) => { const v = fr(i / 6 + t * 8), p = I(X - 1 - v * 0.5, Y + 0.2, 0.1 + 0.4 * sin(PI * v)); C(c, p[0], p[1], 5 * (1 - v), '#c6f07a'); }); }
  N(3, (i) => { const x = fr(t + i / 3) * (W + 700) - 350; c.globalAlpha = 0.9; puff(c, x, 120 + i * 330, 0.9, '#ffffff', '#e0f2f8'); c.globalAlpha = 1; });
};
export const G0943ShelterbeltKiwi = () => <Scene bg={BG} d={DRAW} />;
