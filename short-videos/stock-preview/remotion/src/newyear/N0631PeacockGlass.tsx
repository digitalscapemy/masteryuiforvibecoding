import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const EYE = [3, 2, 1, 0].flatMap((j) => Array.from({length: 11 - j * 1}, (_, i) => { const n = 11 - j, a = Math.PI * (1.03 + (0.94 * (i + 0.5)) / n), q = 300 + j * 128; return {a, q, i, j}; }));
const LEAD = {stroke: '#0a0f14', strokeWidth: 9, strokeLinejoin: 'round'} as const;
/** Merak kaca berwarna dengan ekor kipas dan panel angka 2028. */
export const N0631PeacockGlass: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0b1a24'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.62" r="0.75"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.5" stopColor="#58b7c9" /><stop offset="1" stopColor="#1d3f7d" /></radialGradient><radialGradient id="l" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
{Array.from({length: 13}, (_, i) => Array.from({length: 7}, (_, j) => <path key={i + '-' + j} d={`M${i * 160 - 40 + (j % 2) * 60} ${j * 170 - 40}l150 ${20 - (i % 3) * 20}l20 165l-165 ${10 + (i % 2) * 14}z`} fill={['#2c6fb0', '#4aa6c4', '#7cc8c0', '#3a8ac0', '#a5d8c8'][(i * 2 + j * 3) % 5]} fillOpacity={0.5 + 0.22 * wave(t, 1, i * 0.08 + j * 0.13)} {...LEAD} strokeWidth={6} />))}
<g transform="translate(960 830)">{EYE.map(({a, q, i, j}, k) => { const s = 1 - j * 0.02, gl = 0.5 + 0.5 * wave(t, 2, -(i / 11) * 1 + j * 0.15), x = Math.cos(a) * q, y = Math.sin(a) * q; return <g key={k} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90}) scale(${s})`}><path d={`M-20 ${q * 0.9}L-62 30C-76 -40 -40 -90 0 -96C40 -90 76 -40 62 30L20 ${q * 0.9}Z`} fill={['#1f9d6b', '#27b07a', '#158a62', '#3cc48a'][(i + j) % 4]} {...LEAD} /><path d="M-44 0C-46 -44 -20 -70 0 -72C20 -70 46 -44 44 0C40 34 -40 34 -44 0Z" fill="#f2b632" {...LEAD} strokeWidth={6} /><circle cy={-16} r={26} fill="#1ea0c8" {...LEAD} strokeWidth={6} /><circle cy={-12} r={13} fill="#20308c" /><ellipse cx={-6} cy={-26} rx={54} ry={60} fill="url(#l)" opacity={gl} /></g>; })}</g>
{YR.map((d, n) => { const x = [215, 560, 1360, 1705][n], gl = 0.5 + 0.5 * wave(t, 1, n * 0.25); return <g key={n} transform={`translate(${x} 800)`}><path d="M-150 220V-90C-150 -210 150 -210 150 -90V220Z" fill={['#c2274e', '#e06a1e', '#7a35a8', '#c2274e'][n]} {...LEAD} strokeWidth={13} /><path d="M-150 220V-90C-150 -210 150 -210 150 -90V220ZM-118 190H118V-84C118 -170 -118 -170 -118 -84Z" fillRule="evenodd" fill="#f2b632" {...LEAD} strokeWidth={6} /><path d="M-118 60L118 30M-60 -140L-90 190M70 -140L90 190" stroke="#0a0f14" strokeWidth={6} /><g transform="translate(-78 -118) scale(1.56 1.72)"><path d={BF[d]} fillRule="evenodd" fill="#fff6d0" stroke="#0a0f14" strokeWidth={6} /><path d={BF[d]} fillRule="evenodd" fill="#ffe27a" opacity={0.5 * gl} /></g><ellipse cx={-30} cy={-30} rx={130} ry={150} fill="url(#l)" opacity={0.45 * gl} /></g>; })}
<g transform={`translate(960 830) rotate(${wave(t, 1) * 2.5})`}><path d="M-100 120C-130 20 -80 -60 -50 -140C-30 -210 -60 -260 -46 -310C-30 -360 50 -360 60 -310C70 -270 46 -220 60 -150C90 -60 130 20 100 120Q0 190 -100 120Z" fill="#1b49b5" {...LEAD} /><path d="M-50 -140L60 -150M-84 -50Q0 -20 86 -50M-112 40Q0 80 114 40M0 -130V150" stroke="#0a0f14" strokeWidth={6} fill="none" /><path d="M-50 -140C-20 -110 30 -110 60 -150L86 -50Q0 -20 -84 -50Z" fill="#2e8fe0" {...LEAD} strokeWidth={6} /><path d="M56 -322L112 -300L54 -284Z" fill="#f2b632" {...LEAD} strokeWidth={6} /><circle cx={18} cy={-312} r={15} fill="#fff" stroke="#0a0f14" strokeWidth={6} /><circle cx={21} cy={-312} r={6} fill="#0a0f14" />{[-26, -8, 10, 28].map((a, i) => <g key={i} transform={`translate(4 -346) rotate(${a + wave(t, 2, i * 0.1) * 4})`}><path d="M0 0V-70" stroke="#0a0f14" strokeWidth={6} /><circle cy={-80} r={13} fill="#38c6c0" stroke="#0a0f14" strokeWidth={6} /></g>)}<path d="M-40 140v90M40 140v90" stroke="#0a0f14" strokeWidth={22} /></g>
<rect width={W} height={H} fill="none" stroke="#0a0f14" strokeWidth={28} /><path d="M0 1036H1920" stroke="#0a0f14" strokeWidth={10} /><rect x={14} y={1040} width={1892} height={30} fill="#8a5a1e" />
      </svg>
    </AbsoluteFill>
  );
};
