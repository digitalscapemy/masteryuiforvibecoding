// @ts-nocheck
import React from 'react';
import {TAU} from '../lib';
import {Scene, sin, cos, min, floor, cl, lp, win, sh, al, P, C, E, L, ball, iso, box, N, fill, cyl} from './G0801CaneRollers';

/* isometrik: palet berpusing, filem membalut dari bawah ke atas */
const CO = '#2346c8', ox = 1120, oy = 860, SC = 150;
const BG = (c) => { fill(c, CO); const I = iso(ox, oy, 150); N(15, (i) => { L(c, ...I(-7 + i, -7), ...I(-7 + i, 7), al('#6a8aff', 0.25), 3); L(c, ...I(-7, -7 + i), ...I(7, -7 + i), al('#6a8aff', 0.25), 3); }); E(c, ox + 20, oy + 30, 430, 230, al('#0c1f70', 0.5)); };
const rotI = (a) => (x, y, z) => { const X = x * cos(a) - y * sin(a), Y = x * sin(a) + y * cos(a); return [ox + (X - Y) * SC * 0.866, oy + (X + Y) * SC * 0.5 - z * SC, X + Y]; };
const bx = (c, P0, x, y, z, w, d, h, k, o) => { const v = (a, b, e) => P0(x + a * w, y + b * d, z + e * h), cs = [[0, 0], [1, 0], [1, 1], [0, 1]]; const faces = [[0, 1], [1, 2], [2, 3], [3, 0]].map(([i, j]) => { const A = v(...cs[i], 0), B = v(...cs[j], 0); return {A, B, C: v(...cs[j], 1), D: v(...cs[i], 1), f: (B[0] - A[0])}; }).filter((f) => f.f < 0); faces.forEach((f) => { const sl = (f.B[1] - f.A[1]) / (f.B[0] - f.A[0] || 1e-3); const l = cl(0.5 - sl * 0.9, 0, 1); P(c, [f.A, f.B, f.C, f.D], sh(k, -0.34 + 0.3 * l), o, 2.5); }); P(c, [v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)], sh(k, 0.14), o, 2.5); return faces; };
const DRAW = (c, t) => {
  const a = t * TAU * 2, P0 = rotI(a), h = 3.3 * win(t, 0.05, 0.62, 0.84, 0.97), I = iso(ox, oy, SC);
  // meja putar
  E(c, ox, oy + 26, 300, 174, '#8a93b8'); E(c, ox, oy, 300, 174, '#e9edff'); N(24, (i) => { const q = a + (i / 24) * TAU, x = cos(q) * 276, y = sin(q) * 160; E(c, ox + x, oy + y, 9, 5, CO); });
  bx(c, P0, -1, -1, 0.06, 2, 2, 0.2, '#c98a4c', '#8a5526');
  for (let j = 0; j < 5; j++) { const q = []; for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) q.push([x, y, P0(-0.48 + x * 0.96, -0.48 + y * 0.96, 0)[2]]); q.sort((m, n) => m[2] - n[2]).forEach(([x, y]) => { const X = -0.96 + x * 0.97, Y = -0.96 + y * 0.97, z = 0.27 + j * 0.62; const f = bx(c, P0, X, Y, z, 0.94, 0.94, 0.56, '#ff8a2c', '#b8530c'); f.forEach((g) => { [0.3, 0.7].forEach((e) => P(c, [[lp(g.A[0], g.D[0], e), lp(g.A[1], g.D[1], e)], [lp(g.B[0], g.C[0], e), lp(g.B[1], g.C[1], e)]], null, al('#8a3a06', 0.5), 4, true)); }); if (j === 4) N(9, (m) => { const o = P0(X + 0.16 + (m % 3) * 0.3, Y + 0.16 + floor(m / 3) * 0.3, z + 0.6); ball(c, o[0], o[1], 23, ['#e6352e', '#8fc93c', '#ffcf3a'][(x * 2 + y) % 3], 0.6); }); }); }
  // filem
  if (h > 0.02) { const s = 1.02, cs = [[-s, -s], [s, -s], [s, s], [-s, s]]; [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([i, j]) => { const A = P0(...cs[i], 0.1), B = P0(...cs[j], 0.1); if (B[0] - A[0] >= 0) return; const C2 = P0(...cs[j], 0.1 + h), D = P0(...cs[i], 0.1 + h); P(c, [A, B, C2, D], al('#dff3ff', 0.34)); const m = floor(h / 0.3) + 1; N(m, (k) => { const z0 = 0.1 + k * 0.3; if (z0 > h + 0.1) return; P(c, [P0(...cs[i], z0), P0(...cs[j], min(h + 0.1, z0 + 0.08)), P0(...cs[j], min(h + 0.1, z0 + 0.15)), P0(...cs[i], min(h + 0.1, z0 + 0.07))], al('#ffffff', 0.5)); }); const q = 0.2 + 0.2 * sin(a * 2); P(c, [[lp(A[0], B[0], q), lp(A[1], B[1], q)], [lp(A[0], B[0], q + 0.1), lp(A[1], B[1], q + 0.1)], [lp(D[0], C2[0], q + 0.22), lp(D[1], C2[1], q + 0.22)], [lp(D[0], C2[0], q + 0.12), lp(D[1], C2[1], q + 0.12)]], al('#ffffff', 0.35)); }); }
  // tiang dan gulungan filem di kanan
  const m = I(3.1, 0.2, 0); box(c, I, 2.8, -0.1, 0, 0.9, 0.9, 0.16, '#39417a'); box(c, I, 3.1, 0.15, 0.16, 0.34, 0.34, 4.5, '#5a68c0'); const rz = 0.25 + h, rp = I(2.55, 0.6, rz); let best = null; [[-1.02, -1.02], [1.02, -1.02], [1.02, 1.02], [-1.02, 1.02]].forEach((q) => { const p = P0(...q, 0.1 + h); if (!best || p[0] > best[0]) best = p; }); const on = win(t, 0.05, 0.08, 0.62, 0.66); if (on > 0.02) P(c, [[rp[0], rp[1] - 50], [rp[0], rp[1] + 40], [best[0], best[1] + 34], [best[0], best[1] - 30]], al('#eaf8ff', 0.5 * on), al('#ffffff', 0.9 * on), 3); box(c, I, 2.95, 0.35, rz - 0.1, 0.25, 0.4, 0.3, '#39417a'); cyl(c, rp[0] - 24, rp[1] - 56, 48, 104, '#dff3ff', true, 8); E(c, rp[0], rp[1] - 56, 24, 10, '#ffffff'); E(c, rp[0], rp[1] - 56, 9, 4, '#39417a');
};
export const G0846PalletWrap = () => <Scene bg={BG} d={DRAW} />;
