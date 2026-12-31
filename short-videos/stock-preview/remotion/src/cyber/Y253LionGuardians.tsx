import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut simetri: dua singa batu penjaga di kiri kanan gerbang berlapis; mata dan obor menyala, pepijat merah berundur. */
const D = '#3a1d5c';
const Lay: React.FC<{d: string; f: string; dx?: number; dy?: number; o?: number}> = ({d, f, dx = 6, dy = 12, o = 0.28}) => <g><path d={d} fill={D} opacity={o} transform={`translate(${dx} ${dy})`} /><path d={d} fill={f} /></g>;
const arch = (w: number, top: number) => `M${960 - w} 940V${top + w}A${w} ${w} 0 0 1 ${960 + w} ${top + w}V940Z`;
const mane = (n: number, r1: number, r2: number, ph: number) => 'M' + Array.from({length: n}, (_, i) => { const a = (i / n) * 6.2832 + ph, b = ((i + 0.5) / n) * 6.2832 + ph, c = ((i + 1) / n) * 6.2832 + ph; return `${i ? '' : `${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1).toFixed(1)}`}Q${(Math.cos(b - 0.09) * r2 * 1.04).toFixed(1)} ${(Math.sin(b - 0.09) * r2 * 1.04).toFixed(1)} ${(Math.cos(b) * r2).toFixed(1)} ${(Math.sin(b) * r2).toFixed(1)}Q${(Math.cos(b + 0.05) * r1 * 1.05).toFixed(1)} ${(Math.sin(b + 0.05) * r1 * 1.05).toFixed(1)} ${(Math.cos(c) * r1).toFixed(1)} ${(Math.sin(c) * r1).toFixed(1)}`; }).join('') + 'Z';
const M1 = mane(16, 118, 166, 0), M2 = mane(14, 98, 138, 0.2), M3 = mane(12, 80, 112, 0.05);
const Lion: React.FC<{t: number}> = ({t}) => {
  const g = 0.6 + 0.4 * wave(t, 2), br = wave(t, 1) * 3;
  return (
    <g>
      <path d="M120 300C190 280 220 200 204 130C196 96 164 100 168 130C176 180 150 230 104 246Z" fill="#8b5fb5" transform={`rotate(${5 * wave(t, 1)} 110 270)`} /><circle cx={184} cy={106} r={30} fill="#ffb59a" transform={`rotate(${5 * wave(t, 1)} 110 270)`} />
      <Lay d="M-108 320C-128 200 -104 110 -60 60H60C116 120 150 220 134 320Z" f="#a77bcf" /><Lay d="M58 320C40 250 92 206 124 236C158 268 150 306 142 320Z" f="#8b5fb5" dx={3} dy={5} />
      <Lay d="M-92 322L-84 150C-80 110 -34 110 -30 150L-26 322Z" f="#c39ae3" dx={4} dy={6} /><Lay d="M18 322L22 150C26 110 70 110 74 150L80 322Z" f="#b98cdc" dx={4} dy={6} />
      <path d="M-104 322C-104 296 -20 296 -18 322ZM10 322C12 296 92 296 94 322Z" fill="#dcbcf2" /><path d="M-80 304v18M-60 300v22M-42 304v18M34 304v18M54 300v22M72 304v18" stroke="#8b5fb5" strokeWidth={5} />
      <g transform={`translate(-10 ${-10 + br})`}><g transform={`rotate(${3 * wave(t, 1)})`}><Lay d={M1} f="#6d3f99" /></g><g transform={`rotate(${-3 * wave(t, 1)})`}><Lay d={M2} f="#e0796f" dx={3} dy={6} /></g><Lay d={M3} f="#ffa98a" dx={3} dy={5} />
        <path d="M-62 -58C-82 -92 -46 -104 -34 -74ZM62 -58C82 -92 46 -104 34 -74Z" fill="#c39ae3" /><Lay d="M0 -80C50 -80 78 -46 74 -4C70 38 42 72 0 76C-42 72 -70 38 -74 -4C-78 -46 -50 -80 0 -80Z" f="#dcbcf2" dx={3} dy={5} />
        <path d="M-58 -34L-14 -20L-20 -36C-34 -50 -50 -48 -58 -34ZM58 -34L14 -20L20 -36C34 -50 50 -48 58 -34Z" fill="#8b5fb5" /><path d="M-52 -18L-14 -10C-20 6 -44 6 -52 -18ZM52 -18L14 -10C20 6 44 6 52 -18Z" fill={D} /><circle cx={-32} cy={-10} r={8} fill="#ffe08a" opacity={g} /><circle cx={32} cy={-10} r={8} fill="#ffe08a" opacity={g} /><circle cx={-32} cy={-10} r={24} fill="#ffe08a" opacity={0.25 * g} /><circle cx={32} cy={-10} r={24} fill="#ffe08a" opacity={0.25 * g} />
        <path d="M-22 12L22 12L6 32H-6Z" fill={D} /><path d="M-48 42C-30 26 -10 30 0 40C10 30 30 26 48 42C40 62 20 66 0 56C-20 66 -40 62 -48 42Z" fill="#fff3ea" /><path d="M0 32V54" stroke={D} strokeWidth={5} /><path d="M-22 62L0 58L22 62L14 78H-14Z" fill="#c9524e" /></g>
    </g>
  );
};
const R = mulberry32(253);
const BUG = Array.from({length: 7}, (_, i) => ({x: 700 + i * 88, p: R(), s: 0.7 + R() * 0.4}));

