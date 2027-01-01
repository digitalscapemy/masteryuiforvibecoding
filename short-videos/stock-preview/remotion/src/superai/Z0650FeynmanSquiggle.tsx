import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** rajah interaksi zarah dengan garis beralun | zarah meluncur, gelombang */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const Hn: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => <g><circle cx={x} cy={y} r={r} fill="#f6e8c8" stroke={c} strokeWidth={5} />{N(9).map((i) => { const a = 0.15 + i * 0.09, q = r * (0.9 - i * 0.07); return <path key={i} d={`M${x + Math.cos(a - 0.9) * q} ${y + Math.sin(a - 0.9) * q}A${q} ${q} 0 0 1 ${x + Math.cos(a + 1.5) * q} ${y + Math.sin(a + 1.5) * q}`} stroke={c} strokeWidth={2.6 - i * 0.15} fill="none" />; })}</g>;
const S0: React.FC = () => {
  const t = useT();
const INK = '#4a2f1c', RD = '#b5382a', A = [690, 470], B = [1230, 470], legs = [[[190, 170], A], [A, [190, 800]], [[1730, 170], B], [B, [1730, 800]]];
const wav = (ph: number, am: number) => N(121).map((i) => { const u = i / 120; return [mix(A[0] + 40, B[0] - 40, u), 470 + Math.sin(u * TAU * 7 - ph) * am * Math.sin(Math.PI * u) ** 0.35]; });
const cy = mod(t * 2), ex = ss(0.3, 0.7, cy), im = pulse(cy, 0.28, 0.07), im2 = pulse(cy, 0.72, 0.07);
return <>
  <Bg c={['#f8ecd0', '#efdcb4', '#dcc08c']} r={[960, 440, 1250]} /><path d="M60 60H1860V1020H60ZM80 80H1840V1000H80Z" fill="none" stroke={INK} strokeWidth={4} opacity={0.7} />
  {[[60, 60, 0], [1860, 60, 90], [1860, 1020, 180], [60, 1020, 270]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>{N(6).map((j) => <path key={j} d={`M${20 + j * 14} ${20}A${80 - j * 8} ${80 - j * 8} 0 0 1 20 ${20 + j * 14 + 30}`} stroke={INK} strokeWidth={3} fill="none" />)}<circle cx={34} cy={34} r={8} fill={RD} /></g>)}
  {N(44).map((i) => { const a = (i / 44) * TAU, r1 = 250 + (i % 2) * 14; return <path key={i} d={`M${960 + Math.cos(a) * r1 * 1.55} ${470 + Math.sin(a) * r1}L${960 + Math.cos(a) * (r1 + 34) * 1.55} ${470 + Math.sin(a) * (r1 + 34)}`} stroke={INK} strokeWidth={2.5} opacity={0.35} />; })}
  {legs.map(([p, q], i) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, an = Math.atan2(dy, dx) * 180 / Math.PI; return <g key={i}>{[-7, 0, 7].map((o) => <path key={o} d={`M${p[0] + nx * o} ${p[1] + ny * o}L${q[0] + nx * o} ${q[1] + ny * o}`} stroke={INK} strokeWidth={o ? 2 : 4} />)}{N(3).map((j) => { const u = mod(t * 2 + j / 3); return <path key={j} d="M-16 -18L20 0L-16 18L-6 0Z" fill={INK} transform={`translate(${p[0] + dx * u} ${p[1] + dy * u}) rotate(${an})`} opacity={Math.min(1, u * 8, (1 - u) * 8)} />; })}</g>; })}
  {[0, 9, -9].map((o) => <path key={o} d={sm(wav(TAU * 6 * t, 46))} stroke={RD} strokeWidth={o ? 2 : 7} fill="none" transform={`translate(0 ${o * 1.3})`} />)}
  {(() => { const i = Math.round(ex * 120), p = wav(TAU * 6 * t, 46)[i]; return <g opacity={Math.min(1, pulse(cy, 0.5, 0.22) * 2)}>{N(10).map((j) => <path key={j} d="M0 -34V-52" stroke={RD} strokeWidth={4} transform={`translate(${p[0]} ${p[1]}) rotate(${j * 36})`} strokeLinecap="round" />)}<circle cx={p[0]} cy={p[1]} r={24} fill={RD} stroke="#f6e8c8" strokeWidth={5} /></g>; })()}
  {[[A, im], [B, im2]].map(([P, k]: any, i) => <g key={i}>{N(20).map((j) => <path key={j} d={`M0 ${-64}V${-74 - 50 * k}`} stroke={RD} strokeWidth={4} strokeLinecap="round" transform={`translate(${P[0]} ${P[1]}) rotate(${j * 18 + 9})`} opacity={0.25 + 0.75 * k} />)}<Hn x={P[0]} y={P[1]} r={46 + 8 * k} c={INK} /></g>)}
  {[0, 1].flatMap((s) => [0, 1].map((h) => { const u = h ? ss(0.3, 1, cy) : ss(0, 0.28, cy), P = s ? B : A, o = s ? 1730 : 190; const q = h ? [mix(P[0], o, u), mix(P[1], 800, u)] : [mix(o, P[0], u), mix(170, P[1], u)]; const sd = s ? 0.0 : 0; return <g key={`${s}${h}`} opacity={h ? Math.min(ss(0.3, 0.36, cy), 1 - ss(0.9, 1, cy)) : Math.min(ss(0, 0.06, cy), 1 - ss(0.24, 0.3, cy))}><Hn x={q[0]} y={q[1]} r={30 + sd} c={s ? RD : INK} /></g>; }))}
  <Gr c={INK} o={0.2} n={900} />
</>;
};

export const Z0650FeynmanSquiggle: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
