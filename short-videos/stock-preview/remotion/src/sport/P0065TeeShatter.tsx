import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: tee kayu pecah kepada serpihan berputar, bola bersegi meluncur; serpihan bercantum semula. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hex = (a: number[], k: number) => `rgb(${a.map((v) => Math.round(cl(v * k, 0, 255))).join()})`;
/** Ikosahedron dibahagi sekali: 80 segi tiga. */
const ICO = (() => { const p = (1 + Math.sqrt(5)) / 2, V = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]].map((v) => { const m = Math.hypot(...v); return v.map((q) => q / m); }), F0 = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]], o: number[][][] = [], m = (a: number[], b: number[]) => { const q = a.map((v, i) => v + b[i]), n = Math.hypot(...q); return q.map((v) => v / n); }; for (const [a, b, c] of F0) { const [A0, B0, C0] = [V[a], V[b], V[c]], x = m(A0, B0), y = m(B0, C0), z = m(C0, A0); o.push([A0, x, z], [x, B0, y], [z, y, C0], [x, y, z]); } return o; })();
const SH = (() => { const r = mulberry32(8); return A(64, (i) => { const k = Math.floor(i / 4), y = 560 + k * 22, w = k < 3 ? 78 - k * 18 : 24 - k * 0.7, s = (i % 4) - 1.5; return {x: 760 + s * w * 0.55, y, w: w * 0.34, h: 15, vx: (r() - 0.25) * 1500, vy: -300 - r() * 1100, s: (r() - 0.5) * 3, s2: 1 + Math.floor(r() * 3), c: s, z: r()}; }); })();

