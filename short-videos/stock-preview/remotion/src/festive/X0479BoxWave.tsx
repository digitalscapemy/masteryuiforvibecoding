import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: sudut (x,y,z), saiz (a,b,h). c = [atas, kiri, kanan]. */
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => { const P = (i: number, j: number, k: number) => iso(x + i * a, y + j * b, z + k * h); return <g><path d={poly([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)])} fill={c[0]} stroke={c[0]} /><path d={poly([P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0)])} fill={c[1]} stroke={c[1]} /><path d={poly([P(1, 1, 1), P(1, 0, 1), P(1, 0, 0), P(1, 1, 0)])} fill={c[2]} stroke={c[2]} /></g>; };

export const X0479BoxWave: React.FC = () => {
  const t = useT(), S = 118, N = 15, C = [['#f0505a', '#c42a3c', '#8f182c'], ['#4fb588', '#2b8563', '#1a5f48'], ['#fffaf0', '#dccfb8', '#b9a98e'], ['#f4c95e', '#d09a34', '#a47420']], R = [['#fff4dc', '#e2d2b0', '#c4b088'], ['#f4c95e', '#d09a34', '#a47420'], ['#e23e4c', '#b32438', '#861629'], ['#e23e4c', '#b32438', '#861629']];
  const cells = ar(N * N, (n) => ({i: Math.floor(n / N), j: n % N})).sort((a, b) => a.i + a.j - b.i - b.j);
  return (
    <Svg>
      <defs><Lg id="bg" s={[[0, '#fbe3d3'], [0.5, '#f6c9b8'], [1, '#8f2438']]} /></defs><Full f="url(#bg)" />
      <g transform="translate(960 -40)">{cells.map(({i, j}) => { const d = Math.hypot(i - 9, j - 9), p = 0.5 + 0.5 * Math.sin(TAU * (2 * t - d / 7)), h = 46 + 130 * p * p, k = mod(i * 5 + j * 3, 7) % 4, c = C[k], r = R[k], x = i * S, y = j * S, b = S - 16, q = iso(x + b / 2, y + b / 2, h), back = i + j < 6; if (back) return null; const pt = (u: number, v: number, z: number) => iso(x + u * b, y + v * b, z); return <g key={i + '-' + j}><Box x={x} y={y} z={-90} a={b} b={b} h={h + 90} c={c} /><path d={poly([pt(0.4, 0, h), pt(0.6, 0, h), pt(0.6, 1, h), pt(0.4, 1, h)]) + poly([pt(0, 0.4, h), pt(1, 0.4, h), pt(1, 0.6, h), pt(0, 0.6, h)])} fill={r[0]} /><path d={poly([pt(0.4, 1, h), pt(0.6, 1, h), pt(0.6, 1, -90), pt(0.4, 1, -90)])} fill={r[1]} /><path d={poly([pt(1, 0.4, h), pt(1, 0.6, h), pt(1, 0.6, -90), pt(1, 0.4, -90)])} fill={r[2]} />{p > 0.05 && <g transform={`translate(${f1(q[0])} ${f1(q[1])}) scale(${f1((0.5 + 0.5 * p) * 100) / 100})`}><path d="M0 3C-40 -8 -52 -42 -28 -44C-10 -44 -2 -18 0 3C2 -18 10 -44 28 -44C52 -42 40 -8 0 3Z" fill={r[0]} stroke={r[2]} strokeWidth={3} /><circle cy={-2} r={8} fill={r[1]} /></g>}</g>; })}</g>
      <rect width={W} height={420} fill="url(#fd)" /><Lg id="fd" s={[[0, '#fbe3d3', 1], [0.45, '#fbe3d3', 0.9], [1, '#fbe3d3', 0]]} /><Snow t={t} n={50} seed={4} r={[3, 8]} />
    </Svg>
  );
};
