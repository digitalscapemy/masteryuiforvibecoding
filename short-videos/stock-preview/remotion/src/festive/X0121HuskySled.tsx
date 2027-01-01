import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const K = '#1f1733';
const Dog: React.FC<{x: number; y: number; s: number; ph: number}> = ({x, y, s, ph}) => {
  const q = TAU * ph, leg = (hx: number, hy: number, o: number, f: boolean) => { const a = Math.sin(q + o), b = Math.cos(q + o), kx = hx + a * 26, ky = hy + 30 - Math.max(0, b) * 10, fx = kx + a * 30 + (f ? 8 : -12) * Math.max(0, b) - (f ? 0 : 6), fy = ky + 34 - Math.max(0, b) * 30; return <path d={`M${hx} ${hy}L${kx} ${ky}L${fx} ${fy}l12 2`} stroke={K} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />; };
  const bo = 7 * Math.sin(q * 1 + 1.2), st = 1 + 0.05 * Math.cos(q);
  return <g transform={`translate(${x} ${y - 78 * s + bo * s}) scale(${s * st} ${s})`}>{leg(-46, 8, 0.4, false)}{leg(44, 6, 2.6, true)}<path d="M-66 -10C-60 -34 -20 -34 10 -32C40 -32 58 -40 70 -30C78 -10 66 16 42 22C10 24 -20 14 -44 20C-66 22 -72 6 -66 -10Z" fill={K} />{leg(-52, 8, 0, false)}{leg(50, 8, 3.1, true)}
    <path d={`M-60 -14C-84 ${-30 + bo} -108 ${-26 + bo * 1.6} -116 ${-50 + bo}C-96 ${-62 + bo} -66 -50 -52 -26Z`} fill={K} /><g transform={`translate(64 -28) rotate(${-bo * 0.7})`}><path d="M-20 12C-14 -14 2 -32 22 -36L24 -58L38 -38L50 -56L54 -32C64 -24 78 -18 92 -14Q96 -6 86 -2C70 2 56 4 46 6C34 18 10 26 -8 24Z" fill={K} /><path d={`M70 -2Q76 ${10 + 3 * Math.sin(q * 2)} 66 ${16 + 3 * Math.sin(q * 2)}Q62 6 62 2Z`} fill="#c9566a" /></g></g>;
};
const hl = (y: number, a: number, k: number, p: number) => poly([[0, 1100], ...seq(97).map((i) => [i * 40, y + a * Math.sin((i * 40 * TAU * k) / W + p) + a * 0.4 * Math.sin((i * 40 * TAU * (k + 2)) / W + p * 2)]), [3840, 1100]]);
const H1 = hl(640, 40, 1, 0.6), H2 = hl(740, 34, 2, 2), H3 = hl(850, 10, 2, 1);
const tr = (s: number, n: number, y: number, h0: number, h1: number, c: string) => { const d = rg(s, n, (r, i) => { const x = ((i + r() * 0.8) / n) * W, h = h0 + r() * (h1 - h0), w = h * 0.2; return [0, W].map((o) => `M${x + o} ${y - h}L${x + o + w} ${y - h * 0.44}H${x + o + w * 0.5}L${x + o + w * 1.4} ${y}H${x + o - w * 1.4}L${x + o - w * 0.5} ${y - h * 0.44}H${x + o - w}Z`).join(''); }).join(''); return <path d={d} fill={c} />; };
export const X0121HuskySled: React.FC = () => {
  const t = useT();

  const DG = [[1560, 0.02], [1340, 0.55], [1120, 0.28], [900, 0.8]];
  return (
    <Svg bg="#ff9a5c">
      <defs><LG id="s" c={['#4a2a6b', '#b8486f .38', '#ff8a52 .66', '#ffd27a']} /><RG id="g" c={['#fff3c4 0 1', '#ffd98a .25 .7', '#ffb06a 1 0']} /><LG id="sn" c={['#e88a78', '#8a4a80 .4', '#4a2c60']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1180} cy={560} r={470} fill="url(#g)" /><circle cx={1180} cy={560} r={96} fill="#fff6d6" />
      {rg(3, 7, (r, i) => <path key={i} d={`M${mod(r() - t) * 2400 - 250} ${120 + i * 54}q${120 + r() * 120} ${-12 - r() * 10} ${300 + r() * 200} 0q${-160} 14 ${-300 - r() * 100} 0Z`} fill="#ffb48a" opacity={0.35} />)}
      <g transform={`translate(${-mod(t) * W} 0)`}><path d={H1} fill="#b05a80" />{tr(4, 20, 660, 60, 140, '#8f4a78')}</g><g transform={`translate(${-mod(t * 2) * W} 0)`}><path d={H2} fill="#7a3f72" />{tr(7, 12, 770, 120, 260, '#4f2b5c')}</g>
      <g transform={`translate(${-mod(t * 4) * W} 0)`}><path d={H3} fill="url(#sn)" /></g>
      <ellipse cx={1000} cy={884} rx={760} ry={16} fill={K} opacity={0.35} />
      <path d={`M560 800C700 ${806 + 4 * wave(t, 10)} 900 ${806 + 4 * wave(t, 10, 0.2)} 1500 ${806 + 4 * wave(t, 10, 0.4)}`} stroke={K} strokeWidth={5} fill="none" />{DG.map(([x, p], i) => <Dog key={i} x={x} y={882} s={1.06} ph={t * 20 + p} />)}
      <g transform={`translate(430 ${868 + 3 * wave(t, 12)}) rotate(${0.9 * wave(t, 9)})`} stroke={K} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-240 10H110Q160 8 168 -44" strokeWidth={11} /><path d="M-190 8V-50M-90 8V-54M10 8V-54M90 8V-50" strokeWidth={9} /><path d="M-210 -52H110L150 -30" strokeWidth={11} /><path d="M-190 -52L-230 -190H-262M-90 -54L-216 -140" strokeWidth={9} /><path d="M-170 -58C-170 -120 -120 -132 -70 -124C-20 -140 60 -130 86 -58Z" fill={K} strokeWidth={4} /></g>
      {rg(5, 60, (r, i) => { const p = mod(r() + t * 14), a = i % 2 ? 300 + r() * 180 : 900 + r() * 640; return <circle key={i} cx={a - p * 190} cy={884 - p * 70 * r() * 1.6 + p * p * 50} r={(4 + r() * 9) * (1 - p * 0.5)} fill="#ffd9c0" opacity={(1 - p) * 0.8} />; })}
      <path d={`M${-mod(t * 8) * 480} 950H2500`} stroke="#e89a90" strokeWidth={9} strokeDasharray="170 90 60 160" strokeLinecap="round" opacity={0.35} /><path d={`M${-mod(t * 10) * 480} 1020H2500`} stroke="#ffb8a0" strokeWidth={12} strokeDasharray="110 130 200 40" strokeLinecap="round" opacity={0.22} />
      {rg(8, 70, (r, i) => { const k = 3 + (i % 3), p = mod(r() - t * k); return <circle key={i} cx={p * (W + 60) - 30} cy={mod(r() + t) * H} r={2 + r() * 4} fill="#ffe9d8" opacity={0.7} />; })}
    </Svg>
  );
};
