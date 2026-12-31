import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Papan neon hati dan garis denyut di dinding bata: cahaya mengejar sepanjang tiub, pantulan pada bata. */
const R = mulberry32(124);
const BR = Array.from({length: 22}, (_, r) => Array.from({length: 16}, (_, i) => ({x: i * 134 - (r % 2) * 67 - 30, l: R(), h: R()})));
const HT = 'M620 760C420 610 330 500 330 385C330 290 400 225 485 225C545 225 595 262 620 318C645 262 695 225 755 225C840 225 910 290 910 385C910 500 820 610 620 760Z';
const LN = 'M120 500H400L440 440L476 560L540 330L604 690L652 500H700L736 452L770 500H1130';
const flick = (t: number) => 1 - 0.42 * [0.318, 0.334, 0.352].reduce((s, c) => s + Math.exp(-(((t - c) / 0.0042) ** 2)), 0);
export const D124NeonPulse: React.FC = () => {
  const t = useT(), F = flick(t), u = (t * 5) % 1, hb = 0.78 + 0.22 * Math.exp(-(((u - 0.45) / 0.16) ** 2));
  const tube = (d: string, c: string, hot: string, o: number) => <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} transform="translate(10 18)" stroke="#000" strokeOpacity={0.45} strokeWidth={16} />
    {[[78, 0.07], [54, 0.1], [36, 0.16], [24, 0.3]].map(([w, a]) => <path key={w} d={d} stroke={c} strokeOpacity={a * o} strokeWidth={w} />)}
    <path d={d} stroke={c} strokeWidth={14} strokeOpacity={0.35 + 0.65 * o} /><path d={d} stroke={hot} strokeWidth={6} strokeOpacity={o} />
  </g>;
  return (
    <AbsoluteFill style={{background: '#120a18'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gp" gradientUnits="userSpaceOnUse" cx="620" cy="480" r="760"><stop offset="0" stopColor="#ff2f7d" stopOpacity="0.62" /><stop offset="0.45" stopColor="#c0206e" stopOpacity="0.26" /><stop offset="1" stopColor="#5a1060" stopOpacity="0" /></radialGradient>
          <radialGradient id="gc" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1"><stop offset="0" stopColor="#38f0ff" stopOpacity="0.5" /><stop offset="1" stopColor="#38f0ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="rt" x1="0" x2="1" y1="0" y2="0"><stop offset="0.35" stopColor="#08050c" stopOpacity="0" /><stop offset="1" stopColor="#08050c" stopOpacity="0.8" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#1a1020" />
        {BR.map((row, r) => row.map((b, i) => <g key={`${r}-${i}`}><rect x={b.x} y={r * 50} width={127} height={43} rx={4} fill={`hsl(${342 + b.h * 16} ${20 + b.l * 12}% ${13 + b.l * 8}%)`} /><path d={`M${b.x + 4} ${r * 50 + 3}h118`} stroke="#fff" strokeWidth={2} opacity={0.07} />{b.h > 0.7 && <circle cx={b.x + 30 + b.l * 60} cy={r * 50 + 22} r={5} fill="#000" opacity={0.2} />}</g>))}
        <rect width={W} height={H} fill="url(#gp)" opacity={F * hb} />
        <ellipse cx={620} cy={500} rx={760} ry={210} fill="#38f0ff" opacity={0.05} /><g transform="translate(620 500) scale(700 250)"><circle r={1} fill="url(#gc)" opacity={0.6 * F} /></g>
        {/* kabel dan pengapit */}
        <path d="M910 385C1010 380 1040 250 1130 230C1240 206 1290 120 1290 -20M1130 500C1230 505 1260 330 1300 200C1320 130 1330 60 1330 -20" stroke="#07050a" strokeWidth={11} fill="none" />
        {[[380, 300], [850, 300], [430, 580], [810, 580], [620, 752], [180, 500], [1060, 500]].map(([x, y], i) => <g key={i}><rect x={x - 9} y={y - 17} width={18} height={34} rx={5} fill="#2b2333" stroke="#6b5c78" strokeWidth={2} /></g>)}
        {tube(HT, '#ff2f7d', '#ffd9e6', F * hb)}
        {tube(LN, '#23dff2', '#dffcff', F * 0.42)}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={F}>{[[60, 0.13], [38, 0.2], [18, 0.8], [8, 1]].map(([w, a], i) => <path key={w} d={LN} pathLength={1000} stroke={i === 3 ? '#ffffff' : '#46f1ff'} strokeWidth={w} strokeOpacity={a} strokeDasharray="190 1310" strokeDashoffset={190 - 1500 * u} />)}</g>
        <rect width={W} height={H} fill="url(#rt)" />
        {/* habuk dalam cahaya */}
        {Array.from({length: 24}, (_, i) => { const k = (i * 0.37 + t) % 1; return <circle key={i} cx={200 + ((i * 179) % 1000) + 40 * Math.sin(6.283 * (t + i * 0.1))} cy={980 - k * 880} r={1.5 + (i % 3) * 0.8} fill={i % 2 ? '#ff9cc2' : '#a6f7ff'} opacity={0.6 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
