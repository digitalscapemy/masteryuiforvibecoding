import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const r = mulberry32(604);
const SP = Array.from({length: 230}, () => { const a = Math.PI * (1.02 + r() * 0.98), q = Math.sqrt(r()); return [960 + Math.cos(a) * 470 * q, 850 + Math.sin(a) * 330 * q, a, r()]; }).sort((a, b) => a[1] - b[1]);
const TR = Array.from({length: 9}, (_, i) => [i * 240 + r() * 90, 36 + r() * 50, i % 3]);
const LV = Array.from({length: 22}, () => [r() * W, r(), 0.6 + r() * 0.8, Math.floor(r() * 4)]);
const C = ['#e2872c', '#c8482b', '#e9b23a', '#a8392c'];
const Leaf = ({c, s = 1}: {c: string; s?: number}) => <g transform={`scale(${s})`}><path d="M0 40C-34 20 -34 -20 0 -44C34 -20 34 20 0 40Z" fill={c} /><path d="M0 52V-30M0 20L-16 6M0 20L16 6M0 0L-14 -12M0 0L14 -12" stroke="#5a2413" strokeWidth={3} fill="none" opacity={0.7} /></g>;
/** Landak berjalan membawa daun luruh berbentuk 2028 di atas durinya melalui hutan musim luruh. */
export const N0604HedgehogLeaves: React.FC = () => {
  const t = useT();
  const b = Math.abs(wave(t, 8)) * 10, step = (p: number) => wave(t, 8, p) * 26;
  return (
    <AbsoluteFill style={{background: '#24382f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2c2a" /><stop offset="0.7" stopColor="#58704a" /><stop offset="1" stopColor="#8a7a3e" /></linearGradient><radialGradient id="s" cx="0.5" cy="0.3" r="0.6"><stop offset="0" stopColor="#ffe6a0" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe6a0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#s)" />
{[0, 1, 2].map((k) => TR.filter((q) => q[2] === k).concat(TR.filter((q) => q[2] === k).map((q) => [q[0] - 2160, q[1], q[2]])).map(([x, w], i) => <path key={k + '-' + i} d={`M${md(0 + x + 2160 - t * 2160 * (k < 1 ? 1 : 1), 4320) - 2160} -10q14 500 -14 960h${w * (1 + k * 0.4)}q-20 -460 6 -960z`} fill={['#3b5040', '#2c4034', '#1c2c26'][k]} />))}
<path d="M0 900Q480 860 960 890T1920 880V1080H0Z" fill="#6b4a26" />
{Array.from({length: 48}, (_, i) => <g key={i} transform={`translate(${md(i * 90 - t * 2160, 4320) % 2160 - 110} ${930 + ((i * 37) % 130)}) rotate(${i * 67})`}><Leaf c={C[i % 4]} s={0.7 + (i % 3) * 0.2} /></g>)}
<ellipse cx={980} cy={938} rx={540} ry={26} fill="#2c1b0e" opacity={0.6} />
<g transform={`translate(0 ${-b})`}>
  {[[680, 0], [800, 0.5], [1160, 0.3], [1270, 0.8]].map(([x, p], i) => <path key={i} d={`M${x} 840L${x + step(p)} ${930 + b - Math.max(0, wave(t, 8, p + 0.25)) * 14}h26`} stroke="#8a5a36" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
  <path d="M480 850C480 620 640 500 960 500C1260 500 1420 640 1440 800C1500 800 1600 850 1640 880C1610 910 1480 910 1380 900L560 900C510 900 480 890 480 850Z" fill="#4a3322" /><path d="M1240 900C1220 800 1290 700 1400 706C1500 720 1590 830 1644 876C1610 916 1480 912 1380 904Z" fill="#d6a673" />
  {SP.map(([x, y, a, k], i) => <path key={i} d={`M${x - Math.sin(a) * 9} ${y + Math.cos(a) * 9}L${x + Math.cos(a) * (64 + k * 34) + wave(t, 8, x / 900) * 5} ${y + Math.sin(a) * (64 + k * 34)}L${x + Math.sin(a) * 9} ${y - Math.cos(a) * 9}Z`} fill={['#2e1f16', '#6f4e33', '#9c7347'][Math.floor(k * 3)]} />)}
  <circle cx={1452} cy={800} r={17} fill="#1a100a" /><circle cx={1458} cy={794} r={6} fill="#fff" /><ellipse cx={1642} cy={874} rx={24} ry={20} fill="#1a100a" /><path d="M1570 894q-30 16 -60 4" stroke="#7a4a2a" strokeWidth={6} fill="none" /><path d="M1290 742Q1270 690 1326 690Q1366 710 1346 752Z" fill="#b98352" />
  {YR.map((d, n) => <g key={n} transform={`translate(${566 + n * 202} ${300 + Math.abs(n - 1.5) * 34 - 30}) rotate(${(n - 1.5) * 5 + wave(t, 8, n * 0.2) * 1.6}) scale(1.62)`}><path d={DP[d]} fill="none" stroke="#3a1c10" strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} transform="translate(5 8)" /><path d={DP[d]} fill="none" stroke={C[n]} strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" /><path d={DP[d]} fill="none" stroke="#fff0c4" strokeWidth={3.5} opacity={0.75} />{dig(d, 15).slice(1, -1).map(([x, y], i) => <path key={i} d={`M${x} ${y}l${Math.cos(i * 2.1) * 15} ${Math.sin(i * 2.1) * 15}`} stroke="#fff0c4" strokeWidth={2.4} opacity={0.6} />)}</g>)}
</g>
{LV.map(([x, p, s, c], i) => { const u = md(p + t * 1); return <g key={i} transform={`translate(${md(x - u * 500 + wave(u, 2, p) * 60, W + 200) - 100} ${u * 1240 - 80}) rotate(${u * 720 + i * 40}) scale(${s})`}><Leaf c={C[c]} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
