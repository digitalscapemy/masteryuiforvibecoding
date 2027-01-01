import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Ball: React.FC<{x: number; y: number; r: number; c: string; ry?: number}> = ({x, y, r, c, ry}) => <g>{[c, 'url(#sh)', 'url(#hi)'].map((f) => <ellipse key={f} cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} />)}</g>;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;

export const X0463PineconeGarnish: React.FC = () => {
  const t = useT();
  const twig = (x: number, y: number, r: number, l: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${f1(r + wave(t, 1, k * 0.13) * 1.8)}) scale(${s})`}><path d={`M0 0Q${l / 2} 16 ${l} 0`} stroke="#5a3a22" strokeWidth={11} fill="none" strokeLinecap="round" />{rng(k + 7, Math.round(l / 4.2), (q, i) => { const u = q(), f = i % 2 ? 1 : -1, a = f * (26 + q() * 26), n = (74 + q() * 40) * (1 - u * 0.35), px = 10 + u * (l - 10), py = 32 * u * (1 - u), A = (a * Math.PI) / 180; return <path key={i} d={`M${f1(px)} ${f1(py)}Q${f1(px + Math.cos(A) * n * 0.5 + 4)} ${f1(py + Math.sin(A) * n * 0.5)} ${f1(px + Math.cos(A * 0.9) * n)} ${f1(py + Math.sin(A * 0.9) * n)}`} stroke={['#1c4d3a', '#2c6d4c', '#3f8a5c', '#5aa56c', '#173f32'][Math.floor(q() * 5)]} strokeWidth={f1(3.4 + q() * 2)} fill="none" strokeLinecap="round" />; })}{rng(k + 60, 9, (q, i) => <path key={i} d={`M${f1(l - 20 + q() * 10)} 0L${f1(l + 50 + q() * 26)} ${f1((q() - 0.5) * 76)}`} stroke={['#3f8a5c', '#5aa56c'][i % 2]} strokeWidth={4} strokeLinecap="round" />)}</g>;
  const cone = (x: number, y: number, r: number, s: number, k: number) => <g key={'c' + k} transform={`translate(${x} ${y}) rotate(${f1(r + wave(t, 1, k * 0.2) * 1.4)}) scale(${s})`}><ellipse cx={14} cy={20} rx={92} ry={120} fill="#0e0704" opacity={0.4} />{ar(9, (j) => { const v = j / 8, yy = 96 - v * 196, w = 84 * Math.sin(Math.PI * (0.2 + v * 0.66)), n = Math.max(3, Math.round(3 + w / 17)); return ar(n, (i) => { const u = n > 1 ? i / (n - 1) - 0.5 : 0, px = u * 2 * w * 0.86 + (j % 2 ? 5 : -5); return <g key={j + '-' + i} transform={`translate(${f1(px)} ${f1(yy - Math.abs(u) * 18)}) rotate(${f1(u * 62)})`}><path d="M-19 -12C-22 10 -12 26 0 32C12 26 22 10 19 -12Z" fill={mix('#4a2a18', '#8f5a34', 0.5 - u * 0.8)} stroke="#2a150b" strokeWidth={2.4} /><path d="M-12 14Q0 30 12 14L8 20Q0 27 -8 20Z" fill="#d9aa78" /><path d="M-12 4Q0 14 12 4" stroke="#fff" strokeWidth={j % 3 === 0 ? 5 : 0} opacity={0.75} strokeLinecap="round" fill="none" /></g>; }); })}</g>;
  return (
    <Svg bg="#3a2316">
      {ar(7, (j) => <g key={j}><rect y={j * 155} width={W} height={153} fill={['#4a2e1d', '#3f2617', '#523420', '#442a1a'][j % 4]} />{rng(j + 3, 17, (r, i) => { const y = j * 155 + 6 + r() * 140, a = (r() - 0.5) * 22; return <path key={i} d={`M0 ${f1(y)}C500 ${f1(y + a)} 900 ${f1(y - a)} 1920 ${f1(y + a * 0.4)}`} stroke={r() > 0.5 ? '#2a170d' : '#6e4a30'} strokeWidth={f1(1 + r() * 4)} fill="none" opacity={0.45} />; })}<ellipse cx={300 + (j * 531) % 1400} cy={j * 155 + 76} rx={34} ry={15} fill="#2a170d" opacity={0.6} /><path d={`M0 ${j * 155 + 153}H1920`} stroke="#1a0d06" strokeWidth={5} /></g>)}
      <rect width={W} height={H} fill="url(#vg)" /><Rg id="vg" s={[[0, '#ffdca8', 0.2], [0.5, '#000', 0], [1, '#000', 0.55]]} />
      {[[-40, 120, 8, 620, 1.05], [380, -10, 24, 420, 0.95], [900, -20, 14, 480, 0.9], [1940, 90, 172, 620, 1.05], [1600, -20, 158, 420, 0.95], [-30, 960, -8, 640, 1.05], [420, 1090, -22, 430, 0.95], [960, 1100, -14, 460, 0.9], [1950, 990, 188, 640, 1.05], [1560, 1100, 202, 430, 0.95], [-20, 420, 62, 300, 0.9], [1940, 430, 120, 300, 0.9], [-20, 640, -58, 260, 0.9], [1940, 680, -124, 260, 0.9]].map(([x, y, r, l, s], i) => twig(x, y, r, l, s, i + 1))}
      {[[170, 190, 28, 1], [1740, 880, 200, 1.05], [330, 930, -40, 0.85], [1610, 150, 140, 0.82], [90, 830, 64, 0.7]].map(([x, y, r, s], i) => cone(x, y, r, s, i))}
      {[[420, 120], [1480, 960], [150, 640], [1790, 330], [620, 1000], [1230, 70]].map(([x, y], i) => [[0, 0], [34, 14], [12, 36]].map(([a, b], j) => <g key={i + '' + j}><circle cx={x + a + 5} cy={y + b + 8} r={18} fill="#0e0704" opacity={0.4} /><Ball x={x + a} y={y + b} r={18} c="#d3202f" /></g>))}
      <Snow t={t} n={110} seed={9} r={[2, 8]} />
    </Svg>
  );
};
