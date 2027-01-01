import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const L = {stroke: '#0c0f14', strokeWidth: 9, strokeLinejoin: 'round'} as const;
const RAY = Array.from({length: 24}, (_, i) => [(i / 24) * TAU, ((i + 1) / 24) * TAU]);
const wv = (y: number, a: number, n: number, p: number) => Array.from({length: n + 1}, (_, i) => [(i / n) * 1920, y + Math.sin((i / n) * TAU * 3 + p) * a]);
/** Kapal layar besar kaca berwarna mengharungi ombak dengan cahaya berubah pada tingkap. */
export const N0699GalleonGlass: React.FC = () => {
  const t = useT();
  const b = wave(t, 2) * 12, rl = wave(t, 2, 0.22) * 2.2, W1 = [0, 1, 2, 3].map((k) => wv(760 + k * 72, 26 - k * 3, 24, TAU * t * (k % 2 ? -1 : 1) * 1 + k * 1.3)).concat([[[0, 1090], [1920, 1090]]]);
  const pf = 1 + 0.04 * wave(t, 2, 0.1);
  return (
    <AbsoluteFill style={{background: '#0b1420'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#1b3f6b" />
{RAY.map(([a, c], i) => [0, 1, 2].map((j) => { const r0 = [150, 420, 760][j], r1 = [420, 760, 1500][j], P = (q: number, r: number) => `${(1380 + Math.cos(q) * r).toFixed(1)} ${(330 + Math.sin(q) * r).toFixed(1)}`; return <path key={i + '-' + j} d={`M${P(a, r0)}L${P(a, r1)}L${P(c, r1)}L${P(c, r0)}Z`} fill={[['#ffd66b', '#ffbf4a'], ['#ff9f5a', '#f47f4a'], ['#5f8fd0', '#3f6fb5']][j][i % 2]} fillOpacity={0.78 + 0.2 * wave(t, 1, i / 12 + j * 0.2)} {...L} strokeWidth={7} />; }))}<circle cx={1380} cy={330} r={150} fill="#fff1b8" {...L} /><circle cx={1380} cy={330} r={104} fill="#ffe27a" {...L} strokeWidth={6} />
<g transform={`translate(840 ${720 + b}) rotate(${rl})`}>{[[-250, 430, 190], [30, 540, 240], [300, 420, 180]].map(([x, h, w], n) => <g key={n}><path d={`M${x} 0V${-h - 50}`} stroke="#0c0f14" strokeWidth={24} /><path d={`M${x} 0V${-h - 50}`} stroke="#8a4f22" strokeWidth={9} />{[0, 1, 2].map((j) => { const y0 = -h + j * (h * 0.3), y1 = y0 + h * 0.27, w0 = w * (0.52 + j * 0.2), w1 = w0 + 24, bl = 44 * pf; return <g key={j}><path d={`M${x - w0} ${y0}H${x + w0 * 0.86}Q${x + w0 + bl} ${(y0 + y1) / 2} ${x + w1 * 0.84} ${y1}H${x - w1}Q${x - w0 + bl * 0.6} ${(y0 + y1) / 2} ${x - w0} ${y0}Z`} fill={[['#fff4dc', '#f2dcae'], ['#e6503c', '#fff4dc'], ['#fff4dc', '#f2dcae']][n][j % 2]} fillOpacity={0.9 + 0.1 * wave(t, 1, n * 0.2 + j * 0.15)} {...L} /><path d={`M${x - w0 * 0.34} ${y0}Q${x - w0 * 0.2 + bl * 0.7} ${(y0 + y1) / 2} ${x - w1 * 0.36} ${y1}M${x + w0 * 0.3} ${y0}Q${x + w0 * 0.42 + bl * 0.8} ${(y0 + y1) / 2} ${x + w1 * 0.28} ${y1}`} stroke="#0c0f14" strokeWidth={5} fill="none" /></g>; })}<path d={`M${x} ${-h - 50}Q${x + 50} ${-h - 74 + wave(t, 5, n * 0.2) * 9} ${x + 100} ${-h - 46 + wave(t, 5, n * 0.2 + 0.2) * 12}L${x} ${-h - 16}Z`} fill="#e6503c" {...L} strokeWidth={6} /></g>)}
  <path d="M390 -20L610 -150L400 -290Z" fill="#fff4dc" {...L} /><path d="M330 -10L640 -170" stroke="#0c0f14" strokeWidth={17} /><path d="M-430 -130L-330 -90L-310 -10H360L460 -40Q440 90 340 190H-300Q-400 80 -430 -130Z" fill="#9c5526" {...L} strokeWidth={12} /><path d="M-416 -60L-330 -40L-310 40H414Q408 70 392 100H-364Q-400 30 -416 -60Z" fill="#d9883c" {...L} strokeWidth={7} /><path d="M-364 100H392Q370 150 340 190H-300Q-340 150 -364 100Z" fill="#7a3a1a" {...L} strokeWidth={7} />{[-240, -130, -20, 90, 200, 310].map((x, i) => <rect key={x} x={x - 20} y={52} width={40} height={36} fill={pulse(t, i / 6, 0.12) > 0.4 ? '#fff1b8' : '#ffd66b'} {...L} strokeWidth={6} />)}<path d="M-200 -10V190M-60 -10V190M80 -10V190M220 -10V190" stroke="#0c0f14" strokeWidth={5} opacity={0.7} /></g>
{[0, 1, 2, 3].map((k) => Array.from({length: 24}, (_, i) => { const a = W1[k][i], c = W1[k][i + 1], k2 = W1[k + 1], d0 = k2.length > 2 ? k2[i] : [a[0], 1090], d1 = k2.length > 2 ? k2[i + 1] : [c[0], 1090]; return <path key={k + '-' + i} d={`M${pt([a, c, d1, d0])}Z`} fill={['#2fa8b8', '#1f7fa8', '#58c8c0', '#2a66a0', '#8fe0d4'][(i * 2 + k * 3) % 5]} fillOpacity={0.82 + 0.18 * wave(t, 2, i * 0.1 + k * 0.3)} {...L} strokeWidth={6} />; }))}
<rect x={14} y={14} width={1892} height={1052} fill="none" stroke="#0c0f14" strokeWidth={30} /><rect x={32} y={32} width={1856} height={1016} fill="none" stroke="#d9883c" strokeWidth={8} />
      </svg>
    </AbsoluteFill>
  );
};
