import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Infografik rasa abstrak: gelombang dari buah ajaib mengubah limau masam (zigzag kuning) jadi manis (lengkung merah jambu). */
export const G0159MiracleBerry: React.FC = () => {
  const t = useT(), BX = 960, BY = 700, pr = (d: number) => { const u = (((t * 2 - d / 1500) % 1) + 1) % 1; return ease(Math.min(1, u / 0.12)) * (1 - ease(Math.max(0, (u - 0.62) / 0.3))); };
  const IT = R(4, 48, (r, i) => { const c = i % 12, j = Math.floor(i / 12); return [60 + c * 164 + (j % 2) * 82, 470 + j * 190 + r() * 14, 54 + r() * 16, r()]; }).filter(([x, y]) => Math.hypot(x - BX, y - BY) > 230);
  return (
    <AbsoluteFill style={{background: '#ffe98a'}}><Svg>
      <defs>{rg('m', [[0, '#ff8a80'], [0.5, '#e0303f'], [1, '#8f1030']], 0.35, 0.3, 0.8)}</defs><rect width={W} height={H} fill="#fff0a8" />
      {[0, 1].map((i) => { const u = (t * 2 + i) % 1; return <g key={i}><circle cx={BX} cy={BY} r={u * 1500} fill="none" stroke="#ff9fb8" strokeWidth={180 * (1 - u)} opacity={(1 - u) * 0.55 * Math.min(1, u * 8)} /></g>; })}
      {[0, 1, 2].map((j) => { const y0 = 120 + j * 100; return <path key={j} d={Array.from({length: 161}, (_, i) => { const x = i * 12, d = Math.hypot(x - BX, y0 - BY), p = pr(d), z = Math.abs((((x / 96 + 2 * t) % 1) + 1) % 1 - 0.5) * 4 - 1, s = Math.sin((x / 192 + t) * TAU); return `${i ? 'L' : 'M'}${x} ${(y0 + (z * 34 * (1 - p) + s * 28 * p)).toFixed(1)}`; }).join('')} stroke={['#f2b705', '#f7913a', '#f25c7a'][j]} strokeWidth={17} fill="none" strokeLinejoin="round" strokeLinecap="round" />; })}
      {IT.map(([x, y, r, q], i) => { const p = pr(Math.hypot(x - BX, y - BY)), k = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 360 + k * t * 360}) scale(${(r / 60) * (0.92 + p * 0.16)})`}><circle r={60} fill={mix('#f2c200', '#f2668a', p)} /><circle r={51} fill="#fffbe6" /><path d={Array.from({length: 8}, (_, j) => { const a0 = (j / 8) * TAU + 0.07, a1 = ((j + 1) / 8) * TAU - 0.07, c = (a0 + a1) / 2; return `M${Math.cos(c) * 8} ${Math.sin(c) * 8}L${Math.cos(a0) * 44} ${Math.sin(a0) * 44}A46 46 0 0 1 ${Math.cos(a1) * 44} ${Math.sin(a1) * 44}Z`; }).join('')} fill={mix('#ffe04a', '#ff9fb5', p)} stroke={mix('#ffe04a', '#ff9fb5', p)} strokeWidth={4} strokeLinejoin="round" /></g>; })}
      <g transform={`translate(${BX} ${BY})`}><circle r={200} fill="#fff6d0" /><g transform={`rotate(${t * 15})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M0 -186V-206" stroke="#f2668a" strokeWidth={9} strokeLinecap="round" />)}</g><g transform={`rotate(${18 + wave(t, 2) * 5}) scale(${1 + Math.max(0, wave(t, 2)) * 0.07})`}><path d="M0 -128C10 -160 30 -176 60 -184" stroke="#4f8a3a" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M20 -150C60 -190 130 -180 160 -150C120 -120 60 -120 20 -150Z" fill="#6fae4a" /><path d={sm([-66, 0, -56, -86, 0, -128, 56, -86, 66, 0, 50, 84, 0, 124, -50, 84])} fill="url(#m)" /><path d="M-36 -60Q-52 0 -36 56" stroke="#fff" strokeWidth={15} opacity={0.8} fill="none" strokeLinecap="round" /><path d="M-7 120l7 14l7 -14" fill="#8f1030" /></g></g>
      {R(8, 24, (r, i) => { const u = (t * 2 + (i % 4) * 0.02 + r() * 0.08) % 1, a = (i / 24) * TAU + r() * 0.2, d = 190 + u * 700; return <circle key={i} cx={BX + Math.cos(a) * d} cy={BY + Math.sin(a) * d * 0.8} r={(8 + r() * 12) * Math.sin(u * Math.PI)} fill={['#f2668a', '#fff', '#f7913a'][i % 3]} />; })}
    </Svg></AbsoluteFill>
  );
};
