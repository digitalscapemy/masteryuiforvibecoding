import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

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
const CELL0 = Array.from({length: 27}, (_, j) => Array.from({length: 27}, (_, i) => [i - 13, j - 13])).flat().filter(([i, j]) => Math.hypot(i, j) < 13.2);
const LN = YR.flatMap((d, n) => { const a = (d === 2 ? dig(2, 60) : dig(d, 80).concat([dig(d, 1)[0]])).map(([x, y]) => [532 + n * 224 + x * 1.7, 385 + y * 1.95]); return [a]; });
const LEN = LN.map((l) => l.length + 8), TOT = LEN.reduce((a, b) => a + b, 0);
/** Laser mengukir 2028 pada wafer silikon berwarna pelangi. */
export const N0763WaferLaser: React.FC = () => {
  const t = useT();
  const T = md(t + 0.55), q = cl((T - 0.02) / 0.5) * TOT, fd = 1 - ss(0.84, 0.97, T), on0 = T > 0.02 && T < 0.52; let acc = 0, bx = 532, by = 480, on = false; const cut = LN.map((l, n) => { const a = acc; acc += LEN[n]; const k = cl((q - a) / l.length); if (q >= a && q < acc) { const e = along(l, k), nx = LN[n + 1]?.[0] ?? [1400, 200], g = ss(0, 1, (q - a - l.length) / 8); bx = e[0] + (nx[0] - e[0]) * g; by = e[1] + (nx[1] - e[1]) * g; on = g <= 0 && on0; } return Math.floor(k * (l.length - 1)); });
  const rot = wave(t, 1) * 5;
  return (
    <AbsoluteFill style={{background: '#0c0e14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="r" x1={0.1 + 0.15 * wave(t, 1)} y1="0" x2={0.9 + 0.15 * wave(t, 1)} y2="1">{['#5a6cff', '#8f5fe8', '#e05fb0', '#ff8f6a', '#ffd86a', '#7fe8a0', '#4fc8e8', '#5a6cff'].map((c, i) => <stop key={i} offset={i / 7} stopColor={c} />)}</linearGradient><radialGradient id="d"><stop offset="0" stopColor="#1a1f2c" stopOpacity="0.15" /><stop offset="0.8" stopColor="#141824" stopOpacity="0.5" /><stop offset="1" stopColor="#0c0e14" stopOpacity="0.75" /></radialGradient><radialGradient id="g" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#2c3446" /><stop offset="1" stopColor="#0a0c12" /></radialGradient><radialGradient id="h"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#ff6a5a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff3a2a" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 25}, (_, i) => <circle key={i} cx={i * 80} cy={40} r={4} fill="#3c465c" />)}{Array.from({length: 25}, (_, i) => <circle key={i} cx={i * 80} cy={1040} r={4} fill="#3c465c" />)}<circle cx={974} cy={566} r={500} fill="#000" opacity={0.5} /><circle cx={960} cy={540} r={506} fill="#5c6478" /><path d="M960 1046L936 1030H984Z" fill="#0c0e14" /><circle cx={960} cy={540} r={496} fill="url(#r)" />
<g transform={`rotate(${rot * 0} 960 540)`}>{CELL0.map(([i, j], k) => { const s = pulse(t * 2, md((i + j) / 54 + 0.5), 0.06); return <g key={k}><rect x={960 + i * 36 - 16} y={540 + j * 36 - 16} width={32} height={32} fill="#10131c" opacity={0.38 - s * 0.25} /><path d={`M${960 + i * 36 - 10} ${540 + j * 36 - 6}h12M${960 + i * 36 - 10} ${540 + j * 36 + 2}h18M${960 + i * 36 + 6} ${540 + j * 36 - 10}v8`} stroke="#fff" strokeWidth={2} opacity={0.2 + s * 0.4} /></g>; })}</g><circle cx={960} cy={540} r={496} fill="url(#d)" /><path d={`M${560 + wave(t, 1) * 60} 250A496 496 0 0 1 ${900 + wave(t, 1) * 60} 50L${1180 + wave(t, 1) * 60} 900L${900 + wave(t, 1) * 60} 1030Z`} fill="#fff" opacity={0.09} />
<g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={fd}>{LN.map((l, n) => cut[n] > 0 && <g key={n}><path d={`M${pt(l.slice(0, cut[n] + 1))}`} stroke="#07080c" strokeWidth={52} opacity={0.75} /><path d={`M${pt(l.slice(0, cut[n] + 1))}`} stroke="#ff8a5a" strokeWidth={36} opacity={0.35} /><path d={`M${pt(l.slice(0, cut[n] + 1))}`} stroke="#fff3e0" strokeWidth={25} /><path d={`M${pt(l.slice(Math.max(0, cut[n] - 8), cut[n] + 1))}`} stroke="#ff5a3a" strokeWidth={28} opacity={on && q < LEN.slice(0, n + 1).reduce((a, b) => a + b, 0) ? 0.85 : 0} /></g>)}</g>
{on && <g><path d={`M${bx - 5} ${by}L${1500 - 9} -20H${1500 + 9}L${bx + 5} ${by}Z`} fill="#ff4a3a" opacity={0.9} /><path d={`M${bx - 16} ${by}L${1470} -20H${1530}L${bx + 16} ${by}Z`} fill="#ff4a3a" opacity={0.22} /><circle cx={bx} cy={by} r={70 + 16 * wave(t, 30)} fill="url(#h)" />{Array.from({length: 11}, (_, i) => { const u = md(t * 40 + i / 11), a = -0.4 - i * 0.23; return <circle key={i} cx={bx + Math.cos(a * 1.1) * u * 110} cy={by + Math.sin(a) * u * 120 + u * u * 90} r={5 * (1 - u) + 1} fill="#ffe0a8" opacity={1 - u} />; })}</g>}<path d="M1400 -20H1600L1570 60H1430Z" fill="#8a94ac" /><path d="M1460 60H1540L1520 96H1480Z" fill="#c9d2e4" />
      </svg>
    </AbsoluteFill>
  );
};
