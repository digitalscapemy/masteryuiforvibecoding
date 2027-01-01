import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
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
const P = YR.flatMap((d, n) => dig(d, [13, 14, 13, 18][n]).map(([x, y]) => [300 + n * 350 + x * 2.2, 170 + y * 2.35, (x * 7 + y * 3) % 40 - 20]));
const N = P.length;
const Ac = ({s = 1}: {s?: number}) => <g transform={`scale(${s})`}><path d="M-22 -4C-24 22 -8 36 0 44C8 36 24 22 22 -4Z" fill="#f0762b" /><path d="M-12 2C-14 18 -6 28 -2 32" stroke="#ffd9b0" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-28 -4C-28 -28 28 -28 28 -4Q0 4 -28 -4Z" fill="#1f6b57" /><path d="M0 -22V-34" stroke="#1f6b57" strokeWidth={6} strokeLinecap="round" /><path d="M-18 -12h8M-4 -14h8M10 -12h8M-11 -5h8M4 -5h8" stroke="#f6ecd6" strokeWidth={3} /></g>;
/** Tupai menyusun biji ek menjadi 2028 di lantai hutan, cetakan riso. */
export const N0630SquirrelAcorns: React.FC = () => {
  const t = useT();
  const T = md(t + 0.68), vis = (i: number) => { const a = 0.04 + (i / N) * 0.52; return ss(a, a + 0.035, T) * (1 - ss(0.9 + (i % 9) * 0.008, 0.93 + (i % 9) * 0.008, T)); };
  const sq = -200 + 2300 * ss(0, 1, T), hop = Math.abs(wave(T, 9)) * 60, stretch = wave(T, 18) * 8;
  return (
    <AbsoluteFill style={{background: '#f6ecd6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={3.4} fill="#f0762b" /></pattern><pattern id="k" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx={6} cy={6} r={3.2} fill="#1f6b57" /></pattern></defs>
<rect width={W} height={H} fill="#f6ecd6" /><circle cx={1590} cy={150} r={260} fill="url(#h)" opacity={0.45} />
{Array.from({length: 11}, (_, i) => <g key={i} opacity={0.28}><rect x={i * 190 - 30} y={-10} width={40 + (i % 3) * 22} height={780} fill={i % 2 ? 'url(#k)' : 'url(#h)'} /></g>)}
<path d="M0 800Q480 740 960 790T1920 770V1080H0Z" fill="#f0762b" opacity={0.9} /><path d="M0 800Q480 740 960 790T1920 770V1080H0Z" fill="url(#k)" opacity={0.8} transform="translate(8 10)" /><path d="M0 900Q600 850 1200 900T1920 880V1080H0Z" fill="#1f6b57" />
{Array.from({length: 24}, (_, i) => <path key={i} transform={`translate(${i * 84 + 10} ${940 + (i * 41) % 110}) rotate(${i * 77})`} d="M0 26C-24 12 -24 -14 0 -30C24 -14 24 12 0 26ZM0 34V-20" fill={i % 2 ? '#f0762b' : '#f6ecd6'} stroke="#f6ecd6" strokeWidth={3} />)}
{P.map(([x, y, q], i) => { const v = vis(i); return v > 0.01 && <g key={i} transform={`translate(${x} ${y - (1 - v) * 70}) rotate(${q + (1 - v) * 120})`}><g opacity={0.35} transform="translate(7 8)"><path d="M-22 -4C-24 22 -8 36 0 44C8 36 24 22 22 -4ZM-28 -4C-28 -28 28 -28 28 -4Z" fill="#1f6b57" transform={`scale(${v})`} /></g><Ac s={v * 1.05} /></g>; })}
<g transform={`translate(${sq} ${870 - hop}) rotate(${wave(T, 18) * 7})`}><g opacity={0.9}><path d={`M-90 -40C-210 -60 -250 -190 -160 -250C-90 -290 -40 -230 -84 -196C-120 -170 -110 -110 -60 -90Z`} fill="#f0762b" /><path d="M-110 -60C-200 -90 -216 -180 -150 -222" stroke="#1f6b57" strokeWidth={9} fill="none" strokeDasharray="18 10" /><path d={`M-100 -30C-110 -110 ${-20} -130 50 -110C110 -96 120 -40 90 -14Q0 14 -84 4Z`} fill="#f0762b" /><path d="M-40 -2Q20 -50 90 -18Q40 12 -40 -2Z" fill="#f6ecd6" /><path d="M60 -90C50 -160 110 -180 150 -150C186 -132 190 -104 162 -94C130 -70 90 -70 60 -90Z" fill="#f0762b" /><path d="M92 -158L96 -200L122 -164ZM120 -160L134 -196L148 -152Z" fill="#1f6b57" /><circle cx={134} cy={-124} r={8} fill="#1f6b57" /><circle cx={182} cy={-112} r={8} fill="#1f6b57" /><path d={`M70 -14L${100 + stretch} 20h22M44 -6L${60 - stretch} 24h22M-50 0L${-70 + stretch * 2} 26h34M-20 2L${-40 - stretch * 2} 28h34`} stroke="#1f6b57" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><g transform="translate(206 -92) rotate(20)"><Ac s={0.9} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
