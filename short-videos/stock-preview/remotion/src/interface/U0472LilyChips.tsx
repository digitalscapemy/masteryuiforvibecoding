// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const LP = [[420, 330, 150, 0.4], [760, 620, 190, 2.1], [330, 790, 120, 3.6], [1010, 290, 110, 5], [1130, 830, 150, 1.2], [620, 180, 80, 4.2]];

/** cip antara muka sebagai daun teratai tenang | riak perlahan, cip terapung | kolam | atas | dakwat cair | hijau kelabu, merah | kanan */
export const U0472LilyChips: React.FC = () => {
  const t = useT();
  const koi = (p, c, s) => { const a = TAU * (t + p), x = 760 + 430 * Math.cos(a), y = 540 + 270 * Math.sin(a), d = Math.atan2(270 * Math.cos(a), -430 * Math.sin(a)) * 360 / TAU, w = (k) => 12 * Math.sin(TAU * t * 8 + k); return <g key={p} transform={`translate(${x} ${y}) rotate(${d}) scale(${s})`} opacity={0.85}><path d={`M70 0Q40 -34 -20 -22Q-70 -12 -104 ${w(1)}L-160 ${-28 + w(2)}Q-140 ${w(2)} -164 ${26 + w(2)}L-104 ${w(1) + 6}Q-70 18 -20 22Q40 34 70 0Z`} fill="#f5f2ea" /><path d={`M50 -14Q20 -28 -14 -16Q-10 6 24 10Q50 8 50 -14ZM-40 -16Q-76 -10 -90 ${w(1)}Q-66 14 -40 10Z`} fill={c} /><path d="M26 -24L6 -58L-6 -24ZM26 24L6 58L-6 24Z" fill="#f5f2ea" opacity={0.75} /><circle cx={54} cy={-10} r={4} fill="#1c211e" /><circle cx={54} cy={10} r={4} fill="#1c211e" /></g>; };
  return (
    <AbsoluteFill style={{background: '#d9dfd6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.35" cy="0.45" r="0.9" c="#c3cec5,#d5dcd2,#eceee6" /><RG id="lp" cx="0.45" cy="0.45" r="0.6" c="#7f9a86,#54705e,#3b5446" />{A(5, (i) => <RG key={i} id={`w${i}`} c={`#5f7468${'40'},#5f746820,#5f746800`} />)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />{[[300, 300, 420], [1000, 760, 520], [1500, 200, 360], [600, 900, 400], [1700, 900, 380]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={`url(#w${i})`} />)}
        {koi(0, '#d2402c', 1)}{koi(0.52, '#2a302c', 0.8)}
        {LP.map(([x, y, r], i) => A(3, (k) => { const u = fr(t + k / 3 + i * 0.17); return <ellipse key={`${i}${k}`} cx={x} cy={y} rx={r + 120 * u} ry={r + 120 * u} fill="none" stroke="#4a5f53" strokeWidth={4 * (1 - u) + 0.5} opacity={0.35 * (1 - u)} />; }))}
        {LP.map(([x, y, r, a], i) => { const dx = 10 * wave(t, 1, i * 0.17), dy = 8 * wave(t, 1, i * 0.17 + 0.25); return <g key={i} transform={`translate(${x + dx} ${y + dy})`}><g transform={`rotate(${a * 57 + 4 * wave(t, 1, i * 0.2)})`}><path d={`M0 0L${r * Math.cos(0.18)} ${r * Math.sin(0.18)}A${r} ${r} 0 1 1 ${r * Math.cos(0.18)} ${-r * Math.sin(0.18)}Z`} fill="#2a3a31" opacity={0.25} transform="translate(8 14)" /><path d={`M0 0L${r * Math.cos(0.18)} ${r * Math.sin(0.18)}A${r} ${r} 0 1 1 ${r * Math.cos(0.18)} ${-r * Math.sin(0.18)}Z`} fill="url(#lp)" />{A(11, (k) => <path key={k} d={`M0 0L${r * 0.9 * Math.cos(0.5 + k * 0.53)} ${r * 0.9 * Math.sin(0.5 + k * 0.53)}`} stroke="#a9bfae" strokeWidth={2.5} opacity={0.45} />)}</g>
          {r > 100 && <><rect x={-r * 0.62} y={-26} width={r * 1.24} height={52} rx={26} fill="#f7f6f0" opacity={0.95} /><circle cx={-r * 0.62 + 27} r={14} fill={i === 1 ? '#d2402c' : '#54705e'} /><rect x={-r * 0.62 + 52} y={-6} width={r * 1.24 - 84} height={12} rx={6} fill="#3b5446" opacity={0.6} /></>}</g>; })}
        <g transform={`translate(${940 + 8 * wave(t, 1, 0.3)} ${520 + 6 * wave(t, 1, 0.5)}) scale(${1 + 0.05 * wave(t, 1)})`}>{[[10, 78, '#e7a59b'], [10, 62, '#dd7466'], [8, 42, '#d2402c']].map(([n, l, c], k) => A(n, (i) => <path key={`${k}${i}`} d={`M0 0Q${-l * 0.36} ${-l * 0.6} 0 ${-l}Q${l * 0.36} ${-l * 0.6} 0 0Z`} fill={c} transform={`rotate(${i * 360 / n + k * 18})`} />))}<circle r={14} fill="#f2c969" /></g>
      </svg>
    </AbsoluteFill>
  );
};
