import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const HIT = [[0.14, 660, 838], [0.39, 860, 838], [0.64, 560, 838], [0.89, 760, 838]];
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
/** Sesumpah mengintip di dahan: lidah menyambar kekunci satu demi satu, warna badan mengalir bertukar, mata berpusing. */
export const Y062ChameleonLogger: React.FC = () => {
  const t = useT(), M = [1080, 470];
  const tk = HIT.map(([c, x, y]) => ({k: pulse(t, c, 0.022), x, y})), top = tk.reduce((a, b) => (b.k > a.k ? b : a)), tl = top.k > 0.02 ? top.k : 0, ex = M[0] + (top.x - M[0]) * tl, ey = M[1] + (top.y - M[1]) * tl;
  const hue = (o: number) => { const q = (((t + o) % 1) + 1) % 1 * 3, i = Math.floor(q), f = q - i, C = [[92, 200, 90], [255, 122, 150], [255, 190, 60]]; return mix(C[i % 3], C[(i + 1) % 3], f * f * (3 - 2 * f)); };
  const Leaf: React.FC<{x: number; y: number; a: number; s: number; c: string; d: string}> = ({x, y, a, s, c, d}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0C60 -90 200 -110 330 0C200 110 60 90 0 0Z" fill={c} /><path d="M0 0C60 90 200 110 330 0Z" fill={d} /><path d="M6 0H316" stroke="#e9f6c4" strokeWidth={5} opacity={0.5} />{[60, 110, 160, 210].map((q) => <path key={q} d={`M${q} 0l44 -46M${q} 0l44 46`} stroke="#e9f6c4" strokeWidth={3} opacity={0.35} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#ffe3b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0c9" /><stop offset="0.5" stopColor="#ffcf9a" /><stop offset="1" stopColor="#f59f8a" /></linearGradient><linearGradient id="bd" gradientUnits="userSpaceOnUse" x1="1050" y1="0" x2="1700" y2="0">{[0, 0.2, 0.4, 0.6, 0.8, 1].map((o) => <stop key={o} offset={o} stopColor={hue(-o * 0.8)} />)}</linearGradient><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8703f" /><stop offset="1" stopColor="#5e3820" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 34}, (_, i) => <path key={i} d={`M${(i * 223) % 1900} ${40 + ((i * 131) % 760)}q90 ${(i % 5) * 10 - 20} ${180 + (i % 4) * 50} 4`} stroke={i % 2 ? '#fff6dc' : '#f2a27a'} strokeWidth={22 + (i % 3) * 14} opacity={0.2} fill="none" strokeLinecap="round" />)}
        {[[1500, -30, 100, 1.3, 0], [1750, -40, 120, 1.5, 0.3], [1960, 240, 170, 1.5, 0.6], [120, -40, 60, 1.2, 0.4], [-60, 180, 12, 1.1, 0.8], [1990, 640, 200, 1.3, 0.2]].map(([x, y, a, s, p], i) => <Leaf key={i} x={x} y={y} a={a + wave(t, 1, p) * 4} s={s} c={i % 2 ? '#2f9a6a' : '#1f7f63'} d={i % 2 ? '#1f7a58' : '#15604f'} />)}
        {/* dahan */}
        <path d="M1960 560C1700 660 1420 640 1180 648C1080 652 1010 640 950 606C1000 690 1090 706 1200 702C1440 698 1720 730 1960 660Z" fill="url(#br)" /><path d="M1900 590C1700 672 1420 654 1190 660" stroke="#d9a06a" strokeWidth={9} fill="none" opacity={0.7} strokeLinecap="round" />
        {/* papan kekunci */}
        <path d="M250 860H1130L1230 1060H150Z" fill="#7a3a52" opacity={0.3} transform="translate(14 20)" /><path d="M250 850H1130L1230 1040Q1234 1060 1210 1060H170Q146 1060 150 1040Z" fill="#fff6e6" /><path d="M150 1040L1230 1040V1058H150Z" fill="#d9a7a0" />
        {[0, 1, 2, 3].map((j) => Array.from({length: 11}, (_, i) => { const y = 868 + j * 42, l = 262 - j * 24, w = (868 + j * 48) / 11.15, x = l + i * w, hit = tk.reduce((a, b) => (Math.abs(b.x - (x + w / 2)) < w / 2 && j === 0 ? Math.max(a, b.k) : a), 0); return <g key={`${i}${j}`}><rect x={x + 4} y={y + 8} width={w - 9} height={30} rx={9} fill="#c98f98" /><rect x={x + 4} y={y + 7 * hit} width={w - 9} height={30} rx={9} fill={hit > 0.3 ? '#ff5a7a' : (i + j) % 6 === 0 ? '#8fd6bd' : '#fff'} /></g>; }))}
        {HIT.map(([c, x, y], i) => { const k = (t - c) / 0.09; return k > 0 && k < 1 && <ellipse key={i} cx={x} cy={y + 40} rx={30 + 90 * k} ry={12 + 30 * k} fill="none" stroke="#ff5a7a" strokeWidth={8 * (1 - k)} />; })}
        {/* lidah */}
        {tl > 0.02 && <><path d={`M${M[0]} ${M[1]}Q${(M[0] + ex) / 2 - 40} ${(M[1] + ey) / 2 - 70 * tl} ${ex} ${ey}`} stroke="#c22a4e" strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M${M[0]} ${M[1]}Q${(M[0] + ex) / 2 - 40} ${(M[1] + ey) / 2 - 70 * tl} ${ex} ${ey}`} stroke="#ff7a96" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={ex} cy={ey} r={30} fill="#ff7a96" stroke="#c22a4e" strokeWidth={7} /></>}
        {/* badan */}
        <g transform={`translate(0 ${wave(t, 2) * 4})`} strokeLinejoin="round">
          <path d={'M' + Array.from({length: 60}, (_, i) => { const u = i / 59, a = -0.5 + u * TAU * 1.6, q = 150 * (1 - u * 0.86) + wave(t, 1) * 4 * u; return `${(1690 + Math.sin(a) * q * 0.9).toFixed(1)} ${(700 - Math.cos(a) * q + 40).toFixed(1)}`; }).join('L')} stroke="#1c3a30" strokeWidth={54} fill="none" strokeLinecap="round" /><path d={'M' + Array.from({length: 60}, (_, i) => { const u = i / 59, a = -0.5 + u * TAU * 1.6, q = 150 * (1 - u * 0.86) + wave(t, 1) * 4 * u; return `${(1690 + Math.sin(a) * q * 0.9).toFixed(1)} ${(700 - Math.cos(a) * q + 40).toFixed(1)}`; }).join('L')} stroke={hue(-0.8)} strokeWidth={42} fill="none" strokeLinecap="round" />
          {[[1290, 600, -30], [1540, 610, 26]].map(([x, y, d]) => <g key={x}><path d={`M${x} ${y - 50}Q${x + d * 2} ${y - 6} ${x + d * 0.6} ${y + 52}`} stroke="#1c3a30" strokeWidth={54} fill="none" strokeLinecap="round" /><path d={`M${x} ${y - 50}Q${x + d * 2} ${y - 6} ${x + d * 0.6} ${y + 52}`} stroke={hue(-(x - 1050) / 800)} strokeWidth={40} fill="none" strokeLinecap="round" /><path d={`M${x + d * 0.6 - 24} ${y + 58}v30M${x + d * 0.6 + 16} ${y + 58}v32`} stroke={hue(-(x - 1050) / 800)} strokeWidth={24} strokeLinecap="round" /></g>)}
          <path d="M1066 462C1050 430 1070 390 1130 366C1170 300 1250 268 1300 262C1330 300 1330 330 1322 352C1420 296 1560 300 1630 380C1690 450 1700 560 1650 610C1560 650 1360 640 1270 600C1220 580 1170 540 1140 516C1110 506 1080 492 1066 462Z" fill="url(#bd)" stroke="#1c3a30" strokeWidth={8} /><path d="M1290 600C1380 634 1540 644 1640 606C1600 560 1420 540 1290 600Z" fill="#fff3c9" opacity={0.6} />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${1360 + i * 30} ${330 + Math.abs(i - 4) * 5}Q${1346 + i * 34} 440 ${1370 + i * 30} 560`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.28} strokeLinecap="round" />)}{Array.from({length: 13}, (_, i) => <path key={i} d={`M${1340 + i * 24} ${330 - Math.sin((i / 12) * 3) * 26}l10 -22l14 20Z`} fill={hue(-0.3 - i * 0.03)} stroke="#1c3a30" strokeWidth={4} />)}
          <path d={`M1072 468Q1130 ${478 + tl * 14} 1190 452`} stroke="#1c3a30" strokeWidth={8} fill="none" strokeLinecap="round" />
          <circle cx={1192} cy={394} r={52} fill={hue(0.05)} stroke="#1c3a30" strokeWidth={7} /><circle cx={1192} cy={394} r={37} fill={hue(0.15)} />{(() => { const a = tl > 0.1 ? 2.2 : TAU * t * 2, x = 1192 + Math.cos(a) * 17, y = 394 + Math.sin(a) * 17; return <><circle cx={x} cy={y} r={20} fill="#1c1a24" /><circle cx={x + 6} cy={y - 7} r={6} fill="#fff" /></>; })()}
        </g>
        {[[1960, 960, 190, 1.4, 0.1], [1800, 1100, 240, 1.2, 0.5], [-40, 1080, -40, 1, 0.7]].map(([x, y, a, s, p], i) => <Leaf key={i} x={x} y={y} a={a + wave(t, 1, p) * 4} s={s} c="#176a55" d="#0f5145" />)}
      </svg>
    </AbsoluteFill>
  );
};
