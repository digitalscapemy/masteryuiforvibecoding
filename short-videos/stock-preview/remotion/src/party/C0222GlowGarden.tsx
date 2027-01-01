import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** belon berlampu LED atas kayu di rumput | menyala dan malap bergilir, kelip-kelip | taman malam | rendah | cahaya gradient | hijau tua, kuning, pink | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const L = [[230, 560, 84, '#ffd23f', 0], [560, 690, 62, '#ff7bbf', 0.4], [860, 520, 96, '#ff9a4a', 0.7], [1180, 660, 72, '#7bffd0', 0.2], [1470, 540, 90, '#ffe37a', 0.55], [1750, 640, 76, '#ff86a8', 0.85]] as [number, number, number, string, number][];
const G = many(210, 14, (r, i) => ({x: (i / 210) * 2000 - 40, h: 120 + r() * 260, k: r(), w: 6 + r() * 8})), FF = many(34, 9, (r) => ({x: r() * W, y: 300 + r() * 640, p: r(), a: 30 + r() * 80, k: 1 + Math.floor(r() * 2)}));

export const C0222GlowGarden: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#04141c'], [0.55, '#0c3530'], [1, '#061a12']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    {many(18, 3, (r) => [r() * W, 90 + r() * 300, 90 + r() * 130]).map((b, i) => <circle key={i} cx={b[0]} cy={330 + b[1] * 0.3} r={b[2]} fill="#07251f" />)}{many(26, 5, (r) => [r() * W, 180 + r() * 360, 8 + r() * 16, r()]).map((b, i) => <circle key={i} cx={b[0]} cy={b[1]} r={b[2]} fill="#ffe7a0" opacity={0.07 + 0.08 * (1 + wave(t, 2, b[3]))} />)}
    {G.filter((g) => g.k < 0.5).map((g, i) => { const s = wave(t, 2, -g.x / 1600) * 22; return <path key={i} d={`M${g.x} 1090Q${g.x} ${1090 - g.h * 0.6} ${g.x + s + 14} ${1040 - g.h * 1.1}Q${g.x + g.w * 1.4} ${1090 - g.h * 0.5} ${g.x + g.w * 1.5} 1090Z`} fill="#0f4030" />; })}
    {L.map(([x, y, r, c, p], i) => { const on = 0.3 + 0.7 * (0.5 + 0.5 * wave(t, 2, p)), sw = wave(t, 2, -x / 1600) * 12; return <g key={i}><Gl x={x + sw} y={y} r={r * 4.6} c={c} o={on * 0.75} /><path d={`M${x} 1090Q${x} ${y + 260} ${x + sw} ${y + r}`} stroke="#d8f5e6" strokeOpacity={0.5} strokeWidth={6} fill="none" /><circle cx={x + sw} cy={y} r={r} fill={mix(mix(c, '#06231c', 0.5), c, on)} /><circle cx={x + sw} cy={y + r * 0.25} r={r * 0.62} fill={mix(c, '#ffffff', 0.6)} opacity={on * 0.55} /><circle cx={x + sw} cy={y + r * 0.3} r={r * 0.3} fill="#fff" opacity={on * 0.85} /><ellipse cx={x + sw - r * 0.44} cy={y - r * 0.48} rx={r * 0.12} ry={r * 0.24} transform={`rotate(40 ${x + sw - r * 0.44} ${y - r * 0.48})`} fill="#fff" opacity={0.7} /><path d={`M${x + sw - 12} ${y + r + 16}h24l-6 -20h-12Z`} fill={mix(c, '#06231c', 0.3)} /></g>; })}
    {G.filter((g) => g.k >= 0.5).map((g, i) => { const s = wave(t, 2, -g.x / 1600 + 0.08) * 34; const near = Math.max(...L.map((l) => Math.exp(-(((g.x - l[0]) / 120) ** 2)) * (0.3 + 0.7 * (0.5 + 0.5 * wave(t, 2, l[4]))))); return <path key={i} d={`M${g.x} 1090Q${g.x} ${1090 - g.h * 0.6} ${g.x + s} ${1060 - g.h}Q${g.x + g.w * 1.6} ${1090 - g.h * 0.5} ${g.x + g.w * 2} 1090Z`} fill={mix('#06231a', '#7fae3f', near * 0.55)} />; })}
    {FF.map((f, i) => { const o = Math.max(0, wave(t, 3, f.p)), X = f.x + Math.sin(TAU * (t * f.k + f.p)) * f.a, Y = f.y + Math.sin(TAU * (t * f.k * 2 + f.p)) * f.a * 0.5; return <g key={i} opacity={o}><circle cx={X} cy={Y} r={13} fill="#e9ff7a" opacity={0.22} /><circle cx={X} cy={Y} r={4.5} fill="#faffc8" /></g>; })}
  </Svg></AbsoluteFill>;
};
