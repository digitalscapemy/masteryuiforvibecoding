// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const DR = (() => { const r = mulberry32(73), O = []; let k = 0; while (O.length < 64 && k++ < 9000) { const big = O.length < 9, R = big ? 120 + r() * 120 : O.length < 26 ? 46 + r() * 46 : 12 + r() * 26, x = r() * 2040 - 60, y = r() * 1200 - 60; if (O.every((o) => Math.hypot(o[0] - x, o[1] - y) > o[2] + R + 12)) O.push([x, y, R, Math.floor(r() * 5), r(), 1 + Math.floor(r() * 2)]); } return O; })();
/** titisan minyak berwarna dalam air: bulatan hanyut dan membesar. */
export const Z0880EmulsionCells: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#ff5a4d'], [0.3, '#ff9a3c'], [0.52, '#ffd84d'], [0.72, '#3fb5c9'], [1, '#2a4bd0']]} />{[['#ffe98a', '#ff8a3c', '#d9283c'], ['#8fe8ff', '#2f7be8', '#2a2a9a'], ['#ffb0c8', '#f0437a', '#8a1a5c'], ['#fff6c0', '#ffc22e', '#e8641c'], ['#a8ffe0', '#1fb8a0', '#0f5a8a']].map((c, i) => <RG key={i} id={`d${i}`} c={[0.62, 0.66, 0.78]} s={[[0, c[0]], [0.5, c[1]], [1, c[2]]]} />)}<LG id="rm" u={[-1, -1, 1, 1]} s={[[0, '#fff', 0.95], [0.4, '#fff', 0.1], [0.65, '#140a3a', 0.1], [1, '#140a3a', 0.55]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[300, 260, 420, '#ff3c5a'], [1500, 760, 520, '#1f3fd0'], [1100, 200, 380, '#ffe45c'], [520, 900, 420, '#ffb02e'], [1750, 200, 320, '#2fc0c4']].map(([x, y, R, c], i) => <g key={i}><RG id={`a${i}`} s={[[0, c, 0.75], [1, c, 0]]} /><circle cx={x + 130 * wave(t, 1, i * 0.2)} cy={y + 90 * wave(t, 1, i * 0.2 + 0.25)} r={R} fill={`url(#a${i})`} /></g>)}
        {DR.map(([x, y, R, c, p, k], i) => { const q = R * (0.93 + 0.07 * wave(t, k, p)), dx = Math.min(26, R * 0.16) * wave(t, 1, p), dy = Math.min(26, R * 0.16) * wave(t, 1, p + 0.25); return <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${8 * wave(t, 1, p)})`}><circle cx={q * 0.07} cy={q * 0.1} r={q * 1.03} fill="#2a0a3a" opacity={0.22} /><circle r={q} fill={`url(#d${c})`} /><circle r={0.965} transform={`scale(${q})`} fill="none" stroke="url(#rm)" strokeWidth={0.07} /><path d={`M${-q * 0.72} ${-q * 0.3}A${q * 0.78} ${q * 0.78} 0 0 1 ${-q * 0.2} ${-q * 0.75}`} stroke="#fff" strokeWidth={q * 0.07} strokeLinecap="round" fill="none" opacity={0.85} />{R > 90 && rg(4, (j) => <circle key={j} cx={q * 0.5 * Math.cos(j * 1.9 + i + TAU * t * (i % 2 ? 1 : -1))} cy={q * 0.5 * Math.sin(j * 1.9 + i + TAU * t * (i % 2 ? 1 : -1))} r={q * (0.05 + 0.06 * hs(i, j))} fill="#fff" opacity={0.35} />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
