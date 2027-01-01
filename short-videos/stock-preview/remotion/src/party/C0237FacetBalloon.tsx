import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

/** belon berfaset | berputar, faset menangkap cahaya | ruang gradien | depan | low-poly 3D | koral ke ungu | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Putaran 3D (paksi y kemudian x). */
const rp = (p: number[], ay: number, ax: number) => { const x = p[0] * Math.cos(ay) + p[2] * Math.sin(ay), z = -p[0] * Math.sin(ay) + p[2] * Math.cos(ay); return [x, p[1] * Math.cos(ax) - z * Math.sin(ax), p[1] * Math.sin(ax) + z * Math.cos(ax)]; };
const LAT = 9, LON = 14;
const V = (i: number, j: number) => { const v = -Math.PI / 2 + (i / LAT) * Math.PI, a = ((j + (i % 2) * 0.5) / LON) * TAU, y = Math.sin(v), r = Math.cos(v) * (y > 0 ? 1 - y * 0.18 : 1); return [Math.cos(a) * r, y * (y > 0 ? 1.28 : 1.06), Math.sin(a) * r]; };
const FC: number[][][] = []; for (let i = 0; i < LAT; i++) for (let j = 0; j < LON; j++) { const o = i % 2; FC.push([V(i, j), V(i, j + 1), V(i + 1, j + (o ? 1 : 0))]); FC.push([V(i + 1, j), V(i + 1, j + 1), V(i, j + (o ? 0 : 1))]); }

export const C0237FacetBalloon: React.FC = () => {
  const t = useT();
const ay = t * TAU, by = wave(t, 2) * 18, L = [-0.5, -0.62, 0.6];
  const fs = FC.map((f) => f.map((p) => rp(p, ay, -0.14))).map((f) => { const a = [0, 1, 2].map((i) => f[1][i] - f[0][i]), b = [0, 1, 2].map((i) => f[2][i] - f[0][i]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const l = Math.hypot(...n) || 1, c = [0, 1, 2].map((i) => (f[0][i] + f[1][i] + f[2][i]) / 3); n = n.map((v) => v / l); if (n[0] * c[0] + n[1] * c[1] + n[2] * c[2] < 0) n = n.map((v) => -v); return {f, n, c}; }).filter((q) => q.n[2] > -0.06);
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" a={[0, 0, 1, 1]} s={[[0, '#ffe5dc'], [0.5, '#f6c9d6'], [1, '#b6a0e6']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={1330} y={430} r={700} c="#fff5ee" o={0.8} /><Sh x={1330} y={1004} r={330} k={0.12} o={0.45} c="#4a2a6a" />
    {[[1330 - 560, 200, 46, 1], [1790, 250, 70, -1], [1700, 860, 44, 1], [960, 880, 60, -1]].map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1] + wave(t, 2, i * 0.27) * 24}) rotate(${p[3] * t * 360})`}><path d={`M0 ${-p[2]}L${p[2] * 0.9} ${p[2] * 0.6}L0 ${p[2] * 0.2}Z`} fill={['#ff8f7a', '#a873e8', '#ffb59c', '#8a5cd8'][i]} /><path d={`M0 ${-p[2]}L${-p[2] * 0.9} ${p[2] * 0.6}L0 ${p[2] * 0.2}Z`} fill={['#ffc0ae', '#c9a4f5', '#ffd6c6', '#b08df0'][i]} /><path d={`M${p[2] * 0.9} ${p[2] * 0.6}L${-p[2] * 0.9} ${p[2] * 0.6}L0 ${p[2] * 0.2}Z`} fill={['#e0604e', '#7a45c0', '#f08a70', '#6238ae'][i]} /></g>)}
    <path d={`M1330 ${820 + by}Q${1350 + wave(t, 2) * 30} 920 1326 1000`} stroke="#6a4a9a" strokeWidth={5} fill="none" />
    <g transform={`translate(1330 ${430 + by})`}><path d="M-20 392L20 392L0 346Z" fill="#6a2f9a" /><path d="M0 392L20 392L0 346Z" fill="#8f4cc8" />
      {fs.map((q, i) => { const d = cl(q.n[0] * L[0] + q.n[1] * L[1] + q.n[2] * L[2], -0.3, 1), h = cl((q.c[1] + 1) / 2.25), b = mix('#ff7a62', '#8b45d6', h), c = d > 0.35 ? mix(b, '#fff3ea', (d - 0.35) * 0.95 + Math.max(0, d - 0.9) * 4) : mix(b, '#2c0f5a', (0.35 - d) * 0.75); return <path key={i} d={pl(q.f.map((p) => [p[0] * 288, p[1] * 288]))} fill={c} stroke={c} strokeWidth={1.4} strokeLinejoin="round" />; })}</g>
  </Svg></AbsoluteFill>;
};
