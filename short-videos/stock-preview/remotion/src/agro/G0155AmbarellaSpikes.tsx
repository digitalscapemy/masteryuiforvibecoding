import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Riso dua warna: kedondong belah, biji berserabut berputar seperti matahari; titik halftone, salah daftar. */
export const G0155AmbarellaSpikes: React.FC = () => {
  const t = useT(), G = '#1f8a4a', Y = '#f9d52a', LM = '#a9d93a';
  const half = (cx: number, cy: number, s: number, dir: number, k: number) => <g key={k} transform={`translate(${cx} ${cy}) scale(${s})`}>
    <ellipse cx={-10} cy={8} rx={300} ry={352} fill={LM} /><ellipse cx={-10} cy={8} rx={258} ry={308} fill={Y} /><ellipse rx={300} ry={352} fill="none" stroke={G} strokeWidth={17} /><ellipse rx={268} ry={318} fill="none" stroke={G} strokeWidth={4} strokeDasharray="4 15" strokeLinecap="round" />
    <g fill={G}>{Array.from({length: 17}, (_, j) => Array.from({length: 17}, (_, i) => { const x = -280 + i * 35 + (j % 2) * 17, y = -320 + j * 40, d = Math.hypot(x / 290, y / 340); if (d > 0.94 || d < 0.5) return null; const r = Math.max(0, (x * 0.5 + y * 0.6) / 340 + 0.25) * 12 * (1 + 0.25 * wave(t, 2, d)); return r > 1 ? <circle key={j + '-' + i} cx={x} cy={y} r={r} opacity={0.55} /> : null; }))}</g>
    <g transform={`rotate(${dir * t * 72})`}>{Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, L = (i % 2 ? 210 : 164) * (1 + 0.07 * wave(t, 3, (i % 8) / 8)), b = Math.sin(i * 2.5) * 0; return <path key={i} d={`M${Math.cos(a - 0.05) * 96} ${Math.sin(a - 0.05) * 96}Q${Math.cos(a + 0.1 + b) * L * 0.75} ${Math.sin(a + 0.1 + b) * L * 0.75} ${Math.cos(a + 0.03) * L} ${Math.sin(a + 0.03) * L}Q${Math.cos(a + 0.12) * L * 0.7} ${Math.sin(a + 0.12) * L * 0.7} ${Math.cos(a + 0.06) * 96} ${Math.sin(a + 0.06) * 96}Z`} fill={G} />; })}<path d={Array.from({length: 11}, (_, i) => `${i ? 'L' : 'M'}${Math.cos(i * TAU / 10) * (i % 2 ? 84 : 124)} ${Math.sin(i * TAU / 10) * (i % 2 ? 84 : 124)}`).join('') + 'Z'} fill={Y} stroke={G} strokeWidth={13} strokeLinejoin="round" />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} transform={`rotate(${i * 72})`} cy={-58} rx={12} ry={26} fill={G} />)}<circle r={15} fill={G} /></g><path d="M-230 -130Q-170 -250 -60 -290" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#f6f3df'}}><Svg>
      <defs><pattern id="gr" width={160} height={160} patternUnits="userSpaceOnUse"><path d={R(4, 110, (r) => `M${(r() * 160).toFixed(0)} ${(r() * 160).toFixed(0)}h2.4`).join('')} stroke="#f6f3df" strokeWidth={2.6} strokeLinecap="round" /></pattern></defs><rect width={W} height={H} fill="#d5ea7a" />
      {Array.from({length: 14}, (_, j) => Array.from({length: 24}, (_, i) => { const x = i * 84 + (j % 2) * 42, y = j * 84, r = 20 * (0.5 + 0.5 * Math.sin(x / 420 + y / 300 + t * TAU * 2)) * Math.max(0, 1 - x / 1300) + 2; return <circle key={j + '-' + i} cx={x} cy={y} r={r} fill={G} opacity={0.3} />; }))}
      <path d={tube([1960, 60, 1700, 80, 1480, 40, 1240, 90], [22, 19, 14, 6])} fill={G} />{[[1700, 80, 130, 1.1], [1560, 54, 60, 0.95], [1860, 66, 96, 1.2], [1380, 60, 110, 0.9]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.2) * 5}) scale(${s})`}><path d="M6 -4C60 -56 150 -50 214 4C150 50 60 46 6 -4Z" fill={LM} /><path d="M0 0C60 -50 150 -46 210 0C150 46 60 50 0 0ZM0 0H200M50 0l30 -28M50 0l30 28M100 0l34 -30M100 0l34 30M150 0l26 -22M150 0l26 22" stroke={G} strokeWidth={9} fill="none" strokeLinejoin="round" /></g>)}
      {half(1460, 600, 1.16, 1, 1)}{half(900, 740, 0.78, -1, 2)}
      <g transform={`translate(1060 260) rotate(${wave(t, 1) * 8})`}><ellipse cx={-7} cy={6} rx={96} ry={118} fill={LM} /><ellipse rx={96} ry={118} fill="none" stroke={G} strokeWidth={14} /><path d="M-60 -40Q-44 -84 -6 -92" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M0 -118v-40M-14 -112q14 12 28 0" stroke={G} strokeWidth={13} fill="none" strokeLinecap="round" />{[[20, 40], [44, 10], [10, 76], [50, 52]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7} fill={G} />)}</g>
      <rect width={W} height={H} fill="url(#gr)" opacity={0.75} />
    </Svg></AbsoluteFill>
  );
};
