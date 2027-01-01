import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, pulse, useT, wave} from '../lib';

/** belon bercas menarik cebisan kertas | cebisan melompat melekat dan gugur | meja sains | sisi | infografik sains | kuning air, ungu | kanan */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const P = many(54, 17, (r, i) => ({a: 0.25 + r() * 2.65, x: 330 + r() * 760, s: 9 + r() * 9, d: r() * 0.14, c: ['#ff5f8a', '#37c5c0', '#ffffff', '#7a5cff', '#ff9a3c'][i % 5], r: r() * 360, f: r() * 0.16}));

export const C0224StaticAttract: React.FC = () => {
  const t = useT();
const near = hold(t, 0.1, 0.3, 0.72, 0.94), cx = 720, cy = 250 + near * 250 + wave(t, 2) * 6, R = 196;
  return <AbsoluteFill><Svg>
    <defs><Rg id="by" c={[0.36, 0.3, 0.8]} s={[[0, '#fff5b0'], [0.35, '#ffd93b'], [0.8, '#f5a812'], [1, '#c97500']]} /></defs>
    <rect width={W} height={H} fill="#e5dcfa" /><circle cx={720} cy={480} r={470} fill="#d6c8f6" /><circle cx={720} cy={480} r={340} fill="#cabaf2" />
    <rect x={180} y={905} width={1090} height={34} rx={17} fill="#6b4bc4" /><rect x={250} y={939} width={26} height={150} fill="#573aa8" /><rect x={1170} y={939} width={26} height={150} fill="#573aa8" />
    {Array.from({length: 11}, (_, i) => { const a = Math.PI * (0.14 + (i / 10) * 0.72), q = 0.5 - Math.abs(i / 10 - 0.5), x1 = cx + Math.cos(a) * 214, y1 = cy + 18 + Math.sin(a) * 214, x2 = cx + Math.cos(a) * 420, y2 = 890; return <path key={i} d={`M${x1} ${y1}Q${x1 + Math.cos(a) * 60} ${(y1 + y2) / 2 + q * 60} ${x2} ${y2}`} stroke="#8465dd" strokeWidth={4} strokeDasharray="4 20" strokeDashoffset={t * 24 * 14} strokeLinecap="round" fill="none" opacity={near * 0.75} />; })}
    <path d={`M${cx} ${cy + R * 1.24}`} /><path d={`M${cx + 14} ${cy - R - 8}Q${cx + 50 + wave(t, 1) * 20} ${cy - 320} ${cx + 10} ${cy - 620}`} stroke="#6b4bc4" strokeWidth={4} fill="none" />
    <g transform={`translate(${cx} ${cy}) rotate(${180 + wave(t, 2, 0.2) * 3})`}><path d="M-16 234L16 234L7 196H-7Z" fill="#c97500" /><path d="M0 -196C118 -196 184 -108 180 -6C176 102 74 184 0 210C-74 184 -176 102 -180 -6C-184 -108 -118 -196 0 -196Z" fill="url(#by)" transform="rotate(0)" /></g><path d={`M${cx - 120} ${cy - 20}C${cx - 124} ${cy - 90} ${cx - 90} ${cy - 130} ${cx - 50} ${cy - 146}C${cx - 88} ${cy - 110} ${cx - 98} ${cy - 70} ${cx - 98} ${cy - 20}Z`} fill="#fff" opacity={0.75} />
    {Array.from({length: 9}, (_, i) => { const a = Math.PI * (0.16 + (i / 8) * 0.68); return <g key={i} transform={`translate(${cx + Math.cos(a) * 142} ${cy + 8 + Math.sin(a) * 142}) scale(${1 + 0.12 * wave(t, 4, i / 9)})`}><circle r={17} fill="#7a5cff" /><rect x={-9} y={-2.6} width={18} height={5.2} rx={2} fill="#fff" /></g>; })}
    {P.map((p, i) => { const s = seg(t, 0.2 + p.d, 0.27 + p.d) - ez((t - 0.72 - p.f) / 0.07) , tx = cx + Math.cos(p.a) * 192, ty = cy + 14 + Math.sin(p.a) * 192 * 1.02, hop = near * (1 - s) * Math.abs(wave(t, 9, p.d * 9)) * 34, x = p.x + (tx - p.x) * s, y = 898 - hop + (ty - 898 + hop) * s; return <rect key={i} x={-p.s} y={-p.s * 0.6} width={p.s * 2} height={p.s * 1.2} rx={2} fill={p.c} transform={`translate(${x} ${y}) rotate(${s * ((p.a * 180) / Math.PI + 90) + (1 - s) * (p.r % 40 - 20) + Math.sin(s * Math.PI) * 240})`} />; })}
    {many(8, 2, (r) => [r(), r()]).map((p, i) => { const o = pulse(t, 0.34 + i * 0.045, 0.008) * near, a = 0.5 + p[0] * 2.1; return <path key={i} d={`M${cx + Math.cos(a) * 205} ${cy + 20 + Math.sin(a) * 205}l${Math.cos(a) * 24 + 12} ${Math.sin(a) * 24}l-16 8l${Math.cos(a) * 30 + 10} ${Math.sin(a) * 34}`} stroke="#fff" strokeWidth={6} fill="none" opacity={cl(o)} strokeLinejoin="round" />; })}
  </Svg></AbsoluteFill>;
};
