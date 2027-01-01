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
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const r = mulberry32(762);
const TG = YR.map((d, n) => { const p = dig(d, 30).map(([x, y]) => [[140, 480, 1210, 1550][n] + x * 2.3, 330 + y * 2.7]); return p; });
const bolt = (a: number[], b: number[], s: number, j: number) => { const q = mulberry32(s), n = 13, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return Array.from({length: n + 1}, (_, i) => { const u = i / n, k = Math.sin(Math.PI * u) * j, e = (q() - 0.5) * k; return [a[0] + dx * u - (dy / L) * e, a[1] + dy * u + (dx / L) * e - Math.sin(Math.PI * u) * 40]; }); };
/** Gegelung Tesla memanah arka elektrik ke digit logam 2028. */
export const N0762TeslaArcs: React.FC = () => {
  const t = useT();
  const k = Math.floor(md(t) * 60), al = 1 - md(t * 60) * 0.5, AC = [0, 1, 2, 3].map((i) => { const s = k * 7 + i * 131, q = mulberry32(s + 1), n = (i + Math.floor(k / 3)) % 4, p = TG[n][Math.floor(q() * 30)], a0 = n < 2 ? Math.PI + (q() - 0.5) * 1.2 : (q() - 0.5) * 1.2, a = [960 + Math.cos(a0) * 190, 300 + Math.sin(a0) * 62]; return {n, p, m: bolt(a, p, s, 150), b: bolt(a, [p[0] + (q() - 0.5) * 300, p[1] + 180 + q() * 200], s + 9, 190)}; });
  const gl = (n: number) => 0.35 + 0.35 * (0.5 + 0.5 * wave(t, 10, n * 0.27)) + (AC.some((a) => a.n === n) ? 0.3 : 0);
  return (
    <AbsoluteFill style={{background: '#0d0a1e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.3" r="0.8"><stop offset="0" stopColor="#4a2f9c" /><stop offset="0.5" stopColor="#1f1648" /><stop offset="1" stopColor="#0a0718" /></radialGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f2ff" /><stop offset="0.5" stopColor="#8a86b0" /><stop offset="1" stopColor="#3c3860" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a3c1a" /><stop offset="0.35" stopColor="#f0a468" /><stop offset="1" stopColor="#6b3012" /></linearGradient><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#b9b6d8" /><stop offset="1" stopColor="#45416c" /></linearGradient><radialGradient id="h"><stop offset="0" stopColor="#c9a8ff" stopOpacity="0.8" /><stop offset="1" stopColor="#8f5fff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V860`} stroke="#2c2160" strokeWidth={4} opacity={0.7} />)}<path d="M0 860H1920V1080H0Z" fill="#120d28" /><path d="M0 860H1920" stroke="#5a48a0" strokeWidth={5} />
<circle cx={960} cy={300} r={560} fill="url(#h)" opacity={0.45 + 0.2 * wave(t, 10)} />
{YR.map((d, n) => { const x = [140, 480, 1210, 1550][n]; return <g key={n}><ellipse cx={x + 115} cy={880} rx={170} ry={18} fill="#8f5fff" opacity={0.3 * gl(n)} /><path d={`M${x + 115} 770V866M${x + 30} 870H${x + 200}`} stroke="#5a5680" strokeWidth={17} strokeLinecap="round" /><g transform={`translate(${x} 330) scale(2.3 2.7)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={DP[d]} stroke="#b08cff" strokeWidth={46} opacity={0.16 * gl(n)} /><path d={DP[d]} stroke="#16102e" strokeWidth={31} transform="translate(2.4 3.4)" /><path d={DP[d]} stroke="url(#m)" strokeWidth={28} /><path d={DP[d]} stroke="#e8dcff" strokeWidth={6} opacity={gl(n)} transform="translate(-5 -5)" /></g></g>; })}
<path d="M800 860H1120L1080 800H840Z" fill="#3c3860" /><rect x={880} y={380} width={160} height={424} rx={14} fill="url(#c)" />{Array.from({length: 35}, (_, i) => <path key={i} d={`M880 ${390 + i * 12}H1040`} stroke="#5c2810" strokeWidth={3.4} opacity={0.75} />)}<ellipse cx={960} cy={800} rx={150} ry={26} fill="none" stroke="#f0a468" strokeWidth={13} /><ellipse cx={960} cy={770} rx={150} ry={26} fill="none" stroke="#c97a40" strokeWidth={13} /><ellipse cx={960} cy={300} rx={212} ry={82} fill="url(#t)" /><ellipse cx={960} cy={276} rx={120} ry={26} fill="#fff" opacity={0.5} />
{AC.map((a, i) => <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={al}>{[[a.b, 0.5], [a.m, 1]].map(([p, w]: any, q) => <g key={q}><path d={`M${pt(p)}`} stroke="#8f5fff" strokeWidth={30 * w} opacity={0.18} /><path d={`M${pt(p)}`} stroke="#b99cff" strokeWidth={13 * w} opacity={0.6} /><path d={`M${pt(p)}`} stroke="#fff" strokeWidth={5.5 * w} /></g>)}<circle cx={a.p[0]} cy={a.p[1]} r={40} fill="url(#h)" /><circle cx={a.p[0]} cy={a.p[1]} r={11} fill="#fff" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
