import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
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
const X0 = 150, WD = 1040;
const wy = (x: number, t: number) => 420 + Math.sin(TAU * (t * 3 + x / 620)) * (8 + 34 * (1 - (x - X0) / WD));
/** Pesawat dua sayap klasik menarik sepanduk kain beralun bertulis 2028. */
export const N0654BiplaneBanner: React.FC = () => {
  const t = useT();
  const xs = Array.from({length: 53}, (_, i) => X0 + i * 20), tp = xs.map((x) => [x, wy(x, t) - 130]), bt = xs.map((x) => [x, wy(x, t) + 130]).reverse();
  const wp = (d: number, n: number) => `M${pt(dig(d, 50).map(([x, y]) => { const X = X0 + 110 + n * 228 + x * 1.6; return [X, wy(X, t) + (y - 80) * 1.12]; }))}${d === 2 ? '' : 'Z'}`;
  const bob = wave(t, 2) * 12, px = 1540;
  return (
    <AbsoluteFill style={{background: '#f4e3bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="d" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={9} cy={9} r={3} fill="#c9a05a" opacity="0.4" /></pattern></defs>
<rect width={W} height={H} fill="#f4e3bd" />{Array.from({length: 18}, (_, i) => <path key={i} d="M1540 1180L1400 -900H1680Z" fill={i % 2 ? '#f0cf8e' : 'none'} transform={`rotate(${i * 20 + t * 40} 1540 1180)`} />)}<rect width={W} height={H} fill="url(#d)" />
{[[0, 690, 1.5, '#fff8e6', 2600], [700, 150, 1, '#fff8e6', 2600], [1500, 640, 1.2, '#fff8e6', 2600], [2100, 210, 0.8, '#fff8e6', 2600]].map(([x, y, s, c, w]: any, i) => <g key={i} transform={`translate(${md(x - t * w, w) - 360} ${y}) scale(${s})`}><path d="M0 60Q-10 10 50 14Q70 -40 130 -20Q190 -50 220 10Q280 6 280 60Z" fill="#c98f5a" transform="translate(8 9)" opacity={0.5} /><path d="M0 60Q-10 10 50 14Q70 -40 130 -20Q190 -50 220 10Q280 6 280 60Z" fill={c} /></g>)}
{[0, 1].map((k) => <g key={k} transform={`translate(${k * 1920 - t * 1920} 0)`}><path d="M0 1000L240 860L420 950L700 830L960 960L1240 850L1500 960L1720 880L1920 1000V1090H0Z" fill="#2f7f86" /><path d="M240 860L300 1000L180 940ZM700 830L760 990L600 920ZM1240 850L1320 990L1140 930Z" fill="#fff8e6" opacity={0.8} /></g>)}{[0, 1].map((k) => <g key={k} transform={`translate(${k * 1920 - md(t * 2) * 1920} 0)`}><path d="M0 1030Q240 970 480 1030T960 1030T1440 1030T1920 1030V1090H0Z" fill="#c9482f" /></g>)}
<path d={`M${X0 + WD} ${wy(X0 + WD, t) - 128}L1310 ${420 + bob}L${X0 + WD} ${wy(X0 + WD, t) + 128}`} stroke="#3a2418" strokeWidth={6} fill="none" /><path d={`M${pt(tp)}L${pt(bt)}L${X0 + 70} ${wy(X0 + 50, t)}Z`} fill="#8a2f1f" transform="translate(10 14)" opacity={0.3} />
<path d={`M${pt(tp)}L${pt(bt)}L${X0 + 70} ${wy(X0 + 50, t)}Z`} fill="#c9482f" /><path d={`M${pt(tp.map(([x, y]) => [x, y + 20]))}M${pt(bt.map(([x, y]) => [x, y - 20]))}`} stroke="#f4e3bd" strokeWidth={8} fill="none" />{xs.filter((_, i) => i % 4 === 0).map((x) => <path key={x} d={`M${x} ${wy(x, t) - 128}V${wy(x, t) + 128}`} stroke="#000" strokeWidth={46} opacity={0.05 + 0.05 * Math.sin(TAU * (t * 3 + x / 620 + 0.25))} />)}
{YR.map((d, n) => <path key={n} d={wp(d, n)} stroke="#fff8e6" strokeWidth={42} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
<g transform={`translate(${px} ${420 + bob}) rotate(${wave(t, 2, 0.2) * 2})`} stroke="#3a2418" strokeWidth={6} strokeLinejoin="round"><path d="M-230 0L-250 -90Q-200 -90 -176 -26ZM-236 10l-20 14h80z" fill="#2f7f86" /><path d="M-240 0C-180 -34 0 -60 130 -52C170 -48 180 -20 180 6C180 40 160 56 120 58C0 60 -160 40 -240 12Z" fill="#c9482f" /><path d="M-170 14C-60 34 60 30 176 20" stroke="#f4e3bd" strokeWidth={10} fill="none" /><path d="M-60 -52Q-50 -90 -6 -92Q20 -92 26 -58" fill="#9fd4d8" /><path d="M-50 60L-40 150M90 60L60 150M-40 150H70" strokeWidth={8} fill="none" /><circle cx={10} cy={166} r={32} fill="#3a2418" /><circle cx={10} cy={166} r={12} fill="#f4e3bd" /><path d="M-20 -140L-10 50M70 -140L80 50M-20 -140L80 50M70 -140L-10 50" strokeWidth={5} /><rect x={-80} y={-164} width={230} height={28} rx={14} fill="#f0b23c" /><rect x={-96} y={36} width={250} height={28} rx={14} fill="#f0b23c" /><path d="M176 -24Q214 -10 214 4Q214 20 176 30Z" fill="#3a2418" /><ellipse cx={222} cy={4} rx={9 + 5 * Math.abs(wave(t, 30))} ry={112} fill="#fff8e6" opacity={0.55} stroke="none" /><path d={`M222 ${4 - 108 * wave(t, 20)}V${4 + 108 * wave(t, 20)}`} strokeWidth={11} /></g>
<rect x={22} y={22} width={1876} height={1036} fill="none" stroke="#fff8e6" strokeWidth={24} /><rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#3a2418" strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
