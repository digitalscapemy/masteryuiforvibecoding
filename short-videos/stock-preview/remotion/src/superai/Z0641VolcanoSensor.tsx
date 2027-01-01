import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** sensor atas gunung berapi membaca gegaran | asap, jalur seismik */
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
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const CR = [1180, 400];
const S0: React.FC = () => {
  const t = useT();
const wv = (y: number, a: number, n: number, k: number, c: string, e: string, i: number) => { const L = 1920 / n, o = -L * k * t; let d = `M${-L * 2 + o} 1100V${y}`, f = ''; for (let j = -2; j < n + k + 2; j++) { d += `q${L * 0.3} ${-a * 1.3} ${L * 0.62} ${-a * 0.25}t${L * 0.38} ${a * 0.25}`; f += `M${j * L + L * 0.12 + o} ${y - a * 0.28}q${L * 0.22} ${-a * 0.62} ${L * 0.44} ${a * 0.1}M${j * L + L * 0.2 + o} ${y + a * 0.16}q${L * 0.2} ${-a * 0.5} ${L * 0.4} ${a * 0.1}`; } return <g key={i}><path d={d + `V1100Z`} fill={c} /><path d={f} stroke={e} strokeWidth={6} fill="none" strokeLinecap="round" /></g>; };
return <>
  <Bg c={['#f3e2bf', '#f6d9a8', '#eeb07c']} /><circle cx={430} cy={330} r={120} fill="#d8452f" />
  <path d={N(26).map((i) => `M${(i * 311) % 1900} ${60 + i * 26}h${120 + (i * 47) % 200}`).join('')} stroke="#e7c48c" strokeWidth={5} strokeLinecap="round" />
  {N(7).map((i) => { const u = mod(t * 2 + i / 7), x = CR[0] + 30 + u * 420 + 26 * Math.sin(u * 7), y = CR[1] - 20 - u * 250, r = 34 + u * 110; return <g key={i} opacity={Math.min(1, u * 8, (1 - u) * 3)}><path d={blob(x, y, r * 1.25, r, 60 + i, 0.14, t)} fill="#3a3554" /><path d={`M${x - r * 0.6} ${y + r * 0.2}a${r * 0.6} ${r * 0.5} 0 0 1 ${r} ${-r * 0.5}M${x - r * 0.2} ${y + r * 0.4}a${r * 0.45} ${r * 0.4} 0 0 1 ${r * 0.8} ${-r * 0.4}`} stroke="#f3e2bf" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
  <path d="M560 900C820 820 980 640 1100 400L1140 418L1180 398L1216 420L1262 400C1370 620 1560 810 1830 900Z" fill="#2c3263" /><path d="M1100 400L1140 418L1180 398L1216 420L1262 400L1310 500L1270 480L1236 560L1200 490L1166 580L1130 484L1060 490Z" fill="#d8452f" />
  <path d={N(44).map((i) => { const s = (i / 43 - 0.5) * 2, x0 = CR[0] + s * 110, y0 = 560 + Math.abs(s) * 20; return `M${x0 + s * 40} ${y0 + (i % 5) * 18}L${CR[0] + s * (300 + (i % 4) * 70)} ${790 + (i % 3) * 34}`; }).join('')} stroke="#566098" strokeWidth={4} strokeLinecap="round" />
  <path d={`M1176 410q-20 60 6 110t-8 130`} stroke="#ffb13d" strokeWidth={14} strokeLinecap="round" fill="none" strokeDasharray="50 30" strokeDashoffset={-t * 80 * 4} />
  {[[905, 690], [1420, 640], [1600, 790]].map(([x, y], i) => <g key={i}>{N(3).map((j) => { const u = mod(t * 3 + j / 3 + i * 0.2); return <circle key={j} cx={x} cy={y - 84} r={16 + u * 90} fill="none" stroke="#fff3d6" strokeWidth={6} opacity={1 - u} />; })}<path d={`M${x - 30} ${y + 14}L${x} ${y - 70}L${x + 30} ${y + 14}M${x - 18} ${y - 18}H${x + 18}`} stroke="#fff3d6" strokeWidth={8} fill="none" strokeLinejoin="round" /><circle cx={x} cy={y - 84} r={15} fill="#ffb13d" stroke="#2c3263" strokeWidth={5} /></g>)}
  {wv(900, 70, 7, 1, '#4f78a8', '#f3e2bf', 0)}{wv(965, 84, 6, 1, '#31568c', '#f3e2bf', 1)}{wv(1040, 96, 5, 1, '#1f3765', '#f3e2bf', 2)}
  <g transform={`translate(430 ${905 + wave(t, 2) * 8}) rotate(${wave(t, 2, 0.2) * 3})`}><path d="M-90 0H90L62 40H-60Z" fill="#d8452f" stroke="#1f3765" strokeWidth={6} strokeLinejoin="round" /><path d="M-10 0V-110M-10 -100L60 -20H-10" fill="#f3e2bf" stroke="#1f3765" strokeWidth={6} strokeLinejoin="round" /></g>
  <Gr c="#2c3263" o={0.14} n={700} />
</>;
};

export const Z0641VolcanoSensor: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
