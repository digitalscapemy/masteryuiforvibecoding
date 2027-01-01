// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const S = 236, O = [1180, 620], I = (p) => [O[0] + (p[0] - p[1]) * 0.866, O[1] + (p[0] + p[1]) * 0.5 - p[2]];
const C = ['#ffd6e0', '#bfe8da', '#ffe3b0', '#c9d8ff', '#f7b9c9', '#e0ccff'], DK = ['#ef8aa6', '#58b596', '#eda83a', '#6f8ee8', '#e0587c', '#9b6fe0'];
const ICO = [<circle key="a" cx={50} cy={50} r={24} />, <path key="b" d="M50 24L76 72H24Z" />, <rect key="c" x={28} y={28} width={44} height={44} rx={5} />, <path key="d" d="M50 20L78 50L50 80L22 50Z" />, <path key="e" d="M50 24a26 26 0 1 0 0.1 0ZM50 40a10 10 0 1 1-0.1 0Z" fillRule="evenodd" />, <path key="f" d="M42 22h16v20h20v16H58v20H42V58H22V42h20Z" />];
/** kubus terbuka menjadi salib dua dimensi: panel melipat dan membuka. */
export const Z0837CubeUnfold: React.FC = () => {
  const t = useT();
  const o = ss(0.06, 0.94, 0.5 - 0.5 * Math.cos(TAU * t)), a = (1 - o) * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), lift = 120 * (1 - o) * 0 + 8;
  const M = S, D = (k, q) => { const [dx, dy] = [[1, 0], [0, 1], [-1, 0], [0, -1]][k]; return [dx * (M / 2 + q * c), dy * (M / 2 + q * c), q * s]; }, tv = [[0, 1], [-1, 0], [0, -1], [1, 0]];
  const F = [{o: [-M / 2, -M / 2, 0], u: [M, 0, 0], v: [0, M, 0], z: -999}];
  for (let k = 0; k < 4; k++) { const b = D(k, 0), e = D(k, M), w = tv[k]; F.push({o: [b[0] - w[0] * M / 2, b[1] - w[1] * M / 2, 0], u: [w[0] * M, w[1] * M, 0], v: [e[0] - b[0], e[1] - b[1], e[2]], z: (b[0] + b[1] + e[0] + e[1]) / 2}); }
  { const e = D(0, M), c2 = Math.cos(2 * a), s2 = Math.sin(2 * a), w = tv[0]; F.push({o: [e[0] - w[0] * M / 2, e[1] - w[1] * M / 2, e[2]], u: [w[0] * M, w[1] * M, 0], v: [M * c2, 0, M * s2], z: e[0] + M * c2 / 2 + e[2] + 60}); }
  const G = F.map((f, i) => { const A = I(f.o), B = I(f.o.map((q, j) => q + f.u[j])), E = I(f.o.map((q, j) => q + f.v[j])), m = [(B[0] - A[0]) / 100, (B[1] - A[1]) / 100, (E[0] - A[0]) / 100, (E[1] - A[1]) / 100, A[0], A[1]], n = [f.u[1] * f.v[2] - f.u[2] * f.v[1], f.u[2] * f.v[0] - f.u[0] * f.v[2], f.u[0] * f.v[1] - f.u[1] * f.v[0]], l = Math.hypot(...n); return {i, m, z: f.z, out: (-(n[0] + n[1]) * 0.6 - n[2] * 0.6) / l, L: cl(0.62 + 0.38 * Math.abs(n[2] / l) - 0.12 * Math.abs(n[0] / l)), sh: pl([f.o, f.o.map((q, j) => q + f.u[j]), f.o.map((q, j) => q + f.u[j] + f.v[j]), f.o.map((q, j) => q + f.v[j])].map((p) => I([p[0] + p[2] * 0.35, p[1] - p[2] * 0.1, 0])))}; }).sort((p, q) => p.z - q.z);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#fff4f1'], [1, '#f6dcd8']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={pl([[-700, -700, 0], [700, -700, 0], [700, 700, 0], [-700, 700, 0]].map(I))} fill="#fff" opacity={0.45} />
        {rg(15, (i) => <path key={i} d={pl([I([-700 + i * 100, -700, 0]), I([-700 + i * 100, 700, 0])], 0) + pl([I([-700, -700 + i * 100, 0]), I([700, -700 + i * 100, 0])], 0)} stroke="#f0c9c6" strokeWidth={2} opacity={0.5} />)}
        {G.map((g) => <path key={g.i} d={g.sh} fill="#b06a78" opacity={0.16} transform="translate(8 12)" />)}
        {G.map((g) => <g key={g.i} transform={`matrix(${g.m.map((v) => v.toFixed(4)).join(' ')})`}><rect width={100} height={100} fill={C[g.i]} stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" /><rect width={100} height={100} fill="#7a3a5a" opacity={(1 - g.L) * 0.34} /><rect x={8} y={8} width={84} height={84} rx={8} fill="none" stroke={DK[g.i]} strokeWidth={2} strokeDasharray="5 4" opacity={0.7} /><g fill={DK[g.i]}>{ICO[g.i]}</g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
