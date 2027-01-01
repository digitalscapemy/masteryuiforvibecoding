import React from 'react';
import {mulberry32, useT, wave} from '../lib';
import {ez, fr, hold, LG, lerp, RG, Svg} from './N0401Kit';

/** Kipas lipat: 16 lipatan membuka dari tutup; 2028 dipetakan ke kutub (sudut, jejari) supaya ikut lipatan. */
const CX = 960, CY = 900, R1 = 300, R2 = 760, N = 18;
const PT = (() => { const r = mulberry32(8); return Array.from({length: 26}, () => [r(), r(), 0.6 + r(), 1 + Math.floor(r() * 2)]); })();
const DG: Record<string, [number, number][][]> = {
  2: [[[0, 0.28], [0.04, 0.1], [0.24, 0], [0.5, 0], [0.76, 0], [0.98, 0.1], [1, 0.3], [0.94, 0.48], [0.7, 0.64], [0.36, 0.82], [0.02, 1], [1, 1]]],
  0: [[[0.5, 0], [0.16, 0.05], [0.01, 0.22], [0, 0.5], [0.01, 0.78], [0.16, 0.95], [0.5, 1], [0.84, 0.95], [0.99, 0.78], [1, 0.5], [0.99, 0.22], [0.84, 0.05], [0.5, 0]]],
  8: [[[0.5, 0.46], [0.2, 0.42], [0.08, 0.24], [0.2, 0.05], [0.5, 0], [0.8, 0.05], [0.92, 0.24], [0.8, 0.42], [0.5, 0.46], [0.14, 0.54], [0, 0.74], [0.14, 0.94], [0.5, 1], [0.86, 0.94], [1, 0.74], [0.86, 0.54], [0.5, 0.46]]]};
