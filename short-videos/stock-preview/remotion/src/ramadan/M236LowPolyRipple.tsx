import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, W, wave} from '../lib';
import {clamp, cross, css, Ctx, Cv, dot, mixc, norm, P2, P3, poly, rgb, sub} from './M201CompassConstruct';

/** Tasik low-poly: riak berbentuk bintang lapan merambat dari pusat, faset bertukar nilam ke oren. */
const NX = 58, NZ = 40, rn = mulberry32(19), J = Array.from({length: (NX + 1) * (NZ + 1)}, () => [(rn() - 0.5) * 0.4, (rn() - 0.5) * 0.4, rn()]);
const L = norm([-0.35, 0.62, -0.7]), C = ['#0a1c4a', '#16408f', '#2f6fd0', '#7f8fe0', '#f59a5b', '#ffd9a0'].map(rgb), HAZE = rgb('#f2a58a');
const ramp = (x: number): P3 => { const s = clamp(x, 0, 0.9999) * 5, i = Math.floor(s); return mixc(C[i], C[i + 1], s - i); };
const dS = (x: number, y: number) => Math.min(Math.max(Math.abs(x), Math.abs(y)), (Math.abs(x) + Math.abs(y)) / Math.SQRT2);
const draw = (g: Ctx, t: number) => {
  const P: P3[] = [], S: P2[] = [];
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
    const q = J[j * (NX + 1) + i], x = (i + q[0] - NX / 2) * 0.62, z = (j + q[1]) * 0.55, a = 0.3, X = x * Math.cos(a) - (z - 8.2) * Math.sin(a), Z = x * Math.sin(a) + (z - 8.2) * Math.cos(a), d = dS(X, Z), r = Math.hypot(X, Z);
    const y = 0.86 * Math.sin(TAU * (d / 4 - t * 2)) * Math.exp(-r / 14) + 0.08 * wave(t, 1, q[2]) + 0.55 * Math.exp(-r * r * 1.4); P.push([x, y, z]); const D = z + 7, k = 1450 / D; S.push([W / 2 + 120 + x * k, 215 + (8.6 - y) * k * 0.62]);
  }
  for (let j = NZ - 1; j >= 0; j--) for (let i = 0; i < NX; i++) {
    const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1;
    for (const [p, q, r] of (i + j) & 1 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]]) {
      const s = [S[p], S[q], S[r]]; if (Math.max(s[0][0], s[1][0], s[2][0]) < -5 || Math.min(s[0][0], s[1][0], s[2][0]) > W + 5) continue; let n = norm(cross(sub(P[q], P[p]), sub(P[r], P[p]))); if (n[1] < 0) n = [-n[0], -n[1], -n[2]];
      const z = (P[p][2] + P[q][2] + P[r][2]) / 3, y = (P[p][1] + P[q][1] + P[r][1]) / 3, l = dot(n, [-L[0], L[1], -L[2]]), v = 0.24 + 0.34 * clamp(l) ** 1.2 + 0.5 * clamp(-n[2] * 1.15) + 0.3 * y + (J[p][2] - 0.5) * 0.1; const f = css(mixc(ramp(v), HAZE, clamp((z - 13) / 11) ** 1.5 * 0.9)); poly(g, s, f, f, 1);
    }
  }
};
export const M236LowPolyRipple: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #1b2c6e 0%, #5a56a4 22%, #c9789a 34%, #f6a884 44%, #ffd0a0 52%)'}}><Cv draw={draw} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(246,168,132,0) 32%, rgba(255,206,160,0.5) 42%, rgba(246,168,132,0) 54%)'}} /></AbsoluteFill>
);
