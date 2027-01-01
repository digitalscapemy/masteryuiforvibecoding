import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** tompok dakwat simetri membuka seperti sayap | mekar, lipat */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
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

const BL = [[60, -40, 250, 190, '#8f4fc4', 0], [250, -170, 260, 170, '#c04fa8', 0.05], [330, -20, 190, 150, '#e8649a', 0.1], [190, 170, 210, 180, '#6a4fc9', 0.07], [90, 260, 110, 130, '#e8649a', 0.14], [400, -240, 130, 90, '#f29bb5', 0.16], [40, -250, 60, 100, '#4a3a9a', 0.12], [300, 190, 90, 80, '#f2a86a', 0.2]] as [number, number, number, number, string, number][];
const S0: React.FC = () => {
  const t = (useT() + 0.45) % 1;
const br = 1 + 0.03 * wave(t, 2), fo = 1 - 0.1 * (0.5 + 0.5 * wave(t, 2));
return <>
  <Bg c={['#fffdf8', '#faf3ea', '#f1e4dc']} r={[960, 520, 1200]} /><path d="M960 0V1080" stroke="#d9c7ba" strokeWidth={5} opacity={0.6} /><path d="M964 0V1080" stroke="#fff" strokeWidth={4} />
  {[-1, 1].map((s) => <g key={s} transform={`translate(960 530) scale(${s * fo * br} ${br})`}>{BL.map(([x, y, a, b, c, o], i) => { const u = mod(t - o), g = ss(0.02, 0.42, u) * (1 - ss(0.74, 0.98, u) * 0.25), op = ss(0.02, 0.12, u) * (1 - ss(0.7, 0.97, u)); return <g key={i} opacity={op}>{[1.16, 1, 0.8, 0.55].map((k, j) => <path key={j} d={blob(x * (0.35 + 0.65 * g), y * (0.35 + 0.65 * g), a * g * k + 4, b * g * k + 4, i * 7 + j + 3, 0.2 + j * 0.05, t, 13)} fill={j === 3 ? sh(c, 0.3) : c} opacity={[0.16, 0.3, 0.26, 0.24][j]} />)}<path d={blob(x * (0.35 + 0.65 * g), y * (0.35 + 0.65 * g), a * g + 4, b * g + 4, i * 7 + 4, 0.25, t, 13)} fill="none" stroke={sh(c, -0.25)} strokeWidth={4} opacity={0.35} /></g>; })}
    {R(6, 34, (r) => ({a: r() * 2.9 - 1.5, d: 300 + r() * 290, s: 4 + r() * 15, p: r(), c: Math.floor(r() * 4)})).map((q, i) => { const u = mod(t - q.p * 0.2), g = ss(0.05, 0.4, u), op = g * (1 - ss(0.68, 0.96, u)); return <circle key={i} cx={Math.cos(q.a) * q.d * (0.5 + 0.5 * g)} cy={Math.sin(q.a) * q.d * (0.5 + 0.5 * g) * 0.8} r={q.s * g} fill={['#8f4fc4', '#e8649a', '#6a4fc9', '#f2a86a'][q.c]} opacity={op * 0.6} />; })}</g>)}
  <g opacity={trap(t, 0.12, 0.34, 0.66, 0.9)}><path d={`M960 250C984 330 980 640 960 800C940 640 936 330 960 250Z`} fill="#3a2a72" opacity={0.75} /><path d={`M956 262C930 190 890 160 860 150M964 262C990 190 1030 160 1060 150`} stroke="#3a2a72" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} /></g><Gr c="#7a5a6a" o={0.08} n={800} />
</>;
};

export const Z0742BlotWings: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
