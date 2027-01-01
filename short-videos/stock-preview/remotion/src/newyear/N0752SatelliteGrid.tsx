import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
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
const r = mulberry32(752);
const SA = YR.flatMap((d, n) => dig(d, [14, 16, 14, 20][n]).map(([x, y]) => [300 + n * 370 + x * 2.6, 130 + y * 3.1, r(), n]));
const PL = Array.from({length: 7}, (_, j) => Array.from({length: 27}, (_, i) => { const R = 1500 - j * 130, a = Math.PI * (1.18 + 0.64 * ((i + (j % 2) * 0.5) / 26)); return [R, a, r()]; }));
/** Satelit terbang dalam formasi 2028 di atas planet low-poly. */
export const N0752SatelliteGrid: React.FC = () => {
  const t = useT();
  const PP = PL.map((row, j) => row.map(([R, a, k], i) => [960 + Math.cos(a) * R, 2260 + Math.sin(a) * R]));
  return (
    <AbsoluteFill style={{background: '#070b20'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#0a1030" />{Array.from({length: 170}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 211) % 900} r={1 + (i % 4) * 0.7} fill="#dfe8ff" opacity={0.5 + 0.4 * wave(t, 2, i * 0.13)} />)}<path d={`M960 2260m-1560 0a1560 1560 0 1 1 3120 0`} fill="#3f8cff" opacity={0.16} /><path d={`M960 2260m-1526 0a1526 1526 0 1 1 3052 0`} fill="#6fb0ff" opacity={0.2} />
{PP.slice(0, 6).flatMap((row, j) => row.slice(0, 26).flatMap((a, i) => { const b = row[i + 1], c = PP[j + 1][i], d = PP[j + 1][i + 1], v = Math.sin((i + t * 26) * TAU / 13 + j * 0.9) + Math.sin((i + t * 26) * TAU / 26 * 3 + j * 1.7), ld = v > 0.5; return [[a, b, c], [b, d, c]].map((p, k) => { const q = PL[j][i][2] * 8 + (k ? -4 : 3) - j * 2, f = ld ? `hsl(${120 + PL[j][i][2] * 30} 42% ${42 + q}%)` : `hsl(214 70% ${40 + q}%)`; return <path key={j + '-' + i + '-' + k} d={`M${pt(p)}Z`} fill={f} stroke={f} strokeWidth={1.2} />; }); }))}
{SA.map(([x, y, p, n], i) => { const X = x + wave(t, 1, 0.1 + n * 0.08) * 12, Y = y + wave(t, 2, p * 0.3 + x / 1900) * 9, gl = pulse(t * 2, x / 1900 - 0.02, 0.05); return <g key={i} transform={`translate(${X} ${Y}) rotate(${-14 + wave(t, 1, p) * 9}) scale(0.76)`}><path d="M-62 -16L-24 -12V16L-62 12Z" fill="#2f5fd0" /><path d="M-62 -16L-24 -12L-62 12Z" fill={gl > 0.3 ? '#eaf4ff' : '#4f86f0'} /><path d="M62 -12L24 -16V12L62 16Z" fill="#2450b8" /><path d="M62 -12L24 -16V12Z" fill={gl > 0.3 ? '#ffffff' : '#6a9cff'} /><path d="M-24 0H24" stroke="#c9d3e6" strokeWidth={5} /><path d="M-15 -18L6 -23L17 -14V16L-4 22L-15 14Z" fill="#dfe6f2" /><path d="M6 -23L17 -14V16L6 10Z" fill="#a9b6cc" /><path d="M-15 -18L6 -23L6 10L-15 14Z" fill="#fff" /><path d="M-10 24Q0 36 12 20Z" fill="#ffb648" />{gl > 0.25 && <path transform={`scale(${gl})`} d="M0 -58Q3 -4 58 0Q3 4 0 58Q-3 4 -58 0Q-3 -4 0 -58Z" fill="#fff" opacity={0.85} />}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
