import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const r = mulberry32(618);
const GR = Array.from({length: 10}, (_, j) => Array.from({length: 17}, (_, i) => [i * 124 - 30 + (r() - 0.5) * 70, j * 124 - 20 + (r() - 0.5) * 70]));
const TRI = Array.from({length: 9}, (_, j) => Array.from({length: 16}, (_, i) => [[GR[j][i], GR[j][i + 1], GR[j + 1][i]], [GR[j][i + 1], GR[j + 1][i + 1], GR[j + 1][i]]])).flat(2).map((p) => ({d: `M${pt(p)}Z`, y: (p[0][1] + p[1][1] + p[2][1]) / 3, k: r(), x: p[0][0]}));
const COR = YR.map((d) => { const P = dig(d, d === 8 ? 23 : 17), w = 20, L = P.map((p, i) => { const a = P[(i - 1 + P.length) % P.length], b = P[(i + 1) % P.length], e = d === 2 && i === 0 ? [P[0], P[1]] : d === 2 && i === P.length - 1 ? [P[i - 1], P[i]] : [a, b], n = Math.atan2(e[1][1] - e[0][1], e[1][0] - e[0][0]) + Math.PI / 2; return [[p[0] + Math.cos(n) * w, p[1] + Math.sin(n) * w], [p[0] - Math.cos(n) * w, p[1] - Math.sin(n) * w]]; }); const o: any[] = []; for (let i = 0; i < P.length - (d === 2 ? 1 : 0); i++) { const q = L[(i + 1) % P.length]; o.push([L[i][0], L[i][1], q[0]], [L[i][1], q[1], q[0]]); } return o.map((p) => ({d: `M${pt(p)}Z`, k: r()})); });
const CC = [['#ff7a59', '#e6553a', '#ffa07f'], ['#ffc14d', '#f09c24', '#ffdb8a'], ['#ff5f8a', '#d93f6d', '#ff94b0'], ['#ffa45c', '#e87c34', '#ffc596']];
/** Penyu laut low-poly berenang melintasi menara karang berbentuk 2028. */
export const N0618TurtleFacets: React.FC = () => {
  const t = useT();
  const x = -420 + 2780 * md(t + 0.44), y = 590 + wave(t, 2) * 34, f = wave(t, 4), roll = wave(t, 2, 0.2) * 6;
  return (
    <AbsoluteFill style={{background: '#0a5d7a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
{TRI.map((q, i) => <path key={i} d={q.d} fill={`hsl(${192 + q.k * 10} ${66 - q.y * 0.02}% ${Math.max(9, 47 - q.y * 0.034 + q.k * 5 + 3 * wave(t, 2, q.x / 900 + q.k * 0.3))}%)`} stroke="none" />)}
{[[0, 1080, 260, 760, 430, 1080], [240, 1080, 520, 850, 800, 1080], [1180, 1080, 1420, 830, 1700, 1080], [1560, 1080, 1830, 740, 1960, 1080]].map((q, i) => <g key={i}><path d={`M${q[0]} ${q[1]}L${q[2]} ${q[3]}L${q[4]} ${q[5]}Z`} fill="#0d4358" /><path d={`M${q[2]} ${q[3]}L${q[4]} ${q[5]}H${q[2] + 20}Z`} fill="#0a3446" /></g>)}
<path d="M0 1080V960L240 930L520 975L860 940L1240 980L1560 935L1920 965V1080Z" fill="#d9c79a" /><path d="M0 1080V1000L300 985L700 1030L1100 1000L1500 1030L1920 1000V1080Z" fill="#bfa877" />
{YR.map((d, n) => <g key={n} transform={`translate(${290 + n * 365} ${220 + (n % 2) * 30}) scale(2.45)`}><path d="M38 160L30 316L72 316L64 160Z" fill={CC[n][1]} /><path d="M50 160L48 316L72 316L64 160Z" fill={CC[n][0]} /><path d="M34 232L6 196L20 190L46 216ZM66 250L94 212L82 204L58 230Z" fill={CC[n][2]} />{COR[n].map((q, i) => <path key={i} d={q.d} fill={CC[n][Math.floor(q.k * 3)]} stroke={CC[n][Math.floor(q.k * 3)]} strokeWidth={0.8} />)}</g>)}
<g transform={`translate(${x} ${y}) rotate(${roll}) scale(1.25)`}><g transform={`rotate(${18 + f * 26} 100 -20)`}><path d="M110 -30L60 40L-70 190L-20 60L40 -20Z" fill="#2f8f6b" /><path d="M110 -30L-20 60L-70 190Z" fill="#4db38a" /></g><path d={`M-170 30L-270 ${70 + f * 20}L-230 ${100 + f * 26}L-140 60Z`} fill="#3a9f78" />
  <path d="M150 -10L220 -52L282 -44L300 -10L270 20L200 30L150 40Z" fill="#6ec9a0" /><path d="M220 -52L282 -44L250 -14Z" fill="#8fe0b8" /><path d="M282 -44L300 -10L250 -14Z" fill="#57b48c" /><path d="M300 -10L270 20L250 -14Z" fill="#479f7a" /><path d="M262 -32l14 3l-4 13l-13 -4z" fill="#0c2a24" />
  <path d="M-180 30L-120 -70L-10 -120L100 -90L170 0L140 50L-20 76L-130 66Z" fill="#a8703a" />{[['-180 30', '-120 -70', '-90 0', '#c9904a'], ['-120 -70', '-10 -120', '-90 0', '#e0ae62'], ['-10 -120', '20 -20', '-90 0', '#b97d3e'], ['-10 -120', '100 -90', '20 -20', '#f0c67c'], ['100 -90', '170 0', '20 -20', '#cf9850'], ['170 0', '140 50', '20 -20', '#9c6430'], ['140 50', '-20 76', '20 -20', '#854f24'], ['-20 76', '-90 0', '20 -20', '#a46c34'], ['-20 76', '-130 66', '-90 0', '#7a4720'], ['-130 66', '-180 30', '-90 0', '#925a2a']].map(([a, b, c, q], i) => <path key={i} d={`M${a}L${b}L${c}Z`} fill={q} />)}<path d="M-180 30L-130 66L-20 76L140 50L170 0L160 60L-20 100L-140 86Z" fill="#e8dca8" />
  <g transform={`rotate(${-12 - f * 30} 90 50)`}><path d="M120 46L70 90L-80 250L-30 110L40 50Z" fill="#57b48c" /><path d="M120 46L-30 110L-80 250Z" fill="#7bd6aa" /></g></g>
{Array.from({length: 26}, (_, i) => { const u = md(i * 0.19 + t * (1 + (i % 2))), q = 5 + (i % 4) * 4; return <path key={i} transform={`translate(${(i * 307) % 1920 + wave(u, 2, i * 0.3) * 20} ${1080 - u * 1140}) rotate(${u * 360})`} d={`M0 ${-q}L${q} 0L0 ${q}L${-q} 0Z`} fill="#dffbff" opacity={0.55} />; })}
      </svg>
    </AbsoluteFill>
  );
};
