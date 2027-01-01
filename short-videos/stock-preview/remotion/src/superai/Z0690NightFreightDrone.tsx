import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** dron kargo besar di atas ladang awan cahaya bandar | rotor, awan lalu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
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

const LT = R(8, 240, (r) => [r() * 1920, 660 + r() * 400, 1.5 + r() * 4, r(), r()]);
const S0: React.FC = () => {
  const t = useT();
const b = 10 * wave(t, 2), cl = (y: number, k: number, n: number, sc: number, f: string, o: number, s: number) => <g opacity={o}>{N(n).map((i) => { const P = 2600, x = mod(i * P / n - P * k * t, P) - 340; return <path key={i} d={blob(x, y + (i % 3) * 30, 300 * sc, 74 * sc, s + i, 0.2, t, 11)} fill={f} />; })}</g>;
return <>
  <Bg c={['#120a2e', '#2f1b5c', '#6a3a80', '#c97a5e', '#f2b25e']} />{R(5, 110, (r) => [r() * 1920, r() * 460, 0.8 + r() * 2, r()]).map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff" opacity={0.4 + 0.4 * wave(t, 2, s[3])} />)}
  <Bg id="gd" c={['#2a144000', '#2a144000', '#2a144088', '#2a1440', '#1d0f3a']} />{LT.map((l, i) => <circle key={i} cx={mod(l[0] - 1920 * t, 1920)} cy={l[1]} r={l[2]} fill={l[4] > 0.7 ? '#ff9a6b' : '#ffe08a'} opacity={0.5 + 0.4 * wave(t, 3, l[3])} />)}{N(5).map((i) => <Gl key={i} x={mod(i * 440 - 2200 * t, 2200) - 140} y={860} r={260} ry={110} c="#ffb84a" o={0.5} />)}
  {cl(690, 1, 7, 1, '#7d4a86', 0.55, 20)}{cl(880, 2, 6, 1.3, '#4a2a66', 0.75, 40)}
  <g transform={`translate(960 ${440 + b}) rotate(${1.6 * wave(t, 2, 0.25)})`}><Gl x={0} y={210} r={330} c="#ffcf7a" o={0.35} /><path d="M-90 250L-330 640H330L90 250Z" fill="#ffe3a8" opacity={0.1} />
    {[-1, 1].map((s) => <g key={s}><path d={`M${s * 60} -10L${s * 400} -74M${s * 50} 20L${s * 250} -6`} stroke="#0c0620" strokeWidth={22} strokeLinecap="round" />{[[400, -74, 190], [250, -6, 130]].map(([x, y, r], j) => <g key={j}><rect x={s * x - 17} y={y - 44} width={34} height={56} rx={10} fill="#0c0620" /><ellipse cx={s * x} cy={y - 50} rx={r} ry={9} fill="#d9c0ff" opacity={0.3} /><path d={`M${s * x - r * Math.cos(TAU * t * 40 + j)} ${y - 50}H${s * x + r * Math.cos(TAU * t * 40 + j)}`} stroke="#0c0620" strokeWidth={10} strokeLinecap="round" /><circle cx={s * x} cy={y + 20} r={9} fill={s < 0 ? '#ff5d5d' : '#6dffb0'} opacity={0.5 + 0.5 * pulse(t * 5 + j * 0.3, 0.5, 0.15)} /></g>)}</g>)}
    <path d="M-170 0Q-160 -62 -70 -70H70Q160 -62 170 0Q160 54 90 58H-90Q-160 54 -170 0Z" fill="#0c0620" /><path d="M-120 -40Q0 -66 120 -40" stroke="#8f6bd0" strokeWidth={7} fill="none" strokeLinecap="round" />{N(5).map((i) => <circle key={i} cx={-60 + i * 30} cy={4} r={7} fill="#7df0ff" opacity={0.4 + 0.6 * pulse(t * 5 - i / 5, 0.5, 0.15)} />)}
    <path d="M-110 56L-150 130M110 56L150 130M-40 58L-60 130M40 58L60 130" stroke="#0c0620" strokeWidth={9} /><rect x={-210} y={126} width={420} height={134} rx={8} fill="#170c36" /><path d={N(14).map((i) => `M${-186 + i * 28.6} 142V244`).join('')} stroke="#4a2f80" strokeWidth={7} /><path d="M-210 130H210" stroke="#ffb86b" strokeWidth={6} /></g>
  {cl(1040, 3, 6, 1.5, '#1d0f3a', 0.9, 60)}
</>;
};

export const Z0690NightFreightDrone: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
