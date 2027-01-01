import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, edge, el, fillAll, grain, lg, mod, put, sh, X} from './C0001TissueSquares';

/** Keriting kertas krep: lingkaran dipotong, memanjang seperti spring dengan bayang dalam. */
const C = ['#f4745f', '#ffffff', '#d8344a', '#ffb199', '#f6e3d2'], r = mulberry32(111);
const A = Array.from({length: 26}, (_, i) => ({x: edge(((i * 0.618) % 1) * 0.96 + 0.02, 0.42), y: r(), s: 0.65 + r() * 0.75, c: C[i % 5], a: r() * TAU, p: r(), k: 1 + (i % 2), d: i % 2 ? 1 : -1, n: 2.6 + r() * 1.4}));
const coil = (o: (typeof A)[0], st: number, sp: number, N = 110) => Array.from({length: N + 1}, (_, i) => { const u = i / N, R = 78 * (1 - u * 0.8), a = TAU * (o.n * u) + sp, l = st * 210 * u; return [l * Math.cos(0.5) + R * Math.cos(a), l * Math.sin(0.5) + R * Math.sin(a) * (1 - st * 0.35), 24 * (1 - u * 0.62), u]; });
const strip = (c: X, p: number[][], f: (u: number) => string) => { for (let i = 0; i < p.length - 1; i++) { c.lineWidth = p[i][2]; c.strokeStyle = f(p[i][3]); c.beginPath(); c.moveTo(p[i][0], p[i][1]); c.lineTo(p[i + 1][0], p[i + 1][1]); c.stroke(); } };
export const C0011CrepeCurls: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, W, H, '#ffdccb', '#fbc7b3')); grain(k, 0.07); });
  for (const o of A) {
    const y = mod(o.y + t) * (H + 420) - 210, x = o.x * W + 30 * wave(t, 1, o.p), st = 0.5 + 0.5 * wave(t, 2, o.p), sp = o.d * TAU * o.k * t, p = coil(o, st, sp);
    for (const sd of [1, 0]) { c.save(); c.translate(x + sd * (16 + 20 * st), y + sd * (24 + 26 * st)); c.rotate(o.a); c.scale(o.s, o.s);
      if (sd) { c.globalAlpha = 0.2; c.lineWidth = 20; c.strokeStyle = '#9a3a2a'; c.beginPath(); p.forEach((q) => c.lineTo(q[0], q[1])); c.stroke(); c.globalAlpha = 1; } else { strip(c, p.map((q) => [q[0] + 2, q[1] + 3, q[2] + 2, q[3]]), () => sh(o.c, -0.25)); strip(c, p, (u) => sh(o.c, -0.1 + 0.16 * Math.sin(TAU * o.n * u + sp + 1))); }
      c.restore(); }
  }
  void el;
}} />;
