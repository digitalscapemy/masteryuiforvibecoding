// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';


const CO = Array.from({length: 30}, (_, i) => { const k = Math.floor(i / 15), j = i % 15; return {x: 40 + j * 132 + k * 66 - 60, h: (k ? 250 : 420) + 130 * Math.sin(j * 0.7 + k * 2) + ((i * 53) % 90), k, i}; }).sort((a, b) => a.k - b.k);
/** Tiang basalt heksagon dihempas ombak dengan nadi cahaya, cukilan kayu. */
export const Z0374BasaltOrgan: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#f2ead6" /><circle cx={1400} cy={270} r={150} fill="#c8322a" /><g stroke="#16181c" strokeWidth={7} strokeLinecap="round">{Array.from({length: 11}, (_, i) => <path key={i} d={`M${((i * 433) % 1500) + 40 * wave(t, 1, i * 0.17)} ${60 + i * 34}h${170 + (i % 4) * 90}`} opacity={0.8} />)}</g><g stroke="#f2ead6" strokeWidth={6}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${1240} ${200 + i * 34}H1560`} />)}</g>
<path d={'M0 1080V640' + Array.from({length: 49}, (_, i) => `L${i * 40} ${(640 + 14 * Math.sin(TAU * (i / 8 - t * 2))).toFixed(1)}`).join('') + 'V1080Z'} fill="#16181c" />{[0, 1, 2].map((j) => <path key={j} d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${(676 + j * 34 + 12 * Math.sin(TAU * (i / 8 - t * 2 + j * 0.2))).toFixed(1)}`).join('L')} stroke="#f2ead6" strokeWidth={6} strokeDasharray="60 26" fill="none" />)}
{CO.map(({x, h, k, i}) => { const y = 1100 - h - (k ? -20 : 40), w = pulse((t * 2) % 1, ((x + 60) / 2100 + k * 0.12) % 1, 0.13); return <g key={i} transform={`translate(${x} ${y})`}><path d="M-66 0L-33 -26H33L66 0L33 26H-33Z" fill={w > 0.03 ? '#c8f6f8' : '#f2ead6'} stroke="#16181c" strokeWidth={8} strokeLinejoin="round" /><path d="M-66 0L-33 26V900H-66Z" fill="#16181c" /><path d="M-33 26H33V900H-33Z" fill={k ? '#3a3f48' : '#5a616c'} stroke="#16181c" strokeWidth={7} /><path d="M33 26L66 0V900H33Z" fill="#16181c" />{Array.from({length: 9}, (_, j) => <path key={j} d={`M${-26 + ((j * 23) % 20)} ${60 + j * 52}h${24 + (j % 3) * 9}`} stroke="#16181c" strokeWidth={6} />)}{Array.from({length: 7}, (_, j) => <path key={j} d={`M42 ${50 + j * 60}l16 -12`} stroke="#f2ead6" strokeWidth={4} opacity={0.75} />)}<rect x={-6} y={40} width={12} height={600} fill="#25c8d8" opacity={0.25 + 0.75 * w} />{w > 0.03 && <path d="M-50 0L-25 -18H25L50 0L25 18H-25Z" fill="#25c8d8" opacity={w} />}</g>; })}
{[0, 1].map((j) => { const P = j ? 640 : 480, sx = -((t * (j ? 2 : 1) * P) % P) * (j ? 1 : -1) - (j ? 0 : P), by = (j ? 1010 : 930) + 14 * wave(t, 2, j * 0.3); return <g key={j} transform={`translate(${sx} ${by})`}>{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${i * P} 0)`}><path d={`M0 30C${P * 0.2} 30 ${P * 0.3} -110 ${P * 0.56} -118C${P * 0.74} -122 ${P * 0.8} -70 ${P * 0.66} -54C${P * 0.7} -84 ${P * 0.56} -86 ${P * 0.55} -50C${P * 0.55} 0 ${P * 0.8} 30 ${P} 30V260H-1V30Z`} fill={j ? '#16181c' : '#2a5a66'} /><path d={`M0 30C${P * 0.2} 30 ${P * 0.3} -110 ${P * 0.56} -118C${P * 0.74} -122 ${P * 0.8} -70 ${P * 0.66} -54C${P * 0.7} -84 ${P * 0.56} -86 ${P * 0.55} -50C${P * 0.55} 0 ${P * 0.8} 30 ${P} 30`} fill="none" stroke="#f2ead6" strokeWidth={8} strokeLinejoin="round" /><path d={`M${P * 0.1} 46C${P * 0.3} 36 ${P * 0.36} -60 ${P * 0.52} -84M${P * 0.2} 62C${P * 0.36} 50 ${P * 0.4} -20 ${P * 0.5} -50M${P * 0.36} 76C${P * 0.46} 60 ${P * 0.48} 20 ${P * 0.52} 0`} stroke="#f2ead6" strokeWidth={6} fill="none" strokeLinecap="round" />{[[0.6, -140, 9], [0.7, -128, 6], [0.5, -142, 6], [0.77, -100, 7]].map(([u, y, q], k) => <circle key={k} cx={P * u} cy={y - 9 * (1 + wave(t, 4, k * 0.25 + i * 0))} r={q} fill="#f2ead6" stroke="#16181c" strokeWidth={4} />)}</g>)}</g>; })}
    </svg></AbsoluteFill>
  );
};