export const Y253LionGuardians: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f8d3c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5b3a8a" /><stop offset="0.5" stopColor="#c0709f" /><stop offset="1" stopColor="#ffc9a8" /></linearGradient><pattern id="pp" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#fff" strokeWidth="0.9" opacity="0.13" /></pattern></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {[520, 430, 345].map((r, i) => <circle key={r} cx={960} cy={560} r={r + 9 * wave(t, 1, i * 0.15)} fill={['#d98aa6', '#eda59c', '#fcc3a0'][i]} opacity={0.75} />)}
        {[[260, 190, 1], [1660, 210, 1.1], [620, 110, 0.6], [1330, 120, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.25)} ${y}) scale(${s})`}><Lay d="M-150 30C-190 30 -186 -14 -146 -14C-140 -56 -84 -66 -62 -34C-34 -74 36 -66 46 -22C84 -44 128 -14 116 14C146 18 142 40 122 40H-140Z" f="#fbe3d8" /></g>)}
        <Lay d="M0 1080V700L170 600L330 690L520 560L700 690V1080ZM1920 1080V700L1750 600L1590 690L1400 560L1220 690V1080Z" f="#8a5aa6" dy={-8} /><Lay d="M0 1080V800C200 740 420 800 700 770V1080ZM1920 1080V800C1720 740 1500 800 1220 770V1080Z" f="#6d3f92" dy={-8} />
        {/* gerbang berlapis */}
        <Lay d={arch(300, 250) + 'M600 940h720v0z'} f="#f2a48f" /><path d="M620 250L960 90L1300 250L1270 300H650Z" fill={D} opacity={0.28} transform="translate(6 12)" /><path d="M620 250L960 90L1300 250L1270 300H650Z" fill="#d96a62" /><path d="M700 246L960 126L1220 246Z" fill="#ffcfae" /><circle cx={960} cy={206} r={28} fill="#d96a62" />
        <Lay d={arch(250, 300)} f="#d96a62" /><Lay d={arch(205, 345)} f="#a8457a" /><Lay d={arch(160, 390)} f="#5b2f86" />
        <path d={arch(118, 432)} fill="#ffe6a6" />
        <g transform="translate(960 690)">{[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <circle key={i} r={40 + u * 72} fill="none" stroke="#f2a93b" strokeWidth={8 * (1 - u)} opacity={(1 - u) * 0.8} />; })}<g transform={`translate(0 ${7 * wave(t, 2)})`}><Lay d="M-54 -60C-54 -84 54 -84 54 -60V60C54 84 -54 84 -54 60Z" f="#7cc4b8" dx={3} dy={6} /><path d="M-54 -20C-54 4 54 4 54 -20M-54 22C-54 46 54 46 54 22" stroke="#3f8f88" strokeWidth={8} fill="none" /><ellipse cy={-60} rx={54} ry={18} fill="#b5e8dd" /></g></g>
        <Lay d="M560 940H1360L1420 1000H500Z" f="#f2a48f" dy={-6} /><Lay d="M480 1000H1440L1520 1080H400Z" f="#ffcfae" dy={-6} />
        {/* obor */}
        {[610, 1310].map((x, i) => <g key={x}><path d={`M${x - 14} 940L${x - 9} 610H${x + 9}L${x + 14} 940Z`} fill="#5b2f86" /><path d={`M${x - 40} 600H${x + 40}L${x + 22} 640H${x - 22}Z`} fill="#f2a93b" />{[['#d94f3f', 1], ['#ff9a3d', 0.7], ['#ffe08a', 0.4]].map(([c, s], k) => <path key={k} transform={`translate(${x} 602) scale(${s} ${(s as number) * (1 + 0.09 * wave(t, 5, i * 0.4 + k * 0.2))})`} d={`M-36 0C-54 -46 -16 -70 ${-6 + 12 * wave(t, 4, i * 0.3 + k * 0.15)} -124C28 -84 54 -48 36 0Z`} fill={c as string} />)}</g>)}
        {/* alas dan singa */}
        {[1, -1].map((s) => <g key={s} transform={`translate(${s === 1 ? 330 : 1590} 0) scale(${s} 1)`}><Lay d="M-190 900H190L214 1080H-214Z" f="#7a4aa2" dy={-6} /><Lay d="M-210 860H210V910H-210Z" f="#f2a48f" /><path d="M-150 950H150M-160 1010H160" stroke="#a77bcf" strokeWidth={10} /><g transform="translate(-6 508) scale(1.1)"><Lion t={t} /></g></g>)}
        {/* pepijat merah berundur dari tangga */}
        {BUG.map((b, i) => { const u = (b.p + t) % 1, k = Math.sin(Math.PI * u), y = 1064 - 66 * k; return <g key={i} transform={`translate(${b.x + 10 * wave(t, 3, b.p)} ${y}) scale(${b.s}) rotate(${u > 0.5 ? 180 * Math.min(1, (u - 0.5) * 9) : 0})`}><path d={`M-26 -10l-16 ${-8 + 5 * wave(t, 12, b.p)}M-28 6h-18M-24 20l-16 ${9 + 5 * wave(t, 12, b.p + 0.5)}M26 -10l16 ${-8 - 5 * wave(t, 12, b.p)}M28 6h18M24 20l16 ${9 - 5 * wave(t, 12, b.p + 0.5)}`} stroke={D} strokeWidth={6} strokeLinecap="round" /><ellipse cy={8} rx={26} ry={30} fill="#c9302f" /><path d="M0 -20V38" stroke={D} strokeWidth={4} /><circle cy={-24} r={14} fill={D} /></g>; })}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
