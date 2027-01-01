import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** atlas sel sebagai taman bulat corak tekapan | bulatan membuka */
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const CS = [[190, 200, 170], [540, 150, 140], [860, 260, 190], [1240, 170, 165], [1600, 230, 200], [1870, 90, 120], [110, 560, 130], [400, 480, 175], [1110, 530, 200], [1480, 600, 165], [1800, 530, 165], [720, 610, 150], [210, 900, 190], [560, 890, 165], [930, 920, 180], [1290, 930, 160], [1640, 930, 190], [1900, 850, 110]], PL = [['#c8553d', '#f3d9b1', '#2f4b4e'], ['#2f6f73', '#f0c27b', '#fbf3e4'], ['#e3a13c', '#7b3b2e', '#fbf3e4'], ['#6b7f4a', '#f6e3c5', '#c8553d'], ['#3c4a6b', '#e9b9a0', '#fbf3e4'], ['#a85b6b', '#fbe6d2', '#3a3a4c']];
const S0: React.FC = () => {
  const t = useT();
return <>
  <rect width={W} height={H} fill="#efe2cb" />
  {CS.map(([x, y, r], i) => { const P = PL[i % 6], b = 0.93 + 0.07 * wave(t, 2, i * 0.17), a = (i % 2 ? 1 : -1) * t * 360 / [6, 8, 12, 5][i % 4] * (i % 4 === 2 ? 2 : 1), op = 0.62 + 0.3 * wave(t, 1, i * 0.23), n = [6, 8, 12, 5][i % 4]; return <g key={i} transform={`translate(${x} ${y}) scale(${b})`}>
    <path d={blob(9, 13, r, r, i + 3, 0.05)} fill="#4a3420" opacity={0.28} /><path d={blob(0, 0, r, r, i + 3, 0.05)} fill={P[0]} /><path d={blob(0, 0, r * 0.88, r * 0.88, i + 40, 0.05)} fill={P[1]} />
    <g transform={`rotate(${a})`}>{N(n).map((j) => <g key={j} transform={`rotate(${j * 360 / n})`}>{i % 4 === 0 ? <ellipse cy={-r * 0.55} rx={r * 0.2} ry={r * 0.3 * op * 1.3} fill={P[2]} /> : i % 4 === 1 ? <><circle cy={-r * 0.64} r={r * 0.15 * op * 1.4} fill={P[0]} /><circle cy={-r * 0.64} r={r * 0.07} fill={P[2]} /></> : i % 4 === 2 ? <path d={`M0 ${-r * 0.82}L${r * 0.12} ${-r * 0.35}H${-r * 0.12}Z`} fill={j % 2 ? P[0] : P[2]} /> : <path d={`M0 0Q${r * 0.5 * op} ${-r * 0.45} 0 ${-r * 0.82}Q${-r * 0.5 * op} ${-r * 0.45} 0 0Z`} fill={P[2]} stroke={P[0]} strokeWidth={4} />}</g>)}</g>
    <path d={blob(4, 6, r * 0.33, r * 0.33, i + 80, 0.07)} fill="#4a3420" opacity={0.25} /><path d={blob(0, 0, r * 0.33, r * 0.33, i + 80, 0.07)} fill={i % 2 ? P[0] : P[2]} /><circle r={r * 0.17 * (0.7 + 0.5 * op)} fill={P[1]} /><circle r={r * 0.06} fill={P[0]} /></g>; })}
  <Gr c="#3a2412" o={0.16} n={900} /><Gr c="#ffffff" o={0.35} n={500} s={8} />
</>;
};

export const Z0639CellAtlas: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
