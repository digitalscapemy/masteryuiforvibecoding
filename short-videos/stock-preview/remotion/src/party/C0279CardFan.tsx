import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** kipas kad kosong warna | membuka dan menutup seperti ekor merak | meja baldu | atas | geometri gradien | spektrum | bawah */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;


export const C0279CardFan: React.FC = () => {
  const t = (useT() + .5) % 1;
const o = 0.5 - 0.5 * Math.cos(TAU * t), N = 19, o2 = ez(o);
  return <AbsoluteFill><Svg>
    <defs><Rg id="bg" c={[0.5, 0.7, 0.8]} s={[[0, '#3b2466'], [0.6, '#1c1038'], [1, '#0c061c']]} />{Array.from({length: N}, (_, i) => { const h = (i / N) * 320; return <linearGradient key={i} id={`c${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={`hsl(${h} 92% 72%)`} /><stop offset="1" stopColor={`hsl(${h + 44} 82% 48%)`} /></linearGradient>; })}</defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={960} y={720} r={900} c="#a06af0" o={0.3 + o * 0.2} />
    
    {Array.from({length: N}, (_, i) => { const k = (i - (N - 1) / 2) / ((N - 1) / 2), d = Math.max(0, Math.min(1, o2 * 1.25 - Math.abs(k) * 0.12)), a = k * (3 + 76 * d), sh = md(t * 2 - i * 0.03); return <g key={i} transform={`translate(960 950) rotate(${a}) scale(1.12) translate(0 ${-d * 30 - Math.sin(sh * Math.PI) * 8})`}><rect x={-118} y={-560} width={236} height={400} rx={24} fill="#05020e" opacity={0.3} transform="translate(-9 9)" /><rect x={-118} y={-560} width={236} height={400} rx={24} fill={`url(#c${i})`} /><rect x={-118} y={-560} width={236} height={400} rx={24} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={3} /><circle cx={0} cy={-360} r={58} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} /><path d={star(30, 11, 4)} transform={`translate(0 -360) rotate(${t * 360})`} fill="#fff" opacity={0.75} /><path d="M-94 -520H-50M50 -200H94" stroke="#fff" strokeOpacity={0.7} strokeWidth={7} strokeLinecap="round" /></g>; })}
    {many(40, 4, (r) => [r() * TAU, 300 + r() * 600, r(), 2 + r() * 5]).map((p, i) => <path key={i} d={star(p[3] * 2.4, p[3] * 0.5, 4)} transform={`translate(${960 + Math.cos(-Math.abs(p[0]) % Math.PI) * p[1]} ${880 + Math.sin(-(p[0] % Math.PI)) * p[1] * 0.9}) scale(${Math.max(0, wave(t, 2, p[2])) * o})`} fill="#fff" />)}
  </Svg></AbsoluteFill>;
};
