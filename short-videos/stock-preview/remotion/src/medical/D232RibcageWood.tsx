import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Linocut: sangkar rusuk mengembang seperti bernafas, cahaya merah memancar dari dalam, garis ukiran berpusar. */
const INK = '#16130f', PAP = '#f4e9d2', RED = '#d43a2a';
const r = mulberry32(12);
const CUT = Array.from({length: 210}, () => {const a = r() * TAU, d = 560 + r() * 700; return {a, d, l: 30 + r() * 90, w: 3 + r() * 6};});
const SPK = Array.from({length: 26}, () => ({a: r() * TAU, p: r(), s: 6 + r() * 12}));
const RIB = [[116, 60, 40], [170, 84, 64], [214, 104, 88], [244, 118, 112], [262, 128, 132], [270, 134, 150], [266, 136, 168], [250, 134, 190], [222, 112, 200], [180, 70, 180]];

export const D232RibcageWood: React.FC = () => {
  const t = useT(), b = 0.5 + 0.5 * Math.cos(TAU * 3 * t);
  const rib = (i: number, s: number, front: boolean) => {
    const [w0, , dr] = RIB[i], y = -300 + i * 62, w = w0 * (1 + b * 0.1) + b * 8, lift = -b * 16 * (i / 9);
    if (!front) return `M${s * 18} ${y - 20}C${s * w * 0.6} ${y - 74 + lift} ${s * w * 1.06} ${y - 30 + lift} ${s * w} ${y + dr * 0.35 + lift}`;
    const ex = i < 7 ? 26 : 26 + (i - 6) * 34, ey = i < 7 ? y + 46 + (i > 4 ? -(i - 4) * 12 : 0) : 190 + (i - 7) * 44;
    return `M${s * w} ${y + dr * 0.35 + lift}C${s * w * 0.98} ${y + dr * 1.05 + lift} ${s * w * 0.45} ${ey + 62 + lift} ${s * ex} ${ey + lift}`;
  };
  return (
    <AbsoluteFill style={{background: INK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="gr" width="240" height="17" patternUnits="userSpaceOnUse"><path d="M0 5Q60 2 120 5T240 5M0 13Q80 16 150 12T240 13" stroke={INK} strokeWidth={1.8} fill="none" opacity={0.28} /></pattern></defs>
        <rect width={W} height={H} fill={INK} />
        <g transform="translate(960 540)">
          {CUT.map((c, i) => {const a = c.a + 0.05 * Math.sin(TAU * (t + c.d / 900)), d = c.d + b * 26, x = Math.cos(a) * d * 1.05, y = Math.sin(a) * d * 0.72; return <path key={i} d={`M0 ${-c.w / 2}L${c.l * (0.8 + 0.35 * b)} 0L0 ${c.w / 2}Z`} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`} fill={PAP} opacity={0.92} />;})}
          <circle r={468 + b * 14} fill={PAP} />
          <g transform={`rotate(${t * 15})`}>{Array.from({length: 48}, (_, i) => <path key={i} d={`M${380 - b * 30} -9L${458 + b * 12} 0L${380 - b * 30} 9Z`} transform={`rotate(${i * 7.5})`} fill={i % 2 ? RED : INK} />)}</g>
          <circle r={362 + b * 6} fill={INK} />
        </g>
        <g transform="translate(960 560) scale(1.04)">
          {/* rusuk belakang */}
          {RIB.map((_, i) => [-1, 1].map((s) => <g key={`${i}${s}`} fill="none" strokeLinecap="round"><path d={rib(i, s, false)} stroke="#6f6453" strokeWidth={17} /><path d={rib(i, s, false)} stroke={INK} strokeWidth={4} strokeDasharray="3 13" /></g>))}
          {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(0 ${-340 + i * 54})`}><rect x={-30} y={-20} width={60} height={41} rx={11} fill={PAP} stroke={INK} strokeWidth={6} /><path d="M-18 -6H18M-14 5H14" stroke={INK} strokeWidth={4} /></g>)}
          {/* nyala cahaya */}
          <g transform={`translate(0 -30) scale(${0.86 + b * 0.3})`}>
            {Array.from({length: 18}, (_, i) => <path key={i} d={`M${70} -8L${150 + (i % 2) * 40 + 14 * wave(t, 4, i / 6)} 0L70 8Z`} transform={`rotate(${i * 20 + t * 40})`} fill={RED} />)}
            <circle r={82} fill={RED} /><circle r={82} fill="none" stroke={PAP} strokeWidth={6} strokeDasharray="20 12" /><circle r={44} fill={PAP} /><circle r={22} fill={RED} />
          </g>
          {SPK.map((s, i) => {const u = (t * 3 + s.p) % 1; return <path key={i} d="M0 -1L0.3 -0.3L1 0L0.3 0.3L0 1L-0.3 0.3L-1 0L-0.3 -0.3Z" transform={`translate(${Math.cos(s.a) * u * 330} ${-30 + Math.sin(s.a) * u * 330}) scale(${s.s * Math.sin(u * Math.PI)})`} fill={PAP} />;})}
          {/* sternum */}
          <path d="M-40 -292C-20 -312 20 -312 40 -292L32 -210L26 80C22 118 10 150 0 176C-10 150 -22 118 -26 80L-32 -210Z" fill={PAP} stroke={INK} strokeWidth={8} strokeLinejoin="round" transform={`translate(0 ${-b * 8}) scale(${1 + b * 0.05} 1)`} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-20 + (i % 2) * 6} ${-270 + i * 34 - b * 8}h${26}`} stroke={INK} strokeWidth={4} />)}
          {/* rusuk hadapan */}
          {RIB.map((_, i) => [-1, 1].map((s) => <g key={`f${i}${s}`} fill="none" strokeLinecap="round"><path d={rib(i, s, true)} stroke={INK} strokeWidth={37} /><path d={rib(i, s, true)} stroke={PAP} strokeWidth={25} /><path d={rib(i, s, true)} stroke={INK} strokeWidth={9} strokeDasharray="3 11" transform="translate(0 7)" /></g>))}
          {/* tulang selangka */}
          {[-1, 1].map((s) => <g key={s} fill="none" strokeLinecap="round"><path d={`M${s * 40} -306C${s * 110} -330 ${s * 160} -${290 + b * 10} ${s * 250} -${330 + b * 12}`} stroke={INK} strokeWidth={39} /><path d={`M${s * 40} -306C${s * 110} -330 ${s * 160} -${290 + b * 10} ${s * 250} -${330 + b * 12}`} stroke={PAP} strokeWidth={26} /></g>)}
        </g>
        <rect width={W} height={H} fill="url(#gr)" opacity={0.6} />
        <path d="M0 0H1920V1080H0ZM36 40L34 1046L1886 1042L1882 34Z" fillRule="evenodd" fill={PAP} />
      </svg>
    </AbsoluteFill>
  );
};
