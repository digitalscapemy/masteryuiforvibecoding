import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const r = mulberry32(761);
const P = YR.flatMap((d, n) => dig(d, [24, 26, 24, 34][n]).map(([x, y]) => ({x: 430 + n * 285 + x * 2.0 + (r() - 0.5) * 9, y: 310 + y * 2.9 + (r() - 0.5) * 9, q: 17 + r() * 11, n, p: r(), d: r()})));
const SAT = Array.from({length: 46}, () => { const a = r() * TAU, k = Math.sqrt(r()) * 470; return [960 + Math.cos(a) * k * 1.52, 540 + Math.sin(a) * k * 0.98, 4 + r() * 9, r()]; });
const C = [['#ffe9a8', '#e8a62c', '#a8660a'], ['#ffc9c0', '#e0584c', '#8f1f20'], ['#d6f5c0', '#6fb54a', '#2f6a1c'], ['#ffe0f0', '#d8609c', '#862456']];
/** Koloni bakteria tumbuh membentuk 2028 dalam piring petri, pandangan makro. */
export const N0761PetriColonies: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), g = (d: number, n: number) => ss(0.02 + n * 0.05 + d * 0.14, 0.26 + n * 0.05 + d * 0.16, T) * (1 - ss(0.82 + d * 0.06, 0.95 + d * 0.04, T));
  return (
    <AbsoluteFill style={{background: '#20262e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="a" cx="0.42" cy="0.38" r="0.75"><stop offset="0" stopColor="#fbeccb" /><stop offset="0.7" stopColor="#ecd09a" /><stop offset="1" stopColor="#c79c5c" /></radialGradient>{C.map((c, i) => <radialGradient key={i} id={'c' + i} cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor={c[0]} /><stop offset="0.5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}<linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#37424e" /><stop offset="1" stopColor="#161b21" /></linearGradient><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.5" stopColor="#b5cbd8" stopOpacity="0.4" /><stop offset="1" stopColor="#fff" stopOpacity="0.7" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#s)" /><ellipse cx={984} cy={572} rx={790} ry={510} fill="#07090c" opacity={0.6} /><ellipse cx={960} cy={540} rx={784} ry={506} fill="#dfe9ef" opacity={0.35} /><ellipse cx={960} cy={540} rx={740} ry={474} fill="url(#a)" />{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={960} cy={540} rx={110 + i * 96} ry={70 + i * 62} fill="none" stroke="#fff4d8" strokeWidth={3} opacity={0.2} />)}
{SAT.map(([x, y, q, p], i) => <g key={i}><circle cx={x + 2} cy={y + 3} r={q} fill="#8a5c20" opacity={0.25} /><circle cx={x} cy={y} r={q * (1 + 0.08 * wave(t, 2, p))} fill="#fdf3dc" opacity={0.8} /></g>)}
{P.map((o, i) => { const k = g(o.d, o.n), R = o.q * k * (1 + 0.05 * wave(t, 3, o.p)); return k > 0.02 && <g key={i}><circle cx={o.x} cy={o.y} r={R * 1.75} fill={C[o.n][1]} opacity={0.15} /><circle cx={o.x + 4} cy={o.y + 6} r={R} fill="#6b4010" opacity={0.35} /></g>; })}{P.map((o, i) => { const k = g(o.d, o.n), R = o.q * k * (1 + 0.05 * wave(t, 3, o.p)); return k > 0.02 && <g key={i}><circle cx={o.x} cy={o.y} r={R} fill={`url(#c${o.n})`} /><circle cx={o.x} cy={o.y} r={R * 0.55} fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.35} /><ellipse cx={o.x - R * 0.34} cy={o.y - R * 0.4} rx={R * 0.26} ry={R * 0.16} fill="#fff" opacity={0.85} /></g>; })}
<ellipse cx={960} cy={540} rx={762} ry={490} fill="none" stroke="url(#r)" strokeWidth={44} /><ellipse cx={960} cy={540} rx={786} ry={508} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} /><path d="M330 330Q500 130 800 82" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.65} /><clipPath id="pc"><ellipse cx={960} cy={540} rx={740} ry={474} /></clipPath><path clipPath="url(#pc)" d={`M${500 + wave(t, 1) * 50} 60L${760 + wave(t, 1) * 50} 60L${560 + wave(t, 1) * 50} 1020L${380 + wave(t, 1) * 50} 900Z`} fill="#fff" opacity={0.09} />
<g transform={`translate(${1660 + wave(t, 1) * 12} ${880 + wave(t, 1, 0.25) * 8}) rotate(-34)`}><rect x={-20} y={-12} width={420} height={24} rx={12} fill="#07090c" opacity={0.5} transform="translate(4 24)" /><rect x={90} y={-13} width={330} height={26} rx={13} fill="#e8553f" /><rect x={-90} y={-3.5} width={190} height={7} fill="#cfd9e0" /><circle cx={-110} r={22} fill="none" stroke="#cfd9e0" strokeWidth={7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
