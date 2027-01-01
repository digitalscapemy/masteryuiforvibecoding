// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const X = 1220, T = 200, B = 880, N = 8, gap = (B - T) / N;
/** butir terapung di antara dua barisan pemancar bunyi: butir naik turun di nod gelombang. */
export const Z0905AcousticLevitation: React.FC = () => {
  const t = useT();
  const sh = 22 * wave(t, 1);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#f6fafc'], [1, '#d3e2ea']]} /><LG id="mt" h s={[[0, '#55697a'], [0.4, '#9fb3c2'], [1, '#33434f']]} /><RG id="n" s={[[0, '#22b8d8', 0.55], [0.5, '#22b8d8', 0.2], [1, '#22b8d8', 0]]} /><RG id="bd" c={[0.36, 0.3, 0.8]} s={[[0, '#fff'], [0.5, '#ffb08a'], [1, '#d9532c']]} /><RG id="b2" c={[0.36, 0.3, 0.8]} s={[[0, '#fff'], [0.5, '#8fd8ec'], [1, '#1f7fa8']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(8, (i) => <path key={i} d={`M${i * 260 + 60} 0V${H}`} stroke="#fff" strokeWidth={4} opacity={0.5} />)}<rect y={980} width={W} height={100} fill="#b9ccd8" /><rect y={980} width={W} height={7} fill="#fff" /><ellipse cx={X} cy={1000} rx={420} ry={20} fill="#3d5566" opacity={0.3} />
        <rect x={X + 313} y={70} width={34} height={915} fill="url(#mt)" /><rect x={X + 270} y={966} width={120} height={22} rx={6} fill="#33434f" />
        {/* medan gelombang */}{rg(N, (i) => { const y = T + gap * (i + 0.5) + sh, p = 0.5 + 0.5 * wave(t, 6, i % 2 ? 0.5 : 0), w = 205 - 40 * Math.abs((i + 0.5) / N - 0.5); return <g key={i}><ellipse cx={X} cy={y} rx={w} ry={gap * 0.42} fill="url(#n)" opacity={0.35 + 0.65 * p} /><path d={`M${X - w} ${y}Q${X - w * 0.5} ${y - gap * 0.44 * (0.4 + 0.6 * p)} ${X} ${y - gap * 0.44 * (0.4 + 0.6 * p)}T${X + w} ${y}Q${X + w * 0.5} ${y + gap * 0.44 * (0.4 + 0.6 * p)} ${X} ${y + gap * 0.44 * (0.4 + 0.6 * p)}T${X - w} ${y}`} fill="none" stroke="#1f9fc0" strokeWidth={2.5} opacity={0.5} /></g>; })}
        {/* manik di nod */}{rg(N - 1, (i) => { const y = T + gap * (i + 1) + sh + 3 * wave(t, 5, i * 0.2), a = t * 360 + i * 50, r0 = [15, 21, 13, 24, 16, 20, 14][i]; return <g key={i}><g opacity={0.8}>{i % 2 === 0 && rg(6, (k) => { const q = a / 57.3 + k * TAU / 6, d = Math.sin(q); return <circle key={k} cx={X + 82 * Math.cos(q)} cy={y + 12 * d} r={6 + 2 * d} fill="url(#b2)" />; })}</g><circle cx={X} cy={y} r={r0} fill={i % 2 ? 'url(#b2)' : 'url(#bd)'} /><path d={`M${X - r0 - 26} ${y}h-16M${X + r0 + 26} ${y}h16`} stroke="#7f98a8" strokeWidth={3} opacity={i % 2 ? 0.7 : 0} /></g>; })}
        {[[T, 1], [B, -1]].map(([y, s]) => <g key={y} transform={`translate(${X} ${y}) scale(1 ${s})`}><path d="M-250 -96H250Q264 -96 264 -82V-50H-264V-82Q-264 -96 -250 -96Z" fill="url(#mt)" /><path d="M-264 -50H264L230 -24H-230Z" fill="#3b4c59" />{rg(9, (i) => { const x = -200 + i * 50, k = 0.5 + 0.5 * wave(t, 6, i * 0.05); return <g key={i}><rect x={x - 19} y={-34} width={38} height={28} rx={6} fill="#d7e3ea" /><rect x={x - 19} y={-12} width={38} height={9} rx={4} fill="#22b8d8" opacity={0.4 + 0.6 * k} /></g>; })}<path d="M200 -76H340" stroke="#55697a" strokeWidth={24} />{rg(3, (i) => { const k = fr(t * 6 + i / 3); return <path key={`w${i}`} d={`M${-150 - 30 * k} ${8 + 50 * k}Q0 ${30 + 60 * k} ${150 + 30 * k} ${8 + 50 * k}`} stroke="#22b8d8" strokeWidth={4} fill="none" opacity={0.6 * (1 - k)} />; })}</g>)}
        <g transform="translate(1660 560)"><rect x={-70} y={-130} width={140} height={260} rx={18} fill="#33434f" /><rect x={-54} y={-112} width={108} height={90} rx={8} fill="#0d2630" /><path d={pl(rg(25, (i) => [-48 + i * 4, -67 + 28 * Math.sin(i * 0.52 + TAU * 4 * t) * Math.sin(Math.PI * i / 24)]), 0)} stroke="#4fe6ff" strokeWidth={4} fill="none" />{[0, 1].map((i) => <g key={i} transform={`translate(${-28 + i * 56} 24) rotate(${120 * wave(t, 1, i * 0.25)})`}><circle r={19} fill="#9fb3c2" /><path d="M0-4V-17" stroke="#33434f" strokeWidth={5} strokeLinecap="round" /></g>)}{rg(3, (i) => <circle key={i} cx={-32 + i * 32} cy={88} r={9} fill={['#4fe6ff', '#ffb02e', '#ff6f61'][i]} opacity={0.4 + 0.6 * (0.5 + 0.5 * wave(t, 2, i / 3))} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
