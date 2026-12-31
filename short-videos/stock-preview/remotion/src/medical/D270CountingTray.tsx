import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gouache rata: dulang kira tablet dari atas. Spatula turun, menolak lima tablet sekali gus ke longkang di kiri, dan tablet baru bergolek masuk. */
const r = mulberry32(270);
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const COLS = 7, GX = 104, GY = 92;
const JIT = Array.from({length: 60}, () => [(r() - 0.5) * 12, (r() - 0.5) * 12, r() * 180]);
const PILE = Array.from({length: 34}, () => ({x: r(), y: r(), a: r() * 180}));
const BR = Array.from({length: 70}, () => ({x: r() * W, y: r() * H, l: 80 + r() * 260, a: -14 + r() * 10, w: 8 + r() * 20, o: 0.03 + r() * 0.06, d: r() > 0.5}));
const Tab: React.FC<{x: number; y: number; a: number; o?: number}> = ({x, y, a, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}><circle cx={7} cy={10} r={35} fill="#33402a" opacity={0.28} transform={`rotate(${-a})`} /><circle r={35} fill="#e9c1a4" /><circle r={33} cx={-1} cy={-2} fill="#fbe6d3" transform={`rotate(${-a})`} /><circle r={25} fill="none" stroke="#efcdb1" strokeWidth={4} /><path d="M-19 0H19" stroke="#dba98a" strokeWidth={6} strokeLinecap="round" /></g>;
export const D270CountingTray: React.FC = () => {
  const t = useT(), cyc = t * 5, k = Math.floor(cyc + 1e-9), f = cyc - k;
  const push = sm(0.18, 0.6, f), lift = sm(0.6, 0.7, f) * (1 - sm(0.88, 0.99, f)), back = sm(0.7, 0.92, f), shift = sm(0.66, 0.98, f);
  const X0 = 740, Y0 = 440, gutX = 470;
  const sx = X0 + 30 - (push - back) * (X0 - gutX - 26) ;
  return (
    <AbsoluteFill style={{background: '#8a9a4f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="gu"><rect x={352} y={380} width={176} height={500} rx={70} /></clipPath></defs>
        <rect width={W} height={H} fill="#93a35a" />{BR.map((b, i) => <rect key={i} x={0} y={0} width={b.l} height={b.w} rx={b.w / 2} fill={b.d ? '#5f7034' : '#c2cf86'} opacity={b.o * 1.6} transform={`translate(${b.x - 100} ${b.y}) rotate(${b.a})`} />)}
        {/* dulang */}
        <path d="M300 340H1560Q1610 340 1610 390V880Q1610 930 1560 930H300Q250 930 250 880V390Q250 340 300 340Z" fill="#33402a" opacity={0.35} transform="translate(26 34)" />
        <path d="M300 330H1560Q1614 330 1614 384V880Q1614 934 1560 934H300Q246 934 246 880V384Q246 330 300 330Z" fill="#2f6f74" /><path d="M310 350H1550Q1592 350 1592 392V872Q1592 914 1550 914H310Q268 914 268 872V392Q268 350 310 350Z" fill="#4f9a9b" /><path d="M560 372H1544Q1570 372 1570 398V866Q1570 892 1544 892H560Z" fill="#6bb3b0" />
        <rect x={352} y={380} width={176} height={500} rx={70} fill="#265b61" /><path d="M362 460C362 410 390 392 440 392" stroke="#1b464c" strokeWidth={12} fill="none" strokeLinecap="round" />
        {/* tablet dalam longkang */}
        <g clipPath="url(#gu)">{PILE.map((p, i) => <Tab key={i} x={388 + p.x * 104} y={430 + p.y * 400} a={p.a + wave(t, 5, p.x) * 2} />)}</g>
        {/* garisan kira */}
        {[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M600 ${Y0 + j * GY + 46}H1550`} stroke="#8fcac5" strokeWidth={3} opacity={0.5} strokeDasharray="14 12" />)}
        {/* tablet: lajur 0 ditolak */}
        {Array.from({length: COLS + 1}, (_, c) => Array.from({length: 5}, (_, j) => {
          const id = ((c + k) % 5) * 5 + j + 10, [jx, jy, ja] = JIT[id], roll = c === 0 ? push : shift, x = c === 0 ? X0 - push * (X0 - gutX + 30) + jx : X0 + (c - shift) * GX + jx, y = Y0 + j * GY + jy * 0.8 + (c === 0 ? Math.sin(push * 9 + j) * 22 * push * (1 - push) : 0);
          const o = c === 0 ? 1 - sm(0.92, 1, push) : c === COLS ? sm(0.1, 0.6, shift) : 1;
          return o > 0.01 ? <Tab key={`${c}${j}`} x={x} y={y} a={ja - roll * 180} o={o} /> : null;
        }))}
        {/* spatula */}
        <g transform={`translate(${sx + 22} ${Y0 + 2 * GY})`}>
          <path d={`M-16 -262Q-16 -276 -2 -276H16Q30 -276 30 -262V262Q30 276 16 276H-2Q-16 276 -16 262Z`} fill="#33402a" opacity={0.3} transform={`translate(${12 + lift * 34} ${16 + lift * 44})`} /><path d="M20 -40L560 -250Q604 -262 616 -226Q622 -194 588 -178L40 40Z" fill="#33402a" opacity={0.28} transform={`translate(${12 + lift * 34} ${18 + lift * 44})`} />
          <g transform={`translate(${-lift * 6} ${-lift * 26}) scale(${1 + lift * 0.05})`}><path d="M20 -40L560 -250Q604 -262 616 -226Q622 -194 588 -178L40 40Z" fill="#d95f3b" /><path d="M40 -28L560 -230" stroke="#f2926c" strokeWidth={13} strokeLinecap="round" /><circle cx={574} cy={-216} r={13} fill="#a8432a" /><path d="M-18 -262Q-18 -278 -2 -278H16Q32 -278 32 -262V262Q32 278 16 278H-2Q-18 278 -18 262Z" fill="#f2b84b" /><path d="M-10 -256V256" stroke="#ffdf95" strokeWidth={9} strokeLinecap="round" /></g>
        </g>
        {/* botol sumber di kanan atas */}
        <g transform="translate(1690 200) rotate(24)"><circle cx={20} cy={28} r={128} fill="#33402a" opacity={0.3} /><circle r={126} fill="#d97a2b" /><circle r={106} fill="#7d3d10" />{[[-40, -30, 10], [36, -40, 60], [-6, 34, 120], [50, 30, 20], [-58, 38, 80]].map(([x, y, a], i) => <Tab key={i} x={x} y={y} a={a + wave(t, 5, i * 0.2) * 6} />)}<path d="M-86 -60A106 106 0 0 1 -10 -106" stroke="#ffb469" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
        <path d="M290 372H520" stroke="#8fd0cc" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
