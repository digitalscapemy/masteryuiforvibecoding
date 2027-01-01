import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0469DecoFountain: React.FC = () => {
  const t = useT(), G = 'url(#go)', fan = (x: number, y: number, r: number, k: number, n = 7) => <g key={k}><path d={`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z`} fill="#0b3d33" stroke={G} strokeWidth={5} />{ar(n, (i) => { const q = mod((i / n) + t * 1), rr = r * q, o = Math.min(1, q * 5, (1 - q) * 9); return <path key={i} d={`M${f1(x - rr)} ${y}A${f1(rr)} ${f1(rr)} 0 0 1 ${f1(x + rr)} ${y}`} stroke={G} strokeWidth={f1(2 + q * 3)} fill="none" opacity={f1(o)} />; })}{ar(9, (i) => { const a = Math.PI + ((i + 0.5) / 9) * Math.PI, s = 0.72 + 0.2 * wave(t, 1, i / 9 + k * 0.1); return <path key={i} d={`M${f1(x + Math.cos(a) * r * 0.2)} ${f1(y + Math.sin(a) * r * 0.2)}L${f1(x + Math.cos(a) * r * s)} ${f1(y + Math.sin(a) * r * s)}`} stroke={G} strokeWidth={4} strokeLinecap="round" />; })}<path d={`M${x - r * 0.18} ${y}A${r * 0.18} ${r * 0.18} 0 0 1 ${x + r * 0.18} ${y}Z`} fill={G} /></g>;
  return (
    <Svg bg="#06251f">
      <defs><Lg id="go" u a={[0, 200, 1920, 1080]} s={ar(9, (i) => [i / 8, i % 2 ? '#fff1b8' : '#b98a34'] as [number, string])} /><Rg id="bg" a={[0.5, 0.9, 0.9]} s={[[0, '#14594a'], [0.5, '#0a3a31'], [1, '#04201b']]} /></defs><Full f="url(#bg)" />
      {ar(41, (i) => { const a = Math.PI + (i / 40) * Math.PI, l = 760 + 420 * (0.5 + 0.5 * wave(t, 2, Math.abs(i - 20) / 20)); return <path key={i} d={`M${f1(960 + Math.cos(a) * 430)} ${f1(1080 + Math.sin(a) * 430)}L${f1(960 + Math.cos(a) * l)} ${f1(1080 + Math.sin(a) * l)}`} stroke={G} strokeWidth={i % 4 ? 2 : 5} opacity={i % 4 ? 0.45 : 0.9} strokeLinecap="round" />; })}
      {ar(41, (i) => { const a = Math.PI + (i / 40) * Math.PI, l = 782 + 420 * (0.5 + 0.5 * wave(t, 2, Math.abs(i - 20) / 20)); return i % 4 ? null : <path key={i} d={star(960 + Math.cos(a) * l, 1080 + Math.sin(a) * l, 17, 4, 0.4)} fill="#fff1b8" />; })}
      {[[960, 1080, 430, 1], [480, 1080, 270, 2], [1440, 1080, 270, 3], [130, 1080, 200, 4], [1790, 1080, 200, 5]].sort((a, b) => b[2] - a[2]).map(([x, y, r, k]) => fan(x, y, r, k, r > 300 ? 9 : 6))}
      {[0, 1].map((f) => <g key={f} transform={f ? 'translate(1920 0) scale(-1 1)' : undefined}><path d="M40 300V40H300M64 260V64H260M88 220V88H220M40 300L64 324V360M300 40L324 64H360" stroke={G} strokeWidth={5} fill="none" /><path d="M110 110L170 110L110 170Z" fill={G} />{ar(4, (i) => <circle key={i} cx={196 + i * 24} cy={112} r={f1(4 + 2 * wave(t, 2, i * 0.2))} fill="#fff1b8" />)}</g>)}
      {rng(5, 40, (r, i) => { const x = 200 + r() * 1520, y = 60 + r() * 420, k = Math.max(0, wave(t, 1 + (i % 3), r())); return <path key={i} d={star(x, y, f1(12 * k), 4, 0.2)} fill="#fff1b8" opacity={0.8} />; })}
    </Svg>
  );
};
