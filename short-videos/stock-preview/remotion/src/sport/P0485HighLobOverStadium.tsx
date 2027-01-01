import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, lerp, rnd, arr, F, pts, Shuttle, Grain, Svg} from './bm';

const S2 = (d: string, c: string, k: number, y = 12) => <g key={k}><path d={d} fill="#050a22" opacity={0.35} transform={`translate(0 ${y})`} /><path d={d} fill={c} /></g>;
export const P0485HighLobOverStadium: React.FC = () => {
  const t = useT(), u = mod(t + 0.3), f = (k: number) => [lerp(560, 1500, k), 900 - 760 * (1 - (2 * k - 1) ** 2)], p = f(u), a = f(u + 0.005), b = f(u - 0.005), e = Math.min(1, u * 9, (1 - u) * 9);
  const cl = (x: number, y: number, s: number, c: string, k: number) => <g key={k} transform={`translate(${F(x)} ${y}) scale(${s})`}>{S2('M-190 40C-240 40 -250 -14 -196 -22C-190 -76 -104 -90 -72 -50C-40 -104 60 -96 76 -36C130 -56 200 -20 176 24C170 42 150 40 130 40Z', c, 0, 10)}</g>;
  return (
    <AbsoluteFill><Svg bg="#16215c">
      <rect width={W} height={H} fill="#16215c" /><circle cx={1400} cy={330} r={430} fill="#1e2d76" /><circle cx={1400} cy={330} r={330} fill="#2a3c92" />{S2('M1400 110a220 220 0 1 0 1 0Z', '#eef1fb', 9, 14)}<circle cx={1330} cy={270} r={34} fill="#d5dbf0" /><circle cx={1470} cy={380} r={50} fill="#d5dbf0" /><circle cx={1440} cy={220} r={20} fill="#d5dbf0" /><circle cx={1320} cy={410} r={24} fill="#d5dbf0" />
      {arr(36, (i) => { const q = rnd(i + 4); return <path key={i} d="M0 -9L2.5 -2.5L9 0L2.5 2.5L0 9L-2.5 2.5L-9 0L-2.5 -2.5Z" fill="#eef1fb" transform={`translate(${q() * W} ${q() * 560}) scale(${(0.6 + q()) * (1 + 0.35 * wave(t, 1 + (i % 3), q()))})`} />; })}
      {cl(mod(t + 0.1) * 2600 - 340, 300, 1.1, '#8f9ed6', 1)}{cl(mod(t + 0.62) * 2600 - 340, 190, 0.8, '#7384c4', 2)}
      <path d={pts(arr(41, (i) => f(i / 40)), false)} fill="none" stroke="#dfe6ff" strokeWidth={7} strokeDasharray="3 22" strokeLinecap="round" opacity={0.8} />
      <g opacity={e}><Shuttle x={p[0] + 8} y={p[1] + 16} s={2.1} rot={(Math.atan2(a[1] - b[1], a[0] - b[0]) * 360) / TAU} tilt={0.3} spin={TAU * t * 2} pal={{v: '#0a1136', v2: '#0a1136', ln: '#0a1136', cork: '#0a1136', cork2: '#0a1136', band: '#0a1136', th: '#0a1136'}} op={0.3} /><Shuttle x={p[0]} y={p[1]} s={2.1} rot={(Math.atan2(a[1] - b[1], a[0] - b[0]) * 360) / TAU} tilt={0.3} spin={TAU * t * 2} pal={{v2: '#b5c0e6', ln: '#8a98cc', band: '#ff9a4d'}} /></g>
      {cl(mod(t + 0.35) * 2600 - 340, 470, 1.4, '#a9b6e4', 3)}
      {S2('M0 800C300 720 500 760 760 800H1920V1090H0Z', '#0f1847', 20)}
      {S2('M250 900C300 700 660 620 1030 620C1400 620 1760 700 1810 900V1090H250Z', '#5a6bb8', 21)}{S2('M250 900C300 760 660 700 1030 700C1400 700 1760 760 1810 900L1740 900C1690 800 1380 752 1030 752C680 752 370 800 320 900Z', '#8291d6', 22)}{S2('M330 905C420 820 720 786 1030 786C1340 786 1640 820 1730 905C1640 985 1340 1010 1030 1010C720 1010 420 985 330 905Z', '#ffd98a', 23, 6)}<path d="M560 940L720 840H1340L1500 940ZM760 840L610 940M1300 840L1450 940M1030 840V862M1030 905V940M690 860H1370M596 918H1464" fill="#3f9f86" stroke="#fff" strokeWidth={5} /><path d="M610 880V812H1450V880M610 826H1450" stroke="#eef1fb" strokeWidth={6} fill="none" opacity={0.9} /><path d={arr(28, (i) => `M${625 + i * 30} 826V868`).join('') + 'M610 847H1450'} stroke="#eef1fb" strokeWidth={2} opacity={0.6} />
      {arr(14, (i) => <circle key={i} cx={Math.cos(Math.PI + ((i + 0.5) / 14) * Math.PI) * 640 + 1030} cy={820 + Math.sin(Math.PI + ((i + 0.5) / 14) * Math.PI) * 92} r={9} fill="#fff6dc" opacity={0.7 + 0.3 * wave(t, 2, i / 14)} />)}
      {[330, 1730].map((x, i) => <g key={i}>{S2(`M${x - 9} 980L${x - 5} 560H${x + 5}L${x + 9} 980Z`, '#3a478f', 0, 5)}{S2(`M${x - 60} 500H${x + 60}V566H${x - 60}Z`, '#8291d6', 1, 8)}{arr(8, (k) => <circle key={k} cx={x - 42 + (k % 4) * 28} cy={518 + Math.floor(k / 4) * 28} r={10} fill="#fff6dc" />)}</g>)}
      {S2('M0 1010C420 930 800 990 1100 1016C1400 1040 1700 990 1920 1000V1090H0Z', '#0a1136', 30)}
    </Svg><Grain a={0.1} k={0.5} fib={500} /></AbsoluteFill>
  );
};
