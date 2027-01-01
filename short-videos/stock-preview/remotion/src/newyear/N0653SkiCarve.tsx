import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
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
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const LINE = (() => { const o: number[][] = []; YR.forEach((d, n) => { let q = d === 2 ? dig(2, 90) : d === 0 ? dig(0, 110).concat([dig(0, 1)[0]]).reverse() : dig(8, 150).concat([dig(8, 1)[0]]); if (d === 0) q = [...q.slice(38), ...q.slice(1, 42)]; const a = q.map(([x, y]) => [250 + n * 375 + x * 2.5, 190 + y * 3.3]); if (o.length) { const p = o[o.length - 1], e = a[0]; for (let i = 1; i < 30; i++) { const u = i / 30, s = u * u * (3 - 2 * u); o.push([p[0] + (e[0] - p[0]) * u, p[1] + (e[1] - p[1]) * s]); } } o.push(...a); }); const l = o[o.length - 1]; for (let i = 1; i < 60; i++) o.push([l[0] + i * 13, l[1] - Math.sin(i / 30) * 160]); return o; })();
const M = LINE.length, off = (k: number) => LINE.map((p, i) => { const a = LINE[Math.max(0, i - 2)], b = LINE[Math.min(M - 1, i + 2)], q = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2; return [p[0] + Math.cos(q) * k, p[1] + Math.sin(q) * k]; });
const L1 = off(-13), L2 = off(13);
const TR = [[90, 220, 1], [1830, 160, 0.9], [60, 860, 0.8], [1840, 900, 1.1], [990, 70, 0.55], [1560, 1010, 0.7], [420, 1020, 0.75]];
/** Sepasang ski mengukir 2028 dalam salji segar; jejak terisi semula perlahan-lahan. */
export const N0653SkiCarve: React.FC = () => {
  const t = useT();
  const T = md(t + 0.6), h = cl(T / 0.58), i0 = Math.floor(h * (M - 1)), a = along(LINE, h), b = along(LINE, Math.min(1, h + 0.006)), c = along(LINE, Math.max(0, h - 0.006)), an = (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI, fade = 1 - ss(0.82, 0.99, T);
  return (
    <AbsoluteFill style={{background: '#e6f1f8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfdff" /><stop offset="1" stopColor="#c6deee" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-20 ${180 + i * 210}Q500 ${90 + i * 210} 1000 ${200 + i * 210}T1940 ${150 + i * 210}V1100H-20Z`} fill={i % 2 ? '#fff' : '#d3e6f2'} opacity={0.5} />)}
{i0 > 2 && <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={fade}><path d={`M${pt(LINE.slice(0, i0))}`} stroke="#fff" strokeWidth={66} /><path d={`M${pt(LINE.slice(0, i0))}`} stroke="#b5d2e6" strokeWidth={54} />{[L1, L2].map((l, k) => <g key={k}><path d={`M${pt(l.slice(0, i0))}`} stroke="#5f96bc" strokeWidth={15} /><path d={`M${pt(l.slice(0, i0))}`} stroke="#3c7199" strokeWidth={5} transform="translate(-3 -3)" /></g>)}</g>}
<g transform={`translate(${a[0]} ${a[1]}) rotate(${an})`} opacity={h < 1 ? 1 : 0}>{Array.from({length: 14}, (_, i) => { const u = md(t * 20 + i / 14); return <circle key={i} cx={-60 - u * 90} cy={(i % 2 ? 1 : -1) * (20 + u * 50 + (i % 4) * 8)} r={10 * (1 - u) + 3} fill="#fff" opacity={1 - u} />; })}{[-15, 15].map((y) => <g key={y}><path d={`M-80 ${y}H62Q92 ${y} 98 ${y - 2}Q92 ${y + 11} 62 ${y + 9}H-80Z`} fill="#8fb3cc" transform="translate(6 12)" opacity={0.6} /><path d={`M-84 ${y - 9}H60Q90 ${y - 9} 98 ${y}Q90 ${y + 9} 60 ${y + 9}H-84Z`} fill={y < 0 ? '#ff5a4a' : '#ffb52e'} /><path d={`M-70 ${y}H50`} stroke="#fff" strokeWidth={4} /><rect x={-26} y={y - 8} width={40} height={16} rx={5} fill="#22324a" /></g>)}</g>
{TR.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.2) * 1.5})`}><ellipse cx={36} cy={44} rx={110} ry={92} fill="#7fa9c6" opacity={0.4} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${Array.from({length: 18}, (_, k) => { const q = (k / 18) * TAU, R = (k % 2 ? 0.72 : 1) * (118 - j * 30); return `${(Math.cos(q) * R).toFixed(1)} ${(Math.sin(q) * R).toFixed(1)}`; }).join('L')}Z`} fill={['#1f5a52', '#2f7a68', '#46997e', '#eef8fb'][j]} />)}</g>)}
{Array.from({length: 50}, (_, i) => { const u = md(i * 0.137 + t * (1 + (i % 2))); return <circle key={i} cx={md(i * 293 + u * 160, W)} cy={u * 1140 - 30} r={4 + (i % 4) * 2} fill="#fff" />; })}
      </svg>
    </AbsoluteFill>
  );
};
