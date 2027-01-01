// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** cakera jalur bertindih menghasilkan moire | dua cakera berputar berlawanan | latar | depan | op art | krim, hitam | tepi */
export const U0485MoireDials: React.FC = () => {
  const t = useT();
  const N = 64, rt = 360 / N * 3 * t, fan = (off) => A(N, (i) => { const a = i * TAU / N, r0 = 90, r1 = 620, tw = 0.5 * off; const q = (r, b) => `${(r * Math.cos(b + tw * Math.sin(r / 620 * 2.6))).toFixed(1)} ${(r * Math.sin(b + tw * Math.sin(r / 620 * 2.6))).toFixed(1)}`; return 'M' + A(9, (k) => q(r0 + (r1 - r0) * k / 8, a)).join('L'); }).join('');
  return (
    <AbsoluteFill style={{background: '#f6efdf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="c"><circle cx={960} cy={540} r={500} /></clipPath></defs>
        <rect width={W} height={H} fill="#f6efdf" />
        {A(44, (i) => <path key={i} d={`M${i * 44 + 10 * Math.sin(i)} 0V1080`} stroke="#17140f" strokeWidth={3} opacity={0.14} />)}
        <circle cx={960} cy={540} r={516} fill="#17140f" /><circle cx={960} cy={540} r={500} fill="#f6efdf" />
        <g clipPath="url(#c)"><g transform={`translate(${960 + 40 * wave(t, 1)} ${540 + 26 * wave(t, 1, 0.25)}) rotate(${rt})`}><path d={fan(1)} stroke="#17140f" strokeWidth={8} fill="none" /></g><g transform={`translate(${960 - 40 * wave(t, 1)} ${540 - 26 * wave(t, 1, 0.25)}) rotate(${-rt})`}><path d={fan(-1)} stroke="#17140f" strokeWidth={8} fill="none" /></g></g>
        <circle cx={960} cy={540} r={96} fill="#17140f" /><circle cx={960} cy={540} r={64} fill="#f6efdf" /><circle cx={960} cy={540} r={30 + 6 * wave(t, 2)} fill="#e2462c" />
      </svg>
    </AbsoluteFill>
  );
};
