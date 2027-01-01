import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(634);
const BL = Array.from({length: 40}, () => [r() * W, r() * H, 90 + r() * 220, Math.floor(r() * 3)]);
const KP = Array.from({length: 13}, (_, i) => [r() * W, 120 + r() * 880, r(), i % 2]);
const Otter = ({t, p, f}: any) => { const b = wave(t, 2, p) * 5; return <g transform={`scale(${f} 1)`}>
  <path d={`M-60 170C-70 300 -30 ${380 + b} ${10 + b * 2} 410C40 380 50 280 50 170Z`} fill="url(#f2)" /><path d="M-110 -40C-130 80 -110 200 -60 230C-10 250 50 240 90 200C130 140 120 20 100 -40Z" fill="url(#f)" /><path d="M-74 -20C-90 70 -74 160 -40 184C0 200 40 190 66 164C90 110 84 20 66 -20Z" fill="#d9b692" opacity={0.75} />
  {[-54, 46].map((x, i) => <g key={i} transform={`translate(${x} ${226 + b}) rotate(${(i ? 1 : -1) * (14 + b)})`}><path d="M-30 -20Q-44 40 -20 56Q0 64 22 54Q44 36 28 -20Z" fill="#5e3f2c" /><path d="M-12 8V50M8 8V50" stroke="#3e281a" strokeWidth={5} /></g>)}
  <path d={`M-90 -10Q-60 ${50 + b} -16 ${40 + b}`} stroke="#6e4b34" strokeWidth={40} fill="none" strokeLinecap="round" />
  <g transform={`rotate(${wave(t, 1, p) * 4}) translate(0 -130)`}><circle cx={-92} cy={-30} r={22} fill="#6e4b34" /><circle cx={92} cy={-30} r={22} fill="#6e4b34" /><path d="M-106 10C-116 -80 -60 -110 0 -110C60 -110 116 -80 106 10C96 90 50 112 0 112C-50 112 -96 90 -106 10Z" fill="url(#h)" /><ellipse cy={44} rx={60} ry={42} fill="#fbeedd" /><path d="M-22 18Q0 6 22 18Q20 40 0 44Q-20 40 -22 18Z" fill="#2c1c14" /><path d="M0 44V58M0 58q-16 16 -30 4M0 58q16 16 30 4" stroke="#2c1c14" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-62 -14q16 14 32 0M30 -14q16 14 32 0" stroke="#2c1c14" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-40 46l-60 -8M-40 56l-58 12M40 46l60 -8M40 56l58 12" stroke="#fff8ec" strokeWidth={3} /><ellipse cx={-74} cy={24} rx={20} ry={12} fill="#f0a08a" opacity={0.5} /><ellipse cx={74} cy={24} rx={20} ry={12} fill="#f0a08a" opacity={0.5} /></g></g>; };
/** Sepasang memerang terapung telentang berpegangan kaki di antara rumpai laut, cat air. */
export const N0634OtterRaft: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#a9d5d0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs>{['#4f9fa6', '#8fd0c4', '#d5efe2'].map((c, i) => <radialGradient key={i} id={'b' + i}><stop offset="0" stopColor={c} stopOpacity="0.55" /><stop offset="0.85" stopColor={c} stopOpacity="0.3" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}<radialGradient id="f" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#b08058" /><stop offset="1" stopColor="#6b4630" /></radialGradient><linearGradient id="f2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d5439" /><stop offset="1" stopColor="#4b3021" /></linearGradient><radialGradient id="h" cx="0.45" cy="0.5" r="0.65"><stop offset="0" stopColor="#ecd2b2" /><stop offset="0.7" stopColor="#c79d76" /><stop offset="1" stopColor="#8d6242" /></radialGradient></defs>
<rect width={W} height={H} fill="#9ccfcb" />{BL.map(([x, y, q, c], i) => <circle key={i} cx={x + wave(t, 1, i * 0.07) * 24} cy={y + wave(t, 1, i * 0.11) * 14} r={q} fill={`url(#b${c})`} />)}
{KP.map(([x, y, p, k], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.75}><path d={`M-220 ${wave(t, 1, p) * 20}Q-80 ${-50 + wave(t, 1, p + 0.2) * 24} 40 0T260 ${wave(t, 1, p + 0.4) * 24}`} stroke={k ? '#5d7f3c' : '#7a8f45'} strokeWidth={12} fill="none" strokeLinecap="round" />{[-160, -90, -20, 50, 120, 190].map((q, j) => <g key={q} transform={`translate(${q} ${-20 + j * 3 + wave(t, 1, p + j * 0.08) * 16}) rotate(${(j % 2 ? 50 : -50) + wave(t, 2, p + j * 0.1) * 12})`}><path d="M0 0Q50 -34 130 -6Q60 26 0 0Z" fill={k ? '#7ea04e' : '#a0b25c'} /><circle r={11} fill="#c7c96f" /></g>)}</g>)}
{[0, 1, 2, 3].map((i) => { const u = md(t * 2 + i / 4); return <ellipse key={i} cx={960} cy={540} rx={380 + u * 560} ry={280 + u * 330} fill="none" stroke="#f4fffb" strokeWidth={8 * (1 - u) + 1} opacity={0.55 * Math.sin(Math.PI * u)} />; })}
<g transform={`translate(${960 + wave(t, 1) * 20} ${530 + wave(t, 1, 0.25) * 14}) rotate(${wave(t, 1, 0.1) * 5})`}><ellipse cx={20} cy={60} rx={400} ry={320} fill="#2f6f78" opacity={0.2} /><g transform={`translate(-150 0) rotate(${10 + wave(t, 2) * 2})`}><Otter t={t} p={0} f={1} /></g><g transform={`translate(150 10) rotate(${-10 + wave(t, 2, 0.4) * 2})`}><Otter t={t} p={0.35} f={-1} /></g><path d="M-64 30Q0 70 64 36" stroke="#6e4b34" strokeWidth={42} fill="none" strokeLinecap="round" /><circle cx={0} cy={54} r={27} fill="#5e3f2c" /><path d="M-10 40v26M2 38v30M14 40v26" stroke="#3e281a" strokeWidth={4.5} strokeLinecap="round" /></g>
{Array.from({length: 28}, (_, i) => <path key={i} d={`M${(i * 331) % 1900} ${(i * 197) % 1060}q24 -10 48 0t48 0`} transform={`translate(${wave(t, 1, i * 0.13) * 22} 0)`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4 + 0.35 * wave(t, 2, i * 0.19)} />)}
      </svg>
    </AbsoluteFill>
  );
};
