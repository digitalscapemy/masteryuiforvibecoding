// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const O = [960, 690], I = (x, y, z) => [O[0] + (x - y) * 0.866, O[1] + (x + y) * 0.5 - z], JB = [[-250, -40, 160, 190, '#ff5a6a', '#d61f45', '#ffb0b6', 0], [170, -190, 150, 170, '#ffd23f', '#f09a12', '#fff0b0', 0.33], [60, 190, 170, 200, '#5fd67a', '#1f9a55', '#c9f7cf', 0.66]].sort((a, b) => a[0] + a[1] - b[0] - b[1]);
/** blok jeli lutsinar bergoyang: menggeletar dan melantun. */
export const Z0899GelatinBlocks: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#ffe9ee'], [1, '#f9c9d6']]} />{JB.map((j, i) => <React.Fragment key={i}><LG id={`l${i}`} s={[[0, j[4], 0.82], [1, j[5], 0.92]]} /><LG id={`r${i}`} s={[[0, j[4], 0.72], [1, j[5], 0.95]]} /></React.Fragment>)}<filter id="bl" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation={10} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(11, (i) => <circle key={i} cx={hs(i, 1) * W} cy={hs(i, 2) * H} r={24 + 50 * hs(i, 3)} fill="#fff" opacity={0.3} />)}
        <ellipse cx={980} cy={790} rx={760} ry={290} fill="#c97a92" opacity={0.35} filter="url(#bl)" /><ellipse cx={960} cy={745} rx={740} ry={290} fill="#dfe7f2" /><ellipse cx={960} cy={728} rx={740} ry={290} fill="#fff" /><ellipse cx={960} cy={730} rx={610} ry={230} fill="#eef3fa" /><ellipse cx={960} cy={728} rx={690} ry={264} fill="none" stroke="#8fb4e6" strokeWidth={7} />
        {JB.map(([x, y, s, h, c, d, l, p], i) => { const b = fr(t * 4 + p), hop = b < 0.5 ? 4 * (b / 0.5) * (1 - b / 0.5) : 0, land = b >= 0.5 ? (b - 0.5) / 0.5 : 0, osc = b >= 0.5 ? Math.exp(-land * 2.6) * Math.cos(land * TAU * 2) * (1 - land ** 6) : 0, sq = 1 - 0.24 * osc + 0.1 * hop, z0 = 78 * hop, hh = h * sq, wd = s * (1 + 0.14 * osc), sh = 24 * (b >= 0.5 ? Math.exp(-land * 2.2) * Math.sin(land * TAU * 2.5) * (1 - land ** 6) : 0), n = 9;
          const ed = (X0, Y0, X1, Y1) => 0, C = [[-1, 1], [1, 1], [1, -1], [-1, -1]], pt = (q, k) => { const bul = 1 + 0.1 * Math.sin(Math.PI * k) * (1 + 1.4 * Math.max(0, osc)) - 0.08 * k; return I(x + q[0] * wd * bul * 0.5 * 1.3 + sh * k * k, y + q[1] * wd * bul * 0.5 * 1.3 - sh * k * k * 0.6, z0 + hh * k); }, side = (q) => rg(n, (j) => pt(q, j / (n - 1)));
          const A = side(C[0]), B = side(C[1]), D = side(C[2]), E = side(C[3]), T = [A, B, D, E].map((q) => q[n - 1]), rl = (P) => { const m = P.length; return P.map((v, j) => { const a = P[(j + m - 1) % m], e = P[(j + 1) % m], k = 0.2; return `${j ? 'L' : 'M'}${lp(v[0], a[0], k)} ${lp(v[1], a[1], k)}Q${v[0]} ${v[1]} ${lp(v[0], e[0], k)} ${lp(v[1], e[1], k)}`; }).join('') + 'Z'; };
          const g0 = C.map((q) => I(x + q[0] * s * 0.68, y + q[1] * s * 0.68, 0)); return <g key={i}><path d={rl(g0)} fill={d} opacity={0.34 * (1 - hop * 0.5)} transform="translate(16 14)" /><path d={pl([...A, ...B.slice().reverse()])} fill={`url(#l${i})`} stroke={c} strokeWidth={14} strokeLinejoin="round" strokeOpacity={0.9} /><path d={pl([...B, ...D.slice().reverse()])} fill={`url(#r${i})`} stroke={d} strokeWidth={14} strokeLinejoin="round" strokeOpacity={0.6} /><path d={rl(T)} fill={l} stroke={c} strokeWidth={10} strokeLinejoin="round" /><path d={rl(T.map((v) => [lp(v[0], (T[0][0] + T[2][0]) / 2, 0.24), lp(v[1], (T[0][1] + T[2][1]) / 2, 0.24)]))} fill="#fff" opacity={0.35} />
            <path d={pl(B.map((v) => [v[0], v[1]]), 0)} stroke={l} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} /><path d={pl(A.map((v, j) => [lp(v[0], B[j][0], 0.16), lp(v[1], B[j][1], 0.16)]).slice(3, 8), 0)} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.65} />{rg(5, (j) => { const k = 0.2 + 0.6 * hs(i, j), u = 0.25 + 0.55 * hs(j, i), m = Math.round(k * (n - 1)); return <circle key={j} cx={lp(A[m][0], B[m][0], u)} cy={lp(A[m][1], B[m][1], u)} r={4 + 7 * hs(i + 3, j)} fill="#fff" opacity={0.3} />; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
