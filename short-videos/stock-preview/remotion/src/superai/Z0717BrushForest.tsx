import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** hutan batang berus cat, daun titik cat | cat menitis, daun tumbuh */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const BR = [[210, 900, 1.05, '#f2705a', 0], [520, 940, 1.25, '#f4b43f', 1], [860, 900, 0.95, '#4fb58f', 2], [1180, 950, 1.3, '#4f93d8', 3], [1500, 910, 1.05, '#a673d0', 4], [1780, 945, 1.2, '#ef7fa8', 5]] as [number, number, number, string, number][];
const S0: React.FC = () => {
  const t = useT();
return <>
  <Bg c={['#fdf8ee', '#f8efe0']} />{[[380, 260, 480, 190, '#d3e9f2', 3], [1300, 220, 620, 200, '#fbe3d2', 6], [960, 560, 1000, 180, '#e3f0dc', 9]].map(([x, y, a, b, c, s], i) => <g key={i}><path d={blob(+x, +y, +a, +b, +s, 0.22, t, 12)} fill={c as string} opacity={0.55} /><path d={blob(+x + 40, +y + 12, +a * 0.8, +b * 0.76, +s + 1, 0.26, t, 12)} fill={c as string} opacity={0.5} /></g>)}
  {N(9).map((i) => { const x = 60 + i * 230, c = BR[(i * 5 + 2) % 6][3], s = 1.5 * wave(t, 1, i * 0.13); return <g key={i} opacity={0.35} transform={`rotate(${s} ${x} 800)`}><path d={`M${x - 9} 800L${x - 7} 520H${x + 7}L${x + 9} 800Z`} fill="#b99a78" /><path d={`M${x - 26} 530C${x - 60} 440 ${x - 22} 380 ${x} 330C${x + 22} 380 ${x + 60} 440 ${x + 26} 530Z`} fill={c} /></g>; })}
  <path d="M-20 800Q400 720 860 790T1940 770V1100H-20Z" fill="#b9d8a8" opacity={0.75} /><path d="M-20 880Q500 800 1000 880T1940 850V1100H-20Z" fill="#8fbf86" opacity={0.8} />
  {BR.map(([x, y, s, c, k]) => { const sw = 1.6 * wave(t, 1, k * 0.17); return <g key={k} transform={`translate(${x} ${y}) scale(${s}) rotate(${sw})`}><path d={blob(20, 8, 110, 16, k + 70, 0.2)} fill="#4a6a44" opacity={0.3} /><path d="M-13 8L-20 -260H20L13 8Z" fill="#d99a5f" /><path d="M-13 8L-20 -260H-6L-4 8Z" fill="#f0bd84" /><path d="M-24 -256H24L28 -340H-28Z" fill="#9fb0ba" /><path d="M-24 -262H24M-26 -290H26M-27 -322H27" stroke="#6f828e" strokeWidth={5} /><path d={`M-30 -338C-96 -400 -76 -500 -36 -560C-20 -590 ${-6 + sw * 4} -620 ${10 + sw * 6} -650C22 -610 52 -580 66 -530C92 -460 80 -390 30 -338Z`} fill={c} opacity={0.75} /><path d={`M-14 -338C-60 -400 -44 -480 -14 -540C0 -570 ${4 + sw * 4} -590 ${10 + sw * 6} -640C16 -590 34 -560 40 -510C54 -440 44 -390 14 -338Z`} fill={sh(c, -0.15)} opacity={0.4} /><path d="M-40 -520C-62 -470 -66 -420 -46 -380" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.55} />
    {N(3).map((j) => { const u = mod(t * 2 + j / 3 + k * 0.15), L = ss(0, 0.5, u) * 74, xx = -34 + j * 34; return <g key={j}><path d={`M${xx - 7} -350V${-338 + L * 0.9}a7 9 0 0 0 14 0V-350Z`} fill={c} opacity={0.8 * (1 - ss(0.7, 1, u))} />{u > 0.5 && <path d={`M${xx} ${-262 + (u - 0.5) ** 2 * 1000}c9 14 9 24 0 26c-9 -2 -9 -12 0 -26Z`} fill={c} opacity={1 - ss(0.9, 1, u)} />}</g>; })}</g>; })}
  {R(8, 26, (r, i) => ({x: r() * 1920, p: r(), c: BR[i % 6][3], s: 0.7 + r() * 0.8, k: 1 + (i % 2)})).map((l, i) => { const u = mod(t * l.k + l.p); return <path key={i} d="M0 0C14 -22 42 -22 54 0C40 18 14 18 0 0Z" fill={l.c} opacity={0.75 * Math.min(1, u * 6, (1 - u) * 6)} transform={`translate(${l.x + 90 * Math.sin(u * 7 + i)} ${240 + u * 760}) rotate(${80 * Math.sin(u * 9 + i)}) scale(${l.s})`} />; })}
  <path d="M-20 1000Q480 930 980 1000T1940 975V1100H-20Z" fill="#6fa873" opacity={0.9} />{N(30).map((i) => <path key={i} d={`M${i * 66} 1060q${6 + 6 * wave(t, 2, i * 0.1)} -40 ${14 + 10 * wave(t, 2, i * 0.1)} -62`} stroke="#4f8a5c" strokeWidth={7} fill="none" strokeLinecap="round" />)}<Gr c="#7a5a3a" o={0.07} n={700} />
</>;
};

export const Z0717BrushForest: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
