// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** sloth bergayut membawa pelayan di perut | bergayut berayun perlahan, lampu kelip | dahan hutan | sisi | storybook | hijau, coklat | kiri */
export const U0534SlothServer: React.FC = () => {
  const t = useT();
  const sw = 6 * wave(t, 1), hd = 5 * wave(t, 1, 0.15), lfB = (x, y, r, s, c, p) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r + 3 * wave(t, 1, p)}) scale(${s})`}><path d="M0 0Q-90 -110 0 -330Q90 -110 0 0Z" fill={c} /><path d={'M0 -8V-310' + A(7, (i) => `M0 ${-50 - i * 36}l${44 - Math.abs(i - 2) * 6} -30M0 ${-50 - i * 36}l${-44 + Math.abs(i - 2) * 6} -30`).join('')} stroke="#ffffff" strokeWidth={4} opacity={0.22} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#9fcf9a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#d8efc0,#a5d6a0,#6fb58c" /><RG id="su" c="#fffbd6cc,#fffbd600" /><RG id="fu" cx="0.4" cy="0.35" r="0.8" c="#b59670,#8f7050,#6b5139" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={560} cy={260} r={620} fill="url(#su)" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${100 + i * 420} 1100Q${140 + i * 420} 600 ${80 + i * 440} -20H${150 + i * 440}Q${200 + i * 420} 600 ${170 + i * 420} 1100Z`} fill="#4f9a78" opacity={0.28} />)}
        {lfB(80, 1120, 10, 1.5, '#3f8f63', 0)}{lfB(260, 1130, 34, 1.3, '#4da371', 0.2)}{lfB(700, 1150, -14, 1.1, '#57ab79', 0.3)}{lfB(1800, 1130, -12, 1.7, '#3f8f63', 0.5)}{lfB(1640, 1140, -40, 1.3, '#4da371', 0.7)}
        <path d="M560 210Q1000 130 1380 190T1960 120V200Q1700 250 1380 262T560 262Z" fill="#7a5638" /><path d="M600 222Q1000 150 1380 206T1960 140" stroke="#a37c56" strokeWidth={12} fill="none" /><path d="M900 190Q860 110 780 80" stroke="#7a5638" strokeWidth={26} fill="none" strokeLinecap="round" />{[[780, 80, -60], [790, 90, 20], [620, 220, -100], [1720, 180, 30], [1560, 196, -20]].map(([x, y, r], i) => lfB(x, y, r, 0.5, i % 2 ? '#3f8f63' : '#2f7d55', i / 5))}
        <g transform={`rotate(${sw} 1260 210)`}>
          <path d="M1040 200Q1010 420 1120 560" stroke="#6b5139" strokeWidth={74} fill="none" strokeLinecap="round" /><path d="M1480 200Q1520 420 1400 560" stroke="#6b5139" strokeWidth={74} fill="none" strokeLinecap="round" />
          <path d="M1040 560Q1020 760 1260 770Q1500 760 1480 560Q1440 430 1260 430Q1080 430 1040 560Z" fill="url(#fu)" /><path d="M1120 590Q1120 710 1260 716Q1400 710 1400 590Q1370 500 1260 500Q1150 500 1120 590Z" fill="#d9bf98" />{A(16, (i) => <path key={i} d={`M${1070 + (i * 53) % 380} ${500 + (i * 37) % 220}q8 22 -4 40`} stroke="#5c4530" strokeWidth={6} fill="none" opacity={0.4} strokeLinecap="round" />)}
          {[[1040, 196], [1480, 196]].map(([x, y]) => <g key={x}>{[-24, 0, 24].map((d) => <path key={d} d={`M${x + d} ${y + 24}Q${x + d - 4} ${y - 40} ${x + d + 20} ${y - 36}`} stroke="#f0e2c4" strokeWidth={13} fill="none" strokeLinecap="round" />)}</g>)}
          <g transform="translate(1260 600)"><rect x={-130} y={-86} width={260} height={190} rx={24} fill="#2b3a4a" opacity={0.3} transform="translate(8 12)" /><rect x={-130} y={-86} width={260} height={190} rx={24} fill="#f3f6f8" />{[0, 1].map((i) => <g key={i}><rect x={-110} y={-66 + i * 80} width={220} height={66} rx={14} fill="#3d5066" />{A(5, (j) => <rect key={j} x={-94 + j * 17} y={-50 + i * 80} width={9} height={34} rx={4} fill="#6f859c" />)}<circle cx={26} cy={-33 + i * 80} r={10} fill="#ffcf4a" opacity={0.25 + 0.75 * Math.max(0, wave(t, 1, i * 0.3))} /><circle cx={56} cy={-33 + i * 80} r={10} fill="#7df0a0" opacity={0.25 + 0.75 * Math.max(0, wave(t, 2, i * 0.4))} /><circle cx={86} cy={-33 + i * 80} r={10} fill="#ff8a6b" opacity={0.25 + 0.75 * Math.max(0, wave(t, 1, 0.5 + i * 0.2))} /></g>)}</g>
          <path d="M1066 620Q1060 560 1140 590M1454 620Q1460 560 1380 590" stroke="#8f7050" strokeWidth={54} fill="none" strokeLinecap="round" />{[-1, 1].map((s) => A(3, (i) => <path key={`${s}${i}`} d={`M${1260 + s * 116} ${572 + i * 20}q${-s * 26} 2 ${-s * 34} 14`} stroke="#f0e2c4" strokeWidth={11} fill="none" strokeLinecap="round" />))}
          <g transform={`translate(1260 800) rotate(${hd})`}><ellipse rx={150} ry={128} fill="url(#fu)" /><path d="M-118 10Q-120 -70 -50 -76Q0 -50 50 -76Q120 -70 118 10Q110 96 0 100Q-110 96 -118 10Z" fill="#ecd9b6" /><path d="M-112 10Q-96 -34 -26 -4Q-50 46 -104 48ZM112 10Q96 -34 26 -4Q50 46 104 48Z" fill="#5c4530" /><path d={`M-78 10q20 ${12 + 6 * wave(t, 1)} 40 0M38 10q20 ${12 + 6 * wave(t, 1)} 40 0`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cy={22} rx={26} ry={18} fill="#3a2a1c" /><path d="M-50 54Q0 92 50 54" stroke="#3a2a1c" strokeWidth={8} fill="none" strokeLinecap="round" /></g></g>
        {lfB(40, -40, 150, 1.2, '#2f7d55', 0.1)}{lfB(300, -60, 190, 1, '#3f8f63', 0.4)}{lfB(1900, 330, -96, 0.9, '#2f7d55', 0.6)}
      </svg>
    </AbsoluteFill>
  );
};
