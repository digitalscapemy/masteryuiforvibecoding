import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const Leaf = ({x, y, r, s, c}: any) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C-90 -60 -110 -220 0 -360C110 -220 90 -60 0 0Z" fill="#04201b" opacity={0.35} transform="translate(12 16)" /><path d="M0 0C-90 -60 -110 -220 0 -360C110 -220 90 -60 0 0Z" fill={c} /><path d="M0 0V-340M0 -60L-60 -120M0 -60L60 -120M0 -130L-70 -200M0 -130L70 -200M0 -200L-52 -258M0 -200L52 -258" stroke="#fff" strokeWidth={5} opacity={0.22} /></g>;
const COL = [['#ff9f1c', '#ffd166'], ['#ff5d5d', '#ffb26b'], ['#2ec4b6', '#ffe066'], ['#ffc93c', '#ff6b3d']];
/** Empat ekor tukan kertas bertenggek di dahan dengan angka 2028 pada dada, menoleh bergilir. */
export const N0609ToucanBranch: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0d3b34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.35" r="0.8"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.35" stopColor="#8fd6a0" /><stop offset="1" stopColor="#0f5347" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
{Array.from({length: 13}, (_, i) => <Leaf key={i} x={i * 160} y={i % 2 ? -30 : 1120} r={(i % 2 ? 180 : 0) + wave(t, 1, i * 0.13) * 5 + ((i * 37) % 30) - 15} s={1.05 + (i % 3) * 0.15} c={['#3f9c78', '#2b8568', '#57b085'][i % 3]} />)}
<path d="M-20 842Q500 800 960 836T1940 800V866Q1400 900 960 900T-20 908Z" fill="#04201b" opacity={0.35} transform="translate(8 22)" /><path d="M-20 842Q500 800 960 836T1940 800V866Q1400 900 960 900T-20 908Z" fill="#7a4a2c" /><path d="M-20 862Q500 824 960 858T1940 824" stroke="#a66d43" strokeWidth={10} fill="none" />
{YR.map((d, n) => { const x = 330 + n * 420, p = n * 0.25, turn = Math.tanh(3 * wave(t, 1, p)), nod = pulse(t, md(0.35 - p), 0.06) * 14 + pulse(t, md(0.75 - p), 0.05) * 12, f = turn < 0 ? -1 : 1, sq = Math.max(0.25, Math.abs(turn)); return <g key={n} transform={`translate(${x} ${834 + (n % 2) * 6}) rotate(${wave(t, 2, p) * 1.5})`}>
  <path d="M-46 -40L-92 200L-20 214L26 -30Z" fill="#071512" /><path d="M-60 40L-84 190L-50 196L-30 40Z" fill="#fff" opacity={0.14} />
  <path d="M-130 -160C-140 -330 -90 -420 0 -420C90 -420 140 -330 130 -160C120 -40 60 20 0 20C-60 20 -120 -40 -130 -160Z" fill="#04201b" opacity={0.4} transform="translate(12 14)" /><path d="M-130 -160C-140 -330 -90 -420 0 -420C90 -420 140 -330 130 -160C120 -40 60 20 0 20C-60 20 -120 -40 -130 -160Z" fill="#16201f" />
  <path d="M-96 -170C-100 -300 -60 -330 0 -330C60 -330 100 -300 96 -170C90 -60 44 -16 0 -16C-44 -16 -90 -60 -96 -170Z" fill="#fff8e6" /><g transform="translate(-50 -262) scale(1 1.16)"><path d={DP[d]} stroke={COL[n][0]} strokeWidth={31} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  <path d="M-34 10q-10 30 -4 44M-10 12v44M14 12v44M38 10q8 30 4 44" stroke="#5d8fd0" strokeWidth={15} strokeLinecap="round" />
  <g transform={`translate(0 -404) rotate(${nod * f})`}><circle r={84} fill="#04201b" opacity={0.35} transform="translate(10 12)" /><g transform={`scale(${f * sq} 1)`}><path d="M40 -44C160 -96 268 -40 262 62C256 96 240 92 236 66C220 26 140 26 50 40Z" fill={COL[n][0]} /><path d="M50 10C140 2 210 20 238 70C220 26 140 26 50 40Z" fill={COL[n][1]} /><path d="M262 62C256 96 240 92 236 66C250 50 256 50 262 62Z" fill="#16201f" /></g><circle r={84} fill="#16201f" /><g transform={`translate(${turn * 30} 0)`}><circle r={36} fill="#4fa3e0" /><circle r={25} fill="#ffe9a8" /><circle r={15} fill="#0b1211" /><circle cx={5} cy={-6} r={5} fill="#fff" /></g></g></g>; })}
{[[-20, 1120, 40], [170, 1150, 12], [1780, 1150, -14], [1950, 1120, -42]].map(([x, y, q], i) => <Leaf key={i} x={x} y={y} r={q + wave(t, 2, i * 0.2) * 4} s={1.25} c={i % 2 ? '#12685a' : '#1d8a6c'} />)}
      </svg>
    </AbsoluteFill>
  );
};
