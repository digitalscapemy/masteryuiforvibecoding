import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const STAR = Array.from({length: 50}, (_, i) => [(i * 397) % 1920, (i * 173) % 620, 2 + (i % 4), i * 0.13]);
const Cl = ({x, y, s, t, p, pull, c = '#fff'}: any) => { const b = wave(t, 4, p) * 6; return <g transform={`translate(${x} ${y + b}) scale(${s}) rotate(${pull * 8})`}><ellipse cy={66} rx={110} ry={12} fill="#8d6fa8" opacity={0.14} /><g fill={c}><circle cx={-62} cy={14} r={46} /><circle cx={-22} cy={-22} r={58} /><circle cx={38} cy={-14} r={52} /><circle cx={76} cy={20} r={38} /><rect x={-104} y={10} width={214} height={50} rx={25} /></g><path d="M-100 34Q0 70 108 34Q104 60 76 60H-70Q-98 58 -100 34Z" fill="#d9c6ee" opacity={0.7} /><circle cx={-14} cy={4} r={8} fill="#4b3566" /><circle cx={34} cy={4} r={8} fill="#4b3566" /><path d="M-2 18q12 12 24 0" stroke="#4b3566" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-34} cy={18} r={10} fill="#ffb3c4" /><circle cx={56} cy={18} r={10} fill="#ffb3c4" /></g>; };
/** Makhluk awan kecil menarik turun bulan dan menaikkan matahari dengan tali. */
export const N0637CloudHaulers: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), my = 300 + k * 640, sy = 940 - k * 640, v = Math.sin(TAU * t);
  return (
    <AbsoluteFill style={{background: '#f6b9c0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3c86" /><stop offset="0.7" stopColor="#a67fc0" /><stop offset="1" stopColor="#f0a9be" /></linearGradient><linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ad4f0" /><stop offset="0.7" stopColor="#ffe3c8" /><stop offset="1" stopColor="#ffbfa8" /></linearGradient><radialGradient id="s"><stop offset="0" stopColor="#fff6c0" stopOpacity="0.9" /><stop offset="1" stopColor="#fff6c0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#n)" /><rect width={W} height={H} fill="url(#d)" opacity={k} />
{STAR.map(([x, y, q, p], i) => <circle key={i} cx={x} cy={y} r={q * (0.8 + 0.4 * wave(t, 4, p))} fill="#fff8d8" opacity={1 - k} />)}
<path d={`M560 150V${my}M1360 150V${sy}M560 150H1360`} stroke="#fff3dc" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M560 150V${my}M1360 150V${sy}M560 150H1360`} stroke="#c69a7a" strokeWidth={9} fill="none" strokeDasharray="10 12" strokeDashoffset={-k * 640 + 0.01} />
{[560, 1360].map((x) => <g key={x} transform={`translate(${x} 150)`}><circle r={46} fill="#e7b98e" /><circle r={46} fill="none" stroke="#b27f58" strokeWidth={8} /><g transform={`rotate(${k * 800})`}><path d="M-34 0H34M0 -34V34" stroke="#b27f58" strokeWidth={9} /></g><circle r={11} fill="#fff3dc" /></g>)}<g fill="#fff"><circle cx={470} cy={70} r={60} /><circle cx={560} cy={50} r={80} /><circle cx={660} cy={70} r={58} /><circle cx={1270} cy={70} r={60} /><circle cx={1360} cy={50} r={80} /><circle cx={1460} cy={70} r={58} /></g>
<g transform={`translate(560 ${my + 120})`}><circle r={190} fill="#fff6d8" opacity={0.16} /><circle r={124} fill="#fff3cf" /><circle cx={-44} cy={-40} r={20} fill="#ecd9a8" /><circle cx={50} cy={36} r={27} fill="#ecd9a8" /><circle cx={54} cy={-56} r={12} fill="#ecd9a8" /><path d="M-52 2q14 12 28 0M10 2q14 12 28 0M-22 34q16 12 30 0" stroke="#8a6b52" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
<g transform={`translate(1360 ${sy + 120})`}><circle r={330} fill="url(#s)" /><g transform={`rotate(${t * 30 * 2})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-22 -138L0 -188L22 -138Z" fill="#ffb43c" transform={`rotate(${i * 30})`} />)}</g><circle r={126} fill="#ffd257" /><circle cx={-34} cy={-10} r={10} fill="#8a4b1a" /><circle cx={34} cy={-10} r={10} fill="#8a4b1a" /><path d="M-26 20q26 30 52 0z" fill="#8a4b1a" /><circle cx={-66} cy={20} r={16} fill="#ff9a6b" /><circle cx={66} cy={20} r={16} fill="#ff9a6b" /></g>
<path d={`M560 ${my + 244}Q520 ${my + 300} 400 ${870}`} stroke="#fff3dc" strokeWidth={7} fill="none" opacity={my < 620 ? 1 : 0} />
{[[260, 900, 1.15, 0], [470, 930, 0.9, 0.3], [960, 900, 1.3, 0.5], [760, 960, 0.8, 0.15], [1180, 960, 0.85, 0.8], [1640, 900, 1.15, 0.6], [1800, 950, 0.8, 0.9]].map(([x, y, s, p], i) => <Cl key={i} x={x} y={y} s={s} t={t} p={p} pull={v * (x < 960 ? 1 : -1)} />)}
<g fill="#fff">{Array.from({length: 15}, (_, i) => <circle key={i} cx={i * 140 - 20} cy={1080 + wave(t, 1, i * 0.21) * 12} r={80 + (i % 3) * 16} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
