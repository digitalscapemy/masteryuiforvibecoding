import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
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

export const X0464EucalyptusHexagon: React.FC = () => {
  const t = useT(), k = ss(0.02, 0.36, t) * (1 - ss(0.72, 0.98, t)), V = (r: number, a = 0) => ar(6, (i) => [960 + Math.cos((i / 6) * TAU + a) * r * 1.12, 540 + Math.sin((i / 6) * TAU + a) * r]), len = (r: number) => { const p = V(r); return p.reduce((s, q, i) => s + Math.hypot(p[(i + 1) % 6][0] - q[0], p[(i + 1) % 6][1] - q[1]), 0); };
  const spray = (x: number, y: number, r: number, n: number, L: number, s: number, kk: number) => <g key={kk} transform={`translate(${x} ${y}) rotate(${f1(r + wave(t, 1, kk * 0.17) * 3)}) scale(${s})`}><path d={`M0 0Q${L * 0.5} ${-L * 0.14} ${L} 0`} stroke="#8a9a7c" strokeWidth={5} fill="none" />{ar(n, (i) => { const u = (i + 0.5) / n, px = u * L, py = -L * 0.28 * u * (1 - u), z = 46 * (1 - u * 0.5), sw = wave(t, 1, i * 0.08 + kk * 0.1) * 5; return [1, -1].map((f) => <g key={i + '' + f} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(f * (58 - u * 18) + sw)})`}><path d={`M0 0C${z * 0.2} ${-z * 0.95} ${z * 1.5} ${-z * 0.9} ${z * 1.6} 0C${z * 1.5} ${z * 0.9} ${z * 0.2} ${z * 0.95} 0 0Z`} fill={['#9db8a4', '#7fa08e', '#b9ccb4', '#8fae9f'][(i + (f > 0 ? 0 : 1)) % 4]} opacity={0.72} /><path d={`M${z * 0.3} ${z * 0.1}C${z * 0.7} ${z * 0.6} ${z * 1.2} ${z * 0.5} ${z * 1.56} 0C${z * 1.1} ${z * 0.085} ${z * 0.7} ${z * 0.2} ${z * 0.3} ${z * 0.1}Z`} fill="#4f7768" opacity={0.3} /><path d={`M0 0H${z * 1.45}`} stroke="#f1f6ee" strokeWidth={2} opacity={0.8} /></g>); })}</g>;
  const berries = (x: number, y: number, kk: number) => ar(7, (i) => { const a = i * 0.9 + kk, d = 26 + (i % 3) * 21; const ex = x + Math.cos(a) * d, ey = y + Math.sin(a) * d; return <g key={kk + '-' + i}><path d={`M${x} ${y}L${f1(ex)} ${f1(ey)}`} stroke="#b98a6a" strokeWidth={2.4} /><circle cx={f1(ex)} cy={f1(ey)} r={11} fill="#c9485a" opacity={0.85} /><circle cx={f1(ex - 3)} cy={f1(ey - 3)} r={3.4} fill="#fff" opacity={0.7} /></g>; });
  return (
    <Svg bg="#fdfbf6">
      <defs><Lg id="go" a={[wave(t, 1) * 0.6, 0, wave(t, 1) * 0.6 + 1, 1]} s={[[0, '#b8862e'], [0.35, '#e8c874'], [0.5, '#fff6cf'], [0.65, '#dcb356'], [1, '#a87625']]} /><Lg id="g2" a={[0, 0, 1, 1]} s={[[0, '#c9973c'], [0.5, '#f2dc98'], [1, '#b07f2c']]} /></defs>
      {rng(3, 20, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * H)} r={f1(110 + r() * 200)} fill={['#e6eee2', '#f9e9e2', '#f4efe2'][i % 3]} opacity={0.3} />)}
      {spray(600, 800, 160, 8, 400, 0.92, 1)}{spray(610, 790, -108, 7, 320, 0.9, 2)}{spray(1320, 290, -18, 8, 400, 0.92, 3)}{spray(1310, 300, 74, 7, 320, 0.9, 4)}
      <path d={poly(V(400))} fill="#fffefb" opacity={0.86} />
      {[[400, 9, 'url(#go)'], [376, 3, 'url(#g2)']].map(([r, w, c]: any, i) => { const L = len(r); return <path key={i} d={poly(V(r))} stroke={c} strokeWidth={w} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${f1(L * (0.16 + 0.84 * k))} ${f1(L)}`} transform={i ? 'rotate(180 960 540)' : undefined} />; })}
      {ar(6, (i) => { const p = V(400)[i], o = k > i / 6 ? 1 : 0.25; return <path key={i} d={star(p[0], p[1], f1(14 + 5 * wave(t, 2, i / 6)), 4, 0.34)} fill="url(#g2)" opacity={o} />; })}
      {spray(640, 830, 196, 6, 250, 0.8, 5)}{spray(1280, 250, 16, 6, 250, 0.8, 6)}{spray(660, 845, -20, 6, 270, 0.72, 7)}{spray(1260, 235, 160, 6, 270, 0.72, 8)}{berries(640, 820, 1)}{berries(1284, 262, 2)}
      {rng(8, 40, (r, i) => { const q = mod(r() + t); return <circle key={i} cx={f1(r() * W)} cy={f1(r() * H)} r={f1(2 + r() * 4)} fill="#d9b25c" opacity={f1(0.6 * Math.sin(Math.PI * q))} />; })}
    </Svg>
  );
};
