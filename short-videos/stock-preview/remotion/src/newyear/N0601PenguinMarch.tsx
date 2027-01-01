import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const S = 3.3, X0 = 190, GX = 405, Y0 = 130;
const PATH = YR.map((d) => dig(d, 260).concat(d === 2 ? [] : [dig(d, 260)[0]]));
const N = [22, 23, 22, 30];
const rr = mulberry32(601);
const CR = Array.from({length: 26}, () => [rr() * W, rr() * H, 60 + rr() * 200, rr() * 6]);
const Peng = ({f}: {f: number}) => (
  <g><ellipse cx={16} cy={2} rx={34} ry={9} fill="#7fa9c4" opacity={0.55} /><path d={`M-15 ${-2 - Math.max(0, f) * 7}h13v6h-13zM2 ${-2 - Math.max(0, -f) * 7}h13v6h-13z`} fill="#e98a2b" />
    <path d="M-22 -6C-32 -40 -22 -82 0 -84C22 -82 32 -40 22 -6Z" fill="#1d2738" /><path d="M-14 -6C-22 -34 -14 -58 0 -58C14 -58 22 -34 14 -6Z" fill="#fbfdff" /><path d="M-14 -56Q0 -46 14 -56L11 -66H-11Z" fill="#f6b93c" />
    <path d={`M-22 -50Q${-38 - f * 5} -30 -27 -14ZM22 -50Q${38 - f * 5} -30 27 -14Z`} fill="#121a28" /><circle cx={-7} cy={-71} r={2.6} fill="#fff" /><circle cx={7} cy={-71} r={2.6} fill="#fff" /><path d="M-5 -67h10l-5 8z" fill="#f08a24" /></g>
);
/** Penguin maharaja berjalan beratur mengikut laluan berbentuk 2028 di padang ais. */
export const N0601PenguinMarch: React.FC = () => {
  const t = useT();
  const all = YR.flatMap((d, n) => Array.from({length: N[n]}, (_, k) => { const u = md((k + t * 4) / N[n]), [x, y] = along(PATH[n], u), e = d === 2 ? cl(Math.min(u, 1 - u) * 16) : 1; return {x: X0 + n * GX + x * S, y: Y0 + y * S + 50, e, k: u * 27 + n * 0.3}; })).sort((a, b) => a.y - b.y);
  return (
    <AbsoluteFill style={{background: '#cfe6f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6fbff" /><stop offset="0.55" stopColor="#d3e8f4" /><stop offset="1" stopColor="#a5cbe2" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
{CR.map(([x, y, l, a], i) => <path key={i} d={`M${x} ${y}q${l * 0.4} ${Math.sin(a) * 26} ${l} ${Math.cos(a) * 30}l-${l * 0.3} ${16}q-${l * 0.4} 0 -${l * 0.7} -16z`} fill={i % 2 ? '#fff' : '#b6d5e8'} opacity={0.6} />)}
{YR.map((d, n) => <path key={n} d={DP[d]} transform={`translate(${X0 + n * GX} ${Y0 + 46}) scale(${S})`} fill="none" stroke="#a9cbe0" strokeWidth={21} strokeLinecap="round" opacity={0.75} />)}
<path d="M0 1080V960Q300 900 620 950T1240 940T1920 900V1080Z" fill="#8fbcd8" opacity={0.5} />
{all.map((p, i) => <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(7 * wave(t, 16, p.k)).toFixed(1)}) scale(${(0.8 * p.e).toFixed(2)})`}><Peng f={wave(t, 16, p.k + 0.2)} /></g>)}
{Array.from({length: 60}, (_, i) => { const u = md(i * 0.137 + t * (1 + (i % 2))); return <circle key={i} cx={md(i * 331 - u * 300, W)} cy={u * 1120 - 20} r={3 + (i % 4) * 1.6} fill="#fff" opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
