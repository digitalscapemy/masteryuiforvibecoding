// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, PI, sin, cos, hypot, sqrt, round, fr, lp, sh, pal, pt, P, C, N, once, fill} from './G0801CaneRollers';

/* jubin penrose sebagai petak tanaman, warna musim beralun */
const PH = (1 + sqrt(5)) / 2;
const TL = once(() => { const o = [610, 400]; let ts = N(10, (i) => { const a = [cos((2 * i - 1) * PI / 10), sin((2 * i - 1) * PI / 10)], b = [cos((2 * i + 1) * PI / 10), sin((2 * i + 1) * PI / 10)]; return i % 2 ? [0, [0, 0], a, b] : [0, [0, 0], b, a]; }); const m = (A, B) => [A[0] + (B[0] - A[0]) / PH, A[1] + (B[1] - A[1]) / PH];
  for (let n = 0; n < 6; n++) ts = ts.flatMap(([k, A, B, D]) => { if (!k) { const p = m(A, B); return [[0, D, p, B], [1, p, D, A]]; } const q = m(B, A), r = m(B, D); return [[1, r, D, A], [1, q, r, B], [0, r, q, A]]; });
  const s = new Map(), R0 = 2050; ts.forEach(([k, A, B, D]) => { const p = [A, B, [B[0] + D[0] - A[0], B[1] + D[1] - A[1]], D].map((v) => [o[0] + v[0] * R0, o[1] + v[1] * R0]), x = (p[0][0] + p[2][0]) / 2, y = (p[0][1] + p[2][1]) / 2; if (x > -110 && x < W + 110 && y > -110 && y < H + 110) s.set(round(x) + ',' + round(y), {k, p, x, y}); }); return [...s.values()]; });
const CY = ['#5f9e3a', '#9cc64a', '#e6d453', '#efae34', '#c9663a', '#7d3f63', '#5a4a5f', '#3f7a4a'], pc = (k) => pal([...CY, CY[0]], fr(k));
const BG = (c) => fill(c, '#efe2bd');
const DRAW = (c, t) => { TL().forEach(({k, p, x, y}) => { const u = fr(hypot(x - 610, y - 400) / 1500 - t + (k ? 0.1 : 0)), q = 0.9 + 0.045 * sin(TAU * (u * 2)), w = p.map((v) => [lp(x, v[0], q), lp(y, v[1], q)]), f = pc(u); P(c, w, f); const a = k ? 0 : 1, A = w[a], B = w[(a + 1) % 4], D = w[(a + 2) % 4], G = w[(a + 3) % 4], n = k ? 5 : 7; c.beginPath(); for (let i = 1; i < n; i++) { const e = i / n; c.moveTo(lp(A[0], G[0], e), lp(A[1], G[1], e)); c.lineTo(lp(B[0], D[0], e), lp(B[1], D[1], e)); } pt(c, null, sh(f, k ? -0.3 : 0.32), 4); if (!k) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const e = (i + 0.5) / n, h = (j + 0.5) / n, X = lp(lp(A[0], G[0], e), lp(B[0], D[0], e), h), Y = lp(lp(A[1], G[1], e), lp(B[1], D[1], e), h); C(c, X, Y, 2.2 + 2.6 * (0.5 - 0.5 * cos(TAU * u)), sh(f, -0.32)); } P(c, w, null, sh(f, -0.45), 2.4); }); };
export const G0954PenroseAcres = () => <Scene bg={BG} d={DRAW} />;
