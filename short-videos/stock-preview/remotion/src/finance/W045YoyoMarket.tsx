import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pop-art: yo-yo merah turun dan naik pada talinya sambil berpusing laju, jejak zigzag pasaran di belakang. */
const CX = 640;
const ZZ = 'M-40 330L180 250L330 420L520 300L700 560L860 450L1080 760L1230 650L1430 930L1600 860L1980 1060';
const burst = (n: number, a: number, b: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const q = (i / (n * 2)) * TAU, R = i % 2 ? b : a; return `${(R * Math.cos(q)).toFixed(1)} ${(R * Math.sin(q)).toFixed(1)}`; }).join('L') + 'Z';
export const W045YoyoMarket: React.FC = () => {
  const t = useT(), v = (t * 2) % 1, y = 236 + 600 * (v < 0.5 ? 1 - (1 - v * 2) ** 2 : 1 - ((v - 0.5) * 2) ** 2), rot = (y - 236) * 1.9, bot = Math.exp(-(((v - 0.5) / 0.05) ** 2)), sq = 1 + 0.07 * bot, tw = 7 * wave(t, 26) * (v > 0.42 && v < 0.6 ? 1 : 0.15);
  return (
    <AbsoluteFill style={{background: '#ffd21f'}}>
      <svg width={W} height={H}>
        <defs>
          <pattern id="w45d" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={13} cy={13} r={7} fill="#ff9d1f" /></pattern><pattern id="w45r" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5.5} fill="#a80f1c" /></pattern><pattern id="w45c" width={20} height={20} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={10} cy={10} r={5} fill="#fff" /></pattern>
          <clipPath id="w45k"><circle r={196} /></clipPath>
        </defs>
        {Array.from({length: 16}, (_, i) => { const a = ((i * 22.5 + t * 45) * Math.PI) / 180, b = a + 0.196; return <path key={i} d={`M${CX} 540L${CX + 2200 * Math.cos(a)} ${540 + 2200 * Math.sin(a)}L${CX + 2200 * Math.cos(b)} ${540 + 2200 * Math.sin(b)}Z`} fill="#ffe25e" />; })}
        <path d="M0 0H1920V300Q960 120 0 420Z" fill="url(#w45d)" opacity={0.75} />
        <path d={ZZ} fill="none" stroke="#111" strokeWidth={64} strokeLinejoin="miter" /><path d={ZZ} fill="none" stroke="#19b7e8" strokeWidth={42} /><path d={ZZ} fill="none" stroke="url(#w45c)" strokeWidth={42} opacity={0.65} />
        <path d={ZZ} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="70 130" strokeDashoffset={-t * 200 * 8} transform="translate(0 -9)" />
        <g transform={`translate(${CX} 860) scale(${0.7 + 0.5 * bot}) rotate(${10 * bot})`} opacity={Math.min(1, bot * 2)}><path d={burst(14, 380, 262)} fill="#111" transform="translate(10 12)" /><path d={burst(14, 370, 255)} fill="#fff" stroke="#111" strokeWidth={13} strokeLinejoin="round" /><path d={burst(14, 306, 214)} fill="#ff7a1f" /></g>
        <g><circle cx={CX} cy={40} r={36} fill="none" stroke="#111" strokeWidth={26} /><circle cx={CX} cy={40} r={36} fill="none" stroke="#fff" strokeWidth={11} /></g>
        <path d={`M${CX} 78Q${CX + tw * 3} ${(78 + y) / 2} ${CX} ${y}`} stroke="#111" strokeWidth={15} fill="none" /><path d={`M${CX} 78Q${CX + tw * 3} ${(78 + y) / 2} ${CX} ${y}`} stroke="#fff" strokeWidth={6} fill="none" />
        {[1, 2, 3].map((k) => { const d = v < 0.5 ? -1 : 1, s = Math.abs(v < 0.5 ? 1 - v * 2 : (v - 0.5) * 2); return [-1, 1].map((q) => <path key={`${k}${q}`} d={`M${CX + q * (90 + k * 44)} ${y + d * (190 - k * 22)}v${d * 130 * s}`} stroke="#111" strokeWidth={12} strokeLinecap="round" opacity={s > 0.15 ? 1 : 0} />); })}
        <g transform={`translate(${CX} ${y}) scale(${sq} ${2 - sq})`}>
          <circle cx={14} cy={18} r={212} fill="#111" /><circle r={212} fill="#111" /><circle r={196} fill="#ee1f2d" />
          <g clipPath="url(#w45k)"><circle cx={-60} cy={-70} r={236} fill="none" /><path d="M-200 200A270 270 0 0 0 200 -120V220H-200Z" fill="url(#w45r)" /></g>
          <g transform={`rotate(${rot})`}><circle r={138} fill="#fff" stroke="#111" strokeWidth={12} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 0L${132 * Math.cos(i * TAU / 6)} ${132 * Math.sin(i * TAU / 6)}A132 132 0 0 1 ${132 * Math.cos((i + 0.5) * TAU / 6)} ${132 * Math.sin((i + 0.5) * TAU / 6)}Z`} fill="#19b7e8" />)}<circle r={58} fill="#ffd21f" stroke="#111" strokeWidth={12} /><path d="M0 34L-28 -2H-11V-32H11V-2H28Z" fill="#111" /></g>
          <path d="M-158 -76A176 176 0 0 1 -70 -160" stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" />
        </g>
        {[[1500, 250, 1, 0], [1700, 470, 0.62, 0.3], [1360, 460, 0.5, 0.6]].map(([x, yy, s, p], i) => <g key={i} transform={`translate(${x} ${yy + 16 * wave(t, 2, p)}) scale(${s})`}><path d="M0 92L-84 -10H-34V-96H34V-10H84Z" fill="#111" transform="translate(9 11)" /><path d="M0 92L-84 -10H-34V-96H34V-10H84Z" fill={i ? '#19b7e8' : '#ee1f2d'} stroke="#111" strokeWidth={13} strokeLinejoin="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
