import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {mod, arr, F, Shuttle, Grain, Svg} from './bm';

const S1 = (d: string, c: string, y = 12, o = 0.22) => <g><path d={d} fill="#123a63" opacity={o} transform={`translate(5 ${y})`} /><path d={d} fill={c} /></g>;
export const P0460ParachuteDragPair: React.FC = () => {
  const t = useT(), cl = (x: number, y: number, s: number, c: string) => <g transform={`translate(${F(x)} ${F(y)}) scale(${s})`}>{S1('M-150 40C-200 40 -206 -20 -150 -26C-146 -80 -70 -96 -40 -56C-10 -100 70 -90 80 -36C130 -50 176 -16 160 22C156 40 130 40 120 40Z', c)}</g>;
  const a = 7 * wave(t, 1), b = 7 * wave(t, 1, 0.3), up = (i: number, k: number) => mod(i - t * k);
  return (
    <AbsoluteFill><Svg bg="#8fd0f2">
      {['#7cc4ee', '#93d2f4', '#abdff8', '#c5ebfb'].map((c, i) => S1(`M0 ${i * 260 + 40}C400 ${i * 260 - 30 + 16 * wave(t, 1, i / 4)} 900 ${i * 260 + 110} 1300 ${i * 260 + 30}C1600 ${i * 260 - 20} 1800 ${i * 260 + 60 + 16 * wave(t, 1, i / 4)} 1920 ${i * 260 + 20}V1080H0Z`, c, -8, 0.08)).map((e, i) => <g key={i}>{e}</g>)}
      {arr(7, (i) => <g key={i}>{cl(180 + ((i * 677) % 1700), up(i / 7, 1) * 1500 - 210, 0.7 + (i % 3) * 0.22, '#eaf8ff')}</g>)}
      <g transform={`translate(560 ${150 + 18 * wave(t, 1, 0.2)}) rotate(${a})`}>
        <path d={arr(7, (i) => `M${-230 + i * 76.6} ${236 - Math.sin((i / 6) * Math.PI) * 14}L0 590`).join('')} stroke="#fff" strokeWidth={4} />
        {S1('M-236 240C-250 60 -120 -40 0 -40C120 -40 250 60 236 240Q197 200 157 236Q118 200 79 234Q40 200 0 234Q-40 200 -79 234Q-118 200 -157 236Q-197 200 -236 240Z', '#e5503f', 16, 0.3)}{[[-157, -79], [0, 79], [157, 236]].map(([x, z], i) => <path key={i} d={`M${x} 236C${x * 1.04} 80 ${x * 0.5} -30 0 -40C${z * 0.5} -30 ${z * 1.04} 80 ${z} ${z === 236 ? 240 : 234}Q${(x + z) / 2} 200 ${x} 236Z`} fill={i % 2 ? '#fff3e0' : '#fff3e0'} />)}<path d="M-180 120C-160 40 -90 -10 -30 -22" stroke="#fff" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />
        {S1('M-46 590H46V672Q46 682 36 682H-36Q-46 682 -46 672Z', '#c98a4b', 12, 0.3)}<path d="M-46 618H46M0 590V682" stroke="#8a5626" strokeWidth={6} /></g>
      <g transform={`translate(1370 ${150 + 18 * wave(t, 1, 0.5)}) rotate(${b} 0 100)`}><g transform="translate(6 18)" opacity={0.25}><Shuttle x={0} y={420} s={6.6} rot={90} tilt={0.34} spin={TAU * t / 2} pal={{v: '#123a63', v2: '#123a63', ln: '#123a63', cork: '#123a63', cork2: '#123a63', band: '#123a63', th: '#123a63'}} /></g><Shuttle x={0} y={420} s={6.6} rot={90} tilt={0.34} spin={TAU * t / 2} pal={{v: '#ffffff', v2: '#c9def0', ln: '#9fbcd6', band: '#e5503f', cork: '#fff3e0', cork2: '#e3c79a', th: '#fff'}} /></g>
      {arr(12, (i) => { const x = i < 6 ? 250 + i * 124 : 1070 + (i - 6) * 120, u = up((i * 0.37) % 1, 3); return <path key={i} d={`M${x} ${F(1120 - (1 - u) * 1300)}v${70 + (i % 3) * 30}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.55} />; })}
      {arr(4, (i) => <g key={i}>{cl([-40, 980, 1900, 940][i], up(i / 4 + 0.1, 2) * 1700 - 300, 1.25, '#ffffff')}</g>)}
    </Svg><Grain a={0.09} k={0.5} fib={400} /></AbsoluteFill>
  );
};
