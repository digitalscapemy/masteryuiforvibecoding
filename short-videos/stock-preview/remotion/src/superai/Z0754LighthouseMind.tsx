import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** rumah api dengan orb kecerdasan, sinar berputar | sinar sapu, ombak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const NV = '#14284a', CR = '#f4ead2', YL = '#ffc53a', X = 1380, Y = 260, a = TAU * t, bw = Math.cos(a), dp = Math.sin(a), beam = (s: number) => { const L = 1500 * bw * s, sp = 90 + 170 * Math.abs(bw); return <path key={s} d={`M${X} ${Y - 16}L${X + L} ${Y - sp + 60 * dp * s}V${Y + sp + 60 * dp * s}L${X} ${Y + 16}Z`} fill={YL} opacity={0.75} />; };
const wv = (y: number, A: number, L: number, k: number, f: string, i: number) => { const n = Math.ceil(W / L) + 3, o = -L + mod(t * k) * L; let d = `M${o} 1100V${y}`, g = ''; for (let j = 0; j < n; j++) { const x = o + j * L; d += `C${x + L * 0.25} ${y} ${x + L * 0.35} ${y - A} ${x + L * 0.6} ${y - A}C${x + L * 0.8} ${y - A} ${x + L * 0.84} ${y - A * 0.5} ${x + L * 0.7} ${y - A * 0.45}C${x + L * 0.76} ${y - A * 0.1} ${x + L * 0.9} ${y} ${x + L} ${y}`; for (let m = 0; m < 4; m++) g += `M${x + L * (0.2 + m * 0.03)} ${y + 8 + m * 16}Q${x + L * 0.42} ${y - A * (0.5 - m * 0.16)} ${x + L * 0.6} ${y - A * (0.72 - m * 0.2)}`; } return <g key={i}><path d={d + 'V1100Z'} fill={f} stroke={CR} strokeWidth={7} /><path d={g} stroke={CR} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} /></g>; };
return <>
  <rect width={W} height={H} fill={NV} /><path d={N(60).map((i) => `M${(i * 313) % 1900} ${30 + i * 11}h${40 + (i * 47) % 120}`).join('')} stroke="#2a4470" strokeWidth={6} strokeLinecap="round" />{R(4, 26, (r) => [r() * 1900, r() * 520, r()]).map((s, i) => <path key={i} d="M0 -13L3.5 -3.5 13 0 3.5 3.5 0 13 -3.5 3.5 -13 0 -3.5 -3.5Z" fill={CR} transform={`translate(${s[0]} ${s[1]}) scale(${0.6 + 0.5 * Math.max(0, wave(t, 2, s[2]))})`} />)}
  {beam(1)}{beam(-1)}
  <path d="M940 1000L1040 820L1130 800L1180 720L1290 690H1480L1560 740L1640 730L1740 850L1860 880L1940 1000V1100H940Z" fill="#0c1a33" stroke={CR} strokeWidth={7} strokeLinejoin="round" /><path d={N(26).map((i) => `M${1020 + i * 34} ${850 + (i * 41) % 110}l${18 + (i % 3) * 8} ${30 + (i % 4) * 12}`).join('')} stroke={CR} strokeWidth={6} strokeLinecap="round" />
  <path d={`M${X - 76} 700L${X - 50} 340H${X + 50}L${X + 76} 700Z`} fill={CR} stroke="#0c1a33" strokeWidth={8} />{N(3).map((i) => { const y0 = 400 + i * 104, w = (y: number) => 50 + 26 * (y - 340) / 360; return <path key={i} d={`M${X - w(y0)} ${y0}L${X + w(y0)} ${y0 - 26}V${y0 + 26}L${X - w(y0 + 52)} ${y0 + 52}Z`} fill="#d8452f" />; })}<path d={N(13).map((i) => `M${X + 40 - (i % 2) * 6} ${356 + i * 27}h${12 + i * 1.5}`).join('')} stroke="#0c1a33" strokeWidth={5} /><rect x={X - 15} y={630} width={30} height={70} rx={14} fill="#0c1a33" />
  <rect x={X - 82} y={318} width={164} height={24} rx={6} fill="#d8452f" stroke="#0c1a33" strokeWidth={6} /><rect x={X - 50} y={206} width={100} height={112} fill="#0c1a33" /><circle cx={X} cy={Y} r={40 + 4 * wave(t, 4)} fill={YL} /><g stroke="#0c1a33" strokeWidth={4} fill="none"><ellipse cx={X} cy={Y} rx={40 * Math.abs(Math.cos(a * 1))} ry={40} /><path d={`M${X - 38} ${Y - 12}Q${X} ${Y - 2} ${X + 38} ${Y - 12}M${X - 36} ${Y + 16}Q${X} ${Y + 26} ${X + 36} ${Y + 16}`} /></g>{Math.abs(dp) > 0.86 && dp > 0 && <Gl x={X} y={Y} r={330} c="#ffdf8a" o={(dp - 0.86) * 7} />}<path d={`M${X - 64} 208L${X} 138L${X + 64} 208Z`} fill="#d8452f" stroke="#0c1a33" strokeWidth={6} strokeLinejoin="round" /><path d={`M${X} 138V104`} stroke={CR} strokeWidth={7} strokeLinecap="round" />
  {wv(900, 74, 320, 1, '#1f3f70', 0)}<g transform={`translate(430 ${862 + 14 * wave(t, 2)}) rotate(${6 * wave(t, 2, 0.2)})`}><path d="M-110 0H110L76 50H-80Z" fill="#d8452f" stroke={CR} strokeWidth={7} strokeLinejoin="round" /><path d="M0 -4V-140L86 -20H0M-10 -4V-110L-70 -20H-10" fill={CR} stroke="#0c1a33" strokeWidth={6} strokeLinejoin="round" /></g>{wv(970, 84, 384, 1, '#16305a', 1)}{wv(1050, 90, 320, 1, '#0c1f40', 2)}<Gr c={CR} o={0.25} n={500} />
</>;
};

export const Z0754LighthouseMind: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
