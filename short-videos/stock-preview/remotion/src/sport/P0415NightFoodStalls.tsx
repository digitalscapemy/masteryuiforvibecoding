import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, rgba, arr, F, Shuttle, Racket, Grain, Svg} from './bm';

const SH = (k: number) => `drop-shadow(0 ${k}px ${k}px rgba(30,8,20,.45))`;
export const P0415NightFoodStalls: React.FC = () => {
  const t = useT(), C = ['#c8452f', '#f2e6cf', '#e6a23a', '#2f6f6a'];
  const steam = (x: number, y: number, p: number) => arr(5, (i) => { const u = mod(t * 2 + i / 5 + p), e = Math.sin(Math.PI * u); return <circle key={i} cx={x + 16 * wave(t, 1, i / 5 + p) + (i - 2) * 9} cy={y - u * 190} r={14 + u * 34} fill="#fff6e4" opacity={0.3 * e} />; });
  return (
    <AbsoluteFill><Svg bg="#2a1838">
      <rect width={W} height={H} fill="#2b1a40" /><circle cx={1540} cy={210} r={88} fill="#f2e6cf" />
      <path d="M0 620C260 520 500 560 760 500C1040 440 1300 540 1560 500C1700 480 1820 510 1920 500V1080H0Z" fill="#432a5a" style={{filter: SH(8)}} />
      <g style={{filter: SH(8)}}><path d="M980 690V430C1060 330 1660 330 1740 430V690Z" fill="#8a3f5a" /><path d="M960 440C1060 320 1660 320 1760 440L1740 462C1650 360 1070 360 980 462Z" fill="#f2e6cf" />{arr(7, (i) => <rect key={i} x={1030 + i * 98} y={500} width={60} height={110} rx={30} fill="#ffcf6b" opacity={0.85 + 0.15 * wave(t, 1, i / 7)} />)}</g>
      <path d="M0 760C400 720 1500 730 1920 750V1080H0Z" fill="#5a3350" style={{filter: SH(6)}} />
      {[[250, 1, 0], [800, 1.08, 1], [1380, 1, 2]].map(([x, s, k]) => <g key={k} transform={`translate(${x} 940) scale(${s})`}>
        <g style={{filter: SH(7)}}><rect x={-200} y={-180} width={400} height={180} fill={['#2f6f6a', '#c8452f', '#e6a23a'][k]} /><rect x={-216} y={-200} width={432} height={30} fill="#f2e6cf" /><path d={arr(5, (i) => `M${-170 + i * 74} -140h46v100h-46Z`).join('')} fill="#000" opacity={0.13} /></g>
        <rect x={-196} y={-460} width={12} height={270} fill="#3a2030" /><rect x={184} y={-460} width={12} height={270} fill="#3a2030" /><rect x={-184} y={-380} width={368} height={180} fill="#ffb950" opacity={0.25} />
        {k === 0 && <g><path d="M-120 -260H20L4 -200H-104Z" fill="#8d97a5" /><rect x={-132} y={-270} width={164} height={14} rx={7} fill="#c9d2dc" />{steam(-50, -280, 0)}{arr(3, (i) => <g key={i}><ellipse cx={80 + i * 36} cy={-214} rx={17} ry={14} fill="#e9b45a" /><ellipse cx={80 + i * 36} cy={-219} rx={10} ry={5} fill="#fff0c0" /></g>)}</g>}
        {k === 1 && <g><rect x={-130} y={-224} width={190} height={24} rx={5} fill="#4a4250" />{arr(8, (i) => <g key={i} transform={`translate(${-116 + i * 23} -226) rotate(${4 * wave(t, 2, i / 8)})`}><path d="M0 30V-34" stroke="#e8c48a" strokeWidth={3} />{[0, 1, 2].map((j) => <rect key={j} x={-7} y={-26 + j * 13} width={14} height={11} rx={4} fill={j % 2 ? '#a5502a' : '#c9733a'} />)}</g>)}{steam(-40, -270, 0.4)}<rect x={100} y={-250} width={44} height={50} rx={6} fill="#a33a2a" /></g>}
        {k === 2 && <g>{[['#8fd36b', -120], ['#ff8f6b', -60], ['#ffe27a', 0], ['#d58cff', 60]].map(([c, a], i) => <g key={i}><path d={`M${a} -262h42l-6 62h-30Z`} fill={c as string} /><rect x={+a - 3} y={-268} width={48} height={8} rx={4} fill="#fff" opacity={0.8} /><path d={`M${+a + 26} -268l10 -34`} stroke="#fff" strokeWidth={5} /></g>)}<circle cx={146} cy={-226} r={26} fill="#ff9a3c" /></g>}
        <g style={{filter: SH(9)}}>{arr(8, (i) => <path key={i} d={`M${-232 + i * 58} -470H${-174 + i * 58}V${F(-392 + 5 * wave(t, 2, i / 8 + k / 3))}A29 24 0 0 1 ${-232 + i * 58} ${F(-392 + 5 * wave(t, 2, i / 8 + k / 3))}Z`} fill={i % 2 ? '#f2e6cf' : C[[3, 0, 2][k]]} />)}<path d="M-232 -470L-196 -530H196L232 -470Z" fill={C[[3, 0, 2][k]]} /></g>
      </g>)}
      {arr(17, (i) => { const x = i * 120, y = 330 + Math.sin((i % 4) / 4 * Math.PI) * 46 + 4 * wave(t, 1, i / 9); return <g key={i}><circle cx={x} cy={y + 14} r={40} fill="#ffcf6b" opacity={0.16 + 0.1 * wave(t, 2, i * 0.37)} /><circle cx={x} cy={y + 14} r={12} fill="#fff0b8" /></g>; })}
      <path d={'M0 330' + arr(4, (i) => `Q${240 + i * 480} 424 ${480 + i * 480} 330`).join('')} stroke="#1a0e26" strokeWidth={4} fill="none" />
      <path d="M0 1000C500 960 1400 970 1920 1000V1080H0Z" fill="#32203f" style={{filter: SH(6)}} />
      <Shuttle x={560} y={1010} s={1.4} rot={160} tilt={0.3} spin={0.2} pal={{v: '#f2e6cf', v2: '#c9a98a', band: '#c8452f'}} /><Racket x={1120} y={985} s={0.5} rot={-97} n={14} pal={{fr: '#e6a23a', gr: '#2f6f6a', sh: '#f2e6cf'}} />
    </Svg><Grain a={0.1} k={0.5} fib={400} /></AbsoluteFill>
  );
};
