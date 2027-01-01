import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gulungan kertas (spiral) tersusun ikut kawasan: bukit, matahari, bendera; setiap satu berpusing satu putaran. */
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const spi = (r: number, n: number) => { let d = `M${r} 0`; for (let i = 1; i <= n * 16; i++) { const a = (i / 16) * TAU, q = r * (1 - i / (n * 16)) ** 0.9; d += `L${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d; };
const SP = [spi(20, 3), spi(32, 4), spi(46, 5), spi(70, 7), spi(120, 10)], RR = [20, 32, 46, 70, 120];
const QP = (() => { const r = mulberry32(31), o: {x: number; y: number; k: number; c: string; d: number}[] = []; const hill = (x: number) => 760 - 150 * Math.exp(-(((x - 1260) / 420) ** 2)) + 26 * Math.sin(x / 190); const G = ['#2f7f4f', '#4fa05a', '#7cc46a', '#a9dc86', '#1f6a4a', '#c9eba0']; const ok = (x: number, y: number, q: number) => o.every((p) => Math.hypot(p.x - x, p.y - y) > (RR[p.k] + q) * 0.97); for (const k of [3, 2, 1, 0]) for (let i = 0; i < [500, 900, 1500, 2200][3 - k]; i++) { const x = r() * 2000 - 40, y = 560 + r() * 560, q = RR[k]; if (y - q < hill(x) || y > 1120 || o.length > 230) continue; if (ok(x, y, q)) o.push({x, y, k, c: Math.hypot((x - 1240) / 1.9, y - 760) < 110 ? G[3 + Math.floor(r() * 2) * 2] : G[Math.floor(r() * 5)], d: r() > 0.5 ? 1 : -1}); } return o; })();
const Coil: React.FC<{x: number; y: number; k: number; c: string; a: number; s?: number}> = ({x, y, k, c, a, s = 1}) => <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}><circle r={RR[k]} fill={c} opacity={0.22} /><g transform={`rotate(${a.toFixed(1)})`}><path d={SP[k]} fill="none" stroke="#3a3020" strokeWidth={5} opacity={0.42} transform="translate(2 4)" /><path d={SP[k]} fill="none" stroke={c} strokeWidth={5.500} /><path d={SP[k]} fill="none" stroke="#fff" strokeWidth={1.200} opacity={0.28} /></g></g>;

export const P0181QuilledGreen: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f6f1e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.4} cy={0.35} r={0.95} c={['#fffdf6', '#f5eedd', '#ddd0b3']} /></defs><rect width={W} height={H} fill="url(#b)" /><rect x={24} y={24} width={1872} height={1032} fill="none" stroke="#d3c3a0" strokeWidth={9} /><Coil x={380} y={300} k={4} c="#f0a83a" a={t * 360} />{A(16, (i) => <g key={i} transform={`translate(380 300) rotate(${i * 22.5 + t * 22.5}) translate(0 -150)`}><path d="M0 14Q-20 -16 0 -54Q20 -16 0 14Z" fill="#ffd98a55" stroke={i % 2 ? '#f0a83a' : '#ee7a4a'} strokeWidth={5.500} /></g>)}
        {[[760, 200, 1], [1560, 190, 1.15]].map(([x, y, s], j) => <g key={j} transform={`translate(${x + 24 * wave(t, 1, j * 0.4)} ${y}) scale(${s})`}>{[[-80, 12, 1], [-26, -14, 2], [44, -6, 2], [104, 14, 1], [6, 34, 1]].map(([a, b, k], i) => <Coil key={i} x={a} y={b} k={k} c={['#8fc4e0', '#b5dcee', '#6fb0d6'][i % 3]} a={(i % 2 ? 1 : -1) * 360 * t} />)}</g>)}
        {QP.map((q, i) => <Coil key={i} x={q.x} y={q.y} k={q.k} c={q.c} a={q.d * 360 * t + i * 40} />)}<path d="M1254 740V250" stroke="#3a3020" strokeWidth={15} opacity={0.2} transform="translate(5 6)" /><path d="M1254 740V250" stroke="#fff" strokeWidth={13} /><path d="M1254 740V250" stroke="#c9b48c" strokeWidth={3} />{A(4, (j) => A(4 - j, (i) => <Coil key={`${i}${j}`} x={1292 + j * 58} y={284 + j * 30 + i * 60 + 8 * wave(t, 2, -j * 0.12)} k={1} c={(i + j) % 2 ? '#e0503a' : '#f07a5a'} a={360 * t * (j % 2 ? 1 : -1)} s={0.94} />))}<path d={`M1262 246L${1530 + 6 * wave(t, 2)} ${374 + 8 * wave(t, 2, -0.3)}L1262 502Z`} fill="none" stroke="#c93a2a" strokeWidth={6} strokeLinejoin="round" /><Coil x={1120} y={600} k={1} c="#ffffff" a={t * 720} s={0.9} />{A(9, (i) => <g key={i} transform={`translate(${200 + i * 210} ${1040 - (i % 3) * 30}) rotate(${5 * wave(t, 2, i * 0.15)})`}><path d="M0 20Q-6 -40 0 -84" stroke="#1f6a4a" strokeWidth={6} fill="none" />{A(6, (k) => <path key={k} d="M0 0Q-15 -20 0 -40Q15 -20 0 0Z" fill="#fff8" stroke={['#ff8fa8', '#fff', '#ffc95a'][i % 3]} strokeWidth={5} transform={`translate(0 -94) rotate(${k * 60 + t * 60})`} />)}<circle cy={-94} r={8} fill="#f0a83a" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
