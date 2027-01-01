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
const YR = [2, 0, 2, 8];
const r = mulberry32(626);
const M = YR.flatMap((d, n) => dig(d, [10, 11, 10, 15][n]).map(([x, y]) => [300 + n * 362 + x * 2.5, 200 + y * 2.9, r()]));
const CA = Array.from({length: 46}, () => [r() * W, r() * H, 60 + r() * 120, r()]);
const RF = Array.from({length: 34}, () => [r() * W, r() * H, 20 + r() * 60, Math.floor(r() * 4)]);
/** Kawanan ikan pari manta meluncur di laut cetek dalam formasi 2028, dilihat dari atas. */
export const N0626MantaShoal: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#18a5b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5fe0d8" /><stop offset="0.5" stopColor="#1fb0c4" /><stop offset="1" stopColor="#0b6f99" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c3c5c" /><stop offset="1" stopColor="#101a30" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
{[0, 1].map((k) => RF.map(([x, y, q, c], i) => <g key={k + '-' + i} transform={`translate(${x} ${md(y + t * 1300, 1300) - 110})`} opacity={k ? 0 : 0.5}>{k === 0 && [0, 1, 2, 3].map((j) => <circle key={j} cx={Math.cos(j * 2 + i) * q * 0.7} cy={Math.sin(j * 2 + i) * q * 0.6} r={q * (0.5 + 0.12 * j)} fill={['#0f8a98', '#e8a06c', '#14788a', '#d98a8a'][(c + (j === 2 ? 1 : 0)) % 4]} opacity={0.65} />)}</g>))}
{CA.map(([x, y, q, p], i) => <path key={i} transform={`translate(${x + wave(t, 1, p) * 26} ${y + wave(t, 1, p + 0.25) * 20}) scale(${1 + 0.15 * wave(t, 2, p)})`} d={`M${-q} 0Q${-q * 0.4} ${-q * 0.6} 0 ${-q * 0.1}T${q} ${-q * 0.2}Q${q * 0.5} ${q * 0.3} ${q * 0.2} ${q * 0.5}T${-q} 0Z`} fill="none" stroke="#dffff8" strokeWidth={5} opacity={0.34} />)}
{[1, 0].map((sh) => M.map(([x, y, p], i) => { const f = wave(t, 4, p * 0.25 + y / 1400), w = 66 + f * 12, tip = f * 9, X = x + wave(t, 1, p) * 7 + (sh ? 34 : 0), Y = y + wave(t, 2, p) * 7 + (sh ? 52 : 0); return <g key={sh + '-' + i} transform={`translate(${X} ${Y}) scale(0.92)`}>{sh ? <path d={`M0 -36Q40 -34 ${w} ${6 + tip}Q40 14 14 44L0 60L-14 44Q-40 14 ${-w} ${6 + tip}Q-40 -34 0 -36Z`} fill="#064a66" opacity={0.3} /> : <><path d={`M0 44Q${wave(t, 4, p) * 12} 80 ${wave(t, 4, p - 0.1) * 20} 118`} stroke="#101a30" strokeWidth={4} fill="none" strokeLinecap="round" /><path d={`M-14 -34L-19 -56L-8 -44H8L19 -56L14 -34Q46 -32 ${w} ${6 + tip}Q40 14 14 44L0 54L-14 44Q-40 14 ${-w} ${6 + tip}Q-46 -32 -14 -34Z`} fill="url(#m)" /><path d={`M-18 -24Q-40 -20 -46 -4Q-26 -8 -14 4ZM18 -24Q40 -20 46 -4Q26 -8 14 4Z`} fill="#dfe9f4" opacity={0.85} /><path d={`M0 -26V36`} stroke="#4a5f88" strokeWidth={4} opacity={0.7} /></>}</g>; }))}
{Array.from({length: 22}, (_, i) => <path key={i} transform={`translate(${(i * 487) % 1920} ${(i * 277) % 1080}) scale(${Math.max(0, wave(t, 2, i * 0.13))})`} d="M0 -22Q2 -2 22 0Q2 2 0 22Q-2 2 -22 0Q-2 -2 0 -22Z" fill="#fff" />)}
      </svg>
    </AbsoluteFill>
  );
};
