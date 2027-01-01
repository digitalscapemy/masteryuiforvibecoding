import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const r = mulberry32(682);
const PL = (k: number) => { const q = mulberry32(k), n = 7; return Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, R = 0.72 + q() * 0.42; return [Math.cos(a) * R, Math.sin(a) * R]; }); };
const sm = (p: number[][], R: number) => `M${p.map((a, i) => { const b = p[(i + 1) % p.length]; return `${i ? '' : `${((p[p.length - 1][0] + a[0]) / 2 * R).toFixed(1)} ${((p[p.length - 1][1] + a[1]) / 2 * R).toFixed(1)}`}Q${(a[0] * R).toFixed(1)} ${(a[1] * R).toFixed(1)} ${((a[0] + b[0]) / 2 * R).toFixed(1)} ${((a[1] + b[1]) / 2 * R).toFixed(1)}`; }).join('')}Z`;
const C = ['#ff5a4f', '#ffc531', '#2fc6a8', '#5b8cff'], D = ['#b8322c', '#c48a0e', '#13806c', '#2f55b8'];
const HO = YR.flatMap((d, n) => dig(d, [13, 14, 13, 18][n]).map(([x, y], i) => ({x: 290 + n * 365 + x * 2.35, y: 210 + y * 2.9, n, i, p: PL(n * 40 + i + 5), q: 29 + r() * 7, a: r() * 360})));
const EX = Array.from({length: 26}, (_, i) => ({x: r() * W, y: r() * H, p: PL(900 + i), q: 15 + r() * 14, a: r() * 360})).filter((e) => HO.every((h) => Math.hypot(h.x - e.x, h.y - e.y) > 95));
const BO = Array.from({length: 13 * 8}, (_, i) => [(i % 13) * 155 + 30, Math.floor(i / 13) * 150 + 20]);
/** Batu pegangan dinding panjat membentuk 2028 dengan quickdraw berayun dan nyalaan laluan. */
export const N0682ClimbingWall: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#59636e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b96a3" /><stop offset="1" stopColor="#4a535e" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2f5f8" /><stop offset="1" stopColor="#8f9aa6" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M0 0H620L480 620L0 700ZM1340 0H1920V560L1500 640Z" fill="#fff" opacity={0.07} /><path d="M480 620L1500 640L1380 1080H560Z" fill="#000" opacity={0.08} /><path d="M620 0L480 620L0 700M480 620L560 1080M480 620L1500 640L1340 0M1500 640L1920 560M1500 640L1380 1080" stroke="#3c444e" strokeWidth={5} fill="none" opacity={0.6} />
{BO.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={7} fill="#343b44" /><circle cx={x - 1.5} cy={y - 1.5} r={4} fill="#59636e" /></g>)}{Array.from({length: 30}, (_, i) => <path key={i} d={`M${(i * 263) % 1860} ${(i * 149) % 1040}q20 -14 42 -4`} stroke="#fff" strokeWidth={9} opacity={0.08} fill="none" strokeLinecap="round" />)}
{EX.map((e, i) => <g key={i} transform={`translate(${e.x} ${e.y}) rotate(${e.a})`}><path d={sm(e.p, e.q)} fill="#2b3138" transform="translate(5 8)" opacity={0.5} /><path d={sm(e.p, e.q)} fill="#aab4be" /><circle r={5} fill="#4a535e" /></g>)}
{HO.map((h, k) => { const g = pulse(t * 2, md((h.n + h.i / 18) / 4), 0.07); return <g key={k} transform={`translate(${h.x} ${h.y})`}><g transform={`rotate(${h.a})`}><path d={sm(h.p, h.q * 1.5 * (1 + g * 0.1))} fill="#fff" opacity={0.3 * g} /><path d={sm(h.p, h.q * 1.16)} fill="#20262c" transform={`rotate(${-h.a}) translate(7 12) rotate(${h.a})`} opacity={0.45} /><path d={sm(h.p, h.q * 1.16)} fill={D[h.n]} /></g><g transform={`translate(-3 -5) rotate(${h.a})`}><path d={sm(h.p, h.q)} fill={C[h.n]} /><path d={sm(h.p, h.q * 0.62)} fill="#fff" opacity={0.18 + 0.4 * g} /></g><circle r={6.5} fill="#20262c" /><circle r={3} fill="#9aa5b0" /></g>; })}
{[[960, 60, 0], [140, 330, 0.3], [1800, 250, 0.6]].map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, p) * 10})`}><circle r={15} fill="url(#m)" /><ellipse cy={34} rx={17} ry={30} fill="none" stroke="url(#m)" strokeWidth={8} /><rect x={-9} y={56} width={18} height={86} rx={5} fill={C[i]} /><path d="M0 62V136" stroke="#fff" strokeWidth={3} strokeDasharray="6 5" /><ellipse cy={166} rx={19} ry={32} fill="none" stroke="url(#m)" strokeWidth={8} /></g>)}
<path d={`M${140 + wave(t, 2, 0.3) * 30} 1100C${170 + wave(t, 2, 0.1) * 40} 860 ${100 + wave(t, 2, 0.2) * 40} 700 ${140 - wave(t, 2, 0.3) * 32} 510`} stroke="#ff8a3c" strokeWidth={13} fill="none" /><path d={`M${140 + wave(t, 2, 0.3) * 30} 1100C${170 + wave(t, 2, 0.1) * 40} 860 ${100 + wave(t, 2, 0.2) * 40} 700 ${140 - wave(t, 2, 0.3) * 32} 510`} stroke="#3a2a60" strokeWidth={13} strokeDasharray="7 19" fill="none" />
<path d="M0 1030H1920V1080H0Z" fill="#2540a8" /><path d="M0 1030H1920" stroke="#5b8cff" strokeWidth={6} />
      </svg>
    </AbsoluteFill>
  );
};
