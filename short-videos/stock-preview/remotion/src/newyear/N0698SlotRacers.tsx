import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const TR = YR.map((d, n) => { const q = d === 2 ? dig(2, 200) : dig(d, 220).concat([dig(d, 1)[0]]); return q.map(([x, y]) => [215 + n * 395 + x * 2.9, 190 + y * 3.7]); });
const C = ['#ff3fa4', '#2ff3ff', '#ffe04a', '#9b6bff'];
/** Trek kereta mainan neon berbentuk 2028 dengan kereta kecil berlumba. */
export const N0698SlotRacers: React.FC = () => {
  const t = useT();
  const car = (n: number, ph: number, sp: number) => { const two = YR[n] === 2, a = md(t * sp + ph), u = two ? 1 - Math.abs(1 - 2 * a) : a, q = along(TR[n], u), b = along(TR[n], cl(u + 0.006)), c = along(TR[n], cl(u - 0.006)); let an = (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI; if (two && a > 0.5) an += 180; return {q, an, u, dir: two && a > 0.5 ? -1 : 1}; };
  return (
    <AbsoluteFill style={{background: '#0a0716'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="g" width="96" height="96" patternUnits="userSpaceOnUse"><path d="M96 0H0V96" fill="none" stroke="#3a1f78" strokeWidth="2.5" opacity="0.6" /></pattern><radialGradient id="v"><stop offset="0" stopColor="#4a1f9c" stopOpacity="0.55" /><stop offset="1" stopColor="#0a0716" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="#0a0716" /><rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#v)" />
{TR.map((l, n) => { const d = `M${pt(l)}`, f = 0.86 + 0.14 * wave(t, 4, n * 0.25); return <g key={n} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={C[n]} strokeWidth={120} opacity={0.1 * f} /><path d={d} stroke={C[n]} strokeWidth={98} opacity={0.2 * f} /><path d={d} stroke={C[n]} strokeWidth={80} opacity={f} /><path d={d} stroke="#fff" strokeWidth={74} opacity={0.5 * f} /><path d={d} stroke="#17102e" strokeWidth={69} /><path d={d} stroke="#2a1f4e" strokeWidth={42} /><path d={d} stroke="#17102e" strokeWidth={38} /><path d={d} stroke={C[n]} strokeWidth={4} strokeDasharray="16 16" opacity={0.75} strokeDashoffset={-t * 32 * 10} /></g>; })}
{[0, 1, 2, 3].flatMap((n) => [[0, 2, '#fff', 0], [0.5, 2, C[(n + 1) % 4], 1]].map(([p, sp, c, k]: any) => { const o = car(n, p + n * 0.13, YR[n] === 2 ? sp / 2 : sp); return <g key={n + '-' + k}>{[1, 2, 3, 4, 5, 6].map((i) => { const u = cl(o.u - o.dir * i * 0.012), q = along(TR[n], YR[n] === 2 ? u : md(o.u - i * 0.012)); return <circle key={i} cx={q[0]} cy={q[1]} r={13 - i * 1.7} fill={c} opacity={0.42 - i * 0.06} />; })}<g transform={`translate(${o.q[0]} ${o.q[1]}) rotate(${o.an}) scale(1.15)`}><path d="M30 0L120 -36V36Z" fill="#fff6c0" opacity={0.18} /><rect x={-26} y={-19} width={12} height={38} rx={4} fill="#000" /><rect x={12} y={-18} width={11} height={36} rx={4} fill="#000" /><path d="M-32 -13H10Q34 -10 36 0Q34 10 10 13H-32Z" fill={c} /><path d="M-10 -8H8Q14 0 8 8H-10Z" fill="#140d28" /><path d="M-36 -16h8v32h-8z" fill={C[n]} /><circle cx={30} cy={-6} r={3.4} fill="#fff" /><circle cx={30} cy={6} r={3.4} fill="#fff" /></g></g>; }))}
{[[90, 120], [1830, 120], [90, 960], [1830, 960]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 1, 2].map((k) => <circle key={k} r={18 + k * 16} fill="none" stroke={C[(i + k) % 4]} strokeWidth={5} opacity={0.35 + 0.5 * Math.max(0, wave(t, 4, -k * 0.2 + i * 0.25))} />)}</g>)}{Array.from({length: 20}, (_, i) => <rect key={i} x={480 + i * 48} y={988} width={34} height={14} rx={7} fill={C[i % 4]} opacity={0.25 + 0.75 * pulse(t * 4, i / 20, 0.12)} />)}
      </svg>
    </AbsoluteFill>
  );
};
