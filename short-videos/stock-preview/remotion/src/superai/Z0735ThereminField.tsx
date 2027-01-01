import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** alat theremin dengan medan gelombang neon | gelombang beralun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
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

const S0: React.FC = () => {
  const t = useT();
const X = 760, AX = 1180, Nn = (d: string, c: string, w: number, o = 1, k: string | number = 0) => <g key={k} opacity={o}><path d={d} stroke={c} strokeWidth={w * 4.6} fill="none" opacity={0.1} strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w * 2.2} fill="none" opacity={0.26} strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#fff" strokeWidth={w * 0.35} fill="none" opacity={0.85} strokeLinecap="round" strokeLinejoin="round" /></g>;
const wv = (k: number) => sm(N(41).map((i) => { const x = i * 49 - 20, e = Math.exp(-(((x - AX) / 560) ** 2)); return [x, 400 + (k - 3) * 26 + e * (70 + k * 11) * Math.sin(x / 92 - TAU * t * (2 + (k % 2)) + k * 0.5) * (0.6 + 0.4 * wave(t, 1, k * 0.1))]; }));
return <>
  <Bg c={['#0a0618', '#150a30', '#07040f']} /><Gl x={AX} y={430} r={560} c="#5b2fd0" o={0.5} /><Gl x={560} y={700} r={420} c="#1fd08a" o={0.35} /><rect y={930} width={W} height={160} fill="#0b0618" /><Gl x={900} y={940} r={760} ry={90} c="#7a3fff" o={0.5} />
  {N(7).map((k) => Nn(wv(k), cm('#2bff9a', '#b04bff', k / 6), 4, 0.35 + 0.65 * (1 - Math.abs(k - 3) / 4), k))}
  {N(4).map((i) => { const u = mod(t * 2 + i / 4); return <g key={i}>{Nn(`M${AX - 40 - u * 190} 300a${60 + u * 210} ${150 + u * 170} 0 0 0 0 ${240 - 0}`, '#b04bff', 3.5, 0.9 * Math.sin(Math.PI * u))}{Nn(`M${470 - 60 * u} ${640 - u * 130}a${120 + u * 120} ${36 + u * 30} 0 0 1 ${200 + u * 120} 0`, '#2bff9a', 3.5, 0.9 * Math.sin(Math.PI * u))}</g>; })}
  <path d="M640 790L560 1000M1100 790L1180 1000" stroke="#2c1a50" strokeWidth={20} strokeLinecap="round" /><path d="M560 650H1160Q1180 650 1180 672V778Q1180 800 1160 800H560Q540 800 540 778V672Q540 650 560 650Z" fill="#1b1036" />{Nn('M560 650H1160Q1180 650 1180 672V778Q1180 800 1160 800H560Q540 800 540 778V672Q540 650 560 650Z', '#7f5bff', 5)}
  <path d={`M${AX - 40} 650V200`} stroke="#d9d2f2" strokeWidth={15} strokeLinecap="round" />{Nn(`M${AX - 40} 650V200`, '#b04bff', 4, 0.6 + 0.4 * wave(t, 3))}<circle cx={AX - 40} cy={196} r={14} fill="#fff" /><path d="M540 730H470Q390 730 390 690T470 650H512" stroke="#d9d2f2" strokeWidth={15} fill="none" strokeLinecap="round" />{Nn('M540 730H470Q390 730 390 690T470 650H512', '#2bff9a', 4, 0.6 + 0.4 * wave(t, 3, 0.3))}
  {N(4).map((i) => <g key={i} transform={`translate(${650 + i * 90} 725)`}><circle r={28} fill="#0a0618" /><circle r={28} fill="none" stroke="#7f5bff" strokeWidth={5} /><path d="M0 0V-22" stroke="#2bff9a" strokeWidth={6} strokeLinecap="round" transform={`rotate(${110 * wave(t, 1 + (i % 2), i * 0.21)})`} /></g>)}{N(7).map((i) => { const h = 8 + 44 * Math.abs(wave(t, 4, i * 0.13)); return <rect key={i} x={1010 + i * 20} y={752 - h} width={12} height={h} rx={4} fill={cm('#2bff9a', '#ff5bd0', i / 6)} />; })}
</>;
};

export const Z0735ThereminField: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
