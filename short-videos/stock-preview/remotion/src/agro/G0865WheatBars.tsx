// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, abs, atan2, fr, lp, al, pal, LG, pt, P, M, C, E, R, L, at, clip, leaf, N, Sp, put, rn, fill} from './G0801CaneRollers';

/* carta bar daripada berkas gandum */
const HX = N(7, (i) => 330 + i * 218);
const sheaf = Sp(240, 1000, (c) => { const r = mulberry32(6); for (let i = 0; i < 90; i++) { const q = (r() - 0.5) * 2, x0 = q * 66, x1 = q * 92; c.beginPath(); c.moveTo(x0 * 1.1, 500); c.quadraticCurveTo(x0 * 0.8, 0, x1, -330 + abs(q) * 60); pt(c, null, pal(['#b8741a', '#e0a53a', '#f6cf72', '#c98a24'], r()), 3 + r() * 4); } for (let i = 0; i < 44; i++) { const q = (r() - 0.5) * 2, x = q * 96, y = -340 + abs(q) * 70 + r() * 60, a = q * 0.3; at(c, x, y, a, 1, () => { N(8, (k) => [-1, 1].forEach((s) => leaf(c, 0, 40 - k * 13, -PI / 2 + s * 0.5, 30, 9, pal(['#d9932a', '#f6c95a', '#ffe39a'], r())))); leaf(c, 0, -66, -PI / 2, 34, 8, '#f6cf72'); N(5, (k) => L(c, 0, -50, (k - 2) * 12, -126, al('#f6dc9a', 0.8), 2)); }); } });
const BG = (c) => { fill(c, LG(c, 0, 0, 0, H, '#cfe3ec', '#f6ead2', '#f3d9a8')); const r = mulberry32(2); N(260, () => { const x = r() * W, y = r() * 860; L(c, x, y, x + 60 + r() * 130, y + (r() - 0.5) * 10, al(r() > 0.5 ? '#ffffff' : '#a8c6d2', 0.16), 8 + r() * 18); }); N(5, (i) => L(c, 190, 300 + i * 130, W - 60, 300 + i * 130, al('#7a97a5', 0.25), 4)); R(c, 0, 900, W, 180, LG(c, 0, 900, 0, H, '#a8622c', '#6f3a16')); N(200, () => { const x = r() * W, y = 905 + r() * 170; L(c, x, y, x + 40 + r() * 80, y + (r() - 0.5) * 6, al(r() > 0.5 ? '#c9854a' : '#54290d', 0.35), 3 + r() * 6); }); };
const DRAW = (c, t) => {
  const hv = HX.map((x, i) => 0.3 + 0.085 * i + 0.17 * sin(TAU * (t - i * 0.11)));
  HX.forEach((x, i) => { const h = 760 * hv[i]; E(c, x + 30, 912, 120, 18, al('#3a1c08', 0.45)); clip(c, (c) => c.rect(x - 140, 0, 280, 908), () => { put(c, sheaf, x, 908 - h + 420, 0.012 * wave(t, 2, i * 0.15), 1); }); const yb = lp(908, 908 - h, 0.42); M(c, [[x - 72, yb - 14], [x, yb - 6], [x + 72, yb - 14], [x + 74, yb + 20], [x, yb + 30], [x - 74, yb + 20]], LG(c, x - 74, 0, x + 74, 0, '#8f2c1a', '#d9583a', '#7a2010')); at(c, x + 4, yb + 6, 0, 1, () => { [-1, 1].forEach((s) => { M(c, [[0, 0], [s * 34, -24], [s * 46, 4], [s * 30, 18]], '#d9583a', '#7a2010', 3); P(c, [[0, 4], [s * 14, 60], [s * 30, 54], [s * 8, 2]], '#b83f26'); }); C(c, 0, 2, 10, '#7a2010'); }); });
  // garis arah melengkung
  const pts = HX.map((x, i) => [x, 908 - 760 * hv[i] - 130]); M(c, pts.map(([a, b]) => [a + 4, b + 9]), null, al('#3a1c08', 0.2), 13, true); M(c, pts, null, '#2f6f8f', 13, true); pts.forEach(([x, y]) => { C(c, x, y, 20, '#ffffff', '#2f6f8f', 8); }); const e = pts[6], d = pts[5], a = atan2(e[1] - d[1], e[0] - d[0]); 
  rn(40, 5).forEach((q) => { const u = fr(q.a + t); C(c, fr(q.b + t) * W, 200 + q.c * 700 - 60 * sin(TAU * (u + q.d)), 2 + q.e * 4, al('#fff3c4', 0.8 * sin(PI * u))); });
};
export const G0865WheatBars = () => <Scene bg={BG} d={DRAW} />;
