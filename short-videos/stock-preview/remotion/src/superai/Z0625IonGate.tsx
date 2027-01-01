import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** saluran ion membuka membenarkan ion melepasi membran | buka tutup, ion lalu */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const LP = N(30).map((i) => i * 66 + 6);
const S0: React.FC = () => {
  const t = useT();
const op = trap(t * 2 % 1, 0.08, 0.26, 0.62, 0.82), w = 22 + op * 50;
const lip = (x: number, up: boolean, i: number) => { const s = wave(t, 2, i * 0.13) * 5, y = up ? 560 : 830, d = up ? 1 : -1; return <g key={`${i}${up}`}><path d={`M${x - 9} ${y}C${x - 14 + s} ${y + 40 * d} ${x - 4 - s} ${y + 76 * d} ${x - 9 + s} ${y + 118 * d}M${x + 9} ${y}C${x + 4 + s} ${y + 40 * d} ${x + 14 - s} ${y + 76 * d} ${x + 9 + s} ${y + 118 * d}`} stroke="#f2b63c" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={x} cy={y + s * 0.5} r={29} fill={i % 2 ? '#5563d6' : '#6a78e6'} /><circle cx={x - 8} cy={y - 9 + s * 0.5} r={8} fill="#b5bdfb" /></g>; };
const half = (d: number) => <g transform={`translate(${960 + d * (w + 74)} 0)`}>{[0, 1].map((j) => <path key={j} d={`M${d * (-52 + j * 74)} 500C${d * (-76 + j * 74) + 0} 470 ${d * (30 + j * 74)} 470 ${d * (14 + j * 74)} 520L${d * (20 + j * 74)} 690L${d * (14 + j * 74)} 870C${d * (30 + j * 74)} 920 ${d * (-76 + j * 74)} 920 ${d * (-52 + j * 74)} 880C${d * (-30 + j * 74 - 0)} 760 ${d * (-30 + j * 74)} 640 ${d * (-52 + j * 74)} 500Z`} fill={j ? '#c9418f' : '#ec5fa9'} />)}<path d={`M${d * -30} 530q${d * 14} 160 0 320`} stroke="#ffb0d8" strokeWidth={12} fill="none" strokeLinecap="round" /></g>;
return <>
  <Bg c={['#1e1d5c', '#2b2a78']} /><rect y={690} width={W} height={400} fill="#38327f" /><Gl x={960} y={700} r={430} c="#ff8ac9" o={0.25 + 0.5 * op} />
  {LP.map((x, i) => Math.abs(x - 960) > 190 ? <g key={i}>{lip(x, false, i)}{lip(x, true, i)}</g> : null)}
  {R(5, 26, (r) => ({x: r() * W, y: 90 + r() * 380, p: r(), s: 15 + r() * 9})).filter((q) => q.y > 300 || q.x > 1500 || q.x < 300).map((q, i) => <g key={i} transform={`translate(${q.x + wave(t, 1, q.p) * 26} ${q.y + wave(t, 2, q.p + 0.3) * 18})`}><circle r={q.s} fill="#ffd54d" /><path d={`M${-q.s * 0.45} 0h${q.s * 0.9}M0 ${-q.s * 0.45}v${q.s * 0.9}`} stroke="#8a5a06" strokeWidth={4.5} strokeLinecap="round" /></g>)}
  {N(2).flatMap((c) => N(7).map((i) => { const u = (t * 2 % 1 - 0.16 - i * 0.062) / 0.3; if (u <= 0 || u >= 1 || c !== (t < 0.5 ? 0 : 1)) return null; const y = 330 + u * 760, sp = Math.abs(y - 690) / 360, x = 960 + Math.sin(i * 2.4) * 150 * Math.max(0, sp - 0.35) * 1.6; return <g key={`${c}${i}`} transform={`translate(${x} ${y})`} opacity={Math.min(1, u * 6, (1 - u) * 6)}><circle r={34} fill="#ffe89a" opacity={0.25} /><circle r={21} fill="#ffd54d" /><path d="M-9 0h18M0 -9v18" stroke="#8a5a06" strokeWidth={5} strokeLinecap="round" /></g>; }))}
  {half(-1)}{half(1)}
</>;
};

export const Z0625IonGate: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
