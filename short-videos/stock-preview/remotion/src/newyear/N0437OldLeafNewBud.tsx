import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {cl, ez, fr, lerp, LG, RG, Svg} from './N0401Kit';

/** Sumi-e: dahan dakwat; 3 daun tua tertanggal satu demi satu melayang, pucuk hijau membuka di tempat sama; akhir kitar pucuk menua. */
const BR = (() => { const r = mulberry32(41); return Array.from({length: 26}, () => [(r() - 0.5) * 30, r(), 2 + r() * 7]); })();
const ND = [[1040, 372, 110, 0], [820, 330, 128, 0.1], [1290, 444, 120, 0.2]];
export const N0437OldLeafNewBud: React.FC = () => {
  const t = fr(useT() + 0.62);
  const leaf = (c1: string, c2: string, s: number, o = 1, ser = false) => <g transform={`scale(${s})`} opacity={o}><path d={ser ? 'M0 0C-50 50 -60 130 -18 196C-4 220 4 236 6 252C16 230 30 214 40 190C72 120 50 48 0 0Z' : 'M0 0C-46 44 -52 120 0 210C52 120 46 44 0 0Z'} fill={c1} /><path d={ser ? 'M0 0C-20 60 -20 140 4 246C-60 190 -60 60 0 0Z' : 'M0 0C-14 60 -12 130 0 206C-50 130 -46 44 0 0Z'} fill={c2} opacity={0.6} /><path d="M0 0C4 70 -2 140 4 206M2 60L-26 92M2 70L28 100M0 110L-26 142M2 118L26 148" stroke="#1d1b18" strokeWidth={3} fill="none" opacity={0.65} /></g>;
  const bough = 'M-40 190C160 250 320 190 520 250C700 300 860 300 1010 350C1160 400 1300 410 1460 500C1560 560 1640 580 1760 560';
  return (
    <Svg bg="#f4f0e4">
      <defs><RG i="pp" s={['#fbf8ee', '#f4f0e4@0.6', '#e2dac4']} c={[0.4, 0.45, 0.8]} /><RG i="mn" s={['#d9d2bd/0', '#cfc7ae/0.5@0.9', '#cfc7ae/0']} /><LG i="w" s={['#1d1b18/0.16', '#1d1b18/0']} /><filter id="in" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves={2} seed={4} /><feDisplacementMap in="SourceGraphic" scale={16} /></filter></defs>
      <rect width={1920} height={1080} fill="url(#pp)" /><circle cx={420} cy={600} r={260} fill="url(#mn)" /><path d="M0 980Q300 820 560 930T1100 900T1500 960T1920 880V1080H0Z" fill="url(#w)" /><path d="M-40 1010Q560 1040 900 960T1300 990T1960 950V1090H-40Z" fill="url(#w)" opacity={0.7} />
      <g fill="none" stroke="#1d1b18" strokeLinecap="round" filter="url(#in)"><path d={bough} strokeWidth={44} opacity={0.92} /><path d={bough} strokeWidth={14} stroke="#6d685d" opacity={0.6} transform="translate(0 -12)" /><path d="M520 250C600 170 700 150 830 70M1010 350C1120 290 1180 200 1330 150M1460 500C1560 440 1660 430 1800 330" strokeWidth={17} opacity={0.85} /><path d="M830 70L900 30M1330 150L1420 90M700 158L640 90M1180 224L1160 120M1660 424L1720 480" strokeWidth={8} opacity={0.8} /></g>
      {[[840, 74], [1326, 152], [640, 92], [1160, 122], [1420, 92], [1800, 332], [1720, 478]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 1, i * 0.2)})`}><path d="M0 8C-16 -4 -12 -30 0 -42C12 -30 16 -4 0 8Z" fill="#7fae5a" opacity={0.85} /><path d="M-9 4Q0 -12 9 4" stroke="#1d1b18" strokeWidth={5} fill="none" /></g>)}
      {ND.map(([x, y, a, d], i) => { const f = cl((t - 0.08 - d) / 0.42), bd = ez(t, 0.24 + d, 0.52 + d), ag = ez(t, 0.86, 1), sway = 7 * wave(t, 2, i * 0.3), fx = x - 330 * f + 130 * Math.sin(f * TAU * 1.5), fy = y + 820 * f, old = t < 0.08 + d || f === 0; return <g key={i}>
        <path d={`M${x} ${y - 14}q4 18 0 34`} stroke="#1d1b18" strokeWidth={9} strokeLinecap="round" />
        {f < 1 && (old ? <g transform={`translate(${x} ${y + 14}) rotate(${a - 110 + sway})`}>{leaf('#a8622a', '#5b3314', 0.92, 1, true)}</g> : <g transform={`translate(${fx} ${fy + 14}) rotate(${a - 110 + 200 * f + 60 * Math.sin(f * TAU * 1.5)}) scale(${0.35 + 0.65 * Math.abs(Math.cos(f * TAU * 1.25))} 1)`}>{leaf('#a8622a', '#5b3314', 0.92, 1 - ez(f, 0.82, 1), true)}</g>)}
        {bd > 0 && <g transform={`translate(${x} ${y + 12}) rotate(${sway * 0.7})`}>{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * (6 + 32 * bd)})`}>{leaf(ag > 0 ? '#8fa84a' : '#8cc152', '#4f8a3a', lerp(0.15, 0.78, bd) * (1 - ag), 1)}</g>)}{leaf('#b5dc78', '#6fae4a', lerp(0.1, 0.5, ez(bd, 0.3, 1)) * (1 - ag))}{ag > 0 && <g transform={`rotate(${a - 110})`}>{leaf('#a8622a', '#5b3314', 0.92 * ag, ag, true)}</g>}</g>}</g>; })}
      {BR.map(([dx, p, s], i) => { const u = fr(p + t); return <circle key={i} cx={300 + 1400 * fr(p * 7.3) + dx + 40 * Math.sin(TAU * u)} cy={1100 - 1000 * u} r={s * 0.5} fill="#1d1b18" opacity={0.1 * Math.sin(Math.PI * u)} />; })}
      <g transform="translate(150 900)"><rect x={-40} y={-40} width={80} height={80} rx={10} fill="#b8321f" opacity={0.9} /><path d="M-18 14C-18 -14 0 -22 18 -22C18 4 6 18 -18 14ZM-22 22L2 -4" stroke="#f4f0e4" strokeWidth={5} fill="none" /></g>
    </Svg>
  );
};
