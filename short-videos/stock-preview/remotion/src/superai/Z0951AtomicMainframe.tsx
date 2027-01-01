// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const Reel = ({x, y, a}) => <g transform={`translate(${x} ${y})`}><circle r={78} fill="#23343a" /><g transform={`rotate(${a})`}><circle r={70} fill="#f3e6cc" /><circle r={60} fill="#7a4a30" />{[0, 1, 2].map((i) => <path key={i} d="M-22 -56A60 60 0 0 1 22 -56L11 -20A22 22 0 0 0 -11 -20Z" fill="#f3e6cc" transform={`rotate(${i * 120})`} />)}<circle r={19} fill="#d9a52c" /><circle r={7} fill="#23343a" /></g></g>;
const ST = ({x, y, s, a = 0, c = '#d9a52c'}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i} transform={`rotate(${i * 45})`}><path d={`M-4 0L0 ${i % 2 ? -52 : -88}L4 0Z`} fill={c} /><circle cy={i % 2 ? -56 : -94} r={i % 2 ? 5 : 8} fill={i % 2 ? '#e5683c' : '#f3e6cc'} /></g>)}<circle r={13} fill="#e5683c" /></g>;
/** komputer zaman atom dengan gelendong pita: gelendong berputar, lampu berkelip. */
export const Z0951AtomicMainframe: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#3f8f8a'], [1, '#2c6f6d']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(13, (i) => <path key={i} d={`M${i * 160} 0V850`} stroke="#256361" strokeWidth={4} opacity={0.5} />)}{[[230, 210, 1.1], [1690, 190, 1.25], [1330, 120, 0.7], [620, 130, 0.65]].map(([x, y, s], i) => <ST key={i} x={x} y={y} s={s} a={t * 90 * (i % 2 ? 1 : -1)} />)}
        <rect y={850} width={W} height={230} fill="#c98f5a" />{rg(14, (i) => rg(3, (j) => <rect key={`${i}${j}`} x={i * 150 - (j % 2) * 75} y={850 + j * 77} width={150} height={77} fill={(i + j) % 2 ? '#c98f5a' : '#b97e4c'} />))}<path d="M140 940H1780L1850 1000H70Z" fill="#7d4a2a" opacity={0.35} />
        {/* kabinet pita */}{[0, 1, 2].map((k) => <g key={k} transform={`translate(${210 + k * 290} 320)`}><rect x={10} y={14} width={262} height={620} rx={18} fill="#1d4846" opacity={0.5} /><rect width={262} height={620} rx={18} fill="#f3e6cc" /><rect width={262} height={54} rx={18} fill="#e5683c" /><rect y={36} width={262} height={18} fill="#e5683c" /><circle cx={34} cy={27} r={9} fill="#f3e6cc" /><rect x={60} y={19} width={110} height={15} rx={7} fill="#f7b08e" /><rect x={22} y={76} width={218} height={380} rx={14} fill="#3a5a60" /><Reel x={131} y={172} a={t * 360 * (k === 1 ? -2 : 2)} /><Reel x={131} y={354} a={t * 360 * (k === 1 ? -3 : 3)} /><path d="M61 180V350M201 180V350" stroke="#7a4a30" strokeWidth={7} /><rect x={102} y={246} width={58} height={32} rx={7} fill="#d9a52c" />{rg(12, (i) => <rect key={i} x={30 + (i % 6) * 35} y={478 + Math.floor(i / 6) * 34} width={25} height={22} rx={5} fill={['#d9a52c', '#e5683c', '#3f8f8a'][(i + k) % 3]} opacity={0.3 + 0.7 * ss(0.3, 0.7, 0.5 + 0.5 * wave(t, 2 + ((i * 5 + k) % 3), hs(i, k)))} />)}<rect x={30} y={566} width={202} height={14} rx={7} fill="#cdbd9c" /><path d="M24 620L14 652H34L42 620ZM238 620L248 652H228L220 620Z" fill="#5a3722" /></g>)}
        {/* konsol */}<g transform="translate(1100 420)"><path d="M14 250H640L690 540H-30Z" fill="#1d4846" opacity={0.5} transform="translate(12 12)" /><path d="M70 0H560Q600 0 596 40L570 250H60L34 40Q30 0 70 0Z" fill="#f3e6cc" /><path d="M76 30H554L534 220H96Z" fill="#23343a" />{rg(10, (i) => rg(5, (j) => { const on = 0.15 + 0.85 * ss(0.35, 0.65, 0.5 + 0.5 * Math.sin(TAU * ((1 + (i + j) % 3) * t + hs(i, j)))); return <circle key={`${i}${j}`} cx={122 + i * 43 + j * 0} cy={56 + j * 34} r={11} fill={['#ffd24a', '#ff7a4a', '#6fe0c8', '#fff3d0'][(i * 2 + j) % 4]} opacity={on} />; }))}
          <path d="M14 250H616L660 400H-30Z" fill="#d9a52c" /><path d="M14 250H616L621 268H9Z" fill="#f0c65a" />{rg(12, (i) => <rect key={i} x={54 + i * 43 - 4} y={292} width={28} height={22} rx={6} fill="#f3e6cc" />)}{rg(5, (i) => <g key={i} transform={`translate(${80 + i * 120} 356)`}><circle r={25} fill="#23343a" /><path d="M0 0V-21" stroke="#f3e6cc" strokeWidth={7} strokeLinecap="round" transform={`rotate(${110 * wave(t, 1, i * 0.19)})`} /></g>)}<path d="M-30 400H660V530H-30Z" fill="#e5683c" /><path d="M-30 400H660V416H-30Z" fill="#c24f28" />{rg(7, (i) => <rect key={i} x={10 + i * 92} y={440} width={66} height={64} rx={12} fill="#c24f28" />)}
          {/* pita kertas */}<path d={`M600 120q70 -30 92 50t-26 ${150 + 10 * wave(t, 2)}t36 150q40 50 90 40`} fill="none" stroke="#fff8e6" strokeWidth={28} /><path d={`M600 120q70 -30 92 50t-26 ${150 + 10 * wave(t, 2)}t36 150q40 50 90 40`} fill="none" stroke="#23343a" strokeWidth={6} strokeDasharray="5 16 5 30" strokeDashoffset={t * -560} /></g>
      </svg>
    </AbsoluteFill>
  );
};
