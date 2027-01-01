// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** dinding meter kuasa analog | jarum berayun, mentol petunjuk | bilik kuasa lama | depan | skeumorf gelap | navy, hijau | bawah */
export const U0589MeterWall: React.FC = () => {
  const t = useT();
  const G = (x, y, r, i) => { const v = 0.5 + 0.28 * Math.sin(TAU * (t * (1 + i % 3) + i * 0.17)) + 0.12 * Math.sin(TAU * (t * (4 + i % 4) + i * 0.31)), an = -58 + 116 * cl(v); return <g key={i} transform={`translate(${x} ${y})`}><rect x={-r * 1.2} y={-r * 1.06} width={r * 2.4} height={r * 2.12} rx={r * 0.18} fill="#050a12" /><rect x={-r * 1.16} y={-r * 1.04} width={r * 2.32} height={r * 2.03} rx={r * 0.17} fill="url(#mt)" /><rect x={-r * 1.04} y={-r * 0.92} width={r * 2.08} height={r * 1.38} rx={r * 0.1} fill="#04101a" /><rect x={-r} y={-r * 0.88} width={r * 2} height={r * 1.3} rx={r * 0.08} fill="url(#fc)" />
    <g transform={`translate(0 ${r * 0.52})`}>{A(21, (j) => { const a = -58 + j * 5.8, b = j % 5 === 0; return <path key={j} d={`M0 ${-r * (b ? 0.98 : 1.04)}V${-r * 1.13}`} stroke={j > 15 ? '#ff8a5a' : '#bff5d6'} strokeWidth={b ? 6 : 3} transform={`rotate(${a})`} />; })}<path d={`M${r * 0.9 * Math.sin(35 / 57.3)} ${-r * 0.9 * Math.cos(35 / 57.3)}A${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.9 * Math.sin(58 / 57.3)} ${-r * 0.9 * Math.cos(58 / 57.3)}`} stroke="#ff8a5a" strokeWidth={7} fill="none" /><path d={`M${-r * 0.9 * Math.sin(58 / 57.3)} ${-r * 0.9 * Math.cos(58 / 57.3)}A${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.9 * Math.sin(33 / 57.3)} ${-r * 0.9 * Math.cos(33 / 57.3)}`} stroke="#5fe0a0" strokeWidth={4} fill="none" /><path d={`M-4 0L-2 ${-r * 1.06}H2L4 0Z`} fill="#000" opacity={0.4} transform={`translate(7 8) rotate(${an})`} /><path d={`M-5 0L-2 ${-r * 1.08}H2L5 0Z`} fill="#ffb25a" transform={`rotate(${an})`} /></g>
    <path d={`M${-r} ${r * 0.42}H${r}V${r * 0.5}H${-r}Z`} fill="#16263c" /><circle cy={r * 0.5} r={r * 0.17} fill="url(#kb)" /><circle cy={r * 0.5} r={r * 0.17} fill="none" stroke="#050a12" strokeWidth={4} /><path d={`M${-r * 0.09} ${r * 0.5}H${r * 0.09}`} stroke="#050a12" strokeWidth={5} /><path d={`M${-r} ${-r * 0.8}Q${-r} ${-r * 0.88} ${-r * 0.92} ${-r * 0.88}H${r * 0.35}L${-r * 0.35} ${r * 0.42}H${-r}Z`} fill="#fff" opacity={0.055} />
    {[-0.72, -0.46, 0.46, 0.72].map((q, j) => { const on = 0.15 + 0.85 * ss(0.35, 0.65, wave(t, 1 + (i + j) % 3, i * 0.21 + j * 0.27)), c = ['#5fffa8', '#5fffa8', '#ffc24a', '#ff6a4a'][j]; return <g key={j} transform={`translate(${q * r} ${r * 0.72})`}><circle r={r * 0.2} fill={c} opacity={0.2 * on} /><circle r={r * 0.1} fill="#050a12" /><circle r={r * 0.075} fill={c} opacity={on} /><circle cx={-r * 0.02} cy={-r * 0.025} r={r * 0.022} fill="#fff" opacity={0.7} /></g>; })}{[[-1.08, -0.96], [1.08, -0.96], [-1.08, 0.91], [1.08, 0.91]].map(([a, b], j) => <g key={j} transform={`translate(${a * r} ${b * r})`}><circle r={6.5} fill="#8fa3ba" /><path d="M-4 -3L4 3" stroke="#16263c" strokeWidth={2.5} /></g>)}</g>; };
  return (
    <AbsoluteFill style={{background: '#0d1726'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="mt" c="#34485f,#1d2d42,#16233a" /><RG id="fc" cx="0.5" cy="0.9" r="0.95" c="#1f7a5a,#0f4238,#0a2226" /><RG id="kb" cx="0.36" cy="0.3" r="0.8" c="#d9e4ef,#6f8399,#26364a" /><LG id="wl" c="#1a2a3f,#101c2d,#0b1422" /><pattern id="bs" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1H6" stroke="#fff" strokeWidth="1" opacity=".035" /></pattern></defs><rect width={W} height={H} fill="url(#wl)" /><rect width={W} height={H} fill="url(#bs)" />
        {A(5, (i) => G(200 + i * 380, 210, 142, i))}{A(5, (i) => G(200 + i * 380, 560, 142, i + 5))}<path d="M0 752H1920" stroke="#050a12" strokeWidth={10} /><path d="M0 759H1920" stroke="#3a5069" strokeWidth={3} />{[60, 1860].map((x) => <circle key={x} cx={x} cy={830} r={10} fill="#8fa3ba" />)}{[60, 1860].map((x) => <circle key={x} cx={x} cy={1020} r={10} fill="#8fa3ba" />)}
      </svg>
    </AbsoluteFill>
  );
};
