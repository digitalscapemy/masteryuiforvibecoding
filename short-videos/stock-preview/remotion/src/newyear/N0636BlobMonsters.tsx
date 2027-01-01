import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const C = [['#7fe0b0', '#2fa877', '#d4ffe8'], ['#ffb36b', '#e37a28', '#ffe8c9'], ['#a99bff', '#6a56dc', '#e8e2ff'], ['#ff8fa8', '#db4a70', '#ffe0e8']];
const EY = [[[74, 30, 15]], [[28, 58, 12], [72, 58, 12]], [[60, 20, 13], [88, 46, 9]], [[34, 32, 11], [66, 32, 11], [50, 8, 8]]];
/** Empat raksasa lendir berbentuk 2, 0, 2, 8 memantul, memipih dan berkelip mata. */
export const N0636BlobMonsters: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f9d8ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.35" r="0.85"><stop offset="0" stopColor="#fff6fb" /><stop offset="1" stopColor="#efb9dd" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M0 810Q960 770 1920 810V1080H0Z" fill="#e7a3cf" /><path d="M0 810Q960 770 1920 810V850Q960 810 0 850Z" fill="#f3bfe0" />
{Array.from({length: 14}, (_, i) => <circle key={i} cx={(i * 331 + 90) % 1920} cy={90 + (i * 137) % 560 + wave(t, 1, i * 0.17) * 24} r={16 + (i * 13) % 34} fill={C[i % 4][0]} opacity={0.28} />)}
{YR.map((d, n) => { const p = n * 0.13, v = md(t * 4 + p), j = Math.sin(Math.PI * cl((v - 0.18) / 0.64)), up = (v > 0.18 && v < 0.82 ? j : 0) * 130, sq = v < 0.18 ? Math.sin((v / 0.18) * Math.PI) * 0.16 : v > 0.82 ? Math.sin(((v - 0.82) / 0.18) * Math.PI) * 0.1 : -0.07 * j, bl = cl(pulse(t, md(0.3 + n * 0.21), 0.012) + pulse(t, md(0.77 + n * 0.16), 0.012)), x = 330 + n * 420; return <g key={n}><ellipse cx={x} cy={880} rx={200 - up * 0.7} ry={30 - up * 0.1} fill="#b0629a" opacity={0.45} /><g transform={`translate(${x} ${870 - up}) scale(${1 + sq} ${1 - sq}) translate(-145 -540) scale(2.9)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
  {[16, 84].map((q) => <path key={q} d={`M${q} 170q-8 14 ${q < 50 ? -12 : 14} 16`} stroke={C[n][1]} strokeWidth={17} />)}<path d={DP[d]} stroke={C[n][1]} strokeWidth={50} transform="translate(3 5)" /><path d={DP[d]} stroke={C[n][0]} strokeWidth={47} /><path d={DP[d]} stroke={C[n][2]} strokeWidth={9} transform="translate(-11 -12)" opacity={0.8} />{dig(d, 9).map(([a, b], i) => <circle key={i} cx={a + 8} cy={b + 8} r={2.6 + (i % 3) * 1.4} fill={C[n][1]} opacity={0.45} />)}
  {n % 2 ? <path d="M34 -20q-10 -20 -24 -18M66 -20q10 -20 24 -18" stroke={C[n][1]} strokeWidth={7} /> : <path d="M50 -22l-10 -22l18 12z" fill={C[n][2]} stroke={C[n][1]} strokeWidth={3} />}
  {EY[n].map(([a, b, q], i) => <g key={i}><ellipse cx={a} cy={b} rx={q} ry={q * (1 - 0.92 * bl)} fill="#fff" stroke={C[n][1]} strokeWidth={2} />{bl < 0.6 && <><circle cx={a + wave(t, 1, p) * q * 0.35} cy={b + 1} r={q * 0.52} fill="#2b1838" /><circle cx={a + wave(t, 1, p) * q * 0.35 + 2} cy={b - 2} r={q * 0.18} fill="#fff" /></>}</g>)}
  {[[56, 104], [50, 152], [40, 126], [50, 150]].slice(n, n + 1).map(([a, b]) => <g key={a}><path d={`M${a - 14} ${b - 6}Q${a} ${b + 16 + j * 8} ${a + 14} ${b - 6}Z`} fill="#4b1c3a" stroke={C[n][1]} strokeWidth={2} /><path d={`M${a - 7} ${b - 5}l4 7l4 -7zM${a + 3} ${b - 5}l4 6l4 -6z`} fill="#fff" /></g>)}</g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
