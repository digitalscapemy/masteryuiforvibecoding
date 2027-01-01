// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Q = 1.34, GY = 890, X0 = 130, A = 560;
const ang = (u) => { if (u <= 0) return 0; const c = 0.24; return u < 1 ? c * u * u : lp(c, 1.16, 1 - Math.exp(-(u - 1) * 0.62)) + (0.24 * 2 - (1.16 - c) * 0.62) * (u - 1) * Math.exp(-(u - 1) * 2); };
/** domino makin gergasi tumbang: setiap satu lebih besar, zum keluar serupa diri. */
export const Z0820GrowingDominoes: React.FC = () => {
  const t = useT();
  const tau = t * 7;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#ffd233'], [1, '#ffb81c']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(7, (i) => { const k = i - fr(tau / 7 * 1), s = Q ** (k * 7 / 7 * 3.5); return <circle key={i} cx={X0} cy={GY} r={120 * Q ** ((i - t) * 7 - 7)} fill="none" stroke="#fff" strokeWidth={3 * Q ** ((i - t) * 7 - 9) + 2} opacity={0.28} />; })}
        <rect y={GY} width={W} height={H - GY} fill="#1b1a1f" /><rect y={GY} width={W} height={10} fill="#3a3840" />
        {rg(34, (n) => 33 - n).map((n) => { const i = n - 22, k = i - fr(tau) + 0, s = Q ** k, idx = i + Math.floor(tau), x = X0 + A * s, h = 400 * s, w = 62 * s, u = 2.2 - k, a = ang(u) * 57.3; if (x - h > W + 200 || s < 0.004) return null; const c = ((idx % 7) + 7) % 7; return <g key={i} transform={`translate(${x + w / 2} ${GY}) rotate(${a})`}><rect x={-w} y={-h} width={w} height={h} rx={w * 0.12} fill={c === 3 ? '#e5402f' : '#1b1a1f'} /><rect x={-w * 0.3} y={-h} width={w * 0.3} height={h} rx={w * 0.1} fill={c === 3 ? '#ff7a5f' : '#4a4853'} /><path d={`M${-w} ${-h / 2}h${w}`} stroke="#ffd233" strokeWidth={w * 0.05} /><circle cx={-w * 0.62} cy={-h * 0.75} r={w * 0.14} fill="#ffd233" /><circle cx={-w * 0.62} cy={-h * 0.3} r={w * 0.14} fill="#ffd233" /><circle cx={-w * 0.62} cy={-h * 0.18} r={w * 0.14} fill="#ffd233" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