export const P0065TeeShatter: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.24), g = cl((u - 0.06) / 0.72), ex = (1 - Math.exp(-2.4 * g)) , back = ss(0.8, 0.98, u), m = g > 0 ? ex * (1 - back) : 0, bx = 760 + 1500 * ss(0.05, 0.75, u) ** 1.1, by = 430 - 520 * ss(0.05, 0.75, u), a = u * TAU * 3, bb = ss(0.84, 0.97, u), rot = (v: number[], q: number) => { const c = Math.cos(q), s = Math.sin(q); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; };
  const ball = (X: number, Y: number, R: number, q: number, key: string) => <g key={key}>{ICO.map((f, i) => { const p = f.map((v) => rot(v, q)), n = [0, 1, 2].map((j) => (p[0][j] + p[1][j] + p[2][j]) / 3); if (n[2] < -0.05) return null; const l = cl(0.62 + 0.34 * (-n[0] * 0.5 - n[1] * 0.75 + n[2] * 0.3), 0.35, 1.02), c = hex([255, 255, 252], l), t0 = `M${p.map((v) => `${(X + v[0] * R).toFixed(1)} ${(Y + v[1] * R).toFixed(1)}`).join('L')}Z`, t1 = `M${p.map((v) => `${(X + (v[0] * 0.5 + n[0] * 0.5) * R).toFixed(1)} ${(Y + (v[1] * 0.5 + n[1] * 0.5) * R).toFixed(1)}`).join('L')}Z`; return <g key={i}><path d={t0} fill={c} stroke={c} strokeWidth={1} /><path d={t1} fill={hex([200, 214, 220], l)} /></g>; })}</g>;
  return (
    <AbsoluteFill style={{background: '#bdeee0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#bdeee0" />{A(24, (i) => { const x = (i % 8) * 280 - 60, y = Math.floor(i / 8) * 260 - 20; return <g key={i}><path d={`M${x} ${y}L${x + 280} ${y + 30}L${x + 120} ${y + 260}Z`} fill={i % 3 ? '#a9e6d6' : '#cdf5e8'} /><path d={`M${x + 280} ${y + 30}L${x + 400} ${y + 290}L${x + 120} ${y + 260}Z`} fill={i % 2 ? '#b6ebdd' : '#9edfce'} /></g>; })}
        {A(26, (i) => { const x = i * 80 - 60, y = 900 + 16 * Math.sin(i * 1.7), y2 = 900 + 16 * Math.sin((i + 1) * 1.7), z = 1000 + 14 * Math.cos(i * 2.1); return <g key={i}><path d={`M${x} ${y}L${x + 80} ${y2}L${x + 40} ${z}Z`} fill={i % 2 ? '#3fae7a' : '#4fbf88'} /><path d={`M${x + 80} ${y2}L${x + 120} ${1000 + 14 * Math.cos((i + 1) * 2.1)}L${x + 40} ${z}Z`} fill={i % 3 ? '#339a6b' : '#2c8a60'} /><path d={`M${x - 40} 1090L${x + 40} ${z - 2}L${x + 120} 1090Z`} fill={i % 2 ? '#2a8059' : '#257350'} /><path d={`M${x + 40} ${z - 2}L${x + 120} ${998 + 14 * Math.cos((i + 1) * 2.1)}L${x + 120} 1090Z`} fill="#1f6747" /></g>; })}{A(38, (i) => <path key={i} d={`M${i * 52 - 10} 930L${i * 52 + 12 + 7 * wave(t, 2, i * 0.07)} ${850 - (i % 4) * 14}L${i * 52 + 24} 930Z`} fill={i % 2 ? '#3fae7a' : '#5fcf98'} />)}
        {g > 0 && m > 0.02 && A(10, (i) => <path key={i} d={`M${760 + Math.cos(i * 0.63) * 90} ${560 + Math.sin(i * 0.63) * 70}L${760 + Math.cos(i * 0.63 - 0.1) * (150 + 420 * g)} ${560 + Math.sin(i * 0.63 - 0.1) * (120 + 320 * g)}L${760 + Math.cos(i * 0.63 + 0.1) * (150 + 420 * g)} ${560 + Math.sin(i * 0.63 + 0.1) * (120 + 320 * g)}Z`} fill="#fff" opacity={0.5 * (1 - ss(0.1, 0.5, g))} />)}
        {SH.map((s, i) => { const x = s.x + s.vx * m * 0.8, y = s.y + s.vy * m * 0.9 + 900 * m * m * (1 - back), q = TAU * s.s2 * m + s.s * m * 3, k = 1 + m * 0.9, c = Math.cos(q), d = Math.sin(q), pt = (a0: number, b0: number) => `${(x + (a0 * c - b0 * d) * k).toFixed(1)} ${(y + (a0 * d + b0 * c) * k).toFixed(1)}`; const W0 = s.w, H0 = s.h; return <g key={i}><path d={`M${pt(-W0, -H0)}L${pt(W0, -H0 * 0.7)}L${pt(-W0 * 0.6, H0)}Z`} fill={['#f6d49a', '#e9ba78', '#d09a58', '#b17c40'][i % 4]} stroke={['#f6d49a', '#e9ba78', '#d09a58', '#b17c40'][i % 4]} /><path d={`M${pt(W0, -H0 * 0.7)}L${pt(W0 * 0.8, H0)}L${pt(-W0 * 0.6, H0)}Z`} fill={['#dfb16c', '#c8934f', '#a8743a', '#8d5e2c'][i % 4]} stroke={['#dfb16c', '#c8934f', '#a8743a', '#8d5e2c'][i % 4]} /></g>; })}
        {u < 0.82 && ball(bx, by, 124, a, 'a')}{bb > 0 && ball(760, 430 + 0, 124 * bb, 0, 'b')}{A(5, (i) => u > 0.08 && u < 0.7 && <path key={i} d={`M${bx - 150 - i * 20} ${by + 60 + i * 26 - 50}l${-220 - i * 40} ${84 + i * 12}l${216 + i * 40} ${-70 - i * 12}Z`} fill="#fff" opacity={0.7} />)}
      </svg>
    </AbsoluteFill>
  );
};
