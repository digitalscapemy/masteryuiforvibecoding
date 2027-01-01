import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** robot pembersih meninggalkan jalur lingkaran atas permaidani | laluan lingkaran */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const SPR = N(401).map((i) => { const u = i / 400, a = u * TAU * 4.5, r = 30 + u * 320; return [700 + Math.cos(a) * r * 1.12, 540 + Math.sin(a) * r * 0.98]; });
const S0: React.FC = () => {
  const t = useT();
const k = 0.5 - 0.5 * Math.cos(TAU * t), i = Math.min(399, Math.floor(k * 400)), f = k * 400 - i, P = [mix(SPR[i][0], SPR[i + 1][0], f), mix(SPR[i][1], SPR[i + 1][1], f)], a = Math.atan2(SPR[i + 1][1] - SPR[i][1], SPR[i + 1][0] - SPR[i][0]) * 180 / Math.PI;
return <>
  <rect width={W} height={H} fill="#e8d3b0" /><path d={N(14).map((j) => `M0 ${j * 82}H1920`).join('') + N(50).map((j) => `M${(j * 397) % 1920} ${Math.floor(j % 14) * 82}v82`).join('')} stroke="#d2b88c" strokeWidth={4} />
  <rect x={222} y={96} width={990} height={912} rx={30} fill="#5b4326" opacity={0.25} /><rect x={206} y={78} width={990} height={912} rx={30} fill="#5f8f6c" /><rect x={240} y={112} width={922} height={844} rx={18} fill="none" stroke="#f2e6c8" strokeWidth={9} />{R(4, 420, (r) => [225 + r() * 950, 95 + r() * 870, r()]).map((q, j) => <circle key={j} cx={q[0]} cy={q[1]} r={3 + q[2] * 2} fill={q[2] > 0.5 ? '#4f7d5c' : '#73a380'} />)}
  <path d={pl(SPR, false)} stroke="#86b892" strokeWidth={84} fill="none" strokeLinecap="round" opacity={0.3} /><path d={pl([...SPR.slice(0, i + 1), P], false)} stroke="#a9d8b0" strokeWidth={78} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={pl([...SPR.slice(0, i + 1), P], false)} stroke="#c9ebc9" strokeWidth={10} fill="none" strokeDasharray="2 26" strokeLinecap="round" />
  {R(12, 46, (r) => r()).map((q, j) => { const m = Math.floor(20 + q * 375), p = SPR[m]; const s = ss(0, 14, m - k * 400); return <path key={j} d="M-8 -3L2 -8L8 2L-2 7Z" fill={j % 3 ? '#7a5b3a' : '#e9d9b4'} transform={`translate(${p[0] + (j % 5 - 2) * 9} ${p[1] + (j % 3 - 1) * 12}) rotate(${j * 50}) scale(${s})`} />; })}
  <g transform={`translate(${P[0]} ${P[1]})`}><circle cx={9} cy={13} r={74} fill="#22382a" opacity={0.35} /><g transform={`rotate(${a})`}><g transform={`translate(52 -50) rotate(${360 * 14 * t})`}>{N(3).map((j) => <path key={j} d="M0 0L30 6" stroke="#3a4650" strokeWidth={5} strokeLinecap="round" transform={`rotate(${j * 120})`} />)}</g><circle r={74} fill="#f6f8f8" /><circle r={74} fill="none" stroke="#c6d0d2" strokeWidth={7} /><path d="M20 -71A74 74 0 0 1 20 71L26 52A56 56 0 0 0 26 -52Z" fill="#3a4650" /><circle cx={-12} r={27} fill="#3a4650" /><circle cx={-12} r={17} fill="#22b8a6" /><path d={`M-12 0L${-12 + 16 * Math.cos(TAU * 6 * t)} ${16 * Math.sin(TAU * 6 * t)}`} stroke="#c9fff4" strokeWidth={5} strokeLinecap="round" /><circle cx={-50} r={5} fill="#22b8a6" /></g></g>
  <g><rect x={1326} y={66} width={560} height={250} rx={46} fill="#5b4326" opacity={0.25} /><rect x={1310} y={46} width={560} height={250} rx={46} fill="#d98a5f" /><rect x={1360} y={120} width={226} height={156} rx={26} fill="#eba67c" /><rect x={1594} y={120} width={226} height={156} rx={26} fill="#eba67c" /><rect x={1380} y={140} width={110} height={100} rx={22} fill="#f6e7c9" transform="rotate(-9 1435 190)" /></g>
  <g transform="translate(1740 900)"><circle cx={12} cy={16} r={104} fill="#5b4326" opacity={0.25} />{N(9).map((j) => <path key={j} d={`M0 0Q46 -60 ${10} -134Q-46 -66 0 0Z`} fill={j % 2 ? '#4f8a58' : '#6aa86c'} transform={`rotate(${j * 40 + 3 * wave(t, 2, j * 0.13)})`} />)}<circle r={26} fill="#7a5b3a" /></g>
</>;
};

export const Z0662VacuumSpiral: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
