// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** dewan data putih terpantul pada tasik | angsa berenang, pantulan beralun | tasik | depan | minimal gradien | putih, lavender | atas */
export const U0598SwanReflection: React.FC = () => {
  const t = useT();
  const bd = (k) => <g key={k}><path d="M980 420H1700V600H980Z" fill="#fbfaff" /><path d="M1700 420L1780 440V600H1700Z" fill="#cfc4e6" /><path d="M940 396H1720L1800 416V440L1720 420H940Z" fill="#fff" /><path d="M940 420H1720V428H940Z" fill="#b9acd9" />{A(12, (i) => <g key={i}><rect x={1008 + i * 57} y={456} width={36} height={144} rx={4} fill="#a497cc" /><rect x={1012 + i * 57} y={460} width={28} height={136} rx={3} fill="#ffe9c4" opacity={0.45 + 0.4 * wave(t, 1, i * 0.12)} />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${1016 + i * 57} ${476 + j * 25}h20`} stroke="#7d6fb0" strokeWidth={6} opacity={0.75} />)}</g>)}<path d="M1120 396V350H1360V396Z" fill="#e6dff4" />{[1160, 1220, 1280].map((x) => <rect key={x} x={x} y={362} width={40} height={8} rx={4} fill="#b9acd9" />)}</g>;
  const sw = (k) => <g key={k}><path d="M-92 -10Q-70 -66 -6 -58Q44 -56 66 -24Q84 -2 62 12Q10 26 -48 16Q-84 10 -92 -10Z" fill="#fff" /><path d="M-92 -10Q-120 -36 -126 -60Q-96 -50 -74 -38Z" fill="#fff" /><path d="M-74 -30Q-30 -62 24 -34Q-6 4 -64 -2Z" fill="#e3daf3" /><path d="M-50 -24Q-20 -40 10 -28M-44 -12Q-16 -22 4 -18" stroke="#c9bce4" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M58 -14Q96 -40 78 -84Q62 -120 82 -146Q104 -164 122 -142" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={112} cy={-146} r={17} fill="#fff" /><path d="M122 -152L158 -132L122 -134Z" fill="#f2955a" /><path d="M118 -154L130 -148L120 -138Z" fill="#3a2f5c" /><circle cx={114} cy={-150} r={3.4} fill="#3a2f5c" /></g>;
  const S2 = [[fr(t), 800, 1, 1], [fr(t + 0.11), 872, 1.25, 1], [fr(-t + 0.5), 720, 0.62, -1]];
  return (
    <AbsoluteFill style={{background: '#d9d0ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#b7a9df,#dccdf0,#fbe3e6" /><LG id="wt" c="#f2dcea,#c9bbe6,#9a8bcb" /><LG id="fd" c="#d9c9ec55,#b3a3da99,#9a8bcb" /><clipPath id="wc"><rect y="612" width="1920" height="468" /></clipPath></defs><rect width={W} height={620} fill="url(#sk)" /><circle cx={600} cy={380} r={70} fill="#fff6ea" /><circle cx={600} cy={380} r={124} fill="#fff6ea" opacity={0.28} /><path d="M0 560Q260 470 520 540T1060 500T1560 520T1920 480V620H0Z" fill="#b3a4da" /><path d="M0 590Q400 530 800 580T1920 560V620H0Z" fill="#9d8dcb" />{bd('a')}<path d="M0 598H1920V614H0Z" fill="#8a7abc" />
        <rect y={612} width={W} height={468} fill="url(#wt)" /><g clipPath="url(#wc)"><g transform="translate(0 1212) scale(1 -1)" opacity={0.6}><circle cx={600} cy={380} r={70} fill="#fff6ea" />{bd('b')}</g><rect y={612} width={W} height={468} fill="url(#fd)" />{A(26, (i) => { const r = mulberry32(i + 4), y = 626 + i * 17, w = 60 + i * 9 + r() * 120; return <path key={i} d={`M${r() * 1900 + 40 * wave(t, 1, r())} ${y}h${w}`} stroke="#fff" strokeWidth={2.5 + i * 0.16} strokeLinecap="round" opacity={0.28 + 0.25 * wave(t, 2, r())} />; })}</g>
        {S2.sort((p, q) => p[1] - q[1]).map(([u, y, s, d], i) => <g key={i} transform={`translate(${-260 + u * 2440} ${y + 4 * wave(t, 2, i * 0.3)}) scale(${s * d} ${s})`}><g transform="translate(0 34) scale(1 -0.75)" opacity={0.3}>{sw('r')}</g>{[0, 1, 2].map((j) => <path key={j} d={`M${-110 - j * 74} ${24 + j * 7}q60 12 ${150 - j * 20} 2`} stroke="#fff" strokeWidth={5 - j} fill="none" strokeLinecap="round" opacity={0.75 - j * 0.2} />)}<ellipse cy={16} rx={96} ry={12} fill="#8a7abc" opacity={0.35} />{sw('s')}<path d="M64 20q30 4 46 -2" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}{A(7, (i) => <path key={i} d={`M${1740 + i * 30} 1090Q${1736 + i * 34} 960 ${1750 + i * 32 + 12 * wave(t, 1, i * 0.1)} ${860 + (i * 37) % 70}`} stroke="#6b5ba3" strokeWidth={8} fill="none" strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
