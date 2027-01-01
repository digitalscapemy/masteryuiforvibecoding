import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** lengkung jalur kertas bertingkat: lengkung buka tutup berselang. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const C = ['#7d1c2f', '#a63a45', '#c96a62', '#e29a86', '#f2c8ad', '#fbe6d2'];

export const N0990PaperPlumeArcs: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#5e1322'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#3f0b18 #6d1728" /></defs><rect {...R(W, H)} fill="url(#b)" />
{rep(5, (r) => rep(r % 2 ? 6 : 5, (i) => { const x = (i + (r % 2 ? 0 : 0.5)) * 384, y = 560 + r * 165, k = 0.5 + 0.5 * wave(t, 2, i * 0.21 + r * 0.17), sp = 0.45 + 0.55 * k;
  return <g key={`${r}-${i}`} transform={`translate(${x} ${y})`}>{rep(6, (q) => { const rr = 250 - q * 38, a = (Math.PI / 2) * sp; return <React.Fragment key={q}><path d={`M0 0L${-Math.sin(a) * rr} ${-Math.cos(a) * rr}A${rr} ${rr} 0 0 1 ${Math.sin(a) * rr} ${-Math.cos(a) * rr}Z`} fill="#2a0610" opacity={0.22} transform="translate(0 -7)" /><path d={`M0 0L${-Math.sin(a) * rr} ${-Math.cos(a) * rr}A${rr} ${rr} 0 0 1 ${Math.sin(a) * rr} ${-Math.cos(a) * rr}Z`} fill={C[q]} /></React.Fragment>; })}
  {rep(7, (q) => { const a = ((q - 3) / 3) * (Math.PI / 2) * sp * 0.93; return <path key={q} d={`M${Math.sin(a) * 30} ${-Math.cos(a) * 30}L${Math.sin(a) * 246} ${-Math.cos(a) * 246}`} stroke="#5e1322" strokeWidth={1.6} opacity={0.4} />; })}</g>; })).flat()}
      </svg>
    </AbsoluteFill>
  );
};
