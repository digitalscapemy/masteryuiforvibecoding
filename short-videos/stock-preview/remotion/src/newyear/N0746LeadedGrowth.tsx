import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const L = {stroke: '#0c120f', strokeWidth: 10, strokeLinejoin: 'round'} as const;
const BG = Array.from({length: 12}, (_, i) => Array.from({length: 7}, (_, j) => [i, j])).flat();
const G = [[330, 930], [560, 850], [800, 880], [1060, 740], [1330, 660], [1600, 470]];
/** Panel kaca berwarna dengan graf daun menaik dan angka 2028. */
export const N0746LeadedGrowth: React.FC = () => {
  const t = useT();
  const fl = (k: number, n = 1) => 0.82 + 0.18 * wave(t, n, k), sw = pulse(t, 0.5, 0.18);
  return (
    <AbsoluteFill style={{background: '#0c1410'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#dfeecb" />{BG.map(([i, j]) => { const x = i * 165 - 20, y = j * 160 - 20, s = (i + j) % 2; return <path key={i + '-' + j} d={`M${x} ${y}h165v160h-165zM${x + (s ? 0 : 165)} ${y}L${x + (s ? 165 : 0)} ${y + 160}`} fill={['#f7e08a', '#cfe59a', '#a8d8b8', '#f2c98a', '#d8ecc0'][(i * 2 + j * 3) % 5]} fillOpacity={fl(i * 0.07 + j * 0.11)} {...L} strokeWidth={7} />; })}
<circle cx={1600} cy={230} r={150} fill="#ffb13c" {...L} /><circle cx={1600} cy={230} r={96} fill="#ffe27a" {...L} strokeWidth={7} />{Array.from({length: 12}, (_, i) => <path key={i} d="M-24 -152L0 -226L24 -152Z" fill="#ffd05a" fillOpacity={fl(i / 12, 2)} {...L} strokeWidth={7} transform={`translate(1600 230) rotate(${i * 30})`} />)}
{G.map(([x, y], i) => <path key={i} d={`M${x - 74} 1000V${y}H${x + 74}V1000Z`} fill={['#2f8f5a', '#3fa86a', '#257a4c', '#4fba78', '#2f8f5a', '#3fa86a'][i]} fillOpacity={fl(i * 0.16)} {...L} />)}{G.map(([x, y], i) => <path key={i} d={`M${x - 74} ${y + 70}H${x + 74}M${x} ${y + 70}V1000`} {...L} fill="none" strokeWidth={6} />)}
<path d={`M${pt(G.map(([x, y]) => [x, y - 60]))}`} stroke="#0c120f" strokeWidth={42} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${pt(G.map(([x, y]) => [x, y - 60]))}`} stroke="#e8553a" strokeWidth={24} fill="none" strokeLinejoin="round" strokeLinecap="round" />{G.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y - 60}) rotate(${-30 + i * 7})`}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M0 0C16 -56 60 -76 104 -70C100 -26 60 6 0 0Z" fill={s > 0 ? '#8fd05a' : '#5fb04a'} fillOpacity={fl(i * 0.16 + s * 0.2, 2)} {...L} strokeWidth={8} /><path d="M0 0L80 -54" {...L} strokeWidth={5} /></g>)}</g>)}
{YR.map((d, n) => <g key={n} transform={`translate(${140 + n * 300} 120) scale(2.4 2.7)`}><path d={BF[d]} fillRule="evenodd" fill="#0c120f" stroke="#0c120f" strokeWidth={10} strokeLinejoin="round" /><clipPath id={'c' + n}><path d={BF[d]} clipRule="evenodd" /></clipPath><g clipPath={`url(#c${n})`}>{Array.from({length: 8}, (_, k) => <path key={k} d={`M-4 ${k * 22 - 8}L104 ${k * 22 - 24}V${k * 22 - 2}L-4 ${k * 22 + 14}Z`} fill={[['#e8553a', '#f2743c'], ['#2f6fb8', '#4a92d8'], ['#e8553a', '#f2743c'], ['#7a3fa0', '#a05fc8']][n][k % 2]} fillOpacity={fl(n * 0.25 + k * 0.08)} stroke="#0c120f" strokeWidth={2.4} />)}<path d="M50 -4V164" stroke="#0c120f" strokeWidth={2.4} /></g></g>)}
<path d={`M${-500 + t * 2900} -20L${-200 + t * 2900} -20L${-700 + t * 2900} 1100H${-1000 + t * 2900}Z`} fill="#fff" opacity={0.2} /><rect x={15} y={15} width={1890} height={1050} fill="none" stroke="#0c120f" strokeWidth={34} /><rect x={34} y={34} width={1852} height={1012} fill="none" stroke="#b07a2c" strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
