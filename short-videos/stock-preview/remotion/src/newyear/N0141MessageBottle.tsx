import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Dig, Svg, word} from './kit0104';
/** Botol kaca hijau berisi gulungan kertas 2028 terapung di laut senja. */
const G = word({cx: 0, y: -66, h: 122, font: 'script', gap: 22});
const hx = (x: number, k: number, t: number) => [0, 1, 2].reduce((s, i) => s + [26, 13, 6][i] * Math.sin(x / [230, 110, 52][i] + k * (i + 1.3) + TAU * t * [1, -1, 2][i]), 0);
export const N0141MessageBottle: React.FC = () => {
  const t = useT(), sea = (y: number, k: number, a = 1) => `M-20 1100${Array.from({length: 67}, (_, i) => `L${i * 30 - 20} ${(y + a * hx(i * 30, k, t)).toFixed(1)}`).join('')}L1980 1100Z`, by = 622 + 30 * wave(t, 1, 0.1), r = -9 + 5 * wave(t, 1, 0.32) + 1.5 * wave(t, 2);
  const B = 'M-410 -118H180C236 -118 260 -62 310 -56H392V56H310C260 62 236 118 180 118H-410C-448 118 -460 92 -460 60V-60C-460 -92 -448 -118 -410 -118Z';
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#3c2a63,#b9507a 34%,#ff9a62 58%,#ffd48a 66%)'}}>
      <Svg>
        <defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9ffe0" stopOpacity="0.55" /><stop offset="0.35" stopColor="#5fd0a0" stopOpacity="0.28" /><stop offset="0.8" stopColor="#1f8a6c" stopOpacity="0.45" /><stop offset="1" stopColor="#0c5a4c" stopOpacity="0.7" /></linearGradient><linearGradient id="pr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6dc" /><stop offset="0.75" stopColor="#f2dcae" /><stop offset="1" stopColor="#c9a46c" /></linearGradient><radialGradient id="sn"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.25" stopColor="#ffe9a0" /><stop offset="1" stopColor="#ffb060" stopOpacity="0" /></radialGradient></defs>
        <circle cx={1500} cy={590} r={420} fill="url(#sn)" />{[[300, 180, 1.2], [860, 120, 0.9], [1300, 250, 1.1], [560, 330, 0.8]].map(([x, y, s], i) => <path key={i} d="M-210 16Q-120 -24 -30 -10Q40 -46 120 -12Q190 -16 220 16Q0 34 -210 16Z" fill={i % 2 ? '#ff8f7a' : '#8a3f7a'} opacity={0.55} transform={`translate(${x + 46 * wave(t, 1, i * 0.27)} ${y}) scale(${s})`} />)}
        <path d={sea(610, 0.4, 0.4)} fill="#a8456e" /><path d={sea(650, 2, 0.6)} fill="#7b3568" />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${1500 - 30 - i * 7 + 30 * wave(t, 1, i * 0.17)} ${628 + i * 13}h${60 + i * 13}`} stroke="#ffdf9a" strokeWidth={6} strokeLinecap="round" opacity={0.65 * (1 - i / 26) * (0.6 + 0.4 * wave(t, 2, i * 0.23))} />)}
        <path d={sea(700, 3.4, 0.8)} fill="#56306a" />
        <g transform={`translate(840 ${by}) rotate(${r})`}>
          <path d={B} fill="#0b2e3a" opacity={0.3} transform="translate(10 20)" /><path d={B} fill="#d9f7e4" opacity={0.28} />
          <g transform={`translate(-130 4) rotate(${-r * 0.35})`}><path d="M-252 -88H252Q268 0 252 88H-252Q-236 0 -252 -88Z" fill="url(#pr)" stroke="#a87c44" strokeWidth={4} />{[-1, 1].map((s) => <g key={s}><ellipse cx={s * 252} rx={17} ry={88} fill="#e0c088" stroke="#a87c44" strokeWidth={4} /><path d={`M${s * 252} -54C${s * 262} -20 ${s * 262} 26 ${s * 250} 46C${s * 244} 20 ${s * 246} -16 ${s * 251} -28`} stroke="#a87c44" strokeWidth={3.5} fill="none" /></g>)}<path d="M-210 -66H200M-214 68H196" stroke="#cfa868" strokeWidth={3} strokeDasharray="12 9" /><Dig g={G} w={19} c="#5a2c4a" /></g>
          <path d={B} fill="url(#gb)" stroke="#e8fff2" strokeWidth={5} opacity={0.95} /><path d="M-416 -84H150C196 -84 214 -50 250 -34" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M-430 70C-420 92 -400 98 -370 98H60" stroke="#d5ffe6" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.5} /><path d="M330 -62V62M366 -64V64" stroke="#e8fff2" strokeWidth={9} opacity={0.7} /><path d="M384 -50H470Q486 0 470 50H384Z" fill="#c98f58" stroke="#7a4a26" strokeWidth={5} /><path d="M404 -30v9M430 12v10M452 -14v9M416 28v6" stroke="#7a4a26" strokeWidth={6} strokeLinecap="round" />
        </g>
        <path d={sea(772, 4.6)} fill="#3f2a6b" opacity={0.86} /><path d={Array.from({length: 67}, (_, i) => `${i ? 'L' : 'M'}${i * 30 - 20} ${(772 + hx(i * 30, 4.6, t)).toFixed(1)}`).join('')} stroke="#ffc9a0" strokeWidth={6} fill="none" opacity={0.75} /><path d={sea(836, 6.1, 1.2)} fill="#2b2158" /><path d={sea(930, 7.9, 1.4)} fill="#1b1744" />
        {Array.from({length: 20}, (_, i) => { const x = (i * 311) % 1920, y = 800 + ((i * 71) % 260); return <path key={i} d={`M${x + 20 * wave(t, 1, i * 0.2)} ${y}q28 -12 56 0`} stroke="#ff9f88" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.32 + 0.25 * wave(t, 2, i * 0.3)} />; })}
      </Svg>
    </AbsoluteFill>
  );
};
