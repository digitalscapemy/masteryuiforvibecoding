import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Roda botol attar roll-on dari atas: dua gelang berlawanan arah, cecair berkilat ikut arah cahaya. */
const CX = 1290, CY = 540;
const C = [['#7b3fa0', '#c58be0'], ['#d4742a', '#ffc27a'], ['#b8325e', '#ff93b4'], ['#2f8f83', '#8fe0d0']];
const Vial: React.FC<{c: string[]; lit: number; sl: number; id: string}> = ({c, lit, sl, id}) => (
  // menghala ke luar (atas = -y)
  <g>
    <defs><linearGradient id={id}><stop offset="0" stopColor={c[0]} /><stop offset={0.5 + lit * 0.32} stopColor={c[1]} /><stop offset="1" stopColor={c[0]} /></linearGradient></defs>
    <rect x={-33} y={-128} width={66} height={210} rx={15} fill="#5a2430" opacity={0.2} transform="translate(9 12)" />
    <rect x={-33} y={-70} width={66} height={150} rx={14} fill="#fff" opacity={0.55} />
    <path d={`M-28 ${-34 + sl}Q0 ${-34 - sl * 0.4} 28 ${-34 - sl}V62Q28 75 15 75H-15Q-28 75 -28 62Z`} fill={`url(#${id})`} />
    <path d={`M${-28 + 14 + lit * 20} -58V58`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.65} /><rect x={-33} y={-70} width={66} height={150} rx={14} fill="none" stroke="#fff" strokeWidth={4} opacity={0.9} />
    <circle cx={8} cy={20 - sl * 2} r={5} fill="#fff" opacity={0.6} /><circle cx={-6} cy={42 + sl} r={3.4} fill="#fff" opacity={0.6} />
    <rect x={-26} y={-84} width={52} height={16} rx={4} fill="#b8812c" />
    <rect x={-30} y={-150} width={60} height={68} rx={9} fill={`url(#gold${Math.round((lit + 1) * 2)})`} /><path d={[-18, -9, 0, 9, 18].map((x) => `M${x} -144V-90`).join('')} stroke="#8a5a17" strokeWidth={2} opacity={0.5} /><rect x={-30} y={-122} width={60} height={9} fill={c[0]} />
  </g>
);
const petal = (r0: number, r1: number, w: number) => `M0 ${-r0}C${-w} ${-(r0 * 0.6 + r1 * 0.4)} ${-w * 0.8} ${-(r0 * 0.2 + r1 * 0.8)} 0 ${-r1}C${w * 0.8} ${-(r0 * 0.2 + r1 * 0.8)} ${w} ${-(r0 * 0.6 + r1 * 0.4)} 0 ${-r0}Z`;
export const M418AttarVialWheel: React.FC = () => {
  const t = useT(), ring = (n: number, r: number, rot: number, s: number, k: string) => Array.from({length: n}, (_, i) => { const a = (i * 360) / n + rot, lit = Math.sin(((a - 45) * Math.PI) / 180), sl = 7 * Math.sin((a * Math.PI) / 180) + 3 * wave(t, 3, (i % 4) / 4); return <g key={k + i} transform={`rotate(${a}) translate(0 ${-r}) scale(${s})`}><Vial c={C[i % 4]} lit={lit} sl={sl} id={k + i} /></g>; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.68" cy="0.5" r="0.8"><stop offset="0" stopColor="#ffe8d4" /><stop offset="0.6" stopColor="#ffc9ae" /><stop offset="1" stopColor="#f39c8c" /></radialGradient>
          <radialGradient id="tr" cx="0.4" cy="0.34" r="0.75"><stop offset="0" stopColor="#fff8ea" /><stop offset="1" stopColor="#f3cda4" /></radialGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0be" /><stop offset="0.45" stopColor="#d79c3c" /><stop offset="0.7" stopColor="#ffe6a0" /><stop offset="1" stopColor="#9a631a" /></linearGradient>
          {[0, 1, 2, 3, 4].map((k) => <linearGradient key={k} id={`gold${k}`}><stop offset="0" stopColor="#a56e1f" /><stop offset={0.2 + k * 0.15} stopColor="#fff0b8" /><stop offset="1" stopColor="#a56e1f" /></linearGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform={`translate(${CX} ${CY}) rotate(${-t * 15})`}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M0 0L${Math.cos((i * TAU) / 24 - 0.065) * 1700} ${Math.sin((i * TAU) / 24 - 0.065) * 1700}L${Math.cos((i * TAU) / 24 + 0.065) * 1700} ${Math.sin((i * TAU) / 24 + 0.065) * 1700}Z`} fill="#fff" opacity={0.16} />)}</g>
        <circle cx={CX + 22} cy={CY + 34} r={505} fill="#8d3a34" opacity={0.18} /><circle cx={CX + 12} cy={CY + 18} r={502} fill="#8d3a34" opacity={0.2} />
        <circle cx={CX} cy={CY} r={500} fill="url(#rim)" /><circle cx={CX} cy={CY} r={478} fill="url(#tr)" stroke="#b8812c" strokeWidth={3} />
        <g transform={`translate(${CX} ${CY})`}>
          <g transform={`rotate(${t * 45})`}>{Array.from({length: 32}, (_, i) => <circle key={i} cx={Math.cos((i * TAU) / 32) * 459} cy={Math.sin((i * TAU) / 32) * 459} r={i % 4 ? 5 : 10} fill="#d79c3c" />)}</g>
          <circle r={262} fill="none" stroke="#e2b46a" strokeWidth={4} />
          {ring(16, 356, t * 90, 0.96, 'o')}
          {ring(8, 163, -t * 180, 0.6, 'n')}
          <g transform={`rotate(${t * 60})`}>{Array.from({length: 12}, (_, i) => <path key={i} d={petal(14, 98 + 6 * wave(t, 2), 28)} fill={i % 2 ? '#ff93b4' : '#d64a78'} transform={`rotate(${i * 30})`} />)}</g>
          <g transform={`rotate(${-t * 60})`}>{Array.from({length: 6}, (_, i) => <path key={i} d={petal(4, 58, 24)} fill="#ffd2de" transform={`rotate(${i * 60})`} />)}</g><circle r={16} fill="url(#rim)" />
        </g>
        <path d={`M${CX - 420} ${CY - 180}A458 458 0 0 1 ${CX - 180} ${CY - 420}`} stroke="#fff" strokeWidth={14} fill="none" opacity={0.4} strokeLinecap="round" />
        {[[210, 850, 0.9, 0], [420, 240, 0.6, 0.35], [600, 930, 0.7, 0.6], [120, 420, 0.5, 0.8]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 18} ${y + wave(t, 1, p + 0.25) * 14}) rotate(${i * 70 + wave(t, 1, p) * 20}) scale(${s})`}><path d="M6 66C-60 40 -66 -30 -14 -60C-4 -46 12 -46 24 -60C70 -30 66 40 6 66Z" fill="#8d3a34" opacity={0.18} transform="translate(12 16)" /><path d="M6 66C-60 40 -66 -30 -14 -60C-4 -46 12 -46 24 -60C70 -30 66 40 6 66Z" fill="#e4668c" /><path d="M6 62C-34 34 -38 -20 -8 -50" stroke="#ffb7cb" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
