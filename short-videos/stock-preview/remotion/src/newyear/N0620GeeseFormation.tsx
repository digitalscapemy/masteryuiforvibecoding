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
const r = mulberry32(620);
const G = YR.flatMap((d, n) => dig(d, [15, 16, 15, 21][n]).map(([x, y]) => [330 + n * 335 + x * 2.25, 150 + y * 2.25, r(), r()]));
const RE = Array.from({length: 74}, () => [r() * W, 90 + r() * 190, r(), r()]);
/** Kawanan angsa berhijrah terbang dalam formasi 2028 merentas langit senja paya. */
export const N0620GeeseFormation: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ff9a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2d3a7c" /><stop offset="0.35" stopColor="#a8568c" /><stop offset="0.66" stopColor="#ff8f5e" /><stop offset="0.8" stopColor="#ffd28a" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc98a" /><stop offset="1" stopColor="#5a3a78" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={1440} cy={810} r={120} fill="#fff0c0" />
{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${md(i * 520 + t * 2600, 2600) - 500} ${300 + i * 96}q140 -30 280 -6t260 4q-120 26 -280 20t-260 -18z`} fill={i % 2 ? '#ffb98a' : '#d9759a'} opacity={0.45} />)}
<path d="M0 830L180 780L400 815L640 750L900 812L1200 770L1500 820L1720 776L1920 812V860H0Z" fill="#7a4a80" />
<rect y={842} width={W} height={240} fill="url(#w)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${1440 - 90 - (i % 5) * 16 + wave(t, 3, i * 0.13) * 20} ${852 + i * 8}h${180 + (i % 5) * 30}`} stroke="#fff0c0" strokeWidth={4} opacity={0.75 - i * 0.026} />)}{Array.from({length: 20}, (_, i) => <path key={i} d={`M${md(i * 223 + t * 1920, 2100) - 150} ${862 + i * 9}q60 -6 120 0`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.35} />)}
{G.map(([x, y, p, q], i) => { const f = wave(t, 10, x / 1700 + p * 0.12), bx = x + wave(t, 1, 0.1) * 26 + wave(t, 2, q) * 5, by = y + wave(t, 2, x / 1800) * 16 - f * 4, up = f * 27; return <g key={i} transform={`translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(${1.3 + q * 0.16})`}><path d={`M-26 3Q-8 -7 12 -3Q26 -6 36 -12Q44 -16 47 -10L40 -7Q28 3 12 6Q-8 9 -26 3Z`} fill="#241a3a" /><path d={`M8 -2Q-4 ${-up * 0.7 - 4} -14 ${-up - 8}Q-4 ${-up * 0.3} -10 2Z`} fill="#241a3a" /><path d={`M10 -1Q8 ${-up * 0.8} 2 ${-up * 1.15 - 6}Q-2 ${-up * 0.3} -6 3Z`} fill="#3a2a56" /></g>; })}
{RE.map(([x, h, p, k], i) => { const s = wave(t, 2, x / 1500 + p * 0.2) * 16; return <g key={i}><path d={`M${x} 1090Q${x + 4} ${1080 - h * 0.5} ${x + s} ${1080 - h}`} stroke="#1c142e" strokeWidth={4 + k * 3} fill="none" />{k > 0.45 && <rect x={x + s - 7} y={1080 - h - 8} width={14} height={52} rx={7} fill="#1c142e" transform={`rotate(${s * 0.4} ${x + s} ${1080 - h})`} />}<path d={`M${x} 1090Q${x + 30 + s} ${1060 - h * 0.3} ${x + 54 + s * 1.4} ${1075 - h * 0.5}Q${x + 24 + s} ${1060 - h * 0.2} ${x + 6} 1090Z`} fill="#1c142e" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
