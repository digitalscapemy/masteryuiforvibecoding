import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const YR = [2, 0, 2, 8];
const N = 30, CC = ['#ff5f9e', '#19b3a6', '#ffb02e', '#5f7bff'];
/** Heliks DNA berputar di sebelah digit 2028 daripada pasangan bes. */
export const N0758HelixCode: React.FC = () => {
  const t = useT();
  const nod = Array.from({length: N}, (_, i) => { const a = (i / N) * TAU * 2 + TAU * t, y = -60 + i * 41; return {i, a, y, x1: Math.cos(a) * 190, z1: Math.sin(a)}; });
  const Sp = ({x, y, r, c}: any) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={`url(#s${c})`} /><ellipse cx={-r * 0.34} cy={-r * 0.4} rx={r * 0.28} ry={r * 0.17} fill="#fff" opacity={0.8} transform={`rotate(-32 ${-r * 0.34} ${-r * 0.4})`} /></g>;
  const items = nod.flatMap((n) => [{z: n.z1, k: 'a', n}, {z: -n.z1, k: 'b', n}, {z: 0, k: 'r', n}]).sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#eef3fa'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.3" cy="0.4" r="0.95"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c9d8ee" /></radialGradient>{[['#ffc0da', '#ff5f9e', '#a01f5c'], ['#a8f4e6', '#19b3a6', '#06605c'], ['#ffe6a8', '#ffb02e', '#a8660a'], ['#c9d4ff', '#5f7bff', '#26389c']].map((c, i) => <radialGradient key={i} id={'s' + i} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor={c[0]} /><stop offset="0.5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}</defs>
<rect width={W} height={H} fill="url(#g)" />{[[1500, 160, 230], [900, 940, 190], [1780, 820, 150]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y + wave(t, 1, i * 0.3) * 20} r={q} fill="#fff" opacity={0.45} />)}
<g transform="translate(390 0) rotate(9 0 540)">{items.map(({z, k, n}) => k === 'r' ? <g key={'r' + n.i}><path d={`M${n.x1} ${n.y}L0 ${n.y}`} stroke={CC[n.i % 4]} strokeWidth={15} strokeLinecap="round" opacity={0.9} /><path d={`M${-n.x1} ${n.y}L0 ${n.y}`} stroke={CC[(n.i + 2) % 4]} strokeWidth={15} strokeLinecap="round" opacity={0.9} /><path d={`M${n.x1} ${n.y - 4}L${-n.x1} ${n.y - 4}`} stroke="#fff" strokeWidth={4} opacity={0.5} /></g> : <Sp key={k + n.i} x={k === 'a' ? n.x1 : -n.x1} y={n.y} r={25 + z * 9} c={k === 'a' ? 0 : 1} />)}</g>
{YR.map((d, n) => { const L = BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[i, j]] : []))); return <g key={n} transform={`translate(${790 + n * 288} 300)`}>{L.map(([i, j], k) => { const f = pulse(t * 2, (n * 6 + i) / 26, 0.06), b = wave(t, 2, i * 0.1 + j * 0.07 + n * 0.2) * 4; return <g key={k}><ellipse cx={i * 46 + 6} cy={j * 68 + 12 + b} rx={24} ry={28} fill="#7f95b8" opacity={0.25} /><rect x={i * 46 - 20} y={j * 68 - 30 + b - f * 10} width={40} height={60} rx={20} fill={`url(#s${(n + (j % 2) * 0) % 4})`} /><ellipse cx={i * 46 - 8} cy={j * 68 - 16 + b - f * 10} rx={6} ry={11} fill="#fff" opacity={0.5 + 0.5 * f} /></g>; })}</g>; })}
{Array.from({length: 24}, (_, i) => { const u = md(i * 0.137 + t); return <circle key={i} cx={(i * 311) % 1920 + wave(u, 2, i * 0.2) * 30} cy={1110 - u * 1160} r={5 + (i % 4) * 4} fill={CC[i % 4]} opacity={0.35 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
