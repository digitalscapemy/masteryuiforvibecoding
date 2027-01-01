import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const CX = 960, CY = 430, F = 1900;
type V = number[];
export const X0068StarTopper: React.FC = () => {
  const t = useT();

  const a = TAU * t, rot = (v: V) => { const x = v[0] * Math.cos(a) + v[2] * Math.sin(a), z = -v[0] * Math.sin(a) + v[2] * Math.cos(a), c = Math.cos(0.16), s = Math.sin(0.16); return [x, v[1] * c - z * s, v[1] * s + z * c]; }, pr = (v: V) => { const k = F / (F + v[2]); return [CX + v[0] * k, CY + v[1] * k]; };
  const pt = (i: number) => { const q = i % 2 ? 128 : 300, b = -Math.PI / 2 + (i * Math.PI) / 5; return [Math.cos(b) * q, Math.sin(b) * q, 0]; };
  const L = [-0.45, -0.6, -0.66];
  const fs = [-1, 1].flatMap((s) => seq(10).map((i) => { const P = [[0, 0, s * 105], pt(i), pt((i + 1) % 10)].map(rot), u = P[1].map((q, k) => q - P[0][k]), v = P[2].map((q, k) => q - P[0][k]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(...n); n = n.map((q) => (q / m) * -s); const vis = n[2] < 0.02, d = cl(n[0] * L[0] + n[1] * L[1] + n[2] * L[2]), sp = Math.max(0, d - 0.86) * 7; return {z: (P[0][2] + P[1][2] + P[2][2]) / 3, vis, d: poly(P.map(pr)), c: mix(mix('#7a3f0c', '#f7c648', Math.min(1, d * 1.25)), '#fffbe2', cl(sp + (d > 0.7 ? 0.18 : 0)))}; })).filter((f) => f.vis).sort((p, q) => q.z - p.z);
  return (
    <Svg bg="#0a1a3f">
      <defs><RG id="b" c={['#2f5aa8', '#143070 .4', '#07122f']} y={0.4} r={0.8} /><RG id="g" c={['#fff0b8 0 .9', '#ffc94a .25 .45', '#ffc94a 1 0']} /><LG id="ry" c={['#ffe9a0 0 .5', '#ffe9a0 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <g transform={`rotate(${t * 30} ${CX} ${CY})`}>{seq(24).map((i) => <path key={i} transform={`translate(${CX} ${CY}) rotate(${i * 15})`} d={`M0 0L${i % 2 ? -16 : -34} -1300H${i % 2 ? 16 : 34}Z`} fill="#ffe08a" opacity={i % 2 ? 0.05 : 0.085} />)}</g>
      {rg(7, 46, (r, i) => { const x = r() * W, y = r() * H, s = 10 + r() * 26; return <path key={i} d={poly([[x, y - s], [x + s * 0.8, y + s * 0.5], [x - s * 0.8, y + s * 0.5]])} fill={['#5f8ae0', '#8fb4ff', '#ffe08a'][i % 3]} opacity={0.08 + 0.16 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r()))} transform={`rotate(${r() * 120} ${x} ${y})`} />; })}
      <circle cx={CX} cy={CY} r={560} fill="url(#g)" opacity={0.6 + 0.08 * wave(t, 2)} />
      {[[690, 400, 1, 150], [820, 560, 2, 230], [960, 760, 3, 330]].map(([y, w, k, h], i) => <g key={i}>{seq(5).map((j) => { const x0 = CX + (j / 5 - 0.5) * 2 * (w as number), x1 = CX + ((j + 1) / 5 - 0.5) * 2 * (w as number), c = ['#0e4a44', '#176a5c', '#2b9078', '#1a7263', '#0c403c'][j]; return <path key={j} d={poly([[CX, (y as number) - (i === 0 ? 10 : 60)], [x1, (y as number) + (h as number) - Math.abs(j - 1.5) * 12], [(x0 + x1) / 2, (y as number) + (h as number) + 26], [x0, (y as number) + (h as number) - Math.abs(j - 2.5) * 12]])} fill={mix(c, '#ffe08a', i === 0 ? 0.16 : 0.05)} />; })}{k > 0 && null}</g>).reverse()}
      <path d={poly([[CX - 24, 670], [CX + 24, 670], [CX + 42, 744], [CX - 42, 744]])} fill="#a8701c" /><path d={poly([[CX, 670], [CX + 24, 670], [CX + 42, 744], [CX, 744]])} fill="#6b400c" />
      {fs.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} strokeWidth={1} />)}
      {[0.1, 0.35, 0.6, 0.85].map((c, i) => { const k = pulse(t, c, 0.03), p = [[-90, -60], [60, -190], [170, -70], [-40, 110]][i]; return <g key={i} transform={`translate(${CX + p[0]} ${CY + p[1]}) scale(${k})`}><path d="M0 -110Q5 -5 110 0Q5 5 0 110Q-5 5 -110 0Q-5 -5 0 -110Z" fill="#fff" /></g>; })}
      <Snow t={t} n={70} s={4} r={[2, 5]} />
    </Svg>
  );
};
