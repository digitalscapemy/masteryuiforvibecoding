import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** runut zarah melengkung keluar dari titik perlanggaran dalam pengesan bulat | ledak, pudar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const CX = 960, CY = 540, TR = [0, 1].map((s) => R(40 + s, 34, (r) => ({a: r() * TAU, k: (r() - 0.5) * 2.6 * (r() > 0.25 ? 1 : 3.4), l: 250 + r() * 210, c: r(), w: 3 + r() * 5}))), CE = R(6, 72, (r) => r());
const pt = (o: any, n: number) => N(n + 1).map((i) => { const u = (i / 40) * o.l, th = o.a + (o.k * u) / 460; return [CX + Math.cos(th) * u, CY + Math.sin(th) * u]; });
const S0: React.FC = () => {
  const t = useT();
return <>
  <rect width={W} height={H} fill="#f6ecd9" />
  <circle cx={CX + 10} cy={CY + 8} r={500} fill="#ffcf4a" /><circle cx={CX} cy={CY} r={446} fill="#f6ecd9" />
  {N(72).map((i) => { const e = Math.max(pulse(t, 0.2, 0.09), pulse(t, 0.7, 0.09)), h = 26 + CE[i] * 90 * e, a = (i / 72) * 360 + 1.2; return <g key={i} transform={`rotate(${a} ${CX} ${CY})`}><rect x={CX - 14} y={CY - 462 - h} width={28} height={h} fill="#e8413c" opacity={0.9} /><rect x={CX - 9} y={CY - 458 - h * 0.7} width={28} height={h * 0.7} fill="#2c4fb5" opacity={0.55} /></g>; })}
  {[120, 210, 330, 440].map((r, i) => <g key={i}><circle cx={CX + 4} cy={CY + 3} r={r} fill="none" stroke="#e8413c" strokeWidth={3} opacity={0.55} strokeDasharray={i % 2 ? '14 10' : undefined} /><circle cx={CX} cy={CY} r={r} fill="none" stroke="#2c4fb5" strokeWidth={4} strokeDasharray={i % 2 ? '14 10' : undefined} transform={`rotate(${(i % 2 ? 1 : -1) * t * 360} ${CX} ${CY})`} /></g>)}
  {TR.map((T, s) => { const q = mod(t - s * 0.5 - 0.08), g = ss(0, 0.16, q), f = 1 - ss(0.32, 0.5, q); return f > 0.01 && g > 0 ? T.map((o, i) => { const p = pt(o, Math.max(1, Math.round(g * 40))), d = sm(p), e = p[p.length - 1], C = o.c > 0.66 ? '#ffb02e' : o.c > 0.33 ? '#e8413c' : '#2c4fb5'; return <g key={`${s}${i}`} opacity={f}><path d={d} fill="none" stroke={o.c > 0.33 ? '#2c4fb5' : '#e8413c'} strokeWidth={o.w} opacity={0.28} transform="translate(6 5)" /><path d={d} fill="none" stroke={C} strokeWidth={o.w} strokeLinecap="round" /><circle cx={e[0]} cy={e[1]} r={o.w * 1.7} fill={C} /></g>; }) : null; })}
  <circle cx={CX} cy={CY} r={22 + 60 * Math.max(pulse(t, 0.08, 0.03), pulse(t, 0.58, 0.03))} fill="#e8413c" /><circle cx={CX - 3} cy={CY - 3} r={13} fill="#2c4fb5" />
  {N(2).map((i) => { const q = mod(t * 2 + 0.84), x = (1 - ss(0, 1, q)) * 960; return q < 1 ? <circle key={i} cx={CX + (i ? x : -x)} cy={CY} r={16} fill="#e8413c" opacity={q > 0.02 ? 1 : 0} /> : null; })}
  <Gr c="#2c4fb5" o={0.2} n={900} /><Gr c="#ffffff" o={0.5} n={500} s={5} />
</>;
};

export const Z0612CalorimeterTracks: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
