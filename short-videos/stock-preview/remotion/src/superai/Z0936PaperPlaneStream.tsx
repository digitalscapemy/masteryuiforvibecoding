// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const PA = (u, o) => { const x = -260 + u * 2440, k = (u - 0.52) / 0.16, L = Math.exp(-k * k); return [x - L * 330 * Math.sin(k * 2.2 + 0.2) * 1.0 + o[0], 720 - 420 * ss(0, 1, u) - L * 250 * Math.cos(k * 2.2) + 90 * Math.sin(u * 9) * (1 - L) + o[1]]; }, PL = rg(54, (i) => [i / 54 + 0.01 * hs(i, 1), [(hs(i, 2) - 0.5) * 260, (hs(i, 3) - 0.5) * 300], 0.5 + 0.75 * hs(i, 4), hs(i, 5)]).sort((a, b) => a[2] - b[2]);
/** aliran kapal terbang kertas berpusar: kapal terbang mengikut arus. */
export const Z0936PaperPlaneStream: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#a9d5f2'], [0.6, '#dcecf5'], [1, '#fde4d2']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={420} cy={250} r={120} fill="#fff6e0" opacity={0.9} /><circle cx={420} cy={250} r={200} fill="#fff6e0" opacity={0.35} />
        {[[0.1, 200, 1.3], [0.45, 420, 1], [0.75, 130, 0.8], [0.3, 890, 1.7], [0.62, 960, 1.9], [0.95, 840, 1.5]].map(([p, y, s], i) => <g key={i} transform={`translate(${fr(p + t) * 2700 - 390} ${y}) scale(${s})`}><path d="M-150 30L-110 -14L-60 -8L-20 -54L40 -60L84 -14L130 -18L164 30Z" fill="#fff" opacity={0.9} /><path d="M-150 30L-60 -8L-30 30ZM40 -60L84 -14L20 30ZM130 -18L164 30H84Z" fill="#cfe3f0" opacity={0.8} /></g>)}
        {rg(5, (k) => { const o = [(k - 2) * 46, (k - 2) * 52]; return <path key={k} d={sm(rg(60, (i) => PA(i / 59, o)))} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="60 130" strokeDashoffset={-t * 190 * 4 - k * 60} strokeLinecap="round" opacity={0.6} />; })}
        {PL.map(([p, o, s, h], i) => { const u = fr(p + t), A = PA(u, o), B = PA(u + 0.006, o), a = Math.atan2(B[1] - A[1], B[0] - A[0]) * 57.3, bl = h > 0.72, rl = 0.65 + 0.35 * wave(t, 2, h), C = bl ? ['#5aa9e6', '#2f7fc4', '#1f5f9a'] : ['#ffffff', '#dfe9f1', '#a9bccb'], b2 = s * 1.15; return <g key={i} transform={`translate(${A[0]} ${A[1]}) rotate(${a}) scale(${b2})`} strokeLinejoin="round"><path d={`M62 0L-46 ${-40 * rl}L-26 -2Z`} fill={C[0]} /><path d={`M62 0L-26 -2L-40 24Z`} fill={C[2]} /><path d={`M62 0L-22 6L-46 ${34 * rl + 6}Z`} fill={C[1]} /><path d={`M62 0L-26 -2`} stroke="#fff" strokeWidth={1.6} opacity={0.8} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
