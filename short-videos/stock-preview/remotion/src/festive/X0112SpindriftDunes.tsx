import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const N = 44;
const f = (l: number, x: number) => { const u = l / (N - 1), y = 430 + u ** 1.55 * 680, a = 12 + u * 92; return y - a * (0.55 * Math.sin(x / (210 + u * 330) + l * 0.34) + 0.35 * Math.abs(Math.sin(x / (330 + u * 420) - l * 0.21 + 1)) + 0.14 * Math.sin(x / (80 + u * 90) + l)); };
export const X0112SpindriftDunes: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#e6e1f2">
      <defs><LG id="s" c={['#b9b4dc', '#dcd3ea .5', '#f9e3dc .95']} /><RG id="g" c={['#fff8ea 0 .95', '#ffe9d8 .35 .5', '#ffe9d8 1 0']} /></defs>
      <rect width={W} height={620} fill="url(#s)" /><circle cx={1380} cy={350} r={330} fill="url(#g)" opacity={0.9 + 0.1 * wave(t, 1)} /><circle cx={1380} cy={350} r={58} fill="#fffaf0" />
      <path d="M0 440L300 372L520 410L860 340L1150 404L1500 360L1920 424V620H0Z" fill="#c9c2e2" opacity={0.7} />
      {seq(N).map((l) => { const u = l / (N - 1), pts = seq(97).map((i) => [i * 20, f(l, i * 20)]), lit = 0.5 + 0.5 * Math.sin(l * 0.9), c = mix(mix('#d6cfea', '#ffffff', 0.55 + 0.45 * lit), '#8f86bd', 0.1 + 0.22 * (1 - lit) * u); return <g key={l}><path d={`${poly(pts, false)}L1920 1100L0 1100Z`} fill={c} /><path d={poly(pts, false)} stroke={lit > 0.5 ? '#ffffff' : '#a39ace'} strokeWidth={1.2 + u * 2.4} fill="none" opacity={0.75} /></g>; })}
      {seq(N - 2).flatMap((l) => rg(l + 50, 7, (r, i) => { const u = l / (N - 1), k = 1 + (i % 3 === 0 ? 1 : 0), p = mod(r() + t * k), L = 90 + r() * 260, x0 = p * (W + 900) - 500, op = Math.sin(p * Math.PI) * (0.35 + 0.6 * r()), n = 12, lift = 6 + r() * 26 * (0.3 + u); return <path key={`${l}-${i}`} d={poly(seq(n).map((q) => { const x = x0 + (q / (n - 1)) * L; return [x, f(l, x) - lift * Math.sin((q / (n - 1)) * Math.PI) - 3]; }), false)} stroke="#ffffff" strokeWidth={1.4 + u * 4.2} fill="none" strokeLinecap="round" opacity={op} />; }))}
      {rg(6, 150, (r, i) => { const k = 2 + (i % 2), p = mod(r() + t * k), v = r(), y = 430 + v * v * 640; return <circle key={i} cx={p * (W + 100) - 50} cy={y + 24 * Math.sin(p * 9 + i)} r={1.2 + v * 4.6} fill="#fff" opacity={0.55 + 0.4 * r()} />; })}
    </Svg>
  );
};
