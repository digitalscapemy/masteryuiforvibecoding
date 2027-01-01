import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const r = mulberry32(726);
const tri = (a: number[], b: number[], c: number[]) => `M${pt([a, b, c])}Z`;
const RG = [[0, 760], [170, 640], [330, 560], [470, 640], [640, 520], [780, 590], [960, 440], [1120, 560], [1270, 480], [1420, 590], [1590, 510], [1740, 640], [1920, 720]];
const ML = RG.map((p, i) => { const b = [p[0] + (r() - 0.5) * 60, 860 + r() * 60]; return [p, b]; });
const BK = Array.from({length: 9}, (_, i) => [i * 240 - 20, 560 + (i % 2) * 130 + r() * 50]);
const C = ['#ff5d5d', '#ffd05a', '#33b8a8', '#6a7cf0'], D = ['#c93c4a', '#d9a02e', '#1f8c86', '#4756c4'];
/** Empat panji bertanda 2028 berkibar di rabung puncak gunung low-poly. */
export const N0726SummitPennants: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f7b79a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a6bb8" /><stop offset="0.5" stopColor="#f2a5a0" /><stop offset="1" stopColor="#ffe0b0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[[120, 210, 250], [150, 210, 210]].map(([R], i) => <path key={i} d={`M${Array.from({length: 10}, (_, k) => `${(1730 + Math.cos(k * 0.628) * (R + i * -40)).toFixed(0)} ${(240 + Math.sin(k * 0.628) * (R + i * -40)).toFixed(0)}`).join('L')}Z`} fill={i ? '#fff6d8' : '#ffe6b0'} />)}
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 820 + t * 2460, 2460) - 380} ${120 + i * 110})`}><path d="M0 60L70 10L140 30L210 -20L300 20L360 60Z" fill="#fff" opacity={0.75} /><path d="M70 10L140 30L110 60H40ZM210 -20L300 20L260 60Z" fill="#f4d3d6" opacity={0.8} /></g>)}
{BK.slice(0, -1).map((p, i) => <g key={i}><path d={tri(p, BK[i + 1], [p[0] + 120, 1000])} fill={i % 2 ? '#a87fb8' : '#b98ec2'} /><path d={tri(p, [p[0] + 120, 1000], [p[0] - 120, 1000])} fill="#8f6bab" /></g>)}
{ML.slice(0, -1).map(([a, b], i) => { const [c, d] = ML[i + 1], up = a[1] > c[1]; return <g key={i}><path d={tri(a, c, b)} fill={up ? '#5c4f8f' : '#473c78'} stroke={up ? '#5c4f8f' : '#473c78'} /><path d={tri(c, d, b)} fill={up ? '#3c3268' : '#55488a'} stroke={up ? '#3c3268' : '#55488a'} /><path d={tri(b, d, [(b[0] + d[0]) / 2 - 60, 1100])} fill="#332a5c" stroke="#332a5c" /><path d={tri(b, [(b[0] + d[0]) / 2 - 60, 1100], [b[0] - 130, 1100])} fill="#2b2350" stroke="#2b2350" /><path d={tri(d, [(b[0] + d[0]) / 2 - 60, 1100], [d[0] + 60, 1100])} fill="#392f64" stroke="#392f64" /></g>; })}
{RG.slice(1, -1).map(([x, y], i) => i % 2 === 1 || i === 1 || y < 570 ? <g key={i}><path d={`M${x} ${y}L${x - 74} ${y + 66}L${x - 30} ${y + 54}L${x - 8} ${y + 92}L${x + 22} ${y + 50}L${x + 66} ${y + 70}Z`} fill="#fff" /><path d={`M${x} ${y}L${x + 66} ${y + 70}L${x + 22} ${y + 50}L${x - 8} ${y + 92}Z`} fill="#d8d5f0" /></g> : null)}
{[[330, 560], [640, 520], [960, 440], [1270, 480]].map(([x, y], n) => { const k = (u: number) => Math.sin(TAU * (t * 4 - u * 0.9 + n * 0.17)) * 26 * u, P = [0, 0.25, 0.5, 0.75, 1].map((u) => [x + 8 + u * 268, y - 336 + k(u), y - 110 + k(u + 0.05) - u * 10]); return <g key={n}><path d={`M${x} ${y + 20}V${y - 352}`} stroke="#2b2350" strokeWidth={13} strokeLinecap="round" /><circle cx={x} cy={y - 358} r={12} fill="#fff6d8" />{[0, 1, 2, 3].map((i) => { const a = P[i], b = P[i + 1], up = b[1] - a[1]; return <g key={i}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${a[0]} ${a[2]}Z`} fill={up > 0 ? D[n] : C[n]} stroke={up > 0 ? D[n] : C[n]} /><path d={`M${b[0]} ${b[1]}L${b[0]} ${b[2]}L${a[0]} ${a[2]}Z`} fill={C[n]} stroke={C[n]} /></g>; })}<path d={`M${pt(dig(YR[n], 40).map(([a, b]) => { const u = 0.22 + (a / 100) * 0.52; return [x + 8 + u * 268, y - 308 + k(u) + b * 1.05]; }))}${YR[n] === 2 ? '' : 'Z'}`} stroke="#fff" strokeWidth={33} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>; })}
{[0, 1].map((i) => <path key={i} transform={`translate(${md(i * 1400 + t * 2800, 2800) - 700} ${940 + i * 40})`} d="M0 60L120 10L240 34L360 -10L520 30L640 60L400 90H160Z" fill="#fff" opacity={0.5} />)}
      </svg>
    </AbsoluteFill>
  );
};
