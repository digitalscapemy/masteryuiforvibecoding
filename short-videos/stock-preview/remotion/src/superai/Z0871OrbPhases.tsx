// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const N = 7, R = 104;
/** barisan orb dengan fasa cahaya berbeza: bayang bergerak seperti fasa. */
export const Z0871OrbPhases: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#6b4fa3'], [1, '#3d2a70']]} /><LG id="sh" s={[[0, '#d99a4e'], [1, '#9a5f28']]} /><RG id="lt" c={[0.4, 0.35, 0.72]} s={[[0, '#fffbe6'], [0.5, '#ffd98a'], [1, '#e8a040']]} /><RG id="g" s={[[0, '#ffe3a0', 0.8], [0.45, '#ffc866', 0.24], [1, '#ffc866', 0]]} /><RG id="rm" c={[0.35, 0.3, 0.8]} s={[[0, '#fff', 0.35], [0.5, '#fff', 0], [1, '#120838', 0.5]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(60, (i) => <path key={i} d={`M${hs(i, 1) * W} ${hs(i, 2) * H}q${60 + hs(i, 3) * 120} ${-20 + hs(i, 4) * 40} ${160 + hs(i, 5) * 160} 0`} stroke={i % 2 ? '#8a6cc4' : '#2f1f5c'} strokeWidth={10 + 18 * hs(i, 6)} strokeLinecap="round" fill="none" opacity={0.14} />)}
        <path d="M60 790H1860V838H60Z" fill="#1c1040" opacity={0.45} transform="translate(14 34)" /><path d="M60 790H1860V838H60Z" fill="url(#sh)" /><path d="M60 790H1860V800H60Z" fill="#ffd9a0" />{rg(5, (i) => <path key={i} d={`M80 ${808 + i * 7}q700 ${i % 2 ? 6 : -6} 1760 0`} stroke="#7a4518" strokeWidth={2} fill="none" opacity={0.4} />)}{[230, 960, 1690].map((x) => <path key={x} d={`M${x - 14} 838h28v54q0 34-44 40v-22q16-4 16-22Z`} fill="#c98a3c" />)}
        {rg(N, (i) => { const x = 180 + i * 260, y = 790 - R - 6, ph = fr(t + i / N), a = ph * TAU, c = Math.cos(a), lit = 0.5 - 0.5 * c, s = ph < 0.5 ? 1 : -1, bob = 0; const d = `M${x} ${y - R}A${R} ${R} 0 0 ${s > 0 ? 1 : 0} ${x} ${y + R}A${Math.abs(c) * R} ${R} 0 0 ${(s > 0) === (c > 0) ? 0 : 1} ${x} ${y - R}Z`; return <g key={i}><circle cx={x} cy={y} r={R * 2.1} fill="url(#g)" opacity={0.15 + 0.85 * lit} /><ellipse cx={x} cy={792} rx={R * 0.8} ry={9} fill="#2a1540" opacity={0.6} /><circle cx={x} cy={y} r={R} fill="#3a2b78" /><path d={d} fill="url(#lt)" />{[[-34, -20, 20], [30, 34, 26], [20, -48, 13], [-30, 46, 12], [56, -8, 10]].map(([p, q, z], j) => <circle key={j} cx={x + p} cy={y + q} r={z} fill="#7a4a8a" opacity={0.18} />)}<circle cx={x} cy={y} r={R} fill="url(#rm)" /><path d={`M${x - 16} 790L${x - 30} 800H${x + 30}L${x + 16} 790Z`} fill="#8d5526" /></g>; })}
        {rg(7, (i) => <circle key={i} cx={180 + i * 260} cy={960} r={9} fill={'#ffd98a'} opacity={0.25 + 0.75 * (0.5 - 0.5 * Math.cos(TAU * fr(t + i / N)))} />)}
        <path d="M90 250Q960 80 1830 250" stroke="#ffd98a" strokeWidth={3} strokeDasharray="2 16" strokeLinecap="round" fill="none" opacity={0.6} />{(() => { const k = 0.5 - 0.5 * Math.cos(TAU * t), x = lp(120, 1800, k), y = 250 - 4 * 85 * k * (1 - k); return <g><circle cx={x} cy={y} r={60} fill="url(#g)" /><circle cx={x} cy={y} r={15} fill="#fff3cf" /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
