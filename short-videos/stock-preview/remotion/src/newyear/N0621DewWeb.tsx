import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const r = mulberry32(621);
const CX = 930, CY = 500, SPK = Array.from({length: 22}, (_, i) => (i / 22) * TAU + (r() - 0.5) * 0.1);
const RING = Array.from({length: 17}, (_, j) => { const q = 50 + j * 56; return `M${SPK.map((a, i) => { const b = SPK[(i + 1) % 22] + (i === 21 ? TAU : 0), m = (a + b) / 2; return `${i ? '' : `${CX + Math.cos(a) * q * 1.35} ${CY + Math.sin(a) * q}`}Q${CX + Math.cos(m) * q * 1.25} ${CY + Math.sin(m) * q * 0.93} ${CX + Math.cos(b) * q * 1.35} ${CY + Math.sin(b) * q}`; }).join('')}`; });
const DEW = YR.flatMap((d, n) => dig(d, [24, 27, 24, 34][n]).map(([x, y]) => [300 + n * 345 + x * 2.4, 250 + y * 2.9, 9 + r() * 6, r()]));
const SM = Array.from({length: 260}, () => { const a = SPK[Math.floor(r() * 22)], q = 60 + r() * 900; return [CX + Math.cos(a) * q * 1.35, CY + Math.sin(a) * q, 1.5 + r() * 3.2, r()]; });
/** Sarang labah-labah dengan titisan embun membentuk 2028; labah-labah turun naik pada benang. */
export const N0621DewWeb: React.FC = () => {
  const t = useT();
  const sw = wave(t, 1) * 5, drop = 330 + 190 * wave(t, 1, 0.1), lg = wave(t, 8) * 5;
  return (
    <AbsoluteFill style={{background: '#9fb0a4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e9cf" /><stop offset="0.4" stopColor="#a9bda6" /><stop offset="1" stopColor="#3f5c50" /></linearGradient><radialGradient id="d" cx="0.38" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#dff2ea" stopOpacity="0.75" /><stop offset="0.85" stopColor="#24443a" stopOpacity="0.75" /><stop offset="1" stopColor="#f4fffa" /></radialGradient><radialGradient id="b"><stop offset="0" stopColor="#fff8dc" stopOpacity="0.5" /><stop offset="0.85" stopColor="#fff8dc" stopOpacity="0.28" /><stop offset="1" stopColor="#fff8dc" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
{Array.from({length: 20}, (_, i) => <circle key={i} cx={(i * 373) % 1920 + wave(t, 1, i * 0.17) * 18} cy={(i * 211) % 1080} r={50 + (i * 37) % 110} fill="url(#b)" />)}
<path d="M60 -20Q100 500 30 1100" stroke="#3b2f22" strokeWidth={54} fill="none" /><path d="M1890 -20Q1830 560 1900 1100" stroke="#3b2f22" strokeWidth={46} fill="none" /><path d="M-20 1050Q900 1010 1940 1060" stroke="#4a3b2a" strokeWidth={60} fill="none" />
<g transform={`translate(${sw} ${sw * 0.5}) rotate(${sw * 0.1} ${CX} ${CY})`}><path d={SPK.map((a) => `M${CX} ${CY}L${CX + Math.cos(a) * 1350} ${CY + Math.sin(a) * 1000}`).join('')} stroke="#fff" strokeWidth={2.4} opacity={0.75} fill="none" /><path d={RING.join('')} stroke="#fff" strokeWidth={2} opacity={0.6} fill="none" />
  {SM.map(([x, y, q, p], i) => <circle key={i} cx={x} cy={y} r={q} fill="#fff" opacity={0.55 + 0.4 * wave(t, 2, p)} />)}
  {DEW.map(([x, y, q, p], i) => { const g = pulse(t * 2, x / 1900 * 1, 0.09); return <g key={i} transform={`translate(${x} ${y})`}><circle cx={3} cy={6} r={q * 1.5} fill="#16322a" opacity={0.28} /><circle r={q * 1.45 * (1 + 0.14 * g)} fill="url(#d)" /><circle cx={-q * 0.4} cy={-q * 0.5} r={q * (0.28 + 0.3 * g)} fill="#fff" />{g > 0.2 && <path transform={`scale(${g})`} d="M0 -38Q2 -3 38 0Q2 3 0 38Q-2 3 -38 0Q-2 -3 0 -38Z" fill="#fffbe6" />}</g>; })}</g>
<g transform={`translate(${1720 + wave(t, 1, 0.3) * 14} ${drop})`}><path d={`M0 -40L${-wave(t, 1, 0.3) * 14} ${-drop - 10}`} stroke="#fff" strokeWidth={3} />{[-1, 1].map((s) => [0, 1, 2, 3].map((i) => <path key={s + '' + i} d={`M${s * 14} ${-18 + i * 10}Q${s * (60 + i * 4)} ${-76 + i * 34 + lg * (i % 2 ? 1 : -1)} ${s * (64 - Math.abs(i - 1.5) * 8)} ${-96 + i * 62 + lg * (i % 2 ? 1 : -1)}`} stroke="#2a1d16" strokeWidth={7} fill="none" strokeLinecap="round" />))}<ellipse cy={-10} rx={38} ry={44} fill="#5b3b26" /><path d="M0 -48V20M-24 -30L24 -30M-30 -8H30" stroke="#f0dcb0" strokeWidth={6} /><circle cy={40} r={22} fill="#2a1d16" /><circle cx={-8} cy={48} r={4.5} fill="#fff" /><circle cx={8} cy={48} r={4.5} fill="#fff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
