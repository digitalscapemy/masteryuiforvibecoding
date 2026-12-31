import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air dari atas: dulang emas di sungai memisahkan surat tulen daripada batu dan surat palsu. */
const r0 = mulberry32(142), CX = 640, CY = 540;
const wob = (r: number, sd: number, k = 0.06, n = 22) => { const q = mulberry32(sd), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, d = r * (1 - k + q() * k * 2); return [Math.cos(a) * d, Math.sin(a) * d]; }); return 'M' + p.map((c, i) => { const b = p[(i + 1) % n]; return `${i ? `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ` : ''}${((c[0] + b[0]) / 2).toFixed(1)} ${((c[1] + b[1]) / 2).toFixed(1)}`; }).join('') + `Q${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`; };
const STN = Array.from({length: 46}, (_, i) => ({x: r0() * W, y: r0() * H, r: 34 + r0() * 90, c: ['#8fa7a0', '#a9a48c', '#7f8f98', '#bdb79c', '#6f8583'][i % 5], sd: i + 9}));
const GRA = Array.from({length: 90}, () => ({a: r0(), d: 70 + Math.sqrt(r0()) * 250, r: 4 + r0() * 11, k: 1 + Math.floor(r0() * 2), c: ['#6b4b34', '#8f6a48', '#4b3a30', '#c9a878'][Math.floor(r0() * 4)]}));
const LET = Array.from({length: 9}, (_, i) => ({a: i / 9 + r0() * 0.05, d: i % 3 === 0 ? 60 + i * 9 : 165 + r0() * 95, k: 1, rot: r0() * 360, bad: i % 3 !== 0}));

export const Y142GoldPanMail: React.FC = () => {
  const t = useT();
  const ox = wave(t, 2) * 26, oy = wave(t, 2, 0.25) * 20;
  return (
    <AbsoluteFill style={{background: '#a8d5d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cdeae4" /><stop offset=".5" stopColor="#8cc9cf" /><stop offset="1" stopColor="#4d9bb0" /></linearGradient>
          <radialGradient id="cp" cx=".38" cy=".32" r=".8"><stop offset="0" stopColor="#ffd9ab" /><stop offset=".45" stopColor="#d98d55" /><stop offset="1" stopColor="#8a4626" /></radialGradient><radialGradient id="in" cx=".55" cy=".6" r=".7"><stop offset="0" stopColor="#f0b47c" /><stop offset="1" stopColor="#9a5530" /></radialGradient><radialGradient id="wi" cx=".5" cy=".5" r=".55"><stop offset="0" stopColor="#bfeae6" stopOpacity=".8" /><stop offset="1" stopColor="#5fb0bd" stopOpacity=".7" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff3b0" stopOpacity=".95" /><stop offset="1" stopColor="#ffdf70" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wt)" />
        {STN.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y})`} opacity={0.5}><path d={wob(s.r, s.sd, 0.13, 12)} fill={s.c} /><path d={wob(s.r * 0.72, s.sd + 60, 0.13, 12)} fill="#fff" opacity={0.18} transform={`translate(${-s.r * 0.14} ${-s.r * 0.16})`} /></g>)}
        {Array.from({length: 26}, (_, i) => { const y = i * 44 - 10; return <path key={i} d={'M' + Array.from({length: 25}, (_, k) => `${k * 82 - 20} ${(y + Math.sin(TAU * (k / 8 - t * (1 + (i % 2)) + i * 0.37)) * 13).toFixed(1)}`).join('L')} fill="none" stroke="#f2fffb" strokeWidth={3 + (i % 3) * 3} opacity={0.2 + (i % 3) * 0.05} strokeLinejoin="round" strokeDasharray={`${190 + (i * 53) % 200} ${120 + (i * 31) % 160}`} />; })}
        {[0, 1, 2].map((k) => { const u = (t * 2 + k / 3) % 1; return <path key={k} transform={`translate(${CX + ox * 0.4} ${CY + oy * 0.4})`} d={wob(450 + u * 190, 7, 0.02)} fill="none" stroke="#fff" strokeWidth={9 * (1 - u)} opacity={(1 - u) * 0.6} />; })}
        <g transform={`translate(${CX + ox} ${CY + oy})`}>
          <path d={wob(446, 3, 0.012)} fill="#1f5566" opacity={0.35} transform="translate(34 46)" /><path d={wob(440, 3, 0.01)} fill="url(#cp)" /><path d={wob(440, 5, 0.014)} fill="none" stroke="#6b3218" strokeWidth={5} opacity={0.5} /><path d={wob(392, 8, 0.01)} fill="url(#in)" />
          {[366, 344, 322].map((r) => <path key={r} d={`M${Math.cos(0.25) * r} ${Math.sin(0.25) * r}A${r} ${r} 0 0 1 ${Math.cos(2.4) * r} ${Math.sin(2.4) * r}`} fill="none" stroke="#6b3218" strokeWidth={9} opacity={0.42} strokeLinecap="round" />)}
          <path d={wob(338, 12, 0.03)} fill="url(#wi)" transform={`rotate(${t * 360}) translate(${wave(t, 2) * 5} 0)`} />
          {Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72 + t * 360})`} d={`M60 0C130 -20 210 40 240 150`} fill="none" stroke="#f4fffb" strokeWidth={13} opacity={0.35} strokeLinecap="round" />)}
          {GRA.map((g, i) => { const a = TAU * (g.a + t * g.k), d = g.d + wave(t, 2, g.a) * 12; return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={g.r} fill={g.c} opacity={0.75} />; })}
          {LET.map((l, i) => { const a = TAU * (l.a + t * l.k), d = l.d + wave(t, 2, l.a * 2) * 14; const g = !l.bad; return <g key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${l.rot + t * 360 * (i % 2 ? 1 : -1)})`}>{g && <circle r={105 + wave(t, 3, l.a) * 12} fill="url(#gl)" opacity={0.85} />}<path d="M-46 -30L47 -29L46 31L-47 30Z" fill={g ? '#ffd44d' : '#d8d2c4'} stroke={g ? '#b67a10' : '#8c8474'} strokeWidth={3} /><path d="M-46 -30L0 6L47 -29" fill={g ? '#ffe894' : '#e9e5da'} stroke={g ? '#b67a10' : '#8c8474'} strokeWidth={3} strokeLinejoin="round" />{l.bad && <circle cy={6} r={9} fill="#b8503c" />}</g>; })}
          <path d={`M${Math.cos(3.5) * 416} ${Math.sin(3.5) * 416}A416 416 0 0 1 ${Math.cos(4.9) * 416} ${Math.sin(4.9) * 416}`} fill="none" stroke="#fff4df" strokeWidth={17} strokeLinecap="round" opacity={0.75} />
        </g>
        {Array.from({length: 24}, (_, i) => { const k = Math.max(0, wave(t, 2 + (i % 2), i * 0.29)); return <path key={i} transform={`translate(${(i * 331) % W} ${(i * 197) % H}) scale(${k * 0.8})`} d="M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z" fill="#fff" opacity={0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
