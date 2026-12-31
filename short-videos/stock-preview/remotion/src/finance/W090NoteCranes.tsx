import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Origami: burung dilipat daripada wang kertas generik terbang berformasi V meninggalkan kota menuju senja; sayap mengepak. */
const r = mulberry32(190);
const FL = Array.from({length: 11}, (_, i) => { const k = Math.ceil(i / 2), s = i % 2 ? 1 : -1; return {x: 1130 - k * 158 - (s > 0 ? 24 : 0), y: 440 + s * k * 62 - k * 4, s: 0.94 - k * 0.075, p: k * 0.07 + (s > 0 ? 0.03 : 0)}; }).sort((a, b) => a.s - b.s);
const FAR = Array.from({length: 13}, () => ({x: 1300 + r() * 560, y: 120 + r() * 240, s: 0.13 + r() * 0.1, p: r()}));
const Bird: React.FC<{f: number; d?: number}> = ({f, d = 0}) => { // f -1..1 kedudukan sayap
  const u = -170 * f - 30, tx = -18, far = -150 * f - 34;
  return <g strokeLinejoin="round">
    <path d={`M26 -6L-52 -4L${tx + 30} ${far - 14}Z`} fill="#4f8f68" /><path d={`M26 -6L6 -5L${tx + 30} ${far - 14}Z`} fill="#3f7a58" />
    <path d="M-60 2L-196 -78L-150 -16Z" fill="#7fbf8e" /><path d="M-60 2L-150 -16L-168 6Z" fill="#5c9f74" />
    <path d="M52 0L140 -96L112 -20Z" fill="#8fcb98" /><path d="M140 -96L188 -76L128 -58Z" fill="#5c9f74" />
    <path d="M-74 0L10 -26L112 -20L30 44Z" fill="#a5d8a6" /><path d="M-74 0L30 44L112 -20L16 6Z" fill="#6fb383" /><path d="M-30 8L22 34L64 4" stroke="#e9f6d8" strokeWidth={3.5} fill="none" opacity={0.8} />
    <path d={`M44 -2L-60 2L${tx} ${u}Z`} fill="#b9e4b2" /><path d={`M44 -2L4 0L${tx} ${u}Z`} fill="#86c795" /><path d={`M30 ${-2 + u * 0.12}L-46 ${2 + u * 0.12}L${tx} ${u * 0.86}Z`} fill="none" stroke="#3f7a58" strokeWidth={3} opacity={0.7} /><ellipse cx={-12} cy={u * 0.36} rx={15} ry={Math.max(3, Math.abs(u) * 0.1)} fill="none" stroke="#3f7a58" strokeWidth={3.5} opacity={0.8} />
    <path d={`M44 -2L${tx} ${u}`} stroke="#fff" strokeWidth={3} opacity={0.7} />{d > 0 && <path d="M-74 0L30 44L112 -20" stroke="#2f5f4b" strokeWidth={2} fill="none" opacity={d} />}
  </g>; };
export const W090NoteCranes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#5b6fa8 0%, #c98fae 34%, #f7b79a 60%, #fde0b4 84%)'}}>
      <svg width={W} height={H}>
        <circle cx={1560} cy={640} r={190} fill="#fff0c4" opacity={0.95} /><path d="M1560 450L1750 640H1560ZM1560 830L1370 640H1560Z" fill="#fbdc9c" opacity={0.7} />
        {[[0, 220, 1.1, 1], [700, 420, 0.8, 1], [1400, 150, 0.95, 1], [2000, 560, 1.2, 1]].map(([x, y, s], i) => { const X = ((x - t * 2600) % 2600 + 2600) % 2600 - 420; return <g key={i} transform={`translate(${X} ${y}) scale(${s})`} opacity={0.85}><path d="M0 40L70 -20L140 -4L210 -60L290 -10L370 40Z" fill="#fff3e6" /><path d="M70 -20L140 -4L110 40H0ZM210 -60L290 -10L230 40H170Z" fill="#f3cfd0" /></g>; })}
        {FAR.map((b, i) => <g key={i} transform={`translate(${b.x + 16 * wave(t, 1, b.p)} ${b.y + 8 * wave(t, 2, b.p)}) scale(${b.s})`} opacity={0.75}><Bird f={wave(t, 8, b.p)} /></g>)}
        <path d="M-20 900L200 780L330 850L520 730L700 860L900 790L1130 880L1330 810L1560 890L1740 820L1960 900V1090H-20Z" fill="#a8709a" /><path d="M200 780L330 850L240 880ZM520 730L700 860L560 850ZM900 790L1130 880L960 880ZM1330 810L1560 890L1380 890ZM1740 820L1960 900H1780Z" fill="#8f5a88" />
        {[[40, 210], [130, 150], [214, 270], [322, 190], [420, 120], [500, 230], [604, 160], [700, 90], [780, 140]].map(([x, h], i) => <g key={i}><path d={`M${x} 1090V${1010 - h}L${x + 42} ${990 - h}V1090Z`} fill="#4b3f73" /><path d={`M${x + 42} ${990 - h}L${x + 80} ${1010 - h}V1090H${x + 42}Z`} fill="#362d5a" />{Array.from({length: Math.floor(h / 40)}, (_, k) => <path key={k} d={`M${x + 12} ${1036 - h + k * 40}l18 -8v18l-18 7Z`} fill="#ffd98a" opacity={0.35 + 0.55 * Math.max(0, wave(t, 1, i * 0.17 + k * 0.23))} />)}</g>)}
        <path d="M-20 1020L300 990L620 1030L1000 1000L1400 1040L1960 1010V1090H-20Z" fill="#2a2348" />
        {FL.map((b, i) => <g key={i} transform={`translate(${b.x + 14 * wave(t, 1, b.p)} ${b.y + 15 * wave(t, 4, b.p + 0.25) + 10 * wave(t, 1, b.p * 3)}) rotate(${-9 + 3 * wave(t, 4, b.p)}) scale(${b.s})`}><Bird f={wave(t, 4, b.p)} d={0.6} /></g>)}
        {Array.from({length: 16}, (_, i) => { const u = (t * (2 + (i % 2)) + i * 0.193) % 1, y = 200 + (i * 97) % 620; return <path key={i} d={`M${2000 - u * 2200} ${y}h${60 + (i % 4) * 34}`} stroke="#fff3e6" strokeWidth={3.5} strokeLinecap="round" opacity={0.5} />; })}
        {[0, 1, 2, 3, 4, 5].map((i) => { const u = (t + i / 6) % 1; return <path key={i} transform={`translate(${900 - u * 900 + 70 * Math.sin(TAU * (u * 2 + i / 6))} ${560 + u * 420}) rotate(${u * 540 + i * 60}) scale(${Math.sin(u * Math.PI)} ${Math.sin(u * Math.PI) * Math.cos(u * 14)})`} d="M-34 -16H34V16H-34Z" fill="#9fd3a0" stroke="#3f7a58" strokeWidth={3} />; })}
      </svg>
    </AbsoluteFill>
  );
};
