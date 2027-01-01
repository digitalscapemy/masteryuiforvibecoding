import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const C = [['#ff6b6b', '#d94a50', '#fff'], ['#ffd166', '#eab03a', '#b4481f'], ['#4ecdc4', '#2ba59c', '#fff'], ['#8f7be0', '#6a55c2', '#fff']];
const Sh = ({d, c}: any) => <><path d={d} fill="#1f4f6e" opacity={0.2} transform="translate(10 14)" /><path d={d} fill={c} /></>;
/** Empat layang-layang kertas membawa nombor 2028 dengan ekor reben beralun. */
export const N0671KiteQuartet: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#a9dcf0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6cc0e8" /><stop offset="1" stopColor="#e9f7f4" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${md(i * 640 + t * 2560, 2560) - 350} ${[90, 420, 240, 560][i]}) scale(${[1, 1.3, 0.8, 1.1][i]})`}><Sh d="M0 60Q-20 0 50 0Q60 -60 130 -50Q190 -80 220 -10Q290 -10 280 60Z" c="#fff" /></g>)}
{YR.map((d, n) => { const x = 330 + n * 410 + wave(t, 1, n * 0.23) * 26, y = [330, 250, 350, 270][n] + wave(t, 2, n * 0.19) * 26, a = wave(t, 1, n * 0.23 + 0.2) * 9, [c, e, f] = C[n], tl = Array.from({length: 15}, (_, i) => { const v = i / 14; return [x + Math.sin(-a / 57) * -200 + Math.sin(TAU * (t * 3 - v * 1.1 + n * 0.2)) * 44 * v - v * 60, y + 214 + v * 330]; }); return <g key={n}><path d={`M${x} ${y + 30}Q${x - 40} ${800} ${[700, 860, 1010, 1170][n]} 1090`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.85} />
  <path d={`M${pt(tl)}`} stroke={e} strokeWidth={9} fill="none" strokeLinecap="round" />{[3, 6, 9, 12].map((i) => <g key={i} transform={`translate(${tl[i][0]} ${tl[i][1]}) rotate(${Math.sin(TAU * (t * 3 - i / 14 * 1.1 + n * 0.2)) * 28})`}><path d="M0 0L-36 -18V18ZM0 0L36 -18V18Z" fill={i % 2 ? c : '#fff'} stroke="#1f4f6e" strokeOpacity={0.15} strokeWidth={3} /></g>)}
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${1.12})`}><path d="M0 -200L160 -40L0 200L-160 -40Z" fill="#1f4f6e" opacity={0.22} transform="translate(14 20)" /><path d="M0 -200L160 -40L0 200L-160 -40Z" fill={c} /><path d="M0 -200L160 -40H0ZM0 200L-160 -40H0Z" fill={e} /><path d="M0 -200V200M-160 -40H160" stroke="#fff" strokeWidth={5} opacity={0.5} /><g transform="translate(-50 -112) scale(1 0.98)"><path d={DP[d]} stroke="#1f4f6e" strokeWidth={33} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.25} transform="translate(4 6)" /><path d={DP[d]} stroke={f} strokeWidth={31} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g></g>; })}
<Sh d="M0 960Q300 860 640 940T1300 920T1920 930V1090H0Z" c="#9fd48a" /><Sh d="M0 1020Q400 940 900 1010T1920 990V1090H0Z" c="#6fbf73" />{Array.from({length: 30}, (_, i) => <g key={i} transform={`translate(${i * 66 + 10} ${1040 + (i % 3) * 14})`}><path d={`M0 20Q${wave(t, 2, i * 0.1) * 6} 0 ${wave(t, 2, i * 0.1) * 10} -18`} stroke="#3f8f55" strokeWidth={4} fill="none" /><circle cx={wave(t, 2, i * 0.1) * 10} cy={-22} r={8} fill={['#fff', '#ffd166', '#ff9fb0'][i % 3]} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
