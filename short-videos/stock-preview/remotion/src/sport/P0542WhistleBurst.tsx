import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, pts, Shuttle, Svg} from './bm';

export const P0542WhistleBurst: React.FC = () => {
  const t = useT(), K = '#101014', n = 4, u = mod(t * n + 0.06), bl = Math.exp(-u * 3.2), jx = 9 * bl * Math.sin(TAU * t * 60), jy = 7 * bl * Math.cos(TAU * t * 44);
  return (
    <AbsoluteFill><Svg bg="#1f5fd6">
      <defs><pattern id="d" width={44} height={44} patternUnits="userSpaceOnUse"><circle cx={11} cy={11} r={9} fill="#0f46b5" /><circle cx={33} cy={33} r={9} fill="#0f46b5" /></pattern><clipPath id="cb"><circle cx={880} cy={640} r={206} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#d)" /><g transform={`rotate(${t * 40} 980 600)`}>{arr(18, (i) => <path key={i} d="M0 0L-110 -1700H110Z" fill={i % 2 ? '#ffffff' : '#e8262f'} transform={`translate(980 600) rotate(${i * 20})`} opacity={i % 2 ? 1 : 1} />).filter((_, i) => i % 2 === 0)}</g>
      <path d={pts(arr(40, (i) => { const a = (i / 40) * TAU, r = (i % 2 ? 420 : 560 + rnd(i)() * 90) * (1 + 0.1 * bl); return [960 + Math.cos(a) * r * 1.3, 590 + Math.sin(a) * r * 0.86]; }))} fill="#ffe23c" stroke={K} strokeWidth={15} strokeLinejoin="round" /><path d={pts(arr(40, (i) => { const a = (i / 40) * TAU + 0.05, r = (i % 2 ? 320 : 440 + rnd(i + 9)() * 60) * (1 + 0.14 * bl); return [960 + Math.cos(a) * r * 1.3, 590 + Math.sin(a) * r * 0.86]; }))} fill="#fff" stroke={K} strokeWidth={9} strokeLinejoin="round" />
      <g transform={`translate(${F(jx)} ${F(jy)}) rotate(-12 960 590)`}><path d="M700 470C640 400 560 420 560 480C560 540 620 550 680 530" stroke={K} strokeWidth={34} fill="none" /><path d="M700 470C640 400 560 420 560 480C560 540 620 550 680 530" stroke="#c3ccd8" strokeWidth={14} fill="none" /><path d={`M566 470C470 ${420 + 10 * wave(t, 2)} 400 ${560 + 20 * wave(t, 2)} 250 ${500 + 20 * wave(t, 2, 0.2)}S60 ${640 + 16 * wave(t, 2)} -60 600`} stroke={K} strokeWidth={42} fill="none" /><path d={`M566 470C470 ${420 + 10 * wave(t, 2)} 400 ${560 + 20 * wave(t, 2)} 250 ${500 + 20 * wave(t, 2, 0.2)}S60 ${640 + 16 * wave(t, 2)} -60 600`} stroke="#e8262f" strokeWidth={24} fill="none" />
        <path d="M880 420H1420V560H1090C1100 620 1096 680 1070 730C1020 830 940 860 880 860C760 860 660 760 660 640C660 520 760 420 880 420Z" fill="#dfe5ee" stroke={K} strokeWidth={17} strokeLinejoin="round" /><path d="M890 440H1400V474H900C780 474 700 560 690 660C670 540 760 440 890 440Z" fill="#fff" /><path d="M1060 540H1400M1066 720C1030 810 950 840 880 842C800 840 730 790 700 720C780 800 960 810 1066 720Z" fill="#9aa6b8" stroke="none" /><path d="M1290 430V550M1340 430V550" stroke={K} strokeWidth={9} /><path d="M1000 420H1130L1090 520H1020Z" fill={K} />
        <circle cx={880} cy={640} r={150} fill="#1d2230" stroke={K} strokeWidth={13} /><g transform={`rotate(${t * 360 * 12} 880 640)`}><circle cx={880} cy={572} r={62} fill="#f0b03c" stroke={K} strokeWidth={9} /><circle cx={862} cy={552} r={15} fill="#fff" /></g></g>
      {[0, 1, 2].map((i) => { const k = mod(u + i * 0.14), r = 70 + k * 330; return <g key={i} opacity={(1 - k) * bl * 1.7}><path d={`M${1440 + r * 0.7} ${370 - r * 0.72}Q${1440 + r * 1.1} ${390 - r * 0.1} ${1470 + r * 0.9} ${390 + r * 0.6}`} stroke={K} strokeWidth={46} strokeLinecap="round" fill="none" /><path d={`M${1440 + r * 0.7} ${370 - r * 0.72}Q${1440 + r * 1.1} ${390 - r * 0.1} ${1470 + r * 0.9} ${390 + r * 0.6}`} stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" /></g>; })}
      <Shuttle x={280} y={250} s={2.5} rot={-150 + 9 * wave(t, 2)} tilt={0.3} spin={0.2} line={3.6} pal={{ln: K, th: K, v2: '#dbe3f0', band: '#e8262f'}} />
    </Svg></AbsoluteFill>
  );
};
