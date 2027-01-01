import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** taman kimia silikat tumbuh dalam tangki | batang warna tumbuh */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const TW = R(21, 19, (r, i) => { const x = 330 + i * 70 + (r() - 0.5) * 36, h = 220 + r() * 350, n = 7; return {x, h, w: 15 + r() * 15, p: r(), c: ['#ff8a3c', '#ffc53d', '#ff5d73', '#37c9b8', '#3a86e0', '#b06bf0', '#7ed957'][Math.floor(r() * 7)], s: N(n).map(() => (r() - 0.5) * 42), b: N(3).map(() => [0.35 + r() * 0.5, r() > 0.5 ? 1 : -1, 40 + r() * 70]), k: i}; }).sort((a, b) => (a.k * 7 % 5) - (b.k * 7 % 5));
const S0: React.FC = () => {
  const t = useT();
return <>
  <Bg c={['#f6e9d8', '#eed8bd']} /><Sd x={960} y={1000} rx={900} ry={44} c="#5a3a1e" o={0.4} /><rect x={210} y={984} width={1500} height={40} rx={14} fill="#8a5a36" />
  <rect x={250} y={280} width={1420} height={706} rx={22} fill="#bff0ea" /><Bg id="wt" c={['#00000000', '#00000000']} /><defs><linearGradient id="aq" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#c9f6ef" /><stop offset={1} stopColor="#2f9fa8" /></linearGradient><clipPath id="tk"><rect x={262} y={350} width={1396} height={624} rx={10} /></clipPath></defs><rect x={262} y={350} width={1396} height={624} fill="url(#aq)" />
  <g clipPath="url(#tk)">{N(5).map((i) => <path key={i} d={`M${330 + i * 290 + 30 * wave(t, 1, i * 0.2)} 350L${250 + i * 290 + 50 * wave(t, 1, i * 0.2)} 980H${390 + i * 290 + 50 * wave(t, 1, i * 0.2)}L${400 + i * 290 + 30 * wave(t, 1, i * 0.2)} 350Z`} fill="#fff" opacity={0.13} />)}
    {TW.map((q, i) => { const g = 0.5 + 0.5 * ss(0.05, 0.5, mod(t + q.p)) - 0.5 * ss(0.62, 0.98, mod(t + q.p)), P = q.s.map((s, j) => [q.x + s * (j / 6) + wave(t, 1, q.p + j * 0.06) * j * 1.8, 950 - q.h * g * (j / 6)]), d = sm(P), e = P[6], far = (q.k * 7 % 5) < 2; return <g key={i} opacity={far ? 0.55 : 1}><path d={d} stroke={sh(q.c, -0.25)} strokeWidth={q.w + 7} fill="none" strokeLinecap="round" /><path d={d} stroke={q.c} strokeWidth={q.w} fill="none" strokeLinecap="round" /><path d={d} stroke={sh(q.c, 0.45)} strokeWidth={q.w * 0.24} fill="none" strokeLinecap="round" transform={`translate(${-q.w * 0.24} 0)`} />{q.b.map(([u, s, L], j) => { const m = P[Math.round(u * 6)], l = L * ss(0.5, 1, g); return <path key={j} d={`M${m[0]} ${m[1]}q${s * l * 0.7} ${-l * 0.1} ${s * l * 0.75} ${-l}`} stroke={q.c} strokeWidth={q.w * 0.55} fill="none" strokeLinecap="round" />; })}<path d={blob(e[0], e[1], q.w * 0.95, q.w * 0.95, i + 5, 0.15, t, 7)} fill={sh(q.c, 0.2)} />{N(2).map((j) => { const u = mod(t * 2 + j / 2 + q.p); return <circle key={j} cx={e[0] + 8 * Math.sin(u * 9 + i)} cy={e[1] - u * (e[1] - 356)} r={4 + (i % 3) * 2} fill="none" stroke="#fff" strokeWidth={3} opacity={Math.sin(Math.PI * u) * 0.9} />; })}</g>; })}
    {R(3, 130, (r) => [260 + r() * 1400, 940 + r() * 36, 12 + r() * 16, r()]).map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2]} ry={p[2] * 0.7} fill={p[3] > 0.6 ? '#f4dcae' : p[3] > 0.3 ? '#d9b27a' : '#b98b56'} />)}</g>
  <path d={`M262 352Q610 ${344 + 6 * wave(t, 2)} 960 352T1658 352`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.9} /><rect x={250} y={280} width={1420} height={706} rx={22} fill="none" stroke="#7fa6ac" strokeWidth={14} /><path d="M296 380V900M330 380V560" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
</>;
};

export const Z0648CrystalGarden: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
