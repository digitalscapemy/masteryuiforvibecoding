import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 1270, F = 2200;
type V = [number, number, number];
const TRI: {p: V[]; c: string}[] = (() => {
  const r = mulberry32(77), o: {p: V[]; c: string}[] = [];
  ([[250, 430, 150], [350, 590, 225], [470, 750, 300], [610, 900, 372]] as number[][]).forEach(([y0, y1, R], k) => {
    const n = 11, mid = seq(n).map((i) => { const a = ((i + r() * 0.5) / n) * TAU, q = R * (0.5 + r() * 0.1); return [Math.cos(a) * q, y0 + (y1 - y0) * (0.5 + r() * 0.08), Math.sin(a) * q] as V; }), low = seq(n).map((i) => { const a = ((i + 0.5 + r() * 0.4) / n) * TAU, q = R * (0.9 + r() * 0.16); return [Math.cos(a) * q, y1 - r() * 34, Math.sin(a) * q] as V; });
    const c = ['#37c2a8', '#26ab98', '#1a9289', '#12797a'][k];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; o.push({p: [[0, y0, 0], mid[i], mid[j]], c}, {p: [mid[i], low[i], mid[j]], c}, {p: [mid[j], low[i], low[j]], c}, {p: [low[i], [0, y1 - 60, 0], low[j]], c: '#0b4f56'}); }
  });
  return o;
})();
const GEM = rg(9, 17, (r, i) => { const u = 0.16 + (i / 17) * 0.82; return {a: i * 2.4 + r() * 0.3, y: 300 + u * 560, R: 60 + u * 320, s: 15 + r() * 9, c: ['#ffd166', '#ff6f91', '#fff1e6', '#ff9671'][i % 4]}; });
export const X0010FacetTree: React.FC = () => {
  const t = useT();

  const a0 = TAU * t, ca = Math.cos(a0), sa = Math.sin(a0), la = -2.2 + 0.5 * Math.sin(TAU * t), L = [Math.cos(la) * 0.72, -0.55, Math.sin(la) * 0.72 - 0.2];
  const rot = (v: V): V => [v[0] * ca - v[2] * sa, v[1], v[0] * sa + v[2] * ca], pr = (v: V) => { const k = F / (F + v[2]); return [CX + v[0] * k, 600 + (v[1] - 600) * k + v[2] * 0.14 * k]; };
  const fs = TRI.map((f) => { const p = f.p.map(rot), u = [0, 1, 2].map((i) => p[1][i] - p[0][i]), v = [0, 1, 2].map((i) => p[2][i] - p[0][i]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(...n); n = n.map((q) => q / m); const cen = [0, 1, 2].map((i) => (p[0][i] + p[1][i] + p[2][i]) / 3); if (n[0] * cen[0] + n[2] * cen[2] < 0 && f.c !== '#0b4f56') n = n.map((q) => -q); const d = n[0] * L[0] + n[1] * L[1] + n[2] * L[2]; return {z: cen[2], d: poly(p.map(pr)), c: d > 0 ? mix(f.c, '#e8fff0', cl(d) * 0.62) : mix(f.c, '#3a2a6b', cl(-d) * 0.6)}; });
  const gs = GEM.map((g) => { const p = rot([Math.cos(g.a) * g.R * 0.86, g.y, Math.sin(g.a) * g.R * 0.86]), q = pr(p); const s = g.s; return {z: p[2] - 40, x: q[0], y: q[1], s, c: g.c}; });
  const all = [...fs.map((f) => ({z: f.z, e: <path d={f.d} fill={f.c} stroke={f.c} strokeWidth={0.8} />})), ...gs.map((g) => ({z: g.z, e: <g transform={`translate(${g.x} ${g.y})`}><path d={poly([[0, -g.s], [g.s, 0], [0, 0]])} fill={mix(g.c, '#ffffff', 0.25)} /><path d={poly([[0, -g.s], [-g.s, 0], [0, 0]])} fill={mix(g.c, '#ffffff', 0.6)} /><path d={poly([[0, g.s * 1.2], [g.s, 0], [0, 0]])} fill={mix(g.c, '#5a1f4a', 0.35)} /><path d={poly([[0, g.s * 1.2], [-g.s, 0], [0, 0]])} fill={g.c} /></g>}))].sort((a, b) => b.z - a.z);
  return (
    <Svg bg="#f7b7c0">
      <defs><RG id="b" c={['#ffe3df', '#fbbfc8 .55', '#e890a8']} x={0.45} y={0.35} r={0.85} /><LG id="p" h c={['#ffd7d8', '#f59fb4 .6', '#cf6f92']} /><RG id="s" c={['#7a2a58 0 .6', '#7a2a58 .55 .25', '#7a2a58 1 0']} /><LG id="fl" c={['#ee9db1', '#fbc6cc']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect y={905} width={W} height={175} fill="url(#fl)" opacity={0.7} />
      <circle cx={CX} cy={520} r={430} fill="#fff" opacity={0.18} /><path d={poly([[180, 905], [330, 640], [480, 905]])} fill="#f59fb4" opacity={0.5} /><path d={poly([[330, 640], [480, 905], [390, 905]])} fill="#d97a98" opacity={0.45} />
      <ellipse cx={CX + 90} cy={1028} rx={560} ry={44} fill="url(#s)" />
      <path d={`M${CX - 430} 952V1000A430 54 0 0 0 ${CX + 430} 1000V952Z`} fill="url(#p)" /><ellipse cx={CX} cy={952} rx={430} ry={54} fill="#ffe1df" /><ellipse cx={CX + 40} cy={952} rx={300} ry={34} fill="url(#s)" />
      <path d={`M${CX - 42} 860V948A42 9 0 0 0 ${CX + 42} 948V860Z`} fill="#b5654f" /><path d={`M${CX + 8} 860V957A42 9 0 0 0 ${CX + 42} 948V860Z`} fill="#7f3b46" />
      {all.map((q, i) => <React.Fragment key={i}>{q.e}</React.Fragment>)}
      <g transform={`translate(${CX} 216)`}>{seq(5).map((i) => <g key={i} transform={`scale(${Math.abs(Math.cos(a0)) * 0.55 + 0.45} 1) rotate(${i * 72})`}><path d="M0 0L-17 -24L0 -62Z" fill="#fff0b8" /><path d="M0 0L17 -24L0 -62Z" fill="#f2b33e" /></g>)}</g>
    </Svg>
  );
};
