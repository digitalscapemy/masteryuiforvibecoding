import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Kartun kanak-kanak: zirafah carta tinggi, leher memanjang dan memendek, penanda bintang menggelongsor ikut kepala. Ruang teks kiri. */
const S = (u: number) => u * u * (3 - 2 * u);
export const D439GiraffeHeight: React.FC = () => {
  const t = useT(), g = S(0.5 - 0.5 * Math.cos(t * Math.PI * 2)), nk = 235 + g * 205, sw = wave(t, 2) * 5 * (1 - g * 0.5), BX = 1330, BY = 700, top = BY - 60 - nk, bl = 1 - Math.min(1, pulse(t, 0.2, 0.011) + pulse(t, 0.66, 0.011)), ch = wave(t, 8) * 5;
  const px = (u: number) => BX + 90 + sw * u * u * 3 + Math.sin(u * 3) * 12, seg = Array.from({length: 13}, (_, i) => i / 12), l = seg.map((u) => `${(px(u) - 52 + u * 16).toFixed(1)} ${(BY - 40 - nk * u).toFixed(1)}`), r = [...seg].reverse().map((u) => `${(px(u) + 52 - u * 16).toFixed(1)} ${(BY - 40 - nk * u).toFixed(1)}`), Y = '#ffc93c', O = '#e88a1f';
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#9fdcf5" /><circle cx={260} cy={210} r={104} fill="#fff3b0" /><circle cx={260} cy={210} r={78} fill="#ffe066" />
      {[[0.1, 330, 1], [0.5, 180, 1.3], [0.8, 460, 0.8]].map(([p, y, s], k) => <path key={k} transform={`translate(${((p + t) % 1) * (W + 500) - 250} ${y}) scale(${s})`} d="M-130 24C-160 0 -120 -30 -88 -18C-76 -62 -8 -62 12 -28C38 -54 96 -38 92 -6C130 -8 138 24 112 24Z" fill="#fff" />)}
      <path d="M0 800C240 700 480 760 700 790C960 820 1200 730 1500 770C1700 790 1840 760 1920 740V1080H0Z" fill="#7ccf7a" /><path d="M0 900C300 850 640 900 960 890C1300 880 1600 860 1920 900V1080H0Z" fill="#57b562" />
      {[[120, 850, 1], [560, 830, 0.8], [820, 850, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-13} y={-110} width={26} height={120} rx={8} fill="#a8683a" /><g transform={`rotate(${wave(t, 2, i * 0.3) * 2.5})`}><circle cy={-180} r={94} fill="#3f9f5c" /><circle cx={-34} cy={-206} r={44} fill="#57b562" /></g></g>)}
      {/* papan ukur */}
      <rect x={1622} y={94} width={132} height={856} rx={26} fill="#2f6f9f" opacity={0.25} transform="translate(12 14)" /><rect x={1622} y={94} width={132} height={856} rx={26} fill="#fff" /><rect x={1636} y={108} width={104} height={828} rx={18} fill="#ff8f6b" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M1636 ${136 + i * 31}H${1636 + (i % 5 === 0 ? 66 : 34)}`} stroke="#fff" strokeWidth={i % 5 === 0 ? 11 : 7} strokeLinecap="round" />)}
      {[['M0 -26L8 -9L26 -7L12 6L16 24L0 14L-16 24L-12 6L-26 -7L-8 -9Z', '#ffe066', 260], ['M0 22C-34 -2 -22 -30 0 -14C22 -30 34 -2 0 22Z', '#fff', 446], ['M-7 -24H7V-7H24V7H7V24H-7V7H-24V-7H-7Z', '#b9f5d8', 632], ['M0 -24A24 24 0 1 0 0.1 -24', '#bfe6ff', 800]].map(([d, c, y], i) => <path key={i} transform={`translate(1716 ${y})`} d={d as string} fill={c as string} />)}
      {/* penanda */}
      <g transform={`translate(0 ${top - 74})`}><path d={`M${px(1) + 20} 0H1640`} stroke="#2f6f9f" strokeWidth={9} strokeDasharray="4 20" strokeLinecap="round" /><path d="M1610 -26H1766C1784 -26 1784 26 1766 26H1610L1578 0Z" fill="#7b5ce0" /><path transform="translate(1690 0) scale(0.8)" d="M0 -26L8 -9L26 -7L12 6L16 24L0 14L-16 24L-12 6L-26 -7L-8 -9Z" fill="#ffe066" /></g>
      {/* zirafah */}
      <ellipse cx={BX - 20} cy={962} rx={270} ry={24} fill="#3f9f5c" />
      <g><path d={`M${BX - 206} ${BY + 10}C${BX - 262} ${BY + 40} ${BX - 268 + wave(t, 4) * 14} ${BY + 100} ${BX - 250 + wave(t, 4) * 20} ${BY + 136}`} stroke={O} strokeWidth={15} fill="none" strokeLinecap="round" /><circle cx={BX - 250 + wave(t, 4) * 20} cy={BY + 146} r={19} fill="#7a4322" />
        {[-130, 66].map((x) => <g key={x}><rect x={BX + x} y={BY + 60} width={44} height={200} rx={20} fill={O} /><rect x={BX + x - 2} y={BY + 232} width={48} height={30} rx={10} fill="#7a4322" /></g>)}
        <path d={`M${BX - 214} ${BY + 30}C${BX - 220} ${BY - 70} ${BX - 110} ${BY - 90} ${BX} ${BY - 84}C${BX + 80} ${BY - 90} ${BX + 156} ${BY - 60} ${BX + 156} ${BY + 20}C${BX + 156} ${BY + 100} ${BX + 80} ${BY + 124} ${BX - 30} ${BY + 124}C${BX - 140} ${BY + 124} ${BX - 208} ${BY + 100} ${BX - 214} ${BY + 30}Z`} fill={Y} />
        <path d={`M${l.join('L')}L${r.join('L')}Z`} fill={Y} strokeLinejoin="round" stroke={Y} strokeWidth={12} />
        <path d={seg.map((u, i) => `${i ? 'L' : 'M'}${px(u) - 60 + u * 16} ${BY - 60 - nk * u}`).join('')} stroke="#c4622a" strokeWidth={26} fill="none" strokeLinecap="round" strokeDasharray="2 24" />
        {[0.12, 0.3, 0.48, 0.66, 0.84].map((u, i) => <path key={i} transform={`translate(${px(u) + (i % 2 ? 16 : -10)} ${BY - 40 - nk * u}) scale(${1 - u * 0.2} ${0.8 + g * 0.35})`} d="M-22 -8C-18 -28 14 -28 22 -10C30 10 10 26 -8 22C-24 20 -28 6 -22 -8Z" fill={O} />)}{[[-140, -10, 1.5], [-60, -40, 1.2], [-70, 50, 1.4], [10, 20, 1.7], [80, 66, 1.2], [-160, 60, 1]].map(([x, y, s], i) => <path key={i} transform={`translate(${BX + x} ${BY + y}) scale(${s}) rotate(${i * 50})`} d="M-22 -8C-18 -28 14 -28 22 -10C30 10 10 26 -8 22C-24 20 -28 6 -22 -8Z" fill={O} />)}
        {[-176, 104].map((x) => <g key={x}><rect x={BX + x} y={BY + 60} width={50} height={214} rx={22} fill={Y} /><rect x={BX + x - 2} y={BY + 246} width={54} height={32} rx={11} fill="#7a4322" /></g>)}
        {/* syal/tag klinik */}<path d={`M${px(0.05) - 66} ${BY - 70}Q${px(0.05)} ${BY - 20} ${px(0.05) + 66} ${BY - 70}L${px(0.05) + 62} ${BY - 36}Q${px(0.05)} ${BY + 14} ${px(0.05) - 62} ${BY - 36}Z`} fill="#ff6b6b" /><path transform={`translate(${px(0.05)} ${BY + 24})`} d="M-26 -28H26V24L0 44L-26 24ZM-6 -14V-2H-18V10H-6V22H6V10H18V-2H6V-14Z" fill="#fff" fillRule="evenodd" /></g>
      <g transform={`translate(${px(1) + 10} ${top - 6}) rotate(${sw * 0.7})`}>
        {[-34, 14].map((x) => <g key={x}><path d={`M${x} -60L${x - 6} -112`} stroke={O} strokeWidth={15} strokeLinecap="round" /><circle cx={x - 6} cy={-118} r={16} fill="#7a4322" /></g>)}
        <g transform={`rotate(${-20 + wave(t, 6) * 6} -60 -44)`}><path d="M-50 -50C-110 -90 -146 -60 -150 -40C-120 -20 -80 -16 -50 -28Z" fill={Y} /><path d="M-66 -46C-100 -64 -122 -52 -128 -42C-108 -32 -84 -30 -66 -36Z" fill="#ffb3a0" /></g>
        <path d="M-70 -20C-76 -80 -20 -90 10 -84C60 -80 80 -50 96 -20C140 -16 160 10 150 36C140 62 90 66 50 60C0 64 -64 50 -70 -20Z" fill={Y} /><path d="M70 -14C130 -26 164 4 150 36C138 62 90 66 56 58C40 30 46 0 70 -14Z" fill="#ffe3a0" /><circle cx={128} cy={8} r={6} fill="#a8683a" /><path d={`M76 ${40 + ch * 0.3}Q104 ${54 + ch} 134 ${38 + ch * 0.3}`} stroke="#a8683a" strokeWidth={7} fill="none" strokeLinecap="round" />
        <g transform={`translate(16 -30) scale(1 ${Math.max(0.1, bl)})`}><circle r={21} fill="#fff" /><circle cx={5} cy={1} r={14} fill="#33221a" /><circle cx={10} cy={-5} r={5} fill="#fff" /></g><circle cx={24} cy={22} r={14} fill="#ff9d7a" opacity={0.7} />
        <g transform={`translate(134 44) rotate(${ch * 2})`}><path d="M0 0C30 0 50 14 62 34" stroke="#3f9f5c" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M30 6C40 -14 62 -14 72 -6C62 10 44 14 30 6ZM50 22C70 12 88 22 92 34C76 40 58 36 50 22Z" fill="#57b562" /></g>
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => { const u = pulse(t, 0.5, 0.13), a = -2.6 + i * 0.42; return <path key={i} transform={`translate(${px(1) + Math.cos(a) * (150 + u * 70)} ${top - 60 + Math.sin(a) * (120 + u * 60)}) scale(${u * 0.8}) rotate(${i * 40})`} d="M0 -26L8 -9L26 -7L12 6L16 24L0 14L-16 24L-12 6L-26 -7L-8 -9Z" fill={['#ffe066', '#ff8f6b', '#fff'][i % 3]} />; })}
      {Array.from({length: 16}, (_, i) => <g key={i} transform={`translate(${60 + i * 122} ${1010 + (i % 3) * 22})`}><path d={`M-14 0Q${-18 + wave(t, 2, i * 0.1) * 4} -20 -20 -34M0 0Q${wave(t, 2, i * 0.1) * 5} -28 0 -46M14 0Q18 -20 22 -32`} stroke="#3f9f5c" strokeWidth={8} fill="none" strokeLinecap="round" />{i % 3 === 0 && <circle cx={34} cy={-20} r={11} fill={i % 2 ? '#fff' : '#ff8f6b'} />}</g>)}
    </svg></AbsoluteFill>
  );
};
