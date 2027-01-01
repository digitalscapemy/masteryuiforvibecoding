// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';



/** Pulsar minimal dengan dua alur radio menyapu dan gelung nadi berirama. */
export const Z0305PulsarMetronome: React.FC = () => {
  const t = useT();
  const a = 28 * Math.cos(TAU * t * 2), ar = ((a - 90) * Math.PI) / 180, CX = 1230, CY = 560, bt = (t * 4) % 1, hit = Math.exp(-bt * 7) * Math.min(1, bt * 14) * 1.3, tk = Array.from({length: 41}, (_, i) => -60 + i * 3);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#f4ecdd" /><path d={`M${CX} 0H1920V1080H${CX}Z`} fill="#efe3cd" />
{[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 4 + i) % 6 / 6, R = 150 + u * 900; return <circle key={i} cx={CX} cy={CY} r={R} fill="none" stroke="#1a1716" strokeWidth={7 * (1 - u) + 1} opacity={(1 - u) * 0.5} />; })}
<g stroke="#1a1716">{tk.map((d, i) => { const q = ((d - 90) * Math.PI) / 180, near = Math.exp(-(((d - a) / 4) ** 2)), R0 = 452; return <path key={i} d={`M${CX + Math.cos(q) * R0} ${CY + Math.sin(q) * R0}L${CX + Math.cos(q) * (R0 + (i % 5 ? 18 : 36) + near * 26)} ${CY + Math.sin(q) * (R0 + (i % 5 ? 18 : 36) + near * 26)}`} strokeWidth={i % 5 ? 4 : 7} stroke={near > 0.4 ? '#e0402c' : '#1a1716'} strokeLinecap="round" />; })}</g>
{[0, 180].map((o) => <g key={o} transform={`translate(${CX} ${CY}) rotate(${a + o})`}><path d="M0 -60L-150 -1300H150Z" fill="#e0402c" opacity={0.16 + hit * 0.14} /><path d="M0 -60L-64 -1300H64Z" fill="#e0402c" opacity={0.55} />{Array.from({length: 9}, (_, i) => { const u = (t * 4 + i / 9) % 1, y = -130 - u * 1000; return <path key={i} d={`M${y * 0.1} ${y}Q0 ${y - 26} ${-y * 0.1} ${y}`} stroke="#f4ecdd" strokeWidth={9} fill="none" strokeLinecap="round" opacity={1 - u * 0.5} />; })}</g>)}
<g transform={`translate(${CX} ${CY}) rotate(${a})`}>{[1, 2, 3].map((i) => <g key={i}><path d={`M0 -96C${150 * i} ${-190 - i * 66} ${150 * i} ${190 + i * 66} 0 96`} stroke="#1a1716" strokeWidth={3.5} fill="none" strokeDasharray="13 11" strokeDashoffset={-t * 24 * 12} /><path d={`M0 -96C${-150 * i} ${-190 - i * 66} ${-150 * i} ${190 + i * 66} 0 96`} stroke="#1a1716" strokeWidth={3.5} fill="none" strokeDasharray="13 11" strokeDashoffset={-t * 24 * 12} /></g>)}<circle r={118 + hit * 9} fill="#1a1716" /><path d="M0 -118A118 118 0 0 1 0 118A150 118 0 0 0 0 -118Z" fill="#3a3431" /><circle cx={0} cy={-88} r={26} fill="#e0402c" /><circle cx={0} cy={88} r={26} fill="#e0402c" /><circle r={42 + hit * 12} fill="#f4ecdd" /><circle r={16 + hit * 9} fill="#e0402c" /></g>
<g>{Array.from({length: 61}, (_, i) => { const x = 130 + i * 10, u = ((i / 60) * 2 - t * 4) % 1, v = ((u % 1) + 1) % 1, h = 120 * Math.exp(-(((v - 0.5) / 0.05) ** 2)) - 26 * Math.exp(-(((v - 0.62) / 0.05) ** 2)) + 3; return <rect key={i} x={x} y={930 - Math.max(3, h)} width={5} height={Math.max(3, Math.abs(h)) + 3} fill={h > 40 ? '#e0402c' : '#1a1716'} />; })}</g>
{[[180, 180, 7], [420, 300, 4], [640, 140, 5], [300, 520, 4], [560, 640, 6], [1780, 170, 5], [1700, 880, 6], [120, 760, 4]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q * (1 + 0.4 * wave(t, 2, i * 0.13))} fill="#1a1716" />)}
    </svg></AbsoluteFill>
  );
};
