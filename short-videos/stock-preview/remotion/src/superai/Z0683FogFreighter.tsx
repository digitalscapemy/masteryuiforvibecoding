import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kapal kargo tanpa kru membelah kabus dengan sapuan radar | kapal beralun, sapu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const b = 9 * wave(t, 2), sw = 360 * 2 * t;
const wv = (y: number, a: number, L: number, k: number, c: string, o: number, i: number) => { let d = `M-20 1100V${y}`; for (let x = -20; x <= 1960; x += 24) d += `L${x} ${(y + a * Math.sin((x / L + k * t) * TAU) + a * 0.4 * Math.sin((x / L * 2 - k * t) * TAU + 1)).toFixed(1)}`; return <path key={i} d={d + 'L1960 1100Z'} fill={c} opacity={o} />; };
return <>
  <Bg c={['#eef3f2', '#d6e3e4', '#b3cdd0']} />{[[420, 300, 560, 190, '#ffffff', 2], [1350, 240, 640, 210, '#fbe9d6', 5], [960, 560, 900, 170, '#ffffff', 7]].map(([x, y, a, c, f, s], i) => <g key={i}><path d={blob(+x, +y, +a, +c, +s, 0.18, t, 12)} fill={f as string} opacity={0.5} /><path d={blob(+x + 30, +y + 10, +a * 0.8, +c * 0.75, +s + 1, 0.22, t, 12)} fill={f as string} opacity={0.5} /></g>)}<circle cx={1350} cy={260} r={70} fill="#f9c9a0" opacity={0.55} />
  <path d={blob(260, 660, 300, 110, 31, 0.2)} fill="#9dbbc0" opacity={0.4} /><path d={blob(1720, 670, 330, 90, 33, 0.2)} fill="#9dbbc0" opacity={0.35} />
  {wv(700, 9, 480, 2, '#8fb6bb', 0.7, 0)}
  <g transform={`translate(960 ${720 + b}) rotate(${1.1 * wave(t, 2, 0.2)})`}>
    {N(3).map((i) => <g key={i} transform={`rotate(0)`}><path d={`M330 -330L${330 + Math.cos((sw - i * 9) * Math.PI / 180) * 900} ${-330 + Math.sin((sw - i * 9) * Math.PI / 180) * 210}L${330 + Math.cos((sw - i * 9 - 13) * Math.PI / 180) * 900} ${-330 + Math.sin((sw - i * 9 - 13) * Math.PI / 180) * 210}Z`} fill="#4fd0c0" opacity={0.3 - i * 0.08} /></g>)}{N(2).map((i) => { const u = mod(t * 4 + i / 2); return <ellipse key={i} cx={330} cy={-330} rx={80 + u * 620} ry={18 + u * 144} fill="none" stroke="#3fb5ab" strokeWidth={5} opacity={0.5 * (1 - u)} />; })}
    {N(4).flatMap((r) => N(8).map((i) => r < [3, 4, 4, 3, 4, 2, 3, 2][i] ? <g key={`${r}${i}`}><rect x={-470 + i * 84} y={-96 - r * 52} width={80} height={49} fill={['#d9694f', '#4f8a97', '#e8b45c', '#7fa88f', '#b7c4c9'][(i * 3 + r * 2) % 5]} opacity={0.9} /><path d={N(5).map((j) => `M${-460 + i * 84 + j * 15} ${-88 - r * 52}v34`).join('')} stroke="#2b4650" strokeWidth={3} opacity={0.25} /></g> : null))}
    <path d="M220 -46V-250H410V-46Z" fill="#e9efee" stroke="#7f9fa6" strokeWidth={5} /><path d="M220 -250H410V-226H220Z" fill="#d9694f" /><path d="M238 -206H392V-172H238Z" fill="#2f5560" /><path d="M330 -250V-330M300 -330H360" stroke="#4d6b74" strokeWidth={9} strokeLinecap="round" /><circle cx={330} cy={-338} r={14} fill="#3fb5ab" />
    <path d="M-560 -50H560C540 30 510 80 470 110H-500C-540 70 -556 10 -560 -50Z" fill="#2f5560" /><path d="M-560 -50H560L552 -18H-556Z" fill="#45707b" /><path d="M-530 62H498L470 110H-500Z" fill="#b5563f" opacity={0.85} /><path d={blob(-200, 10, 240, 44, 9, 0.2)} fill="#5f8a94" opacity={0.4} /><path d={blob(260, 20, 180, 34, 12, 0.2)} fill="#1f3f4a" opacity={0.35} /><Gl x={520} y={-40} r={90} c="#fff0c0" />
  </g>
  {wv(806, 13, 384, 3, '#6fa0a8', 0.9, 1)}{N(9).map((i) => { const x = 440 + i * 130 + 20 * wave(t, 2, i * 0.2); return <path key={i} d={`M${x} ${802 + 8 * wave(t, 3, i * 0.3)}q24 -14 56 0t56 0`} stroke="#eef6f5" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />; })}{wv(890, 16, 640, 2, '#5189938', 0.0, 2)}{wv(890, 16, 640, 2, '#518993', 0.9, 3)}{wv(985, 18, 480, 3, '#3a6d79', 0.9, 4)}
  {N(5).map((i) => { const x = mod(i * 560 + 2800 * t, 2800) - 440; return <g key={i} opacity={0.55}><path d={blob(x, 640 + (i % 3) * 90, 360, 58, 50 + i, 0.16, t, 11)} fill="#f4f8f7" opacity={0.55} /><path d={blob(x + 40, 650 + (i % 3) * 90, 260, 38, 60 + i, 0.16, t, 11)} fill="#ffffff" opacity={0.6} /></g>; })}
  <Gr c="#37565e" o={0.08} n={800} />
</>;
};

export const Z0683FogFreighter: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
