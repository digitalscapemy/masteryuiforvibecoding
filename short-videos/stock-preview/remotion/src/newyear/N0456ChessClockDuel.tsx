import React from 'react';
import {TAU, useT, wave} from '../lib';
import {ez, fr, LG, RG, Svg} from './N0401Kit';

/** Jam catur kayu dua muka: pelocok bergilir turun setiap 1.25 s; jarum sesaat hanya bergerak pada muka yang aktif. */
export const N0456ChessClockDuel: React.FC = () => {
  const t = useT(), q = t * 8, n = Math.floor(q), f = q - n, left = n % 2 === 0, sw = ez(f, 0, 0.12), lp = left ? sw : 1 - sw;
  const run = (side: number) => { const full = Math.floor((n + (side ? 0 : 1)) / 2), act = (n % 2 === side) ? ez(f, 0, 0.05) * 0 + f : 0; return (full + (side === 0 ? (n % 2 === 0 ? act - 1 : 0) : act)) * 90; };
  const face = (x: number, side: number) => { const a = run(side), act = n % 2 === side; return <g transform={`translate(${x} 620)`}><circle r={232} fill="#2b170b" cx={6} cy={10} opacity={0.6} /><circle r={228} fill="url(#br)" /><circle r={204} fill="url(#fc)" />{Array.from({length: 60}, (_, i) => <path key={i} d={`M0 -190V${i % 5 ? -178 : -158}`} stroke="#2b2118" strokeWidth={i % 5 ? 3 : 8} transform={`rotate(${i * 6})`} />)}{Array.from({length: 12}, (_, i) => <circle key={i} cy={-138} r={i % 3 ? 5 : 10} fill={i ? '#2b2118' : '#c8362a'} transform={`rotate(${i * 30})`} />)}
    <g transform={`rotate(${side ? -52 : -74})`}><path d="M-9 20L-5 -96L0 -112L5 -96L9 20Z" fill="#2b2118" /></g><g transform={`rotate(${(side ? 300 : 312) + a / 60})`}><path d="M-7 26L-3 -146L0 -160L3 -146L7 26Z" fill="#2b2118" /></g><g transform={`rotate(${a})`}><path d="M-3 46L-1.5 -176H1.5L3 46Z" fill="#c8362a" /><circle cy={36} r={10} fill="#c8362a" /></g><circle r={13} fill="url(#br)" />
    <g transform="translate(0 84)"><circle r={28} fill="#d9c9a4" /><g transform={`rotate(${act ? a * 6 : 0})`}>{[0, 90].map((z) => <path key={z} d="M-22 0H22" stroke="#c8362a" strokeWidth={9} transform={`rotate(${z})`} />)}</g></g><path d="M-150 -80A170 170 0 0 1 -30 -166" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.75} /></g>; };
  const btn = (x: number, d: number) => <g transform={`translate(${x} ${270 + d * 46})`}><rect x={-16} y={0} width={32} height={110} fill="url(#br)" /><ellipse cy={6} rx={66} ry={17} fill="#8a5a14" /><path d="M-66 -24V6A66 17 0 0 0 66 6V-24Z" fill="url(#br)" /><ellipse cy={-24} rx={66} ry={17} fill="#fff0b8" /></g>;
  const CH = (x: number, y: number, s: number, c: string[]) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={6} rx={74} ry={16} fill="#1a0d05" opacity={0.5} /><path d="M-62 0Q-60 -30 -40 -36Q-24 -80 -22 -130H22Q24 -80 40 -36Q60 -30 62 0Q0 20 -62 0Z" fill={c[0]} /><path d="M10 -130H22Q24 -80 40 -36Q60 -30 62 0Q40 10 20 10Q22 -60 10 -130Z" fill={c[1]} /><ellipse cy={-134} rx={38} ry={10} fill={c[1]} /><circle cy={-172} r={36} fill={c[0]} /><path d="M8 -206A36 36 0 0 1 14 -138Q24 -172 8 -206Z" fill={c[1]} /></g>;
  return (
    <Svg bg="#2a1a10">
      <defs><RG i="bg" s={['#a87a52', '#5b3a22@0.5', '#22130a']} c={[0.5, 0.4, 0.8]} /><LG i="wd" s={['#8a4c22', '#5b2c10@0.5', '#3b1a08']} /><LG i="wt" s={['#c9814a', '#8a4c22']} /><LG i="br" s={['#fff0b8', '#d9a440@0.45', '#7a4e10']} /><RG i="fc" s={['#fffdf4', '#f4e9cc@0.75', '#d6c190']} /><LG i="tb" s={['#6b3c1a', '#2b1608']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" /><g opacity={0.35}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={80 + i * 400} y={-20} width={220} height={800} fill="#22130a" opacity={0.35} />)}</g>
      <rect y={880} width={1920} height={200} fill="url(#tb)" /><path d="M0 883H1920" stroke="#c98a52" strokeWidth={5} opacity={0.6} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 140 - 120} 1080L${i * 120} 884h60L${i * 140 - 50} 1080Z`} fill={i % 2 ? '#e3c59a' : '#3b1a08'} opacity={0.35} />)}
      <ellipse cx={960} cy={920} rx={700} ry={34} fill="#120904" opacity={0.7} />{btn(660, lp)}{btn(1260, 1 - lp)}
      <g transform={`rotate(${1.1 * (lp - 0.5)} 960 900)`}><path d="M300 900L350 400Q356 360 400 360H1520Q1564 360 1570 400L1620 900Q1620 920 1596 920H324Q300 920 300 900Z" fill="url(#wd)" /><path d="M350 400Q356 360 400 360H1520Q1564 360 1570 400L1572 420H348Z" fill="url(#wt)" />{[470, 560, 700, 800, 870].map((y, i) => <path key={y} d={`M330 ${y}Q960 ${y + (i % 2 ? 26 : -20)} 1590 ${y + 6}`} stroke="#2b1206" strokeWidth={4} fill="none" opacity={0.4} />)}{face(660, 0)}{face(1260, 1)}<g transform={`translate(960 430) rotate(${(lp - 0.5) * 26})`}><path d="M-9 0V60" stroke="url(#br)" strokeWidth={18} /><circle r={22} fill="url(#br)" /></g></g>
      {CH(160, 1000, 1.25, ['#f0dcb4', '#c9a870'])}{CH(1770, 1010, 1.35, ['#4a2812', '#221106'])}{0 * TAU * wave(t, 1)}
    </Svg>
  );
};
