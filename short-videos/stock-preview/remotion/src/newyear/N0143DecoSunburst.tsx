import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, W, wave} from '../lib';
import {Svg} from './kit0104';
/** Panel art deco: sinar emas, tembaga dan teal menyala bergilir dari separuh matahari. */
export const N0143DecoSunburst: React.FC = () => {
  const t = useT(), cx = 960, cy = 1010, P = (a: number, r: number) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  return (
    <AbsoluteFill style={{background: '#0b0f12'}}>
      <Svg>
        <defs>{[['g0', '#fff1bf', '#dca93f', '#7a4c0e'], ['g1', '#ffd9b8', '#c9743a', '#5f2a10'], ['g2', '#9fe8dc', '#1f8f88', '#07383a'], ['g3', '#4a545c', '#1d2429', '#080b0d']].map(([id, a, b, c]) => <radialGradient key={id} id={id} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={1250}><stop offset="0.14" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>)}</defs>
        {Array.from({length: 36}, (_, i) => { const a0 = Math.PI + (i / 36) * Math.PI, a1 = a0 + Math.PI / 36, k = i % 4, L = [1400, 1050, 1230, 900][k], d = Math.abs(i - 17.5) / 18, s = Math.max(0, Math.cos(TAU * (t - d * 0.8))) ** 4; return <g key={i}><path d={`M${P(a0, 250)}L${P(a0, 1500)}L${P(a1, 1500)}L${P(a1, 250)}Z`} fill="url(#g3)" /><path d={`M${P(a0 + 0.008, 250)}L${P(a0 + 0.008, L)}L${P((a0 + a1) / 2, L + 66)}L${P(a1 - 0.008, L)}L${P(a1 - 0.008, 250)}Z`} fill={`url(#g${[0, 2, 0, 1][k]})`} /><path d={`M${P(a0 + 0.008, 250)}L${P(a0 + 0.008, L)}L${P((a0 + a1) / 2, L + 66)}L${P((a0 + a1) / 2, 250)}Z`} fill="#fff" opacity={0.13} /><path d={`M${P(a0 + 0.008, 250)}L${P(a0 + 0.008, L)}L${P((a0 + a1) / 2, L + 66)}L${P(a1 - 0.008, L)}L${P(a1 - 0.008, 250)}Z`} fill="#fff6d8" opacity={0.62 * s} /></g>; })}
        {[[640, 15], [470, 9], [340, 20]].map(([r, w], i) => <g key={r}><circle cx={cx} cy={cy} r={r} fill="none" stroke="#0b0f12" strokeWidth={w + 12} /><circle cx={cx} cy={cy} r={r} fill="none" stroke={i === 1 ? '#1f8f88' : '#dca93f'} strokeWidth={w} /><circle cx={cx} cy={cy} r={r + w * 0.25} fill="none" stroke="#fff3c9" strokeWidth={2.5} opacity={0.8} /></g>)}
        {Array.from({length: 19}, (_, i) => { const a = Math.PI + (i / 18) * Math.PI, s = 0.5 + 0.5 * wave(t, 2, -Math.abs(i - 9) * 0.08); return <g key={i} transform={`translate(${cx + Math.cos(a) * 555} ${cy + Math.sin(a) * 555}) rotate(${(a * 180) / Math.PI + 90})`}><path d="M0 -44L26 0L0 44L-26 0Z" fill="#0b0f12" stroke="#dca93f" strokeWidth={5} /><path d="M0 -26L14 0L0 26L-14 0Z" fill={i % 2 ? '#1f8f88' : '#fff1bf'} opacity={0.45 + 0.55 * s} /></g>; })}
        <circle cx={cx} cy={cy} r={258} fill="url(#g0)" stroke="#0b0f12" strokeWidth={10} />{[210, 160, 110, 60].map((r, i) => <circle key={r} cx={cx} cy={cy} r={r + 5 * wave(t, 1, i * 0.15)} fill={i % 2 ? '#dca93f' : '#0b0f12'} stroke="#fff1bf" strokeWidth={4} />)}
        <rect y={1010} width={W} height={80} fill="#0b0f12" /><path d="M0 1012H1920" stroke="#dca93f" strokeWidth={12} /><path d="M0 1036H1920" stroke="#1f8f88" strokeWidth={6} />{Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60} 1080L${i * 60 + 30} 1050L${i * 60 + 60} 1080`} stroke="#dca93f" strokeWidth={6} fill="none" />)}
        {[[0, 0, 1, 1], [1920, 0, -1, 1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`}>{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M0 ${330 - k * 52}L${330 - k * 52} 0H0Z`} fill={k % 2 ? '#dca93f' : '#0b0f12'} stroke="#fff1bf" strokeWidth={2} />)}<path d="M0 60L60 0H0Z" fill="#1f8f88" opacity={0.7 + 0.3 * wave(t, 1)} /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
