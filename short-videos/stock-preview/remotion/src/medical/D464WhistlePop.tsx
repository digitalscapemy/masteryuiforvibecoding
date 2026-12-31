import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Pop art: wisel kecemasan oren bergetar, bebola di dalam berputar, gelombang bunyi mengembang atas latar halftone. Ruang teks kanan. */
const K = '#161033', DOT = Array.from({length: 26 * 15}, (_, i) => ({x: (i % 26) * 78 + (Math.floor(i / 26) % 2) * 39, y: Math.floor(i / 26) * 76}));
export const D464WhistlePop: React.FC = () => {
  const t = useT(), bl = (c: number) => pulse((t * 2) % 1, c, 0.13), p = Math.min(1, bl(0.18) + bl(0.52)), j = p * wave(t, 46) * 5, j2 = p * wave(t, 37) * 3, sq = 1 + p * 0.03, s = {stroke: K, strokeWidth: 15, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const}, SX = 1010, SY = 470;
  return (
    <AbsoluteFill style={{background: '#12c2d6'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      {DOT.map((d, i) => { const q = Math.hypot(d.x - 200, d.y - 1000), r = 24 * Math.max(0, 1 - q / 1500) + 5 * Math.sin(q / 90 - TAU * t * 2) * Math.max(0, 1 - q / 1700); return r > 1 ? <circle key={i} cx={d.x} cy={d.y} r={r} fill="#0a9fb5" /> : null; })}
      {/* ledakan kuning */}
      <g transform={`translate(620 560) rotate(${wave(t, 1) * 5}) scale(${1 + 0.03 * p})`}>{[[1.05, K], [1, '#ffe11f']].map(([k, c], q) => <path key={q} transform={`scale(${k})`} d={'M' + Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, r = (i % 2 ? 372 : 520 + 40 * Math.sin(i * 1.7)); return `${(Math.cos(a) * r * 1.06).toFixed(0)} ${(Math.sin(a) * r * 0.92).toFixed(0)}`; }).join('L') + 'Z'} fill={c as string} strokeLinejoin="round" />)}<circle r={330} fill="#fff27a" /></g>
      {/* gelombang bunyi */}
      {[0, 1, 2, 3, 4].map((i) => { const u = (t * 4 + i / 5) % 1, r = 60 + u * 760, o = Math.min(1, u * 5) * (1 - u), h = 0.62, P = (a: number) => `${(SX + Math.cos(a) * r).toFixed(1)} ${(SY + Math.sin(a) * r).toFixed(1)}`; return <g key={i} fill="none" strokeLinecap="round" opacity={Math.min(1, o * 1.8)}><path d={`M${P(-h - 0.12)}A${r} ${r} 0 0 1 ${P(h - 0.12)}`} stroke={K} strokeWidth={44 * (1 - u * 0.5)} /><path d={`M${P(-h - 0.12)}A${r} ${r} 0 0 1 ${P(h - 0.12)}`} stroke={i % 2 ? '#fff' : '#ff3f6e'} strokeWidth={21 * (1 - u * 0.5)} /></g>; })}
      {/* tali */}
      <path d={`M300 620C190 ${660 + wave(t, 2) * 14} 150 ${800 + wave(t, 2, 0.1) * 18} 250 ${880}C380 980 560 ${960 + wave(t, 2, 0.2) * 14} 700 1000C840 1040 900 1000 960 1100`} stroke={K} strokeWidth={48} fill="none" strokeLinecap="round" /><path d={`M300 620C190 ${660 + wave(t, 2) * 14} 150 ${800 + wave(t, 2, 0.1) * 18} 250 ${880}C380 980 560 ${960 + wave(t, 2, 0.2) * 14} 700 1000C840 1040 900 1000 960 1100`} stroke="#ff3f6e" strokeWidth={21} fill="none" strokeLinecap="round" strokeDasharray="40 16" />
      {/* wisel */}
      <g transform={`translate(${590 + j} ${560 + j2}) rotate(${-9 + j * 0.3}) scale(${sq})`}>
        <circle cx={-278} cy={30} r={42} fill="none" stroke={K} strokeWidth={42} /><circle cx={-278} cy={30} r={42} fill="none" stroke="#e8ecf4" strokeWidth={15} />
        <path d="M-240 -20C-240 -150 -140 -214 -20 -214H420V-60H196C216 80 110 230 -30 230C-160 230 -240 120 -240 -20Z" fill="#ff7a1a" {...s} />
        <path d="M196 -60C216 80 110 230 -30 230C-120 230 -186 178 -218 104C-160 160 -60 176 30 130C120 84 150 10 146 -60Z" fill="#d94f06" /><path d="M-206 -40C-200 -130 -120 -180 -20 -180H240" stroke="#ffc08a" strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M420 -214V-60" {...s} /><path d="M330 -214V-60" stroke={K} strokeWidth={11} />{[352, 376, 400].map((x) => <path key={x} d={`M${x} -196V-78`} stroke={K} strokeWidth={6} opacity={0.5} />)}
        <path d="M70 -214H210L170 -120H70Z" fill={K} /><path d="M92 -196H176L156 -140H92Z" fill="#4a1c08" />
        <circle cx={-34} cy={26} r={104} fill="#fff27a" {...s} strokeWidth={13} /><circle cx={-34} cy={26} r={76} fill={K} /><g transform={`translate(-34 26) rotate(${t * 360 * 6})`}><circle cx={0} cy={40} r={31} fill="#ffe11f" stroke={K} strokeWidth={7} /><circle cx={-9} cy={31} r={8} fill="#fff" /></g><path d="M-94 -14A72 72 0 0 1 -56 -44" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" />
      </g>
      {[[1120, 180, 0], [1240, 760, 0.4], [960, 850, 0.7], [250, 210, 0.2]].map(([x, y, k], i) => { const q = 0.6 + 0.4 * wave(t, 4, k); return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 20}) scale(${q * 1.3})`} d="M0 -52L12 -12L52 0L12 12L0 52L-12 12L-52 0L-12 -12Z" fill="#fff" stroke={K} strokeWidth={9} strokeLinejoin="round" />; })}
    </svg></AbsoluteFill>
  );
};
