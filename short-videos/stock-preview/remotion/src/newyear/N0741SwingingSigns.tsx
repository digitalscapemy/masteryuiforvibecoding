import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const SH = ['M-130 0H130V210Q0 290 -130 210Z', 'M0 -6A140 140 0 1 1 -1 -6Z', 'M-140 20Q-70 -10 0 20Q70 -10 140 20V230Q70 200 0 230Q-70 200 -140 230Z', 'M-110 0H110L150 130L110 260H-110L-150 130Z'];
const DY = [34, 62, 46, 54];
/** Papan tanda besi bertanda 2028 berayun di jalan lama ketika senja, siluet. */
export const N0741SwingingSigns: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ff9f5f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3c2a68" /><stop offset="0.45" stopColor="#c2557a" /><stop offset="0.8" stopColor="#ffb066" /><stop offset="1" stopColor="#ffe0a0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={980} cy={760} r={190} fill="#fff0c0" />{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${md(i * 620 + t * 2480, 2480) - 420} ${420 + (i % 2) * 130})`} d="M0 0Q90 -26 200 -6T400 0Q280 24 160 16T0 0Z" fill={i % 2 ? '#ffd0a0' : '#e0708a'} opacity={0.6} />)}
<path d="M0 1080V700h90v-60l50 -50l50 50v80h120v-90h60v-60h50v60h70v130h130v-70l60 -60l60 60v110h170v-60h100v-90l40 -60l40 60v130h150v-80h90v70h130v-110h60v-50h60v50h70v90h120v-60h90v280z" fill="#8a3a68" opacity={0.75} />
<path d="M0 1080V0H110V1080ZM1920 1080V0H1830V1080Z" fill="#1c1230" /><path d="M0 1080V960H360V920H420V960H1500V910H1560V960H1920V1080Z" fill="#1c1230" />{[[40, 200], [40, 420], [40, 640], [1860, 300], [1860, 560]].map(([x, y], i) => <path key={i} d={`M${x - 22} ${y + 70}V${y}Q${x} ${y - 30} ${x + 22} ${y}V${y + 70}Z`} fill="#ffc86a" opacity={0.75 + 0.2 * wave(t, 3, i * 0.3)} />)}
<path d="M110 150H1830" stroke="#1c1230" strokeWidth={22} />{[330, 760, 1190, 1620].map((x) => <path key={x} d={`M${x - 170} 150Q${x - 150} 90 ${x - 90} 96Q${x - 50} 104 ${x - 64} 130Q${x - 84} 146 ${x - 94} 124M${x + 170} 150Q${x + 150} 90 ${x + 90} 96Q${x + 50} 104 ${x + 64} 130Q${x + 84} 146 ${x + 94} 124M${x} 150V96M${x - 16} 110L${x} 76L${x + 16} 110`} stroke="#1c1230" strokeWidth={12} fill="none" strokeLinecap="round" />)}
{YR.map((d, n) => { const a = wave(t, 2, n * 0.14) * 10 + wave(t, 5, n * 0.3) * 1.6, x = 330 + n * 430; return <g key={n} transform={`translate(${x} 158) rotate(${a})`}><path d="M-70 0V96M70 0V96" stroke="#1c1230" strokeWidth={9} strokeDasharray="17 6" /><g transform="translate(0 92) scale(1.24)"><path d={SH[n]} fill="#1c1230" stroke="#1c1230" strokeWidth={22} strokeLinejoin="round" /><path d={SH[n]} fill="none" stroke="#ffc86a" strokeWidth={6} strokeLinejoin="round" transform={`translate(0 ${n === 1 ? 9 : 9}) scale(0.93)`} opacity={0.9} /><g transform={`translate(-52 ${DY[n]}) scale(1.04 1)`}><path d={BF[d]} fillRule="evenodd" fill="#ffc86a" /></g></g></g>; })}
{[0, 1, 2, 3, 4].map((i) => { const x = md(i * 130 + t * 2400, 2400) - 250, f = wave(t, 14, i * 0.23); return <path key={i} transform={`translate(${x} ${640 + (i % 3) * 46 + wave(t, 2, i * 0.2) * 20})`} d={`M-36 ${-6 - f * 20}Q-14 -14 0 2Q14 -14 36 ${-6 - f * 20}Q16 -4 0 12Q-16 -4 -36 ${-6 - f * 20}Z`} fill="#1c1230" />; })}<g transform="translate(1530 912)"><path d={`M-20 0Q-34 -50 -6 -64L-10 -88L6 -76H22L36 -88L34 -62Q46 -30 34 0Z`} fill="#1c1230" /><path d={`M34 -4Q${80 + wave(t, 3) * 10} -10 ${84 + wave(t, 3) * 16} -60`} stroke="#1c1230" strokeWidth={11} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
