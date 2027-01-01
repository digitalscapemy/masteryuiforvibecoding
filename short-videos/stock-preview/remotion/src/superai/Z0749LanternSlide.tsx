import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** projektor slaid memancar taman bunga di dinding | bunga tumbuh dalam sinar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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

const FW2 = R(7, 11, (r, i) => ({x: 980 + i * 82 + (r() - 0.5) * 30, h: 190 + r() * 330, s: 0.7 + r() * 0.6, p: r() * 0.14, k: i % 3, l: (r() - 0.5) * 60}));
const S0: React.FC = () => {
  const t = (useT() + 0.4) % 1;
const on = 0.94 + 0.06 * wave(t, 9) * wave(t, 4), rl = 360 * 2 * t, C = '#07080c';
return <>
  <Bg c={['#0f1216', '#171a1c', '#0b0d10']} /><rect x={900} y={90} width={980} height={790} fill="#1c1f20" /><path d="M560 560L910 110V860Z" fill="#ffc46a" opacity={0.22 * on} /><path d="M560 560L910 250V720Z" fill="#ffdf9e" opacity={0.18 * on} /><rect x={910} y={110} width={950} height={750} rx={60} fill="#ffb54a" opacity={0.3 * on} /><Gl x={1385} y={490} r={640} ry={500} c="#ffd98a" o={0.8 * on} /><rect x={910} y={110} width={950} height={750} rx={60} fill="none" stroke="#ffe9b8" strokeWidth={5} opacity={0.4} />
  <defs><clipPath id="pj"><rect x={914} y={114} width={942} height={742} rx={56} /></clipPath></defs><g clipPath="url(#pj)"><path d="M900 820Q1150 770 1400 810T1880 790V880H900Z" fill="#2a3a1c" />{FW2.map((f, i) => { const u = mod(t - f.p), g = ss(0.02, 0.42, u) * (1 - ss(0.8, 0.98, u)), bl = ss(0.3, 0.55, u) * (1 - ss(0.78, 0.94, u)), sw = 9 * wave(t, 2, i * 0.13), tx = f.x + (f.l + sw) * g, ty = 820 - f.h * g; return g > 0.01 ? <g key={i}><path d={`M${f.x} 830Q${f.x - 10} ${820 - f.h * g * 0.5} ${tx} ${ty}`} stroke="#3f5a22" strokeWidth={10} fill="none" strokeLinecap="round" />{[0.35, 0.6].map((q, j) => <path key={j} d={`M0 0Q${(j ? -1 : 1) * 40} -34 ${(j ? -1 : 1) * 74} -18Q${(j ? -1 : 1) * 40} 12 0 0Z`} fill="#56782c" transform={`translate(${mix(f.x, tx, q * q)} ${820 - f.h * g * q}) scale(${ss(q * 0.6, q * 0.6 + 0.3, g)})`} />)}<g transform={`translate(${tx} ${ty}) scale(${f.s * bl}) rotate(${sw})`}>{f.k === 0 ? <>{N(8).map((j) => <ellipse key={j} cy={-44} rx={19} ry={38} fill="#c8402a" transform={`rotate(${j * 45})`} />)}<circle r={19} fill="#ffe08a" /></> : f.k === 1 ? <><path d="M-46 0Q-56 -70 -24 -92L-10 -58L0 -98L10 -58L24 -92Q56 -70 46 0Q0 34 -46 0Z" fill="#a3245a" /><path d="M-16 6Q-20 -50 0 -76Q20 -50 16 6Z" fill="#e8649a" /></> : <>{N(12).map((j) => <ellipse key={j} cy={-52} rx={11} ry={32} fill="#fff6df" transform={`rotate(${j * 30})`} />)}<circle r={26} fill="#d98a1f" /></>}</g></g> : null; })}{N(3).map((i) => { const x = 940 + mod(t * 2 + i / 3) * 900, y = 320 + i * 80 + 46 * Math.sin(t * TAU * 4 + i * 2), q = Math.abs(wave(t, 24, i * 0.3)); return <g key={i} transform={`translate(${x} ${y}) rotate(18)`}><path d={`M0 0C${-34 * q - 4} -44 ${-44 * q - 4} 8 0 8C${44 * q + 4} 8 ${34 * q + 4} -44 0 0Z`} fill="#3a2a5a" /></g>; })}</g>
  {R(12, 70, (r) => [r(), r() * 2 - 1, r(), r()]).map((p, i) => { const u = mod(p[0] + t * (p[3] > 0.5 ? 1 : 0) + 0), x = 570 + u * 1240, h = Math.min(370, (x - 560) * 1.05); return <circle key={i} cx={x} cy={500 + p[1] * h * 0.95 + 18 * wave(t, 2, p[2])} r={1.5 + p[2] * 3} fill="#ffe9b8" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
  <rect y={900} width={W} height={190} fill={C} /><path d="M120 900V720H560V900H520V760H160V900Z" fill={C} /><g fill={C}><rect x={190} y={470} width={310} height={210} rx={22} /><path d="M490 510H560V610H490Z" /><rect x={556} y={496} width={34} height={128} rx={10} /><path d="M230 680L206 724H250L264 680ZM430 680L446 724H490L464 680Z" /></g>{[[258, 380], [436, 400]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${rl * (i ? 1 : 1)})`}><circle r={92 - i * 14} fill={C} />{N(5).map((j) => <circle key={j} cy={-50 + i * 8} r={19} fill="#1f2326" transform={`rotate(${j * 72})`} />)}<circle r={12} fill="#3a3f44" /></g>)}<Gl x={590} y={560} r={150} c="#fff0c0" o={on} /><circle cx={590} cy={560} r={30} fill="#fffbe8" />{N(3).map((i) => <rect key={i} x={222 + i * 34} y={590} width={22} height={9} rx={4} fill="#ffb54a" opacity={0.8} />)}
</>;
};

export const Z0749LanternSlide: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
