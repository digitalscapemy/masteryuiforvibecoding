// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** pelayan berendam dalam tub kayu | wap, air beralun, itik getah | dek gunung | depan | poster retro | aqua, merah jambu | atas */
export const U0506HotTubServer: React.FC = () => {
  const t = useT();
  const bob = 9 * wave(t, 1), WL = 690;
  const wv = (y, a, n, d) => 'M560 ' + y + A(33, (i) => `L${560 + i * 25} ${(y + a * Math.sin(TAU * (i / n + t * d))).toFixed(1)}`).join('');
  return (
    <AbsoluteFill style={{background: '#ffb8a8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="wt"><path d="M560 600H1360V800H560Z" /></clipPath><pattern id="d" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="2.6" fill="#fff" opacity=".35" /></pattern></defs>
        {['#ff8f9c', '#ff9fa0', '#ffb0a6', '#ffc2ae', '#ffd4ba'].map((c, i) => <rect key={i} y={i * 130} width={W} height={131} fill={c} />)}<rect width={W} height={650} fill="url(#d)" /><circle cx={440} cy={400} r={120} fill="#fff1d0" />
        <path d="M0 650L230 380L360 500L560 300L820 620L1010 420L1180 560L1440 290L1660 520L1790 430L1920 560V900H0Z" fill="#8a5aa0" /><path d="M560 300L500 360L560 400L600 372L660 424ZM1440 290L1370 366L1440 410L1484 378L1560 414Z" fill="#fff1e6" /><path d="M0 760L180 620L420 730L700 640L1000 740L1300 640L1600 740L1920 640V960H0Z" fill="#5a3f86" />
        <rect y={860} width={W} height={220} fill="#c9794a" />{A(7, (i) => <path key={i} d={`M0 ${890 + i * 32}H1920`} stroke="#a45a31" strokeWidth={6} />)}<ellipse cx={960} cy={1010} rx={500} ry={46} fill="#7a3d20" opacity={0.5} />
        <ellipse cx={960} cy={690} rx={400} ry={70} fill="#2fa9b5" />
        <g transform={`translate(960 ${bob}) rotate(${1.6 * wave(t, 1, 0.25)} 0 700)`}><rect x={-170} y={330} width={340} height={430} rx={28} fill="#3d4763" /><rect x={-170} y={330} width={60} height={430} rx={28} fill="#596689" />{[0, 1, 2].map((i) => <g key={i}><rect x={-140} y={366 + i * 96} width={280} height={74} rx={14} fill="#272f47" />{A(7, (j) => <rect key={j} x={-122 + j * 18} y={384 + i * 96} width={10} height={38} rx={4} fill="#4a5678" />)}{[0, 1, 2].map((j) => <circle key={j} cx={50 + j * 30} cy={403 + i * 96} r={9} fill={['#5ff0a8', '#ffd25c', '#6fe0f2'][j]} opacity={0.55 + 0.45 * wave(t, 3 + j, i * 0.3)} />)}</g>)}
          <path d="M-196 340Q-190 262 0 262Q190 262 196 340Q100 312 0 312Q-100 312 -196 340Z" fill="#fff6ea" /><path d="M-150 306Q-60 276 60 284M-60 330Q60 312 160 326" stroke="#e8cdb8" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        <g clipPath="url(#wt)"><path d={wv(WL, 9, 9, 2) + 'V830H560Z'} fill="#4fc9d0" opacity={0.92} /><path d={wv(WL + 30, 9, 7, -2) + 'V830H560Z'} fill="#2fa9b5" /><path d={wv(WL, 9, 9, 2)} stroke="#d8fbf6" strokeWidth={9} fill="none" /></g>
        <g transform={`translate(${720 + 14 * wave(t, 1, 0.4)} ${WL - 6 + 8 * wave(t, 2, 0.1)}) rotate(${7 * wave(t, 2, 0.3)})`}><path d="M-62 -18Q-70 30 0 30Q66 30 62 -14Q40 -30 26 -14Q-20 -2 -62 -18Z" fill="#ffd23c" /><circle cx={30} cy={-44} r={34} fill="#ffd23c" /><path d="M58 -48L92 -40L58 -30Z" fill="#ff7b3d" /><circle cx={40} cy={-52} r={6} fill="#2a1d12" /><path d="M-36 -4Q-14 16 14 2" stroke="#e0a81a" strokeWidth={7} fill="none" /></g>
        <path d="M530 700Q960 800 1390 700L1350 980Q960 1050 570 980Z" fill="#a4552c" />{A(12, (i) => { const u = (i + 0.5) / 12; return <path key={i} d={`M${530 + u * 860} ${700 + 50 * 4 * u * (1 - u)}L${570 + u * 780} ${980 + 35 * 4 * u * (1 - u)}`} stroke="#7d3d1c" strokeWidth={8} />; })}{[752, 900].map((y, j) => <path key={y} d={`M${538 + j * 20} ${y}Q960 ${y + 92} ${1382 - j * 20} ${y}`} stroke="#f0c04a" strokeWidth={22} fill="none" />)}<path d="M524 694Q960 796 1396 694" stroke="#d9824e" strokeWidth={24} fill="none" strokeLinecap="round" />
        {A(6, (i) => { const u = fr(i / 6 + t * 2), x = 640 + i * 130; return <path key={i} d={'M' + A(12, (k) => `${x + 26 * Math.sin(k * 0.55 + u * 6 + i)} ${660 - u * 320 - k * 15}`).join('L')} stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.42 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
