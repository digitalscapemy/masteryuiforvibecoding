import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** ais, air dan wap bertukar dalam satu molekul berkotak | susun, cair, terbang */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const LQ = R(6, 22, (r) => [r(), r(), r(), r()]);
const S0: React.FC = () => {
  const t = useT();
const mol = (x: number, y: number, r: number, a: number, k: number | string, c = '#1f3f8f', h = '#f3ead6') => <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}><circle cx={-r * 0.78} cy={r * 0.62} r={r * 0.56} fill={h} stroke="#1b1b1b" strokeWidth={4} /><circle cx={r * 0.78} cy={r * 0.62} r={r * 0.56} fill={h} stroke="#1b1b1b" strokeWidth={4} /><circle r={r} fill={c} stroke="#1b1b1b" strokeWidth={4} /></g>;
return <>
  <rect width={W} height={H} fill="#f3ead6" /><rect x={110} y={210} width={540} height={760} fill="#2a5db8" /><rect x={690} y={210} width={540} height={760} fill="#f0b429" /><rect x={1270} y={210} width={540} height={760} fill="#d93a2b" />
  <path d="M110 970L650 430V970Z" fill="#1f3f8f" /><path d={`M690 ${650 + 16 * wave(t, 2)}Q825 ${600 + 30 * wave(t, 2, 0.25)} 960 ${650}T1230 ${650 - 16 * wave(t, 2)}V970H690Z`} fill="#f7d06a" /><path d={`M1270 970A540 540 0 0 1 1810 430V970Z`} fill="#b3261b" />
  {N(4).flatMap((j) => N(4).map((i) => mol(192 + i * 126, 320 + j * 180, 34, 8 * wave(t, 6, (i * 3 + j * 5) / 16) + (j % 2 ? 180 : 0), `s${i}${j}`, '#f3ead6', '#9cc2f0')))}
  <path d={N(3).map((j) => N(4).map((i) => `M${192 + i * 126} ${366 + j * 180}v88`).join('')).join('') + N(4).map((j) => N(3).map((i) => `M${240 + i * 126} ${320 + j * 180}h34`).join('')).join('')} stroke="#f3ead6" strokeWidth={6} />
  {LQ.slice(0, 15).map((q, i) => mol(764 + ((i % 5) * 97) + 28 * Math.cos(TAU * (t * (i % 2 ? 1 : -1) + q[2])), 720 + Math.floor(i / 5) * 92 + 22 * Math.sin(TAU * (t * (i % 2 ? 1 : -1) + q[2])), 30, 360 * (t * (i % 3 ? 1 : -1) + q[3]), i, '#1f3f8f'))}
  {LQ.slice(15).map((q, i) => { const u = mod(t * 2 + q[0]), x = 1330 + (i * 67 % 420) + 50 * Math.sin(u * TAU + i), y = 960 - u * 740; return <g key={i} opacity={Math.min(1, u * 8, (1 - u) * 8)}><path d={`M${x} ${y + 60}v60`} stroke="#f3ead6" strokeWidth={6} strokeLinecap="round" />{mol(x, y, 28, 360 * (u * 2 + q[1]), 'g', '#f0b429')}</g>; })}
  <g><rect x={110} y={130} width={1700} height={28} fill="#1b1b1b" /><rect x={116} y={136} width={16 + 1672 * (0.5 + 0.5 * wave(t, 1, -0.25))} height={16} fill="#d93a2b" /><circle cx={130 + 1672 * (0.5 + 0.5 * wave(t, 1, -0.25))} cy={144} r={36} fill="#d93a2b" stroke="#1b1b1b" strokeWidth={6} /></g>
  <path d="M110 210H650V970H110ZM690 210H1230V970H690ZM1270 210H1810V970H1270Z" fill="none" stroke="#1b1b1b" strokeWidth={8} /><Gr c="#1b1b1b" o={0.12} n={600} />
</>;
};

export const Z0643PhaseTriangle: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
