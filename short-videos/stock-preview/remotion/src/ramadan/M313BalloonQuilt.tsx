import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Belon udara panas daripada tampalan kain, bukit kapas berjahit. */
const PATS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const Defs: React.FC = () => (
  <defs>
    <pattern id="a" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#e8604c" /><path d="M22 4L27 17L40 22L27 27L22 40L17 27L4 22L17 17Z" fill="#fff1d6" /></pattern>
    <pattern id="b" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#fff1d6" /><circle cx="13" cy="13" r="5" fill="#e8604c" /></pattern>
    <pattern id="c" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#2f8f8b" /><path d="M0 18Q9 6 18 18T36 18" stroke="#c9f0dd" strokeWidth="4" fill="none" /></pattern>
    <pattern id="d" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#f6b845" /><path d="M0 0L30 30M30 0L0 30" stroke="#fff1d6" strokeWidth="3" /></pattern>
    <pattern id="e" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#cfe8dc" /><path d="M20 5Q32 20 20 35Q8 20 20 5Z" fill="#2f8f8b" /></pattern>
    <pattern id="f" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#34456f" /><rect width="12" height="12" fill="#4d64a0" /><rect x="12" y="12" width="12" height="12" fill="#4d64a0" /></pattern>
    <pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#f39c8e" />{[0, 90, 180, 270].map((q) => <ellipse key={q} cx="24" cy="14" rx="6" ry="10" transform={`rotate(${q} 24 24)`} fill="#fff1d6" />)}<circle cx="24" cy="24" r="5" fill="#f6b845" /></pattern>
    <pattern id="h" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#d6cdf0" /><path d="M0 5H20M0 15H20" stroke="#8d7cc4" strokeWidth="3" /></pattern>
    <pattern id="lin" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 1H7M1 0V7" stroke="#6b4a34" strokeOpacity="0.13" strokeWidth="1.4" /></pattern>
    <linearGradient id="lt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a1f3a" stopOpacity="0.38" /></linearGradient>
  </defs>
);
const Stitch: React.FC<{d: string; c?: string; w?: number}> = ({d, c = '#fff8ea', w = 3.6}) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="13 9" strokeLinecap="round" />;
const Balloon: React.FC<{x: number; y: number; s: number; t: number; ph: number; o: number[]}> = ({x, y, s, t, ph, o}) => {
  const dy = wave(t, 1, ph) * 46, rot = wave(t, 1, ph + 0.25) * 4.5;
  const g = (u: number) => `M0 -230C${u * 268} -230 ${u * 268} -30 ${u * 150} 90Q${u * 80} 150 ${u * 52} 190`;
  const seg = [-1, -0.66, -0.25, 0.25, 0.66, 1], back = (u: number) => `L${u * 52} 190Q${u * 80} 150 ${u * 150} 90C${u * 268} -30 ${u * 268} -230 0 -230Z`;
  const full = `${g(-1)}${back(1)}`;
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${rot}) scale(${s})`}>
      <path d={full} transform="translate(16 20)" fill="#5a3a4a" opacity={0.25} />
      {seg.slice(0, 5).map((u, i) => <path key={i} d={`${g(u)}${back(seg[i + 1])}`} fill={`url(#${PATS[o[i]]})`} />)}
      <clipPath id={`k${x}`}><path d={full} /></clipPath><g clipPath={`url(#k${x})`}><path d="M-300 -40Q0 26 300 -40V40Q0 110 -300 40Z" fill={`url(#${PATS[o[5]]})`} /><path d="M-300 -40Q0 26 300 -40M-300 40Q0 110 300 40" stroke="#6b4a34" strokeWidth={3} fill="none" opacity={0.5} /><Stitch d="M-300 -28Q0 38 300 -28" /><Stitch d="M-300 28Q0 98 300 28" />{[-150, -75, 0, 75, 150].map((q) => <g key={q} transform={`translate(${q} ${34 - (q * q) / 900})`}><circle r={18} fill="#fff1d6" /><circle r={7} fill="#e8604c" /></g>)}</g>
      {seg.slice(1, 5).map((u) => <g key={u}><path d={g(u)} fill="none" stroke="#6b4a34" strokeWidth={3} opacity={0.5} /><path d={g(u)} transform="translate(8 0)" fill="none" stroke="#fff8ea" strokeWidth={3.4} strokeDasharray="13 9" /></g>)}
      <path d={full} fill="url(#lt)" /><path d={full} fill="none" stroke="#6b4a34" strokeWidth={4} opacity={0.6} /><path d={full} transform="translate(0 -20) scale(0.94)" fill="none" stroke="#fff8ea" strokeWidth={3.6} strokeDasharray="13 9" />
      <path d="M-52 188H52L46 206H-46Z" fill="#34456f" /><path d="M-44 206L-36 268M44 206L36 268M-15 206L-12 268M15 206L12 268" stroke="#6b4a34" strokeWidth={4} />
      <path d={`M-14 206Q${-16 + wave(t, 6, ph) * 5} 224 0 ${244 + wave(t, 5, ph) * 6}Q${16 + wave(t, 6, ph) * 5} 224 14 206Z`} fill="#f6b845" transform="rotate(180 0 222)" />
      <path d="M-46 266H46L38 330Q0 340 -38 330Z" fill="#b77b4a" /><path d="M-44 280H44M-42 296H42M-40 312H40" stroke="#8a5632" strokeWidth={5} strokeDasharray="12 6" /><rect x={-50} y={260} width={100} height={13} rx={6} fill="#e8604c" />
    </g>
  );
};
export const M313BalloonQuilt: React.FC = () => {
  const t = useT();
  const hills: [string, string][] = [['M-20 830Q260 640 560 780T1120 760T1600 700T1940 800V1100H-20Z', 'h'], ['M-20 910Q200 800 520 880T1000 860T1500 850T1940 890V1100H-20Z', 'e'], ['M-20 1000Q300 890 700 970T1300 960T1940 960V1100H-20Z', 'c']];
  return (
    <AbsoluteFill style={{background: '#fbe6d0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <Defs />
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9dfe2" /><stop offset="0.6" stopColor="#fdeed8" /><stop offset="1" stopColor="#fbd0b0" /></linearGradient>
        <rect width={W} height={H} fill="url(#sky)" />
        <g transform={`translate(520 230) rotate(${wave(t, 1) * 5})`}><path d="M44 -104A112 112 0 1 0 104 46A91 91 0 1 1 44 -104Z" transform="translate(9 11)" fill="#5a3a4a" opacity={0.2} /><path d="M44 -104A112 112 0 1 0 104 46A91 91 0 1 1 44 -104Z" fill="url(#d)" stroke="#6b4a34" strokeOpacity={0.4} strokeWidth={3} /><path d="M24 -92A98 98 0 1 0 88 56" fill="none" stroke="#fff8ea" strokeWidth={4} strokeDasharray="13 9" /></g>
        {[[250, 470, 1], [820, 430, 0.8], [1640, 150, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.33) * 36} ${y}) scale(${s})`}><path d="M-130 40Q-170 0 -110 -20Q-90 -80 -20 -60Q30 -100 80 -50Q160 -50 140 10Q150 40 110 40Z" transform="translate(8 10)" fill="#5a3a4a" opacity={0.16} /><path d="M-130 40Q-170 0 -110 -20Q-90 -80 -20 -60Q30 -100 80 -50Q160 -50 140 10Q150 40 110 40Z" fill="#fffaf0" /><Stitch d="M-118 28Q-146 2 -98 -10Q-80 -64 -18 -46Q28 -84 74 -38Q142 -38 126 8Q134 28 104 28Z" c="#c9b9a6" /></g>)}
        <Balloon x={270} y={690} s={0.44} t={t} ph={0.7} o={[2, 4, 2, 4, 2, 3]} /><Balloon x={860} y={620} s={0.36} t={t} ph={0.2} o={[6, 1, 6, 1, 6, 5]} />
        {hills.map(([d, p], i) => <g key={i}><path d={d} transform="translate(0 -12)" fill="#5a3a4a" opacity={0.2} /><path d={d} fill={`url(#${p})`} /><path d={d} fill="none" stroke="#6b4a34" strokeWidth={3} opacity={0.4} /><path d={d} transform="translate(0 20)" fill="none" stroke="#fff8ea" strokeWidth={5} strokeDasharray="17 12" /></g>)}
        {[[90, 900], [430, 968], [1010, 950], [1760, 950]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.21) * 3})`}><path d="M0 10V-60" stroke="#6b4a34" strokeWidth={11} /><path d="M0 -190Q54 -110 40 -46H-40Q-54 -110 0 -190Z" fill={`url(#${i % 2 ? 'd' : 'a'})`} stroke="#6b4a34" strokeOpacity={0.5} strokeWidth={3} /><Stitch d="M0 -166Q38 -106 28 -58H-28Q-38 -106 0 -166Z" w={3} /></g>)}
        <Balloon x={1760} y={560} s={0.66} t={t} ph={0.5} o={[7, 5, 7, 5, 7, 6]} /><Balloon x={1290} y={470} s={1.28} t={t} ph={0} o={[0, 3, 1, 2, 0, 5]} />
        <rect width={W} height={H} fill="url(#lin)" />
      </svg>
    </AbsoluteFill>
  );
};
