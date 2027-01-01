import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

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
const P = YR.map((d) => { const p = dig(d, 240); return d === 2 ? p : p.concat([p[0]]); });
const RC = ['#ffd23f', '#ffffff', '#2fd0e8', '#ff8fc0', '#8dff6b'];
const nrm = (A: number[][], u: number) => { const a = along(A, u - 0.006), b = along(A, u + 0.006), k = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2; return [Math.cos(k), Math.sin(k)]; };
/** Trek larian merah dibengkokkan menjadi 2028 dengan titik pacer berlari ikut lorong. */
export const N0651TrackLanes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#3f8f5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="g" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#3f8f5a" /><rect width="60" height="120" fill="#47995f" /></pattern><radialGradient id="v" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#0b2f1c" stopOpacity="0.4" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d={Array.from({length: 130}, (_, i) => `M${(i * 211) % 1920} ${(i * 89) % 1080}l4 -12l5 11`).join('')} stroke="#2f7546" strokeWidth={3} fill="none" />
{YR.map((d, n) => <g key={n} transform={`translate(${255 + n * 395} 170) scale(2.3 3.3)`} fill="none" strokeLinecap="butt" strokeLinejoin="round"><path d={DP[d]} stroke="#123f26" strokeWidth={54} opacity={0.35} transform="translate(4 4)" vectorEffect="non-scaling-stroke" style={{strokeWidth: 150}} />{[[142, '#fff'], [134, '#c9462f'], [84, '#fff'], [79, '#c9462f'], [31, '#fff'], [26, '#c9462f']].map(([w, c]: any, i) => <path key={i} d={DP[d]} stroke={c} vectorEffect="non-scaling-stroke" strokeWidth={w} />)}</g>)}
{YR.map((d, n) => { const A = P[n]; return <g key={n}>{RC.slice(0, 5).map((c, i) => { const lane = (i % 5) - 2, sp = d === 2 ? 1 : 2; return Array.from({length: 7}, (_, k) => { const u = md(t * sp + i * 0.137 + n * 0.1 - k * 0.011), q = along(A, u), m = nrm(A, Math.min(0.99, Math.max(0.01, u))), e = d === 2 ? cl(Math.min(u, 1 - u) * 20) : 1, x = 255 + n * 395 + q[0] * 2.3 + m[0] * lane * 25, y = 170 + q[1] * 3.3 + m[1] * lane * 25; return <circle key={i + '-' + k} cx={x} cy={y} r={(k ? 9 - k : 13) * e} fill={c} opacity={k ? 0.55 - k * 0.07 : 1} stroke={k ? 'none' : '#3a120a'} strokeWidth={3} />; }); })}</g>; })}
{[2, 2].map((_, n) => <g key={n} transform={`translate(${255 + n * 790 + 14} ${170 + 46 * 3.3})`}>{Array.from({length: 12}, (_, i) => <rect key={i} x={-68 + (i % 6) * 23} y={-12 + Math.floor(i / 6) * 12} width={23} height={12} fill={(i + Math.floor(i / 6)) % 2 ? '#111' : '#fff'} />)}</g>)}
<rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
