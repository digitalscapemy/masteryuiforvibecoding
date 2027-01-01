import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const wv = (y: number, n: number, R: number) => { const w = W / n; return seq(n + 2).map((i) => { const x = (i - 1) * w; return {x: x + w / 2, y, R: R, w}; }); };
const Nar: React.FC<{c: string}> = ({c}) => <g><path d="M232 -20L470 -74L236 -6Z" fill="url(#tk)" />{seq(9).map((i) => <path key={i} d={`M${250 + i * 24} ${-24 - i * 5.3}l6 ${12 - i}`} stroke="#6f86a8" strokeWidth={2.5} />)}<path d="M240 -14C236 -60 180 -84 110 -84C20 -84 -70 -50 -150 -14C-186 2 -214 2 -236 -6C-222 20 -232 44 -262 66C-226 66 -196 50 -180 28C-120 46 0 60 90 52C170 46 236 30 240 -14Z" fill={c} /><path d="M236 2C220 36 160 46 90 52C0 60 -120 46 -180 28C-100 30 0 30 90 22C160 16 210 10 236 2Z" fill="#eaf1fa" opacity={0.85} /><path d="M100 34C86 70 50 92 18 96C34 72 44 50 52 30Z" fill={mix(c, '#0b1638', 0.35)} /><circle cx={196} cy={-22} r={6.5} fill="#0b1638" />{[[40, -60], [90, -58], [0, -40], [-50, -34], [60, -32], [120, -66], [-90, -18], [20, -18], [140, -44]].map(([x, y], i) => <path key={i} d={poly([[x - 11, y], [x, y - 7], [x + 11, y], [x, y + 7]])} fill={mix(c, '#0b1638', 0.4)} />)}<path d="M232 -4Q216 10 196 6" stroke="#0b1638" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>;
export const X0126NarwhalPod: React.FC = () => {
  const t = useT();

  const row = (y: number, n: number, R: number, k: number, c: string[], bob: number) => <g transform={`translate(${mod(t * k) * (W / n)} ${bob})`}>{wv(y, n, R).map((q, i) => <g key={i}>{c.map((f, j) => <circle key={j} cx={q.x} cy={q.y} r={R * (1 - j * 0.19)} fill={f} />)}</g>)}</g>;
  const jump = (x0: number, y0: number, span: number, hh: number, p: number, s: number, c: string, key: number) => { const u = mod(t * 2 + p); if (u > 0.74) return null; const v = u / 0.74, x = x0 - span / 2 + span * v, y = y0 - hh * 4 * v * (1 - v) + 90, a = (Math.atan2(-hh * 4 * (1 - 2 * v), span) * 180) / Math.PI; return <g key={key} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><Nar c={c} /></g>; };
  return (
    <Svg bg="#0b1638">
      <defs><LG id="s" c={['#070f2b', '#14265c .6', '#2b4a8a']} /><LG id="tk" h c={['#dfe9f5', '#ffffff .4', '#b9c9de']} /><LG id="g" c={['#ffffff', '#c3d2e6']} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{seq(37).map((i) => { const a = Math.PI + (i / 36) * Math.PI; return <path key={i} d={`M960 640L${960 + Math.cos(a) * 1300} ${640 + Math.sin(a) * 1300}`} stroke="#8fa9d4" strokeWidth={i % 3 ? 1.4 : 4} opacity={0.12 + 0.22 * pulse(t, mod(i / 37), 0.1)} />; })}
      {[330, 290, 246].map((r, i) => <circle key={i} cx={960} cy={430} r={r} fill={['#1b316d', '#2f4f96', '#eef3fa'][i]} />)}<circle cx={960} cy={430} r={222} fill="none" stroke="#b9c9de" strokeWidth={5} /><path d="M960 208A222 222 0 0 1 960 652A300 300 0 0 0 960 208Z" fill="#c9d7ea" />
      {rg(4, 40, (r, i) => { const x = r() * W, y = r() * 560; return Math.hypot(x - 960, y - 430) > 350 && <path key={i} d={star(x, y, 6 + r() * 10, 2, 4)} fill="#dfe9f5" opacity={0.3 + 0.7 * (0.5 + 0.5 * wave(t, 2, r()))} />; })}
      {row(800, 12, 92, 1, ['#dfe9f5', '#1b316d', '#8fa9d4', '#14265c', '#4f74b4'], 6 * wave(t, 2))}
      {jump(560, 760, 620, 190, 0.05, 0.72, '#7f9cc8', 1)}{jump(1380, 760, 640, 200, 0.55, 0.74, '#8fa9d4', 2)}
      {row(890, 10, 112, 2, ['#ffffff', '#14265c', '#a9bedd', '#0f1f4e', '#5f83c0'], 8 * wave(t, 2, 0.3))}
      {jump(960, 850, 900, 300, 0.3, 1.1, '#a9bedd', 3)}
      {row(990, 8, 142, 3, ['#dfe9f5', '#0f1f4e', '#7f9cc8', '#0b1638', '#3f63a6'], 8 * wave(t, 2, 0.6))}{row(1100, 7, 164, 2, ['#ffffff', '#0b1638', '#b9c9de', '#14265c', '#5f83c0'], 6 * wave(t, 2, 0.9))}
      <path d={`M24 24H${W - 24}V${H - 24}H24ZM38 38V${H - 38}H${W - 38}V38Z`} fill="#dfe9f5" fillRule="evenodd" opacity={0.8} />{[[38, 38, 1, 1], [W - 38, 38, -1, 1]].map(([x, y, a, b], i) => <path key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`} d="M0 130L130 0M0 100L100 0M0 70L70 0" stroke="#dfe9f5" strokeWidth={5} opacity={0.8} />)}
    </Svg>
  );
};
