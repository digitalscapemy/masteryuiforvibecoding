import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 960, CY = 545;
const TW = rg(11, 26, (r, i) => { const o = r() * TAU, n = 150, R0 = 360 + (r() - 0.5) * 62, am = 12 + r() * 26, k = 5 + Math.floor(r() * 5), p = r() * TAU, tr = 0.9 + r() * 0.5; return {d: poly(seq(n).map((j) => { const u = j / (n - 1), a = o + u * TAU * tr, R = R0 + Math.sin(a * k + p) * am + (u - 0.5) * 26 + Math.max(0, u - 0.94) * 700 * (r() > 0.5 ? 1 : 0.4); return [CX + Math.cos(a) * R, CY + Math.sin(a) * R]; }), false), w: 4 + r() * 7, c: ['#6b4a30', '#86603f', '#54381f', '#9c7650'][i % 4], s: i / 26}; });
export const X0076GrapevineWreath: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.74), un = (s: number) => { const a = ss(s * 0.34, s * 0.34 + 0.2, u), b = ss(0.82 + (1 - s) * 0.06, 0.93 + (1 - s) * 0.06, u); return [a, b]; }, gr = (s: number) => ss(0.5 + s * 0.14, 0.58 + s * 0.14, u) - ss(0.8 + s * 0.04, 0.86 + s * 0.04, u);
  return (
    <Svg bg="#f5f2ec">
      <defs><RG id="b" c={['#ffffff', '#f6f3ed .6', '#dcd5c8']} r={0.8} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(9).map((i) => <path key={i} d={`M0 ${i * 135 - 6}H1920`} stroke="#d9d2c4" strokeWidth={4} />)}{rg(2, 60, (r, i) => <path key={i} d={`M${r() * W} ${r() * H}h${60 + r() * 160}`} stroke="#e6e0d4" strokeWidth={2} />)}
      {TW.map((w, i) => { const [a, b] = un(w.s); return a - b > 0.003 && <path key={`s${i}`} d={w.d} pathLength={1} strokeDasharray={`${a - b} 2`} strokeDashoffset={-b} stroke="#8a7a62" strokeWidth={w.w} fill="none" opacity={0.16} transform="translate(14 22)" />; })}
      {TW.map((w, i) => { const [a, b] = un(w.s); return a - b > 0.003 && <g key={i} fill="none" strokeLinecap="round"><path d={w.d} pathLength={1} strokeDasharray={`${a - b} 2`} strokeDashoffset={-b} stroke={mix(w.c, '#2a1a0e', 0.35)} strokeWidth={w.w + 2.5} /><path d={w.d} pathLength={1} strokeDasharray={`${a - b} 2`} strokeDashoffset={-b} stroke={w.c} strokeWidth={w.w} /><path d={w.d} pathLength={1} strokeDasharray={`${a - b} 2`} strokeDashoffset={-b} stroke={mix(w.c, '#ffffff', 0.4)} strokeWidth={w.w * 0.22} transform="translate(-1.5 -1.5)" /></g>; })}
      {seq(34).map((i) => { const a = 1.9 + (i / 34) * 2.6, k = gr(Math.abs(i - 17) / 17), R = 360 + (i % 3 - 1) * 46, s = i % 2 ? 1 : -1, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R; return k > 0.01 && <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90 * (i < 17 ? -1 : 1) + s * 44 + 3 * wave(t, 2, i * 0.07)}) scale(${k})`}><path d="M0 0C14 -26 52 -40 84 -22C92 4 60 34 26 26C10 20 2 10 0 0Z" fill={['#8fb3a2', '#6f9a8a', '#a9c6b4', '#5f8a7c'][i % 4]} stroke="#3f6a5c" strokeWidth={2.4} /><path d="M4 0Q40 -2 76 -12" stroke="#3f6a5c" strokeWidth={2} fill="none" /></g>; })}
      {seq(13).map((i) => { const k = gr(0.4 + (i / 13) * 0.6), a = Math.PI + (i - 6) * 0.045 + (i % 2) * 0.05, R = 340 + (i % 3) * 30; return k > 0.01 && <g key={i} transform={`translate(${CX + Math.cos(a) * R} ${CY + Math.sin(a) * R}) scale(${k})`}><circle r={18} fill="#c9302f" stroke="#6b0f1c" strokeWidth={2.6} /><path d="M-8 -5Q-5 -11 2 -11" stroke="#fff" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>; })}
    </Svg>
  );
};