export const N0446FoldingFanYear: React.FC = () => {
  const t = fr(useT() + 0.5), o = hold(t, 0.04, 0.3, 0.84, 0.98), sp = lerp(5, 156, o) + 1.6 * wave(t, 2) * o, tilt = lerp(-54, 0, o) + 3 * wave(t, 1);
  const pol = (u: number, r: number) => { const a = ((-90 - sp / 2 + sp * u + tilt) * Math.PI) / 180; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; };
  const ps = (u: number, r: number) => pol(u, r).map((n) => n.toFixed(1)).join(' ');
  const line = (d: [number, number][], u0: number, du: number) => { const p = d.map(([x, y]) => [u0 + x * du, lerp(700, 420, y)]); let s = `M${ps(p[0][0], p[0][1])}`; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; for (let k = 1; k <= 3; k++) s += `L${ps(lerp(a[0], b[0], k / 3), lerp(a[1], b[1], k / 3))}`; } return s; };
  return (
    <Svg bg="#8f1a26">
      <defs><RG i="bg" s={['#c93440', '#98202c@0.55', '#560d17']} c={[0.5, 0.45, 0.8]} /><RG i="sh" s={['#2a0509/0.6', '#2a0509/0']} /><pattern id="sl" width={120} height={120} patternUnits="userSpaceOnUse"><path d="M0 60a60 60 0 0 1 120 0M20 60a40 40 0 0 1 80 0M40 60a20 20 0 0 1 40 0M-60 120a60 60 0 0 1 120 0M-40 120a40 40 0 0 1 80 0M60 120a60 60 0 0 1 120 0M80 120a40 40 0 0 1 80 0" stroke="#e8a04a" strokeWidth={2.5} fill="none" opacity={0.22} /></pattern><LG i="bm" s={['#e3b56a', '#8a5a22']} v={[0, 0, 1, 0]} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" /><rect width={1920} height={1080} fill="url(#sl)" />
      <path d={`M${ps(0, 100)}L${ps(0, R2)}${Array.from({length: 20}, (_, i) => `L${ps((i + 1) / 20, R2)}`).join('')}L${ps(1, 100)}Z`} fill="#2a0509" opacity={0.4} transform="translate(20 30)" />
      {Array.from({length: N + 1}, (_, i) => <path key={i} d={`M${CX} ${CY}L${ps(i / N, R1 + 60)}`} stroke="#5b3a14" strokeWidth={17} strokeLinecap="round" />)}{Array.from({length: N + 1}, (_, i) => <path key={i} d={`M${CX} ${CY}L${ps(i / N, R1 + 60)}`} stroke="url(#bm)" strokeWidth={11} strokeLinecap="round" />)}
      {Array.from({length: N * 2}, (_, i) => { const a = i / (N * 2), b = (i + 1) / (N * 2), z = i % 2 ? 0 : 12; return <g key={i}><path d={`M${ps(a, R1 - z)}L${ps(a, R2 - z)}L${ps(b, R2 - 12 + z)}L${ps(b, R1 - 12 + z)}Z`} fill={i % 2 ? '#f6ecd6' : '#e3d2ae'} stroke="#c9b283" strokeWidth={1} /><path d={`M${ps(a, 400 - z)}L${ps(b, 388 + z)}L${ps(b, R1 - 12 + z)}L${ps(a, R1 - z)}Z`} fill={i % 2 ? '#25407f' : '#1b2f63'} /><path d={`M${ps(a, R2 - z)}L${ps(b, R2 - 12 + z)}L${ps(b, R2 - 46 + z)}L${ps(a, R2 - 34 - z)}Z`} fill={i % 2 ? '#e0b04a' : '#b8862a'} /></g>; })}
      {[0, 1, 2, 3].map((i) => line(DG['2028'[i]][0], 0.085 + i * 0.222, 0.155)).map((d, i) => <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o < 0.06 ? 0 : 1}><path d={d} stroke="#1b2f63" strokeWidth={Math.max(2, 44 * Math.min(1, sp / 60))} /><path d={d} stroke="#c8202a" strokeWidth={Math.max(1, 30 * Math.min(1, sp / 60))} /></g>)}
      {Array.from({length: N * 2}, (_, i) => i % 2 === 0 && <path key={i} d={`M${ps(i / (N * 2), R1)}L${ps(i / (N * 2), R2)}L${ps((i + 1) / (N * 2), R2)}L${ps((i + 1) / (N * 2), R1)}Z`} fill="#3a1a0c" opacity={0.13} />)}
      {Array.from({length: 9}, (_, i) => { const u = (i + 0.5) / 9, [x, y] = pol(u, 345); return <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, sp / 90)})`} opacity={0.95}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-10} rx={7} ry={10} fill="#ffd9dd" transform={`rotate(${a + i * 20})`} />)}<circle r={5} fill="#e0b04a" /></g>; })}
      {[0, 1].map((u) => <path key={u} d={`M${CX} ${CY}L${ps(u, R2 - 4)}`} stroke="#4a2a0c" strokeWidth={26} strokeLinecap="round" />)}{[0, 1].map((u) => <path key={u} d={`M${CX} ${CY}L${ps(u, R2 - 4)}`} stroke="url(#bm)" strokeWidth={16} strokeLinecap="round" />)}
      <circle cx={CX} cy={CY} r={24} fill="#4a2a0c" /><circle cx={CX} cy={CY} r={13} fill="#f2d27c" /><path d={`M${CX} ${CY + 16}Q${CX + 24 * wave(t, 2)} ${CY + 60} ${CX + 20 * wave(t, 2, -0.1)} ${CY + 96}`} stroke="#e0b04a" strokeWidth={8} fill="none" /><path d={`M${CX + 20 * wave(t, 2, -0.1)} ${CY + 90}l-18 100h36Z`} fill="#e0b04a" />
      {PT.map(([a, b, s, k], i) => { const v = fr(b + t * k); return <ellipse key={i} rx={13 * s} ry={8 * s} transform={`translate(${1920 * a + 90 * Math.sin(6.283 * (v + a))} ${1120 * v - 20}) rotate(${360 * v * 2 + i * 50})`} fill={i % 3 ? '#ffd9dd' : '#f2d27c'} opacity={0.85} />; })}
    </Svg>
  );
};
