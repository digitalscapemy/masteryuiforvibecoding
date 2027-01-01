import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Titik sama jarak di sepanjang garis tengah digit (kotak 100×160). */
const dig = (d: number, n: number): number[][] => {
  const P: number[][] = [], N = 160;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (d === 0) P.push([50 + 44 * Math.sin(u * TAU), 80 - 80 * Math.cos(u * TAU)]);
    else if (d === 8) { const a = u * TAU * 2; P.push(u < 0.5 ? [50 + 37 * Math.sin(a), 37 + 37 * Math.cos(a)] : [50 - 44 * Math.sin(a), 117 - 43 * Math.cos(a)]); }
    else if (u < 0.5) { const a = -2.9 + (u / 0.5) * 3.75; P.push([50 + 42 * Math.cos(a), 44 + 44 * Math.sin(a)]); }
    else if (u < 0.78) { const v = (u - 0.5) / 0.28; P.push([77.7 - 71.7 * v, 77 + 83 * v]); }
    else P.push([6 + 90 * ((u - 0.78) / 0.22), 160]);
  }
  const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const m = d === 2 ? n - 1 : n;
  return Array.from({length: n}, (_, k) => { const q = (L[N] * k) / m; let i = 1; while (i < N && L[i] < q) i++; const v = Math.min(1, (q - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v]; });
};
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const B = YR.map((d, n) => dig(d, [13, 14, 13, 18][n]));
/** Hamster berlari dalam roda yang memutarkan penjana lalu menyalakan papan mentol 2028. */
export const N0608HamsterWheel: React.FC = () => {
  const t = useT();
  const a = t * 360 * 4, run = (p: number) => wave(t, 16, p), glow = 0.72 + 0.28 * wave(t, 8);
  return (
    <AbsoluteFill style={{background: '#b5563c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="b" width="120" height="68" patternUnits="userSpaceOnUse"><rect width="120" height="68" fill="#8f3d2b" /><rect x="3" y="3" width="114" height="28" rx="3" fill="#b5563c" /><rect x="-57" y="37" width="114" height="28" rx="3" fill="#aa4f37" /><rect x="63" y="37" width="114" height="28" rx="3" fill="#bd5e43" /></pattern><radialGradient id="l"><stop offset="0" stopColor="#ffe9a0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffcf5a" stopOpacity="0" /></radialGradient><radialGradient id="v" cx="0.62" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff0b0" stopOpacity="0.35" /><stop offset="0.6" stopColor="#3a120c" stopOpacity="0.12" /><stop offset="1" stopColor="#2a0c08" stopOpacity="0.7" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#v)" />
<rect x={700} y={130} width={1120} height={470} rx={26} fill="#3a1712" opacity={0.5} transform="translate(10 18)" /><rect x={700} y={130} width={1120} height={470} rx={26} fill="#fff1d6" /><rect x={722} y={152} width={1076} height={426} rx={14} fill="#1f3a44" />
{YR.map((d, n) => <g key={n} transform={`translate(${790 + n * 250} ${206}) scale(1.95)`}><path d={DP[d]} fill="none" stroke="#0f2129" strokeWidth={27} strokeLinecap="round" strokeLinejoin="round" />{B[n].map(([x, y], i) => { const on = 0.62 + 0.38 * wave(t, 8, -(n * 6 + i) * 0.045); return <g key={i} transform={`translate(${x} ${y})`}><circle r={19 * on} fill="url(#l)" /><circle r={7.5} fill={on > 0.55 ? '#fff3b8' : '#e7a93c'} stroke="#a8721c" strokeWidth={1.4} /><circle cx={-2} cy={-2.4} r={2.2} fill="#fff" /></g>; })}</g>)}
<rect y={920} width={W} height={160} fill="#5a3322" /><rect y={920} width={W} height={18} fill="#8a5638" />
<path d="M1060 830C1160 830 1190 780 1190 700V600" stroke="#1d1d22" strokeWidth={16} fill="none" /><path d="M1060 830C1160 830 1190 780 1190 700V600" stroke="#ffd24a" strokeWidth={6} fill="none" strokeDasharray="22 66" strokeDashoffset={-t * 88 * 10} />
<path d="M390 640L250 930H310L390 740L470 930H530Z" fill="#35525a" />
<path d={`M390 ${640 - 60}L960 ${830 - 34}M390 ${640 + 60}L960 ${830 + 34}`} stroke="#1f1612" strokeWidth={12} /><path d={`M390 ${640 - 60}L960 ${830 - 34}`} stroke="#c98a56" strokeWidth={4} strokeDasharray="20 20" strokeDashoffset={-t * 40 * 24} />
<rect x={880} y={740} width={190} height={182} rx={18} fill="#e2b04a" /><rect x={900} y={880} width={150} height={22} fill="#b07f28" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1000 + i * 12} y={770} width={6} height={100} fill="#8f6420" />)}<g transform={`translate(960 830) rotate(${a * 1.5})`}><circle r={44} fill="#35525a" />{[0, 60, 120].map((q) => <rect key={q} x={-40} y={-5} width={80} height={10} fill="#9fb9be" transform={`rotate(${q})`} />)}<circle r={12} fill="#fff1d6" /></g>
<g transform="translate(390 640)"><circle r={272} fill="#fff" opacity={0.1} /><g transform={`rotate(${a})`}>{Array.from({length: 30}, (_, i) => <rect key={i} x={-7} y={-282} width={14} height={44} rx={5} fill="#f0d9ad" transform={`rotate(${i * 12})`} />)}{[0, 45, 90, 135].map((q) => <rect key={q} x={-268} y={-6} width={536} height={12} fill="#7fa3a8" opacity={0.55} transform={`rotate(${q})`} />)}</g><circle r={282} fill="none" stroke="#e2b04a" strokeWidth={16} /><circle r={240} fill="none" stroke="#c48f2e" strokeWidth={5} />
  <g transform={`translate(0 ${140 - Math.abs(run(0)) * 12}) rotate(-4)`}>{[[-64, 0], [-36, 0.5], [44, 0.3], [70, 0.8]].map(([x, p], i) => <path key={i} d={`M${x} 46L${x + run(p) * 40} ${84 - Math.max(0, run(p + 0.25)) * 18}h16`} stroke={i % 2 ? '#e8a86a' : '#c98848'} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
    <path d="M-118 20C-120 -60 -30 -86 50 -76C130 -72 156 -20 140 12C120 58 20 66 -60 60C-100 58 -118 44 -118 20Z" fill="#f0b274" /><path d="M-60 60C-20 30 80 30 128 32C100 62 20 66 -60 60Z" fill="#fff4e0" /><circle cx={64} cy={-78} r={22} fill="#d98c4e" /><circle cx={64} cy={-76} r={12} fill="#ffc2b0" /><circle cx={102} cy={-26} r={10} fill="#22140e" /><circle cx={105} cy={-30} r={3.5} fill="#fff" /><circle cx={144} cy={-4} r={8} fill="#e2707a" /><ellipse cx={104} cy={12} rx={26} ry={18} fill="#ffd9ae" /><circle cx={-122} cy={22} r={12} fill="#fff4e0" /></g>
  <circle r={60} fill="#35525a" /><circle r={18} fill="#f0d9ad" /></g>
<circle cx={1260} cy={360} r={600} fill="url(#l)" opacity={0.16 * glow} />
      </svg>
    </AbsoluteFill>
  );
};
