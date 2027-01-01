import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const Tb = ({d, c, on, w = 11}: any) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#000" strokeWidth={w} opacity={0.55} transform="translate(6 9)" /><path d={d} stroke={c} strokeWidth={w * 5} opacity={0.08 * on} /><path d={d} stroke={c} strokeWidth={w * 2.6} opacity={0.2 * on} /><path d={d} stroke={c} strokeWidth={w} opacity={0.35 + 0.65 * on} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} opacity={0.92 * on} /></g>;
const BU = (() => { const P = [[1470, 950], [1470, 520], [1340, 520], [1590, 180], [1840, 520], [1710, 520], [1710, 950], [1470, 950]], o: number[][] = []; for (let i = 0; i < 7; i++) { const a = P[i], b = P[i + 1], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 43); for (let k = 0; k < n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return o; })();
/** Papan anak panah neon dengan lampu berlari ke atas di sebelah 2028. */
export const N0736NeonArrowSign: React.FC = () => {
  const t = useT();
  const f = (n: number) => 0.88 + 0.12 * wave(t, 5, n * 0.3) - 0.6 * pulse(t, md(0.2 + n * 0.23), 0.006);
  return (
    <AbsoluteFill style={{background: '#0d1512'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="w" width="200" height="110" patternUnits="userSpaceOnUse"><rect width="200" height="110" fill="#0f1f1a" /><rect x="4" y="4" width="192" height="48" rx="3" fill="#1a3029" /><rect x="-96" y="58" width="192" height="48" rx="3" fill="#182c26" /><rect x="104" y="58" width="192" height="48" rx="3" fill="#1d352d" /></pattern><radialGradient id="a"><stop offset="0" stopColor="#4dff9a" stopOpacity="0.45" /><stop offset="1" stopColor="#4dff9a" stopOpacity="0" /></radialGradient><radialGradient id="b"><stop offset="0" stopColor="#ff5fb0" stopOpacity="0.4" /><stop offset="1" stopColor="#ff5fb0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#w)" /><circle cx={1590} cy={520} r={700} fill="url(#a)" opacity={f(6)} /><ellipse cx={660} cy={500} rx={900} ry={560} fill="url(#b)" opacity={f(0)} />
<path d="M1448 972V542H1290L1590 138L1890 542H1732V972Z" fill="#0a1310" stroke="#2c5244" strokeWidth={15} strokeLinejoin="round" />{[0, 1, 2].map((i) => { const u = md(t * 4 + i / 3); return <g key={i} opacity={Math.sin(Math.PI * u)}><Tb d={`M1520 ${860 - u * 470}L1590 ${780 - u * 470}L1660 ${860 - u * 470}`} c="#4dff9a" on={1} w={17} /></g>; })}
{BU.map(([x, y], i) => { const on = Math.max(0, Math.sin(TAU * (i / 8 - t * 8))) ** 0.6; return <g key={i}><circle cx={x} cy={y} r={28} fill="#ffe27a" opacity={0.22 * on} /><circle cx={x} cy={y} r={13} fill={on > 0.3 ? '#fff6c8' : '#8a7230'} stroke="#3c3214" strokeWidth={3} /></g>; })}
{YR.map((d, n) => <g key={n} transform={`translate(${120 + n * 292} 250) scale(2.2 2.9)`}><Tb d={DP[d]} c="#ff5fb0" on={f(n)} w={7} /><Tb d={d === 2 ? 'M23 44C24 6 76 6 77 44C76 76 40 104 24 144H92' : d === 0 ? 'M50 18C66 18 77 44 77 80S66 142 50 142S23 116 23 80S34 18 50 18Z' : 'M50 58C38 58 29 50 29 37S38 16 50 16S71 24 71 37S62 58 50 58ZM50 144C34 144 23 134 23 117S34 90 50 90S77 100 77 117S66 144 50 144Z'} c="#4de8ff" on={f(n + 0.5)} w={3.4} /></g>)}
<Tb d="M130 850H1230" c="#4dff9a" on={f(8)} w={11} /><Tb d="M130 890H900" c="#ff5fb0" on={f(9)} w={8} />
      </svg>
    </AbsoluteFill>
  );
};
