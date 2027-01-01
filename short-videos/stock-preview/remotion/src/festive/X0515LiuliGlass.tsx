import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0515LiuliGlass: React.FC = () => {
  const t = useT(), X = 1250, Y = 530, LD = '#1a0e0a', lx = X + Math.cos(TAU * t) * 190, ly = Y + Math.sin(TAU * t) * 210, gl = (p: number[][], c: string, k: any) => { const m = [0, 1].map((e) => p.reduce((s, q) => s + q[e], 0) / p.length), d = Math.hypot(m[0] - lx, m[1] - ly) / 430, v = Math.exp(-d * d * 1.3) * (0.92 + 0.08 * wave(t, 5)), tw = 0.5 + 0.5 * wave(t, 2, m[0] * 0.003 + m[1] * 0.004); return <g key={k}><path d={poly(p)} fill={mix(mix(c, '#080406', 0.34 - tw * 0.1), mix(c, '#fff3c8', 0.55), v)} stroke={LD} strokeWidth={8} strokeLinejoin="round" /></g>; };
  const G = ['#1f9a6c', '#e89a2c', '#c9283a', '#2f6fc4', '#f2d27a', '#7a3fa8'], oct = (r: number, a = Math.PI / 8) => ar(8, (i) => [X + Math.cos((i / 8) * TAU + a) * r, Y + Math.sin((i / 8) * TAU + a) * r]), O = [oct(430), oct(330), oct(225), oct(120)];
  return (
    <Svg bg="#120a0c">
      <defs><Rg id="bg" a={[X, Y, 1200]} u s={[[0, '#4a1f16'], [0.5, '#22100f'], [1, '#0a0506']]} /><Lg id="fr" a={[0, 0, 1, 1]} s={[[0, '#b5562c'], [0.5, '#6e2a18'], [1, '#3a120c']]} /></defs><Full f="url(#bg)" />
      {ar(9, (j) => ar(8, (i) => { const x = 60 + i * 92, y = 50 + j * 124; return x > X - 520 ? null : <path key={j + '-' + i} d={`M${x} ${y}h72v104h-72ZM${x + 18} ${y + 18}h36v68h-36ZM${x} ${y + 52}h18M${x + 54} ${y + 52}h18M${x + 36} ${y}v18M${x + 36} ${y + 86}v18`} stroke="#4a1f18" strokeWidth={6} fill="none" opacity={0.6} />; }))}
      <g opacity={0.5}>{ar(10, (i) => { const a = (i / 10) * TAU + Math.sin(TAU * t) * 0.1; return <path key={i} d={poly([[X + Math.cos(a - 0.05) * 400, Y + Math.sin(a - 0.05) * 400], [X + Math.cos(a + 0.05) * 400, Y + Math.sin(a + 0.05) * 400], [X + Math.cos(a + 0.12) * 1500, Y + Math.sin(a + 0.12) * 1500], [X + Math.cos(a - 0.12) * 1500, Y + Math.sin(a - 0.12) * 1500]])} fill={G[i % 6]} opacity={f1(0.12 + 0.06 * wave(t, 1, i / 10))} />; })}</g>
      <path d={poly(oct(500))} fill="url(#fr)" /><path d={poly(oct(500))} fill="none" stroke="#f0b65a" strokeWidth={6} /><path d={poly(oct(446))} fill={LD} stroke="#f0b65a" strokeWidth={5} />{oct(474).map(([x, y], i) => <g key={i}><circle cx={f1(x)} cy={f1(y)} r={15} fill="#f0b65a" /><circle cx={f1(x - 4)} cy={f1(y - 4)} r={5} fill="#fff3c8" /></g>)}
      {ar(8, (i) => { const a = O[0][i], b = O[0][(i + 1) % 8], c = O[1][(i + 1) % 8], d = O[1][i], m = (p: number[], q: number[], k = 0.5) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)], e = m(a, b, 0.34), f = m(a, b, 0.66), g = m(d, c, 0.34), h = m(d, c, 0.66); return [gl([a, e, g, d], G[(i * 2) % 6], i + 'a'), gl([e, f, h, g], G[4], i + 'b'), gl([f, b, c, h], G[(i * 2 + 1) % 6], i + 'c')]; })}
      {ar(8, (i) => { const a = O[1][i], b = O[1][(i + 1) % 8], c = O[2][(i + 1) % 8], d = O[2][i], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return [gl([a, m, d], G[i % 2 ? 0 : 3], i + 'd'), gl([m, c, d], G[1], i + 'e'), gl([m, b, c], G[i % 2 ? 3 : 0], i + 'f')]; })}
      {ar(8, (i) => { const a = O[2][i], b = O[2][(i + 1) % 8], c = O[3][(i + 1) % 8], d = O[3][i], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2]; return [gl([a, m, n, d], G[2], i + 'g'), gl([m, b, c, n], G[5], i + 'h')]; })}
      {ar(8, (i) => gl([O[3][i], O[3][(i + 1) % 8], [X, Y]], i % 2 ? G[4] : G[1], i + 'i'))}<circle cx={X} cy={Y} r={34} fill={mix('#c9283a', '#ffd0b0', 0.5 + 0.3 * wave(t, 2))} stroke={LD} strokeWidth={8} />
      {[...O[0], ...O[1], ...O[2], ...O[3]].map(([x, y], i) => <circle key={i} cx={f1(x)} cy={f1(y)} r={7} fill="#5a3a28" />)}<Glow x={lx} y={ly} r={330} c="#fff0c0" o={0.34} />
      {rng(4, 40, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(r() * W)} cy={f1(H - k * H)} r={f1(1.5 + r() * 3)} fill={['#ffd28a', '#8fe0b8', '#ff9a8a'][i % 3]} opacity={f1(0.6 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
