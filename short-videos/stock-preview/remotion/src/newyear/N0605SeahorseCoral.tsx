import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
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
const PT = YR.map((d) => dig(d, 15));
const COLS = ['#ff6f61', '#ffa24d', '#ff5d8f', '#ffc857'];
const Horse = ({c, t, p}: any) => <g transform={`rotate(${wave(t, 2, p) * 7})`} strokeLinecap="round" strokeLinejoin="round"><path d="M0 150C44 160 56 112 22 110C0 110 4 134 20 132" fill="none" stroke={c} strokeWidth={15} /><path d="M0 152C-60 130 -10 70 6 30C14 0 -18 -14 -16 -50C-14 -92 34 -96 44 -60C54 -20 64 20 44 62C30 92 -6 120 20 146Z" fill={c} /><path d="M30 -78C50 -76 66 -66 102 -64L100 -50C70 -48 50 -48 36 -46Z" fill={c} /><path d="M-4 -86l-14 -24l20 10l6 -24l12 22l18 -14l-4 24z" fill={c} /><path d={`M-4 -6Q${-44 + wave(t, 20, p) * 12} 8 ${-40 + wave(t, 20, p) * 14} 44Q-20 44 0 36Z`} fill="#fff" opacity={0.6} /><circle cx={24} cy={-62} r={9} fill="#fff" /><circle cx={26} cy={-62} r={5} fill="#1c1030" /><path d="M46 -20Q28 -14 18 -18M52 6Q32 12 20 6M52 32Q34 38 20 30M42 58Q28 62 12 54M26 84Q12 86 0 78" stroke="#000" strokeWidth={4} opacity={0.18} fill="none" /></g>;
/** Kuda laut melilit ekor pada dahan batu karang yang tumbuh membentuk 2028. */
export const N0605SeahorseCoral: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#4b2a7c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7b5fe0" /><stop offset="0.5" stopColor="#4b2f9c" /><stop offset="1" stopColor="#25124f" /></linearGradient><linearGradient id="y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
{[160, 560, 1100, 1600].map((x, i) => <path key={x} d={`M${x} 0h130L${x - 120 + wave(t, 1, i * 0.25) * 50} 900h-260Z`} fill="url(#y)" opacity={0.6 + 0.4 * wave(t, 2, i * 0.3)} />)}
<path d="M0 860Q200 720 420 840T900 800T1400 830T1920 770V1080H0Z" fill="#3a2280" />
{Array.from({length: 18}, (_, i) => <path key={i} d={`M${i * 112} 900q${wave(t, 2, i * 0.1) * 40} -90 ${wave(t, 2, i * 0.1 - 0.1) * 60} -${150 + (i * 53) % 130}`} stroke={i % 2 ? '#5b3fb4' : '#6f4fd0'} strokeWidth={22} strokeLinecap="round" fill="none" />)}
<path d="M0 930Q300 880 700 920T1300 910T1920 920V1080H0Z" fill="#f0c9a0" /><path d="M0 980Q400 940 900 985T1920 970V1080H0Z" fill="#dba87e" />
{YR.map((d, n) => <g key={n} transform={`translate(${265 + n * 380} ${300 + (n % 2) * 24})`}>
  <path d={`M125 400V${640}`} stroke={COLS[n]} strokeWidth={52} strokeLinecap="round" /><path d="M125 560l-70 70M125 540l80 80" stroke={COLS[n]} strokeWidth={34} strokeLinecap="round" />
  <g transform="scale(2.5)">{PT[n].map(([x, y], i) => { const a = i * 2.4, l = 22 + (i % 3) * 7, w = wave(t, 2, i * 0.1) * 4; return <path key={i} d={`M${x} ${y}l${Math.cos(a) * l + w} ${Math.sin(a) * l}`} stroke={COLS[n]} strokeWidth={10} strokeLinecap="round" />; })}<path d={DP[d]} fill="none" stroke={COLS[n]} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /><path d={DP[d]} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="0.1 15" strokeLinecap="round" opacity={0.75} /></g></g>)}
{[[190, 250, 0.1, '#ffe066', 1], [640, 700, 0.3, '#8af0d0', -1], [1016, 230, 0.55, '#ffe066', 1], [1398, 690, 0.8, '#8af0d0', -1], [1752, 420, 0.95, '#ff9ecb', -1]].map(([x, y, p, c, f]: any, i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 10} ${y + wave(t, 2, p) * 24}) scale(${f * 1.15} 1.15)`}><Horse c={c} t={t} p={p} /></g>)}
{Array.from({length: 34}, (_, i) => { const u = md(i * 0.173 + t * (1 + (i % 2))); return <circle key={i} cx={md(i * 233, W) + wave(u, 3, i * 0.3) * 18} cy={1100 - u * 1180} r={5 + (i % 5) * 4} fill="#fff" fillOpacity={0.12} stroke="#e8dcff" strokeWidth={2.5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
