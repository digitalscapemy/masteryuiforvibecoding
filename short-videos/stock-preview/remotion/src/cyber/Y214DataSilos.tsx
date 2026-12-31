import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Poster retro: tiga silo data; silo tengah berlubang mencurahkan butir ke atas timbunan dan tali sawat. */
const R = mulberry32(214);
const G = Array.from({length: 120}, () => ({p: R(), k: 3 + Math.floor(R() * 2), o: R() - 0.5, s: 10 + R() * 12, c: Math.floor(R() * 4), r: R() * 90}));
const PC = ['#f4e4bf', '#e8622c', '#f2a93b', '#2f5d50'];
const HEAP = Array.from({length: 260}, () => { const a = R() * 2 - 1, h = Math.max(0, 1 - Math.abs(a)) ** 1.1; return {x: 1010 + a * 250, y: 930 - R() * h * 150, s: 11 + R() * 11, c: Math.floor(R() * 4), r: R() * 90}; }).sort((a, b) => a.y - b.y);
const Silo: React.FC<{x: number; s?: number; c: string; d: string; l: string; k: number; t: number}> = ({x, s = 1, c, d, l, k, t}) => (
  <g transform={`translate(${x} 930) scale(${s})`}>
    {[-118, -44, 44, 118].map((q) => <path key={q} d={`M${q} -190V0`} stroke="#1f3b39" strokeWidth={15} />)}<path d="M-118 -120L118 -10M118 -120L-118 -10" stroke="#1f3b39" strokeWidth={8} />
    <path d="M-150 -620H150V-230L40 -110H-40L-150 -230Z" fill={c} /><path d="M40 -620H150V-230L40 -110H0C60 -300 60 -480 40 -620Z" fill={d} /><path d="M-122 -600H-86V-236L-118 -262Z" fill={l} />
    <path d="M-168 -620H168L0 -748Z" fill="#1f3b39" /><path d="M-168 -620L0 -748L-26 -620Z" fill="#40695f" /><rect x={-168} y={-630} width={336} height={20} fill="#f4e4bf" />
    {[-520, -420, -320].map((y) => <path key={y} d={`M-150 ${y}H150`} stroke="#1f3b39" strokeWidth={5} opacity={0.55} />)}
    <g transform="translate(-6 -470)"><rect x={-58} y={-34} width={116} height={164} rx={12} fill="#1f3b39" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-44} y={94 - i * 36} width={88} height={24} rx={4} fill={(0.5 + 0.5 * wave(t, 1, k)) * 4 > i - 0.4 ? '#f2a93b' : '#40695f'} />)}</g>
  </g>
);

export const Y214DataSilos: React.FC = () => {
  const t = useT();
  const bit = (x: number, y: number, s: number, c: number, r: number, k: number) => <rect key={k} x={-s / 2} y={-s / 2} width={s} height={s} fill={PC[c]} stroke="#1f3b39" strokeWidth={2} transform={`translate(${x} ${y}) rotate(${r})`} />;
  return (
    <AbsoluteFill style={{background: '#f4e4bf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f4e4bf" />
        <g transform={`translate(1010 900) rotate(${(360 / 18) * t})`}>{Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d="M0 0L-105 -1500H105Z" fill="#f2c879" opacity={0.7} />)}</g>
        <circle cx={1010} cy={900} r={560 + 8 * wave(t, 1)} fill="#ef8a3a" /><circle cx={1010} cy={900} r={470 + 8 * wave(t, 1, 0.1)} fill="#e8622c" />
        <path d="M0 800C260 740 520 790 760 770C1100 740 1500 800 1920 746V960H0Z" fill="#8a9a4c" /><path d="M0 850C420 800 900 860 1300 830C1600 810 1800 846 1920 830V960H0Z" fill="#5f7a3f" />
        {[[210, 812], [300, 818], [1610, 800], [1720, 808], [1790, 802]].map(([x, y], i) => <path key={i} d={`M${x} ${y}v-40M${x - 24} ${y - 26}Q${x} ${y - 110 + 3 * wave(t, 1, i * 0.2)} ${x + 24} ${y - 26}Z`} fill="#2f5d50" stroke="#2f5d50" strokeWidth={6} />)}
        <Silo x={640} s={0.86} c="#d9c48e" d="#b39a5c" l="#fbf1d4" k={0} t={t} /><Silo x={1384} s={0.86} c="#d9c48e" d="#b39a5c" l="#fbf1d4" k={0.5} t={t} />
        <Silo x={1010} c="#4f8a78" d="#2f5d50" l="#a9cdb2" k={0.25} t={t} />
        {/* lubang */}
        <path d="M972 640L1000 606L1030 622L1062 604L1080 650L1056 690L1020 680L984 698Z" fill="#1f3b39" /><path d="M984 646L1003 620L1030 634L1056 620L1066 650L1050 676L1020 668L992 682Z" fill="#f2a93b" />
        <path d="M972 640L940 610M1080 650L1118 634M1056 690L1078 726M1000 606L992 566" stroke="#1f3b39" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M0 930H1920V1080H0Z" fill="#1f3b39" />
        {HEAP.map((h, i) => bit(h.x, h.y + (i % 5 === 0 ? 2 * wave(t, 4, h.r / 90) : 0), h.s, h.c, h.r, i))}
        {G.map((g, i) => { const u = (g.p + t * g.k) % 1; return bit(1024 + g.o * 56 + g.o * 90 * u - 14 * u, 655 + 14 * Math.sin(u * 3) + 165 * u * u + (Math.abs(g.o) * 60) * u, g.s * Math.min(1, u * 9), g.c, g.r + 270 * u, i); })}
        {/* sawat */}
        <rect y={930} width={W} height={26} fill="#40695f" /><path d="M0 943H1920" stroke="#f4e4bf" strokeWidth={6} strokeDasharray="36 28" strokeDashoffset={-t * 64 * 12} />
        {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${i * 160} 992) rotate(${360 * 3 * t})`}><circle r={30} fill="#f2a93b" /><circle r={30} fill="none" stroke="#f4e4bf" strokeWidth={5} /><path d="M-24 0H24M0 -24V24" stroke="#1f3b39" strokeWidth={7} /><circle r={9} fill="#1f3b39" /></g>)}
        {Array.from({length: 60}, (_, i) => { const x = ((i * 32 + ((i * 17) % 13) + t * 1920) % 1920); return bit(x, 918 - (i % 3) * 9, 14 + (i % 4) * 2, i % 4, i * 29, i); })}
        <path d="M0 1034H1920" stroke="#40695f" strokeWidth={8} />
        {Array.from({length: 300}, (_, i) => <circle key={i} cx={(i * 911) % 1920} cy={(i * 577) % 1080} r={1 + (i % 3) * 0.8} fill={i % 2 ? '#1f3b39' : '#fff7de'} opacity={0.2} />)}
      </svg>
    </AbsoluteFill>
  );
};
