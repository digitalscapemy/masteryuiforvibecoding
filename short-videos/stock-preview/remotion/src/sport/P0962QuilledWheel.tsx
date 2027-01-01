import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, rnd, S, sh} from './kit1720';

/** Quilling: roda daripada gulungan jalur kertas berwarna, lingkaran mengembang dan seluruh roda berputar. */
const CO = ['#e8364f', '#f7862b', '#f8c62e', '#4fb35a', '#2f9fd0', '#6a55c4', '#d24fa8'];
const Coil: React.FC<{x: number; y: number; r: number; n: number; c: string; a?: number; tear?: number}> = ({x, y, r, n, c, a = 0, tear = 0}) => { const d = 'M' + arr(n * 14 + 1, (i) => { const q = i / 14, th = q * TAU, R = r * (0.1 + 0.9 * (q / n)), s = 1 + tear * Math.max(0, Math.cos(th)) ** 6; return `${(R * Math.cos(th) * s).toFixed(1)} ${(R * Math.sin(th)).toFixed(1)}`; }).join('L'); return <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={d} stroke="#00000022" strokeWidth={6} fill="none" transform="translate(4 5)" /><path d={d} stroke={sh(c, -0.22)} strokeWidth={6} fill="none" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={3.6} fill="none" strokeLinejoin="round" transform="translate(-0.8 -0.8)" /></g>; };
export const P0962QuilledWheel: React.FC = () => {
  const t = useT(), br = (p: number) => 1 + 0.09 * wave(t, 2, p), rot = t * (360 / 7);
  const ring = (r: number, c: string, w = 7) => <g key={r}><circle cx={4} cy={6} r={r} stroke="#0000001f" strokeWidth={w} fill="none" /><circle r={r} stroke={sh(c, -0.2)} strokeWidth={w} fill="none" /><circle r={r - 1} stroke={c} strokeWidth={w * 0.55} fill="none" /></g>;
  return <S bg="#fdfbf7">
    <rect x={46} y={46} width={1828} height={988} rx={10} fill="#fff" stroke="#e9e3d8" strokeWidth={3} />{rnd(2, 90, (r, i) => <path key={i} d={`M${60 + r() * 1800} ${60 + r() * 960}l${r() * 20} ${r() * 8}`} stroke="#eee8dc" strokeWidth={2} />)}
    <g transform="translate(1080 540)"><g transform={`rotate(${rot})`}>{ring(452, '#3a3f4a', 15)}{ring(430, '#7a808c')}{ring(392, '#3a3f4a', 9)}
      {arr(28, (i) => { const a = (i / 28) * TAU; return <Coil key={'o' + i} x={411 * Math.cos(a)} y={411 * Math.sin(a)} r={16.5} n={3} c={CO[i % 7]} />; })}
      {arr(14, (i) => { const a = (i * 360) / 14; return <g key={'s' + i} transform={`rotate(${a})`}><Coil x={306} y={0} r={42 * br(0)} n={5} c={CO[i % 7]} tear={0.62} a={180} /><path d="M112 0H240" stroke={sh(CO[i % 7], -0.2)} strokeWidth={6} /><path d="M112 -1H240" stroke={CO[i % 7]} strokeWidth={3} /></g>; })}
      {arr(14, (i) => { const a = ((i + 0.5) / 14) * TAU; return <Coil key={'m' + i} x={356 * Math.cos(a)} y={356 * Math.sin(a)} r={28 * br(0.5)} n={4} c={CO[(i + 3) % 7]} />; })}{arr(7, (i) => { const a = ((i + 0.5) / 7) * TAU; return <Coil key={'n' + i} x={205 * Math.cos(a)} y={205 * Math.sin(a)} r={36 * br(0.25)} n={4} c={CO[(i + 5) % 7]} />; })}
      {ring(112, '#3a3f4a', 10)}{arr(7, (i) => { const a = (i / 7) * TAU; return <Coil key={'h' + i} x={72 * Math.cos(a)} y={72 * Math.sin(a)} r={27 * br(0.1)} n={4} c={CO[i]} />; })}<Coil x={0} y={0} r={38} n={5} c="#f8c62e" /></g></g>
    {/* gear dan sulur penjuru */}{[[270, 250, 1, 1], [200, 800, 0.72, -1]].map(([x, y, s, d], g) => <g key={g} transform={`translate(${x} ${y}) scale(${s}) rotate(${d * t * (360 / 6)})`}>{arr(12, (i) => { const a = (i / 12) * TAU; return <Coil key={i} x={124 * Math.cos(a)} y={124 * Math.sin(a)} r={23} n={3} c={g ? '#f7862b' : '#2f9fd0'} a={i * 30} tear={0.7} />; })}{ring(100, g ? '#f7862b' : '#2f9fd0', 9)}{arr(6, (i) => { const a = (i / 6) * TAU; return <Coil key={'c' + i} x={62 * Math.cos(a)} y={62 * Math.sin(a)} r={29} n={4} c={g ? '#f8c62e' : '#6a55c4'} />; })}<Coil x={0} y={0} r={26} n={4} c="#e8364f" /></g>)}
    {[[420, 540, 30], [360, 950, -20], [1700, 130, 200], [1740, 960, 130]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 1, i * 0.25)})`}>{[0, 1, 2, 3].map((k) => <Coil key={k} x={k * 48} y={k % 2 ? 26 : -26} r={30 - k * 3} n={4} c={CO[(i * 2 + k) % 7]} tear={0.8} a={k % 2 ? 50 : -50} />)}<path d="M-30 0Q70 -14 180 0" stroke="#4fb35a" strokeWidth={5} fill="none" /></g>)}
  </S>;
};
