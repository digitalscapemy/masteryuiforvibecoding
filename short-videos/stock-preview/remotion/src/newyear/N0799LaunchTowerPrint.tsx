import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];

/** Roket di menara pelancaran dengan digit 2028 di badan, cetakan risograf merah biru. */
export const N0799LaunchTowerPrint: React.FC = () => {
  const t = useT();
  const sw = wave(t, 1) * 0.5 + 0.5, arm = ss(0.2, 0.8, sw), pf = (i: number) => md(t * 2 + i * 0.1);
  const RX = 700;
  return (
    <AbsoluteFill style={{background: '#f4ead6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="d" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx={6.5} cy={6.5} r={3.3} fill="#24449c" /></pattern><pattern id="e" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx={5.5} cy={5.5} r={2.7} fill="#e8402c" /></pattern><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id="m"><rect width={W} height={H} fill="url(#k)" /></mask></defs><rect width={W} height={H} fill="#f4ead6" /><rect width={W} height={H} fill="url(#d)" opacity={0.5} mask="url(#m)" /><circle cx={1420} cy={360} r={230} fill="#e8402c" /><circle cx={1412} cy={352} r={230} fill="url(#d)" opacity={0.25} />
{[0, 1, 2].map((i) => <path key={i} d="M0 60q30 -60 100 -44q40 -60 120 -14q90 -16 100 58Z" fill="#f4ead6" stroke="#24449c" strokeWidth={5} transform={`translate(${2100 - md(i * 840 + t * 2520, 2520)} ${170 + i * 130})`} />)}
<path d="M0 940H1920V1080H0Z" fill="#24449c" /><path d="M0 940H1920V1080H0Z" fill="url(#e)" opacity={0.6} /><path d="M380 900H1060V960H380Z" fill="#24449c" />
<g stroke="#24449c" strokeWidth={11} fill="none" strokeLinejoin="round"><path d="M270 940V130H430V940" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M270 ${130 + i * 90}H430L270 ${220 + i * 90}M430 ${220 + i * 90}L270 ${130 + i * 90}`} strokeWidth={6} />)}<path d="M350 130V44" /></g><circle cx={350} cy={40} r={15 + 4 * wave(t, 5)} fill="#e8402c" opacity={wave(t, 5) > 0 ? 1 : 0.45} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={350} cy={222 + i * 180} r={10} fill="#e8402c" opacity={wave(t, 4, i * 0.25) > 0 ? 1 : 0.3} />)}
{[250, 470, 690].map((y, i) => <g key={y} transform={`translate(430 ${y}) scale(${1 - arm * 0.72} 1)`}><path d="M0 -18H150V18H0Z" fill="#f4ead6" stroke="#24449c" strokeWidth={9} /><path d="M0 18L50 -18L100 18L150 -18" stroke="#24449c" strokeWidth={6} fill="none" /><rect x={138} y={-30} width={20} height={60} fill="#e8402c" /></g>)}
<g transform={`translate(${RX} ${wave(t, 20) * 1.5})`}><path d="M-110 640L-196 800V900L-96 850ZM110 640L196 800V900L96 850Z" fill="#e8402c" /><path d="M110 640L196 800V900L96 850Z" fill="url(#d)" opacity={0.55} /><path d="M0 60Q116 170 116 330V880H-116V330Q-116 170 0 60Z" fill="#fbf5e6" /><path d="M30 90Q116 190 116 330V880H30Z" fill="url(#d)" opacity={0.34} /><path d="M0 60Q84 140 106 250H-106Q-84 140 0 60Z" fill="#e8402c" /><path d="M0 60Q84 140 106 250H30V90Z" fill="url(#d)" opacity={0.45} /><path d="M0 60Q116 170 116 330V880H-116V330Q-116 170 0 60Z" fill="none" stroke="#24449c" strokeWidth={9} />{YR.map((d, n) => <g key={n} transform={`translate(-58 ${284 + n * 146}) scale(1.16 0.76)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={DP[d]} stroke="#e8402c" strokeWidth={25} transform="translate(5 5)" /><path d={DP[d]} stroke="#24449c" strokeWidth={25} /></g>)}<path d="M-70 880H70L96 936H-96Z" fill="#24449c" /></g>
{Array.from({length: 20}, (_, i) => { const u = pf(i * 1.7), s = i % 2 ? 1 : -1; return <g key={i} opacity={(1 - u) * cl(u * 8)}><circle cx={RX + s * (60 + u * 480)} cy={930 - u * 60 - ((i * 37) % 50)} r={24 + u * 88} fill="#f4ead6" stroke="#24449c" strokeWidth={5} /><circle cx={RX + s * (60 + u * 480) + 8} cy={940 - u * 60 - ((i * 37) % 50)} r={18 + u * 70} fill="url(#e)" opacity={0.55} /></g>; })}
{[330, 560].map((y, i) => <g key={y}>{[0, 1, 2, 3, 4].map((k) => { const u = md(t * 3 + k * 0.2 + i * 0.1); return <circle key={k} cx={RX + 120 + u * 190} cy={y + 20 - u * 34 + wave(u, 1) * 8} r={10 + u * 34} fill="#f4ead6" stroke="#24449c" strokeWidth={4} opacity={(1 - u) * cl(u * 8)} />; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
