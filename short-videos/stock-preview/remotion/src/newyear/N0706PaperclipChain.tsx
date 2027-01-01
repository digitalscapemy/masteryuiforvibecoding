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
const YR = [2, 0, 2, 8];
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const P = YR.map((d) => { const q = dig(d, 300); return (d === 2 ? q : q.concat([q[0]])).map(([x, y]) => [x * 2.7, y * 3.5]); });
const N = [13, 16, 13, 20];
const C = ['#3f7de0', '#ef5d5d', '#2fb58c', '#f0a52e'];
const CP = 'M26 -13H-30A13 13 0 0 0 -30 13H34A17 17 0 0 0 34 -21H-22';
/** Rantai klip kertas berwarna bergerak mengikut bentuk 2028. */
export const N0706PaperclipChain: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e7eef2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8fbfc" /><stop offset="1" stopColor="#cad8e0" /></linearGradient><pattern id="d" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx={20} cy={20} r={2.6} fill="#b6c6d0" /></pattern></defs>
<rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#d)" />
{P.map((l, n) => { const k = N[n]; return <g key={n} transform={`translate(${250 + n * 390} 170)`}>{Array.from({length: k}, (_, i) => { const two = YR[n] === 2, u = two ? (i + 0.5) / k + 0.012 * wave(t, 2, i * 0.06) : md((i + t * 2) / k), q = along(l, u), a = along(l, two ? cl(u - 0.02) : md(u - 0.02)), b = along(l, two ? cl(u + 0.02) : md(u + 0.02)), an = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, g = pulse(t * 2, md(u * 0.25 + n * 0.25), 0.05); return <g key={i} transform={`translate(${q[0]} ${q[1]}) rotate(${an + (i % 2 ? 5 : -5)}) scale(1.02)`} fill="none" strokeLinecap="round"><path d={CP} stroke="#4f6472" strokeWidth={10} opacity={0.25} transform={`rotate(${-an}) translate(7 11) rotate(${an})`} /><path d={CP} stroke={C[n]} strokeWidth={10} /><path d={CP} stroke="#fff" strokeWidth={3} opacity={0.4 + 0.6 * g} transform="translate(0 -2)" /></g>; })}</g>; })}
{Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${130 + i * 170} ${930 + ((i * 53) % 90)}) rotate(${(i * 71) % 360 + wave(t, 1, i * 0.17) * 8}) scale(0.9)`} fill="none" strokeLinecap="round"><path d={CP} stroke="#4f6472" strokeWidth={9} opacity={0.2} transform="translate(5 9)" /><path d={CP} stroke="#9fb0bc" strokeWidth={9} /><path d={CP} stroke="#fff" strokeWidth={3} opacity={0.7} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
