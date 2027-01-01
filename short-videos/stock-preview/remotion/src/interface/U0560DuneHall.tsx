// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** dewan data gurun dengan sel suria | panel condong ikut matahari, pasir bertiup | gurun | sisi | flat vektor | pasir, terakota | atas */
export const U0560DuneHall: React.FC = () => {
  const t = useT();
  const u = t, sx = 200 + 1560 * (0.5 - 0.5 * Math.cos(TAU * t)), sy = 330 - 150 * Math.sin(Math.PI * (0.5 - 0.5 * Math.cos(TAU * t))), an = (sx - 960) / 960 * 34;
  return (
    <AbsoluteFill style={{background: '#ffd9a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#ffb36b,#ffcf8f,#ffe9c2" /><RG id="sn" c="#fff6d8cc,#fff6d800" /></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={sx} cy={sy} r={230} fill="url(#sn)" /><circle cx={sx} cy={sy} r={76} fill="#fffbe6" />
        <path d="M0 560L220 470L300 500L460 400L640 520L760 480L980 560L1260 440L1420 500L1600 430L1920 550V760H0Z" fill="#e8a06b" /><path d="M0 660Q260 520 560 620Q820 700 1060 600Q1400 480 1920 640V860H0Z" fill="#f0b67a" /><path d="M560 620Q820 700 1060 600Q900 760 560 620Z" fill="#dc9457" />
        <g><path d="M880 760L1560 760L1660 720H980Z" fill="#b5623a" opacity={0.35} /><path d="M900 520H1480V770H900Z" fill="#fff4e0" /><path d="M1480 520L1620 480V738L1480 770Z" fill="#d9a77c" /><path d="M900 520L1040 480H1620L1480 520Z" fill="#fffaf0" />{A(11, (i) => <rect key={i} x={926 + i * 50} y={560} width={30} height={170} rx={15} fill={i % 4 === 1 ? '#3f8fa8' : '#e8c9a0'} />)}<path d="M900 540H1480" stroke="#d9622f" strokeWidth={11} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${1100 + i * 150} 497)`}><path d="M-34 -4V-46H34V-4Z" fill="#c9b394" /><ellipse cy={-46} rx={34} ry={9} fill="#8a6f50" /><g transform={`translate(0 -46) scale(1 .28) rotate(${360 * t * 6})`}>{[0, 1, 2, 3].map((j) => <path key={j} d="M0 0Q16 -8 18 -28Q2 -30 0 0Z" fill="#fff4e0" transform={`rotate(${j * 90})`} />)}</g></g>)}{A(4, (i) => <path key={i} d={`M${1506 + i * 28} ${570 - i * 8}v120`} stroke="#b5835a" strokeWidth={11} />)}</g>
        <path d="M0 800Q380 680 800 770Q1240 850 1920 730V1080H0Z" fill="#f6c98c" /><path d="M0 800Q380 680 800 770Q560 800 380 900Q180 960 0 940Z" fill="#e5a566" />
        {[[180, 880, 1], [470, 905, 1.1], [780, 930, 1.2], [1110, 940, 1.25], [1440, 925, 1.2], [1760, 890, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={-an * 1.4} cy={56} rx={110} ry={13} fill="#b5622f" opacity={0.3} /><path d="M-6 0H6L10 58H-10Z" fill="#7a4a30" /><g transform={`rotate(${an})`}><rect x={-116} y={-12} width={232} height={16} rx={5} fill="#2b4a78" /><rect x={-116} y={-15} width={232} height={6} rx={3} fill="#8fd0f0" />{A(7, (j) => <path key={j} d={`M${-87 + j * 29} -12v16`} stroke="#8fb8e0" strokeWidth={2.5} />)}</g><circle r={9} fill="#d9622f" /></g>)}
        {[[90, 790, 1.1], [1700, 790, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#4f8a5a" strokeLinecap="round" strokeWidth={26}><path d="M0 0V-130M0 -50H-38V-90M0 -36H36V-76" /></g>)}<path d="M0 1010Q500 940 1000 1000T1920 980V1080H0Z" fill="#e8a866" />
        {A(26, (i) => { const r = mulberry32(i + 3), q = fr(r() + t * (1 + (i % 3))), y = 700 + r() * 350; return <path key={i} d={`M${-200 + q * 2300} ${y}q${50 + r() * 60} ${-12 - r() * 12} ${120 + r() * 140} 0`} stroke="#fff3d8" strokeWidth={3 + r() * 3} fill="none" strokeLinecap="round" opacity={0.5 * Math.sin(Math.PI * q)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
