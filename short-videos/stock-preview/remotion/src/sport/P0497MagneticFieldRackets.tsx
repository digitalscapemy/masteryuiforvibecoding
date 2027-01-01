import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {arr, Shuttle, Racket, Grain, Svg, LG, RG} from './bm';

export const P0497MagneticFieldRackets: React.FC = () => {
  const t = useT(), A = [520, 560], B = [1400, 560], sx = 960 + 22 * wave(t, 1), sy = 560 + 18 * wave(t, 2, 0.1);
  const L = arr(9, (i) => { const h = (i - 4) * 128, k = Math.abs(i - 4); return `M${A[0]} ${A[1]}C${A[0] + 150 - k * 30} ${560 + h * 1.5} ${B[0] - 150 + k * 30} ${560 + h * 1.5} ${B[0]} ${B[1]}`; }), O = arr(4, (i) => [`M${A[0]} ${A[1]}C${A[0] - 180 - i * 130} ${560 - 60 - i * 170} ${A[0] - 620} ${560 - 220 - i * 210} -300 ${560 - 180 - i * 260}`, `M-300 ${560 + 180 + i * 260}C${A[0] - 620} ${560 + 220 + i * 210} ${A[0] - 180 - i * 130} ${560 + 60 + i * 170} ${A[0]} ${A[1]}`, `M2220 ${560 - 180 - i * 260}C${B[0] + 620} ${560 - 220 - i * 210} ${B[0] + 180 + i * 130} ${560 - 60 - i * 170} ${B[0]} ${B[1]}`, `M${B[0]} ${B[1]}C${B[0] + 180 + i * 130} ${560 + 60 + i * 170} ${B[0] + 620} ${560 + 220 + i * 210} 2220 ${560 + 180 + i * 260}`]).flat();
  return (
    <AbsoluteFill><Svg bg="#f5ecd8">
      <defs><RG id="a" s={[[0, '#e2453a', 0.55], [1, '#e2453a', 0]]} /><RG id="b" s={[[0, '#2b5fb8', 0.55], [1, '#2b5fb8', 0]]} /><LG id="l" x2={1} y2={0} s={[[0, '#e2453a'], [1, '#2b5fb8']]} /></defs>
      <rect x={0} width={W} height={H} fill="#f5ecd8" /><circle cx={A[0]} cy={A[1]} r={430 + 24 * wave(t, 2)} fill="url(#a)" /><circle cx={B[0]} cy={B[1]} r={430 - 24 * wave(t, 2)} fill="url(#b)" />
      {O.map((d, i) => <path key={i} d={d} fill="none" stroke={i % 4 < 2 ? '#e2453a' : '#2b5fb8'} strokeWidth={6} strokeDasharray="34 22" strokeDashoffset={-t * 56 * 6} strokeLinecap="round" opacity={0.55 - Math.floor(i / 4) * 0.08} />)}
      {L.map((d, i) => <g key={i}><path d={d} fill="none" stroke={i < 3 || i > 5 ? '#8a5278' : '#8a5278'} strokeWidth={i === 4 ? 9 : 7} opacity={0.3} /><path d={d} fill="none" stroke={['#e2453a', '#c04a58', '#9c4f78', '#7a5490', '#5f5aa5'][Math.abs(i - 4)]} strokeWidth={i === 4 ? 9 : 7} strokeDasharray="40 30" strokeDashoffset={-t * 70 * 6} strokeLinecap="round" /></g>)}
      <circle cx={sx} cy={sy} r={176} fill="#f5ecd8" opacity={0.85} /><circle cx={sx} cy={sy} r={176 + 8 * wave(t, 4)} fill="none" stroke="#3a2f45" strokeWidth={5} strokeDasharray="6 16" strokeLinecap="round" />
      <Racket x={A[0]} y={A[1]} s={1.05} rot={14 + 2 * wave(t, 2)} n={15} sw={2} fw={15} line={4} ln="#3a2f45" pal={{fr: '#e2453a', gr: '#8f2018', gr2: '#5f120c', sh: '#fff6e4', st: '#8f5a52'}} /><Racket x={B[0]} y={B[1]} s={1.05} rot={-14 - 2 * wave(t, 2)} n={15} sw={2} fw={15} line={4} ln="#3a2f45" pal={{fr: '#2b5fb8', gr: '#153a7a', gr2: '#0c2450', sh: '#fff6e4', st: '#5a6a94'}} />
      <Shuttle x={sx - 14 * Math.cos((-20 * TAU) / 360)} y={sy + 6} s={2.1} rot={-20 + 360 * t} tilt={0.3} spin={TAU * t} line={2} pal={{ln: '#3a2f45', th: '#3a2f45', v2: '#dcd5e6', band: '#f0b53a'}} />
    </Svg><Grain a={0.09} k={0.5} fib={300} /></AbsoluteFill>
  );
};
