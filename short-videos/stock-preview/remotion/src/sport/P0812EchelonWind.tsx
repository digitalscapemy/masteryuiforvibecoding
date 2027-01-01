import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, mod, rnd, S} from './kit1720';

/** Risograf dua warna: barisan serong basikal melawan angin gurun. */
const TC = '#e2583e', BL = '#1f4e8c', PA = '#f6ead3';
const SAND = rnd(6, 150, (r) => ({x: r(), y: 560 + r() * 500, l: 40 + r() * 260, k: 2 + Math.floor(r() * 4), w: 2 + r() * 5, b: r()}));
export const P0812EchelonWind: React.FC = () => {
  const t = useT();
  return <S bg={PA}>
    <defs><pattern id="d" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={3.4} fill={TC} /></pattern><pattern id="b" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx={6} cy={6} r={2.6} fill={BL} /></pattern><pattern id="d2" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={5.6} fill={TC} /></pattern><G id="m" s={[[0, '#fff'], [1, '#000']]} /><mask id="k"><rect width={1920} height={640} fill="url(#m)" /></mask></defs>
    <rect width={1920} height={640} fill="url(#b)" mask="url(#k)" opacity={0.55} />
    <circle cx={400} cy={270} r={150} fill={TC} /><circle cx={412} cy={262} r={150} fill="none" stroke={BL} strokeWidth={4} />
    {[[0, 0.35], [1, 0.6]].map(([j, o]) => <g key={j} transform={`translate(${-mod(t * (1 + j)) * 1920} 0)`}>{arr(2, (i) => <g key={i} transform={`translate(${i * 1920} ${j * 70})`}><path d="M0 560C180 440 330 420 520 520C700 470 840 380 1010 430C1180 480 1290 540 1460 470C1640 400 1780 470 1920 560V700H0Z" fill={j ? 'url(#d2)' : 'url(#d)'} /><path d="M330 444C420 500 460 540 430 620M1010 430C1060 500 1080 560 1030 640M1560 436C1600 500 1620 560 1590 620" stroke={BL} strokeWidth={5} fill="none" opacity={o + 0.2} /></g>)}</g>)}
    <path d="M0 640H1920V1080H0Z" fill={TC} /><path d="M0 700L1920 660V1030L0 1080Z" fill={BL} /><path d="M0 700L1920 660V676L0 720ZM0 1062L1920 1014V1030L0 1080Z" fill={PA} /><path d="M0 700L1920 660V1030L0 1080Z" fill="url(#d)" opacity={0.28} />
    {arr(7, (i) => { const x = mod(i * 330 - t * 330 * 7 * 3, 2310) - 200; return <path key={i} d={`M${x} ${886 - x * 0.022}l150 -4v12l-150 4z`} fill={PA} />; })}
    {/* tiang panji melentur */}
    {arr(4, (i) => { const x = mod(i * 620 - t * 2480, 2480) - 240; return <g key={i} transform={`translate(${x} 690)`}><path d={`M0 0Q-6 -160 -40 -300`} stroke={BL} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M-38 -298C-90 ${-316 + 14 * wave(t, 9, i * 0.2)} -130 ${-280 + 14 * wave(t, 9, i * 0.2 + 0.3)} -210 ${-300 + 20 * wave(t, 9, i * 0.2 + 0.5)}L-180 -220C-120 ${-214 + 12 * wave(t, 9, i * 0.2 + 0.3)} -80 -236 -20 -214Z`} fill={TC} /></g>; })}
    {/* echelon */}
    {arr(7, (i) => { const k = (i + 0.0) / 6, x = 420 + i * 200 + 22 * wave(t, 1, i * 0.11), y = 770 + i * 40 + 6 * wave(t, 2, i * 0.17), s = 0.74 + k * 0.42, c = i % 2 ? PA : TC; return <g key={i}><path d={`M${x - 200 * s} ${y + 2}h${330 * s}l-90 26h${-330 * s}z`} fill="#0d2547" opacity={0.75} /><Bike x={x + 5} y={y + 4} s={s} a={t * 360 * 18} k={t * 360 * 7 + i * 47} rot={-1.5} n={8} c={{f: BL, tire: '#0d2547', rim: '#0d2547', sp: BL, seat: '#0d2547', bar: '#0d2547', metal: '#0d2547'}} /><Bike x={x} y={y} s={s} a={t * 360 * 18} k={t * 360 * 7 + i * 47} rot={-1.5} n={8} c={{f: c, tire: '#0d2547', rim: PA, sp: PA, seat: c === PA ? TC : PA, bar: PA, metal: PA}} /></g>; })}
    {/* pasir bertiup */}
    {SAND.map((s, i) => { const x = 2300 - mod(s.x + t * s.k) * 2700; return <path key={i} d={`M${x} ${s.y}q${s.l / 2} ${-12 - 8 * s.b} ${s.l} ${-2}`} stroke={s.b > 0.5 ? PA : TC} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={0.75} />; })}
    {rnd(2, 260, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 1080} r={r() * 2.2} fill={i % 2 ? PA : BL} opacity={0.4} />)}
  </S>;
};
