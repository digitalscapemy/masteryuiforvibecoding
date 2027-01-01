import React from 'react';
import {TAU, useT, wave} from '../lib';
import {fr, LG, lerp, mix, RG, Svg} from './N0401Kit';

/** Dari atas awan: kapal terbang kertas putih (minit) membuat 3 pusingan, kapal biru (jam) 1 pusingan; 12 awan kecil sebagai penanda. Bayang pada lautan awan. */
const puff = (r: number) => Array.from({length: 9}, (_, i) => { const a = (i / 9) * TAU, b = ((i + 1) / 9) * TAU, m = (a + b) / 2; return `${i ? '' : `M${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`}Q${(r * 1.4 * Math.cos(m)).toFixed(1)} ${(r * 1.4 * Math.sin(m)).toFixed(1)} ${(r * Math.cos(b)).toFixed(1)} ${(r * Math.sin(b)).toFixed(1)}`; }).join('') + 'Z';
export const N0481PaperPlaneDial: React.FC = () => {
  const t = useT(), CX = 960, CY = 540;
  const plane = (r: number, a: number, s: number, c: string, bank: number, k: number) => { const x = CX + r * Math.sin(a), y = CY - r * Math.cos(a), d = (a * 180) / Math.PI + 90; return <g key={k}><g transform={`translate(${x + 60 * s} ${y + 92 * s}) rotate(${d}) scale(${s * 0.92})`} opacity={0.2}><path d="M0 -130L92 96L0 60L-92 96Z" fill="#1f4f80" /></g><g transform={`translate(${x} ${y}) rotate(${d}) scale(${s})`}><path d={`M0 -130L${92 - bank * 8} 96L12 58Z`} fill={mix(c, '#3f6fa0', 0.18)} /><path d={`M0 -130L${-92 - bank * 8} 96L-12 58Z`} fill={c} /><path d="M0 -130L12 58L0 84L-12 58Z" fill={mix(c, '#1f3f70', 0.45)} /><path d="M0 -130L-12 58M0 -130L12 58" stroke={mix(c, '#1f3f70', 0.3)} strokeWidth={2} /></g></g>; };
  const trail = (r: number, a: number, len: number, n: number, w: number) => Array.from({length: n}, (_, i) => { const q = a - 0.22 - (i / n) * len; return <circle key={i} cx={CX + r * Math.sin(q)} cy={CY - r * Math.cos(q)} r={w * (1 - i / n) + 1} fill="#fff" opacity={0.85 * (1 - i / n)} />; });
  return (
    <Svg bg="#5fb4e6">
      <defs><RG i="s" s={['#a9dcf6', '#6cbcea@0.55', '#2f86c4']} /><LG i="cl" s={['#ffffff', '#d3e9f6']} v={[0, 0, 1, 1]} /></defs>
      <rect width={1920} height={1080} fill="url(#s)" />
      {[[180, 200, 120], [1740, 180, 140], [150, 880, 150], [1780, 900, 130], [420, 560, 70], [1500, 560, 76]].map(([x, y, r], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.17)} ${y + 12 * wave(t, 1, i * 0.3)}) rotate(${i * 50})`}><path d={puff(r)} fill="#fff" opacity={0.35} transform="scale(1.25)" /><path d={puff(r)} fill="#fff" opacity={0.6} /></g>)}
      {Array.from({length: 12}, (_, i) => { const a = (i * TAU) / 12, x = CX + 455 * Math.sin(a), y = CY - 455 * Math.cos(a), r = i % 3 ? 24 : 42, near = 0.5 + 0.5 * Math.cos(a - TAU * 3 * t); return <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.22 * near ** 12})`}><path d={puff(r)} fill="#1f5f96" opacity={0.2} transform="translate(12 18)" /><path d={puff(r)} fill="url(#cl)" />{i % 3 === 0 && <path d={puff(r * 0.5)} fill={i ? '#ffd76a' : '#ff8a5c'} />}</g>; })}
      <circle cx={CX} cy={CY} r={355} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="4 26" strokeLinecap="round" opacity={0.6} /><circle cx={CX} cy={CY} r={205} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="4 22" strokeLinecap="round" opacity={0.5} />
      {trail(205, TAU * t, 1.6, 26, 7)}{trail(355, TAU * 3 * t, 1.9, 44, 9)}
      <g transform={`translate(${CX} ${CY})`}><path d={puff(58)} fill="#1f5f96" opacity={0.2} transform="translate(12 18)" /><path d={puff(58)} fill="url(#cl)" transform={`rotate(${40 * 9 * t})`} /><circle r={24} fill="#ffd76a" />{Array.from({length: 10}, (_, i) => <path key={i} d="M-4 -30L0 -44L4 -30Z" fill="#ffd76a" transform={`rotate(${i * 36 + 36 * 2 * t})`} />)}</g>
      {plane(205, TAU * t, 0.72, '#4f8fe0', 2 * wave(t, 3), 0)}{plane(355, TAU * 3 * t, 1.02, '#ffffff', 2 * wave(t, 4), 1)}{0 * lerp(0, 1, fr(t))}
    </Svg>
  );
};
