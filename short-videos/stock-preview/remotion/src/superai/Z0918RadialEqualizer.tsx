// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const X = 690, Y = 540;
/** equalizer bulatan kertas pastel: palang radial berdenyut. */
export const Z0918RadialEqualizer: React.FC = () => {
  const t = useT();
  const LY2 = [[36, 300, 120, '#f7b7a3', 0], [30, 232, 110, '#fbd3b8', 0.15], [24, 172, 92, '#a9dccb', 0.3], [18, 118, 70, '#d5f0e2', 0.45]];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#fdf3e7'], [1, '#f6dfd2']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{[[1500, 180, 70, '#a9dccb'], [1760, 420, 40, '#f7b7a3'], [1640, 860, 96, '#fbd3b8'], [1300, 940, 34, '#a9dccb'], [130, 120, 50, '#fbd3b8'], [120, 960, 70, '#a9dccb']].map(([x, y, q, c], i) => <g key={i} transform={`translate(${x} ${y + 14 * wave(t, 1, i * 0.2)})`}><circle cx={5} cy={9} r={q} fill="#8a5a4a" opacity={0.14} /><circle r={q} fill={c} opacity={0.8} /></g>)}
        {LY2.map(([n, R0, am, c, p], k) => { const B = rg(n, (i) => { const a = i / n, v = 0.5 + 0.28 * Math.sin(TAU * (a * 3 + 2 * t * (k % 2 ? -1 : 1) + p)) + 0.22 * Math.sin(TAU * (a * 5 - 3 * t + p * 2)); return [a * 360, R0 + am * v, TAU * R0 / n * 0.66]; }); const sh = (dx, dy, o) => <g transform={`translate(${X + dx} ${Y + dy})`} opacity={o} fill="#7a3f3a">{B.map(([a, L, w], i) => <rect key={i} x={-w / 2} y={-L} width={w} height={L} rx={w / 2} transform={`rotate(${a})`} />)}<circle r={R0 * 0.86} /></g>; return <g key={k}>{sh(12, 20, 0.1)}{sh(6, 10, 0.16)}<g transform={`translate(${X} ${Y})`} fill={c}>{B.map(([a, L, w], i) => <g key={i} transform={`rotate(${a})`}><rect x={-w / 2} y={-L} width={w} height={L} rx={w / 2} fill={i % 2 ? c : mix(c, '#ffffff', 0.25)} /></g>)}<circle r={R0 * 0.86} /><circle r={R0 * 0.82} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="4 11" strokeLinecap="round" opacity={0.7} /></g></g>; })}
        <circle cx={X + 6} cy={Y + 10} r={78} fill="#7a3f3a" opacity={0.2} /><circle cx={X} cy={Y} r={74 + 6 * wave(t, 4)} fill="#fff8ef" />{rg(5, (i) => { const h = 22 + 46 * (0.5 + 0.5 * wave(t, 4, i * 0.17)); return <rect key={i} x={X - 43 + i * 19} y={Y - h / 2} width={11} height={h} rx={5.5} fill={i % 2 ? '#6fbfa6' : '#ef8f78'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
