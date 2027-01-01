import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Cetakan blok: ayam Onagadori di tenggeran tinggi, ekor berjela seperti air terjun. */
const K = '#1f2430', PAP = '#f2e6cd';
const TL = R(4, 26, (r, i) => [i / 26, r(), 0.75 + r() * 0.25, r()]);
export const G0054OnagadoriTail: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 3, bx = 1290;
  return (
    <AbsoluteFill style={{background: PAP}}><Svg>
      <defs>{lg('s', [[0, '#c94f3a'], [0.3, '#eda67a'], [0.65, '#f2e0c0'], [1, '#dfd0ae']])}</defs><rect width={W} height={H} fill="url(#s)" /><circle cx={560} cy={380} r={210} fill="#f7efdb" />
      {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${wave(t, 1, i * 0.25) * 60} ${560 + i * 110})`} d={`M-100 0H${420 + i * 90}q50 0 50 26t-50 26H${200 + i * 40}q-40 0 -40 24t40 24H${560 + i * 30}`} stroke="#fff8e6" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.8} />)}
      <path d="M0 980C160 900 300 940 420 900S700 960 860 1000L900 1100H0Z" fill="#4f6f78" /><path d="M0 1020C200 960 420 1000 640 1040L700 1100H0Z" fill={K} />
      <g transform="translate(0 60)"><path d="M1000 300H1860V334H1000Z" fill="#8a4a2c" stroke={K} strokeWidth={6} /><path d="M1700 334V1100H1750V334Z" fill="#8a4a2c" stroke={K} strokeWidth={6} /><path d="M1020 312H1690M1040 324H1400M1712 380V1080M1732 420V900" stroke={K} strokeWidth={3} opacity={0.6} />
      {TL.map(([u, q, l, z], i) => { const x0 = bx - 110 + u * 20, sp = -210 + u * 250, w1 = (k: number) => wave(t, 2, -k * 0.35 + u * 0.3) * (12 + k * 40), p = [x0, 190 + u * 30, x0 - 90 + sp * 0.2, 180 - u * 20 + 40 * u, x0 - 130 + sp * 0.5 + w1(0.2), 380, x0 - 110 + sp * 0.7 + w1(0.5), 620, x0 - 80 + sp * 0.85 + w1(0.8), 850 * l, x0 - 60 + sp + w1(1), 1040 * l]; return <g key={i}><path d={tube(p, [10, 17, 19, 18, 15, 3])} fill={z > 0.5 ? K : z > 0.25 ? '#3b4a5f' : '#fbf6ea'} stroke={K} strokeWidth={3} /><path d={sm(p.slice(2), false)} stroke={z > 0.25 ? '#8fa3b0' : '#b9ad95'} strokeWidth={2.5} fill="none" opacity={0.8} /></g>; })}
      <g stroke={K} strokeWidth={6} strokeLinejoin="round"><path d={`M${bx + 4} 262V306M${bx + 54} 262V306`} stroke="#d99a3a" strokeWidth={17} /><path d={`M${bx - 20} 308h44M${bx + 34} 308h44`} stroke="#d99a3a" strokeWidth={17} strokeLinecap="round" />
        <path d={sm([bx - 130, 170, bx - 60, 130, bx + 30, 130, bx + 90, 90, bx + 140, 120, bx + 140, 200, bx + 90, 260, bx, 276, bx - 90, 246])} fill="#fbf6ea" /><path d={sm([bx - 110, 180, bx - 20, 150, bx + 60, 180, bx + 40, 236, bx - 50, 250, bx - 116, 220])} fill={K} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${bx - 90 + i * 28} ${176 + (i % 2) * 6}q14 30 6 60`} stroke="#fbf6ea" strokeWidth={4} fill="none" />)}
        <g transform={`rotate(${nd} ${bx + 110} 110)`}><path d={sm([bx + 60, 170, bx + 90, 80, bx + 120, 30, bx + 170, 30, bx + 190, 70, bx + 170, 130, bx + 130, 210])} fill="#fbf6ea" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${bx + 92 + i * 16} ${100 + i * 4}q-2 40 ${-14 + i * 4} 80`} stroke="#b9ad95" strokeWidth={4} fill="none" />)}<path d={sm([bx + 110, 40, bx + 106, 0, bx + 130, 14, bx + 144, -16, bx + 160, 12, bx + 184, -8, bx + 184, 36, bx + 150, 46])} fill="#d5392c" /><path d={tube([bx + 186, 60, bx + 216, 64, bx + 242, 80], [13, 10, 2])} fill="#e2a93b" strokeWidth={4} /><path d={sm([bx + 168, 82, bx + 192, 84, bx + 196, 130, bx + 176, 144])} fill="#d5392c" strokeWidth={5} /><circle cx={bx + 158} cy={60} r={9} fill="#e2a93b" strokeWidth={4} /><circle cx={bx + 160} cy={60} r={4} fill={K} stroke="none" /></g></g></g>
      {R(9, 16, (r, i) => { const u = (t + r()) % 1, q = r(); return <path key={i} transform={`translate(${r() * 1000 + wave(t, 1, q) * 80} ${u * 1180 - 50}) rotate(${q * 360 + wave(t, 2, q) * 60})`} d="M0 -16C14 -10 12 8 0 16C-12 8 -14 -10 0 -16Z" fill="#d5392c" stroke={K} strokeWidth={2.5} />; })}
      <rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={K} strokeWidth={7} />
    </Svg></AbsoluteFill>
  );
};
