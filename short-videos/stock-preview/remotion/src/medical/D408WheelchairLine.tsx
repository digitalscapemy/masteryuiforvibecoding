import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Line art: kerusi roda dari garis berterusan yang bersambung jadi jalan, daun dan bunga. Denyut coral mengalir ikut garis. */
const NAVY = '#1f2f56', CORAL = '#f2694f';
const ROAD = 'M-60 912C160 930 330 880 470 908C560 926 610 928 700 908M700 908C880 940 1040 900 1180 912C1420 934 1600 880 1980 908';
const FRAME = 'M1100 236H1064C1030 236 1016 250 1016 290L1010 600C1010 640 990 652 950 652M1016 420C930 420 850 420 770 420C730 420 716 440 716 480V652M1010 600H600C566 600 548 620 540 650L500 812C494 838 480 850 456 850L380 848M640 600C640 690 630 760 600 806M640 720H900';
const STEM = 'M1180 912C1250 860 1270 760 1262 660C1256 590 1300 540 1330 500M1262 700C1300 690 1330 660 1340 620M1266 790C1226 780 1200 750 1196 716M1420 922C1450 850 1436 780 1450 700C1456 664 1476 640 1500 620M1444 800C1480 796 1510 770 1516 736M1640 906C1656 850 1640 800 1660 740M1652 830C1680 826 1700 806 1704 780';
const Flower: React.FC<{x: number; y: number; r: number; t: number; ph: number}> = ({x, y, r, t, ph}) => { const o = 0.72 + 0.28 * wave(t, 1, ph); return <g transform={`translate(${x} ${y}) rotate(${wave(t, 1, ph + 0.2) * 12})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a}) scale(${o} ${0.6 + o * 0.4})`} d={`M0 0C${-r * 0.7} ${-r * 0.4} ${-r * 0.6} ${-r * 1.3} 0 ${-r * 1.4}C${r * 0.6} ${-r * 1.3} ${r * 0.7} ${-r * 0.4} 0 0Z`} fill="#fbc9b4" fillOpacity={0.75} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />)}<circle r={r * 0.28} fill={CORAL} stroke={NAVY} strokeWidth={5} /></g>; };
const LV = [[1300, 676, 40], [1336, 616, -10], [1210, 742, -70], [1486, 784, 50], [1516, 732, 0], [1684, 820, 50], [1704, 776, 0], [1270, 620, -30], [1446, 740, -40]];
const SPECK = (() => { const r = mulberry32(5); return Array.from({length: 260}, () => [r() * W, r() * H, 0.8 + r() * 1.6]); })();
const Wheel: React.FC<{x: number; y: number; r: number; n: number; a: number; dbl?: boolean}> = ({x, y, r, n, a, dbl}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#fff8ec" fillOpacity={0.6} stroke={NAVY} strokeWidth={9} />{dbl && <circle r={r - 26} fill="none" stroke={CORAL} strokeWidth={6} />}<g transform={`rotate(${a})`} stroke={NAVY} strokeWidth={4} strokeLinecap="round">{Array.from({length: n}, (_, i) => { const q = (i / n) * TAU, p = q + (i % 2 ? 0.35 : -0.35); return <path key={i} d={`M${Math.cos(p) * r * 0.12} ${Math.sin(p) * r * 0.12}L${Math.cos(q) * (r - 4)} ${Math.sin(q) * (r - 4)}`} />; })}{dbl && <circle cx={r - 26} r={11} fill={CORAL} stroke="none" />}</g><circle r={r * 0.13} fill="#fff8ec" stroke={NAVY} strokeWidth={7} /></g>;
export const D408WheelchairLine: React.FC = () => {
  const t = useT(), rock = wave(t, 1) * 60, a = (rock / 192) * (180 / Math.PI), a2 = (rock / 56) * (180 / Math.PI);
  const ln = {fill: 'none', stroke: NAVY, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 35% 40%,#fffaf0,#fbeedb 70%,#f3dfc4)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      {SPECK.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#c9a987" opacity={0.35} />)}
      <path d="M210 610C160 330 420 150 700 190C960 226 1130 380 1090 610C1060 800 830 860 600 850C380 840 236 770 210 610Z" fill="#cfe4e4" opacity={0.75} transform={`rotate(${wave(t, 1) * 3} 640 520)`} />
      <path d="M1180 700C1200 560 1400 440 1560 540C1700 620 1720 820 1560 880C1400 930 1170 880 1180 700Z" fill="#fde0b8" opacity={0.7} transform={`rotate(${wave(t, 1, 0.3) * 4} 1450 700)`} />
      <path d={ROAD} {...ln} /><path d={ROAD} {...ln} stroke={CORAL} pathLength={1} strokeDasharray="0.09 0.91" strokeDashoffset={-t} />
      <path d={STEM} {...ln} strokeWidth={7} />
      {LV.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + wave(t, 2, i * 0.13) * 6}) scale(1.15)`}><path d="M0 0C-24 -16 -22 -48 0 -66C22 -48 24 -16 0 0Z" fill="#a9cfb4" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" /><path d="M0 -4V-44" stroke={NAVY} strokeWidth={3.5} /></g>)}
      <Flower x={1334} y={490} r={44} t={t} ph={0} /><Flower x={1506} y={612} r={38} t={t} ph={0.35} /><Flower x={1662} y={730} r={30} t={t} ph={0.65} />
      <g transform={`translate(${rock} 0)`}>
        <path d="M740 430H1000V560H740Z" fill="#fbc9b4" opacity={0.45} /><Wheel x={900} y={716} r={192} n={24} a={a} dbl />
        <Wheel x={560} y={852} r={56} n={8} a={a2} />
        <path d="M968 292C968 272 1030 272 1034 292L1030 560H964Z" fill="#a9cfb4" stroke={NAVY} strokeWidth={9} strokeLinejoin="round" /><path d="M612 556H980C1006 556 1006 600 980 600H612C584 600 584 556 612 556Z" fill="#f7a48b" stroke={NAVY} strokeWidth={9} /><path d={FRAME} {...ln} /><path d={FRAME} {...ln} stroke={CORAL} pathLength={1} strokeDasharray="0.12 0.88" strokeDashoffset={-t * 1} />
        <path d="M1070 236H1116" stroke={CORAL} strokeWidth={22} strokeLinecap="round" /><path d="M372 848H456" stroke={CORAL} strokeWidth={16} strokeLinecap="round" /><path d="M740 420H900" stroke={CORAL} strokeWidth={24} strokeLinecap="round" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => { const u = (t + i / 5) % 1; return <g key={i} transform={`translate(${1380 + i * 90 + wave(t, 1, i / 5) * 40} ${470 - u * 380}) scale(${0.9 * Math.sin(Math.PI * u)}) rotate(${u * 180})`}><path d="M0 14C-20 -2 -10 -20 0 -8C10 -20 20 -2 0 14Z" fill={i % 2 ? CORAL : '#a9cfb4'} /></g>; })}
    </svg></AbsoluteFill>
  );
};
