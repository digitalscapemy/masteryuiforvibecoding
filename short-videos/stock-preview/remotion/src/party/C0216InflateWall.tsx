import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

/** dinding penuh belon bulat | membesar mengecil dalam gelombang pepenjuru | dinding | hadapan | grid kinetik | ceri, pic, krem | corak penuh */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const C = ['#e0263f', '#ff8d76', '#fff1dc', '#ffc9ad', '#b3123a'];
const G = Array.from({length: 13 * 8}, (_, i) => ({x: (i % 13) * 160 + (Math.floor(i / 13) % 2 ? 80 : 0) - 40, y: Math.floor(i / 13) * 142 + 40, c: C[(i * 7 + Math.floor(i / 13) * 3) % 5], i}));

export const C0216InflateWall: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs>{C.map((c, i) => <Rg key={c} id={`w${i}`} c={[0.36, 0.28, 0.8]} s={[[0, mix(c, '#ffffff', 0.65)], [0.35, mix(c, '#ffffff', 0.1)], [0.75, mix(c, '#5a0a2a', 0.16)], [1, mix(c, '#5a0a2a', 0.5)]]} />)}</defs>
    <rect width={W} height={H} fill="#7d0f2e" />
    {G.map((b) => { const k = 0.5 + 0.5 * Math.sin(TAU * (2 * t - (b.x + b.y * 0.8) / 1500)), r = 26 + 74 * ez(k); return <g key={b.i} transform={`translate(${b.x} ${b.y})`}><ellipse cx={16} cy={24} rx={r} ry={r * 0.98} fill="#3c0418" opacity={0.35} /><circle r={r} fill={`url(#w${C.indexOf(b.c)})`} /><ellipse cx={-r * 0.38} cy={-r * 0.46} rx={r * 0.13} ry={r * 0.22} transform={`rotate(38 ${-r * 0.38} ${-r * 0.46})`} fill="#fff" opacity={0.85} /><circle r={5 + (1 - k) * 6} fill={mix(b.c, '#3c0418', 0.55)} /><path d={`M0 0L${(1 - k) * 14} ${(1 - k) * 18}`} stroke={mix(b.c, '#3c0418', 0.55)} strokeWidth={5} strokeLinecap="round" /></g>; })}
  </Svg></AbsoluteFill>;
};
