import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** pterosaur membawa hadiah dalam jaring | sayap mengepak, gunung lalu | langit tebing | sisi | poster perjalanan retro | karat, hijau pudar | kiri atas */
const md = (v: number) => ((v % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;


export const C0305PteroDelivery: React.FC = () => {
  const t = useT();
const f = wave(t, 4), by = -wave(t, 4, 0.25) * 22 + wave(t, 1) * 16, sw = wave(t, 2, 0.2) * 7, sc = (n: number, P: number) => -md(t * n) * P;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#f3dfb4" /><rect width={W} height={420} fill="#e9c98a" /><rect width={W} height={210} fill="#dba765" /><circle cx={1500} cy={300} r={150} fill="#f7efd6" />
    <g transform={`translate(${sc(1, 1920)} 0)`}>{[0, 1].map((k) => <path key={k} transform={`translate(${k * 1920} 0)`} d="M0 640L120 600L160 480H300L340 560L520 580L580 430H760L800 620L1000 640L1080 520H1240L1300 640L1480 620L1540 470H1700L1760 610L1920 640V1080H0Z" fill="#c98a54" />)}</g>
    <g transform={`translate(${sc(2, 1920)} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * 1920} 0)`}><path d="M0 820L90 780L130 610H330L380 740L620 800L700 640H900L960 820L1240 840L1310 660H1520L1580 800L1800 780L1920 820V1080H0Z" fill="#a3542f" /><path d="M130 610H330L340 650H124ZM700 640H900L908 680H692ZM1310 660H1520L1530 700H1302Z" fill="#c9733f" /></g>)}</g>
    <g transform={`translate(${sc(4, 1920)} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * 1920} 0)`}><path d="M0 1000Q240 930 480 980T960 980T1440 970T1920 1000V1080H0Z" fill="#4f5a34" />{[160, 620, 1060, 1500].map((x, i) => <g key={i} transform={`translate(${x} 990)`}><path d="M-9 0Q-4 -90 6 -170H18Q10 -90 11 0Z" fill="#3a4226" />{[-70, -35, 0, 35, 70].map((a, j) => <path key={j} d="M0 0Q50 -40 110 -6Q56 -14 0 10Z" fill={j % 2 ? '#6f7d44' : '#5c6a3a'} transform={`translate(12 -168) rotate(${a - 90 + 50})`} />)}</g>)}</g>)}</g>
    <g transform={`translate(1060 ${400 + by})`}>
      <path d={`M-20 0C-120 ${-60 - f * 60} -200 ${-150 - f * 170} -330 ${-150 - f * 250}C-310 ${-80 - f * 170} -290 ${-40 - f * 120} -250 ${-20 - f * 80}C-220 ${-10 - f * 50} -190 ${10 - f * 30} -170 ${20}C-130 20 -80 40 -30 50Z`} fill="#6a3a22" transform="translate(60 -10) scale(0.84)" />
      <path d="M-210 60C-160 30 -60 -10 60 -10C130 -10 190 10 220 30L190 70C120 90 -40 100 -210 60Z" fill="#b5602f" /><path d="M-130 70C-40 90 110 92 190 66L180 78C90 104 -60 100 -130 70Z" fill="#f0cf96" />
      <path d="M180 20C230 -20 280 -40 330 -30L560 20L350 44C300 60 230 74 190 66Z" fill="#b5602f" /><path d="M330 30L560 20L352 42Z" fill="#8a4020" /><path d="M290 -34C240 -70 180 -90 120 -100C170 -60 210 -30 250 -6Z" fill="#d9783a" /><circle cx={318} cy={-4} r={11} fill="#2a1a10" /><circle cx={315} cy={-7} r={4} fill="#fff" />
      <path d={`M40 0C-40 ${-80 - f * 70} -120 ${-190 - f * 190} -260 ${-200 - f * 290}C-250 ${-110 - f * 200} -230 ${-60 - f * 140} -190 ${-30 - f * 100}C-160 ${-24 - f * 60} -130 ${10 - f * 36} -110 ${26}C-60 24 0 50 60 56Z`} fill="#d9783a" /><path d={`M40 0C-40 ${-80 - f * 70} -120 ${-190 - f * 190} -260 ${-200 - f * 290}`} stroke="#8a4020" strokeWidth={9} fill="none" /><path d={`M30 20Q-90 ${-50 - f * 90} -190 ${-30 - f * 100}M40 34Q-50 ${10 - f * 20} -110 26`} stroke="#b5602f" strokeWidth={5} fill="none" />
      <path d="M-20 84L-30 124M70 84L66 124" stroke="#8a4020" strokeWidth={12} strokeLinecap="round" />
      <g transform={`rotate(${sw} 20 120)`}><path d="M-30 124L-110 250M66 124L150 250M-30 124L20 240M66 124L20 240" stroke="#4f5a34" strokeWidth={5} />{[[-76, 250, 92, '#e9c98a', '#a3542f'], [20, 226, 104, '#4f7a6a', '#f3dfb4'], [-30, 330, 86, '#a3542f', '#f3dfb4'], [60, 336, 78, '#dba765', '#4f5a34']].map((g, i) => <g key={i} transform={`translate(${g[0]} ${g[1]})`}><rect width={g[2] as number} height={(g[2] as number) * 0.94} fill={g[3] as string} /><rect x={(g[2] as number) * 0.4} width={(g[2] as number) * 0.2} height={(g[2] as number) * 0.94} fill={g[4] as string} /><rect y={(g[2] as number) * 0.36} width={g[2] as number} height={(g[2] as number) * 0.18} fill={g[4] as string} /></g>)}<path d="M-110 250C-130 380 -60 450 20 450C100 450 170 380 150 250" stroke="#4f5a34" strokeWidth={6} fill="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-112 + i * 64} ${262 + (i % 2) * 10}Q${-30 + i * 44} 360 ${-10 + i * 24} 448M${150 - i * 64} ${262 + (i % 2) * 10}Q${70 - i * 44} 360 ${50 - i * 24} 448`} stroke="#4f5a34" strokeWidth={3} fill="none" />)}</g></g>
    {[[300, 190, 0], [680, 120, 0.4]].map((c, i) => <rect key={i} x={c[0] + wave(t, 1, c[1]) * 40} y={c[1]} width={260} height={26} rx={13} fill="#f7efd6" opacity={0.8} />)}<rect x={26} y={26} width={1868} height={1028} fill="none" stroke="#f7efd6" strokeWidth={18} />
  </Svg></AbsoluteFill>;
};
