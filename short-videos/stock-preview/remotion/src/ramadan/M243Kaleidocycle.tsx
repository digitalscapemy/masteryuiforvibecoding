import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {cross, css, Ctx, Cv, dot, Grain, mixc, norm, P2, P3, poly, rgb, rotX, rotZ, sub} from './M201CompassConstruct';

/** Kaleidosiklus: gelang lapan tetrahedron kertas berengsel, terpusing dalam ke luar satu pusingan penuh. */
const N = 8, TH = TAU / N, c0 = Math.cos(TH), s0 = Math.sin(TH), HF = 0.62, CX = 1245, CY = 560, S = 262;
const COL = ['#f6c12f', '#159a93', '#fbf1da', '#ef6a3a'].map(rgb), KEY = norm([-0.45, -0.6, 0.72]);
const ring = (al: number): [P3, P3][] => { // hujung engsel i
  const ca = Math.cos(al), sa = Math.sin(al), den = c0 * c0 * ca * ca + sa * sa, r1 = c0 / den, z1 = (ca * sa * s0 * s0) / den, D = Math.hypot(r1 * c0 - 1, r1 * s0, z1), k = 1 / D, bl = Math.hypot(sa, c0 * ca), cb = sa / bl, sb = (-c0 * ca) / bl;
  return Array.from({length: N}, (_, i) => { const o = i & 1, R = (o ? r1 : 1) * k, z = ((o ? z1 : 0) - z1 / 2) * k, dr = (o ? cb : ca) * HF, dz = (o ? sb : sa) * HF, p = (q: number): P3 => rotZ([R + dr * q, 0, z + dz * q], i * TH); return [p(1), p(-1)]; });
};
const VIEW = (p: P3): P3 => rotX(p, 0.62), pr = (p: P3): P2 => { const k = 7.5 / (7.5 - p[2]); return [CX + p[0] * S * k, CY + p[1] * S * k]; };
const draw = (g: Ctx, t: number) => {
  const H = ring(t * TAU + 0.5).map((e) => e.map(VIEW) as [P3, P3]), F: {p: [P3, P3, P3]; k: number; z: number; n: P3}[] = [];
  for (let i = 0; i < N; i++) {
    const [a, b] = H[i], [c, d] = H[(i + 1) % N], ct: P3 = [0, 1, 2].map((q) => (a[q] + b[q] + c[q] + d[q]) / 4) as P3, fs: [P3, P3, P3, number][] = i & 1 ? [[c, d, a, 0], [c, d, b, 1], [a, b, c, 2], [a, b, d, 3]] : [[a, b, c, 2], [a, b, d, 3], [c, d, a, 0], [c, d, b, 1]];
    for (const [p, q, r, k] of fs) { let n = norm(cross(sub(q, p), sub(r, p))); if (dot(n, sub(p, ct)) < 0) n = [-n[0], -n[1], -n[2]]; if (n[2] - 0.0 <= 0.02) continue; F.push({p: [p, q, r], k, n, z: (p[2] + q[2] + r[2]) / 3}); }
  }
  F.sort((x, y) => x.z - y.z);
  for (const f of F) {
    const P = f.p.map(pr), l = Math.max(0, dot(f.n, KEY)), c = COL[f.k], col = l > 0.6 ? mixc(c, [255, 255, 250], (l - 0.6) * 0.7) : mixc(c, [50, 26, 60], (0.6 - l) * 0.85), m: P2 = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], gr = g.createLinearGradient(...P[2], (P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2); gr.addColorStop(0, css(mixc(col, [255, 255, 255], 0.1))); gr.addColorStop(1, css(mixc(col, [40, 20, 50], 0.1)));
    g.lineJoin = 'round'; poly(g, P, gr, css(mixc(col, [40, 20, 40], 0.35)), 2);
    const sc = (k: number) => P.map(([x, y]) => [m[0] + (x - m[0]) * k, m[1] + (y - m[1]) * k] as P2), alt = f.k === 2 ? rgb('#159a93') : rgb('#fbf1da'), ac = css(mixc(alt, [50, 26, 60], Math.max(0, 0.6 - l) * 0.8), 0.92);
    poly(g, sc(0.8), undefined, ac, 3.4);
    // bintang enam-cuping afin di pusat muka segi tiga
    const st: P2[] = Array.from({length: 24}, (_, i) => { const a = (i * TAU) / 24, r = i % 2 ? 0.2 : 0.3, u = 1 / 3 + r * Math.cos(a) * 0.66, v = 1 / 3 + r * Math.cos(a - TAU / 3) * 0.66, w = 1 - u - v; return [P[0][0] * u + P[1][0] * v + P[2][0] * w, P[0][1] * u + P[1][1] * v + P[2][1] * w]; });
    poly(g, st, ac); poly(g, st.map(([x, y]) => [m[0] + (x - m[0]) * 0.5, m[1] + (y - m[1]) * 0.5] as P2), css(col));
  }
};
const shadow = (g: Ctx, t: number) => { const H = ring(t * TAU + 0.5).map((e) => e.map(VIEW) as [P3, P3]); g.fillStyle = '#6b3a1e'; for (let i = 0; i < N; i++) { const q = [...H[i], ...H[(i + 1) % N]].map((p) => { const s = pr([p[0], p[1], 0]); return [s[0] + 70, s[1] * 0.9 + 150] as P2; }); for (const [a, b, c] of [[0, 1, 2], [0, 1, 3], [2, 3, 0], [2, 3, 1]]) poly(g, [q[a], q[b], q[c]], '#6b3a1e'); } };
export const M243Kaleidocycle: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 62% 40%, #ffd9bd 0%, #f7b48e 52%, #dd8360 100%)'}}><Cv draw={shadow} res={0.1} style={{opacity: 0.42}} /><Cv draw={draw} /><Grain o={0.13} size={1.2} seed={5} /></AbsoluteFill>
);
