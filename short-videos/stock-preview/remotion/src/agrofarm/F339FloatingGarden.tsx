import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache naif: baris rakit sayur terapung di tasik dari sudut serong; satu rakit bunga hanyut melintasi saluran. */
const A = -0.36, cA = Math.cos(A), sA = Math.sin(A), K = 0.62; // paksi u (panjang rakit) dan v (merentas)
const to = (u: number, v: number, z = 0): [number, number] => [960 + u * cA + v * 0.52, 540 + u * sA * 0.9 + v * K - z];
const pt = (u: number, v: number, z = 0) => to(u, v, z).map((n) => n.toFixed(1)).join(' ');
const r = mulberry32(83);
const KIND = ['kobis', 'terung', 'bunga', 'salad', 'tomato'] as const;
type Raft = {v: number; w: number; u0: number; u1: number; k: (typeof KIND)[number]; ph: number};
const RAFT: Raft[] = [-760, -590, -420, -250, 60, 230, 400, 570].flatMap((v, j) => { const c = -300 + r() * 500, g = 60; return [{v, w: 104, u0: -1500, u1: c - g, k: KIND[(j * 2) % 5], ph: r()}, {v, w: 104, u0: c + g, u1: 1500, k: KIND[(j * 2 + 3) % 5], ph: r()}]; });
const STR = Array.from({length: 90}, () => ({u: -1500 + r() * 3000, v: -900 + r() * 1800, l: 40 + r() * 130, c: r(), ph: r()}));
const Plant: React.FC<{k: (typeof KIND)[number]; x: number; y: number; s: number; w: number; n: number}> = ({k, x, y, s, w, n}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}>
    <ellipse cx={4} cy={5} rx={26} ry={10} fill="#1d3d33" opacity={0.35} />
    {k === 'kobis' && <g><path d={`M-28 0C-38 -20 -20 -34 ${w} -30C22 -36 38 -18 28 0C16 12 -16 12 -28 0Z`} fill="#6fae6a" /><path d={`M-18 -4C-22 -20 -8 -28 ${w} -25C14 -28 22 -14 18 -3C10 5 -10 5 -18 -4Z`} fill="#b4d99a" /><path d={`M-8 -8C-6 -18 8 -20 12 -10M${w - 2} -24V-6`} stroke="#6fae6a" strokeWidth={3} fill="none" /></g>}
    {k === 'salad' && <g><path d={`M0 4C-34 0 -36 -24 ${-22 + w} -34C-14 -26 -6 -24 0 -12C4 -28 14 -34 ${24 + w} -36C38 -20 30 0 0 4Z`} fill="#a7cf4f" /><path d={`M0 2C-14 -6 -14 -22 ${-6 + w} -36C6 -26 10 -10 0 2Z`} fill="#d3e98a" /></g>}
    {k === 'terung' && <g><path d={`M0 4C-30 -6 -30 -34 ${-18 + w} -46C2 -40 6 -20 0 4C6 -24 18 -40 ${34 + w} -40C36 -18 22 0 0 4Z`} fill="#3f8a63" />{n % 2 === 0 ? <g transform={`rotate(${w * 2})`}><path d="M10 -22C20 -20 22 -2 14 6C6 8 2 -8 10 -22Z" fill="#5b3a8f" /><path d="M9 -16C6 -8 6 -2 9 2" stroke="#a98ad6" strokeWidth={3} fill="none" /></g> : <circle cx={-10 + w} cy={-34} r={7} fill="#c9a4ea" />}</g>}
    {k === 'tomato' && <g><path d={`M0 4L${w * 0.5} -56`} stroke="#8a5a34" strokeWidth={4} /><path d={`M0 0C-30 -8 -28 -36 ${-10 + w} -54C22 -52 34 -20 0 0Z`} fill="#4f9a52" />{[[-12, -14], [10, -24], [-4, -38]].map(([a, b], i) => <circle key={i} cx={a + w * 0.5} cy={b} r={8.5} fill={(i + n) % 3 ? '#e2492f' : '#f2a03a'} />)}</g>}
    {k === 'bunga' && <g><path d={`M-12 4L${-14 + w} -34M10 4L${14 + w} -44`} stroke="#4f9a52" strokeWidth={4} />{[[-14, -34], [14, -44], [2, -20]].map(([a, b], i) => <g key={i} transform={`translate(${a + w} ${b})`}>{[0, 1, 2, 3, 4].map((q) => <circle key={q} cx={Math.cos((q / 5) * TAU) * 8} cy={Math.sin((q / 5) * TAU) * 8} r={7.5} fill={['#f5a623', '#ffcf4a', '#ef6f4f'][(i + n) % 3]} />)}<circle r={5} fill="#7a3a1c" /></g>)}</g>}
  </g>
);
export const F339FloatingGarden: React.FC = () => {
  const t = useT();
  const raft = (R: Raft, i: number) => {
    const b = wave(t, 1, R.ph) * 6, du = wave(t, 1, R.ph + 0.25) * 10, n = Math.floor((R.u1 - R.u0) / 58);
    const q = (u: number, v: number, z = 0) => pt(u + du, v, z + b);
    return <g key={i}>
      <path d={`M${pt(R.u0 + du - 14, R.v - 8, -26)}L${pt(R.u1 + du - 14, R.v - 8, -26)}L${pt(R.u1 + du - 14, R.v + R.w + 8, -26)}L${pt(R.u0 + du - 14, R.v + R.w + 8, -26)}Z`} fill="#164a5a" opacity={0.4} />
      <path d={`M${q(R.u0, R.v + R.w, 14)}L${q(R.u1, R.v + R.w, 14)}L${q(R.u1, R.v + R.w, -8)}L${q(R.u0, R.v + R.w, -8)}Z`} fill="#8a5a34" /><path d={`M${q(R.u1, R.v, 14)}L${q(R.u1, R.v + R.w, 14)}L${q(R.u1, R.v + R.w, -8)}L${q(R.u1, R.v, -8)}Z`} fill="#6b4224" />
      <path d={`M${q(R.u0, R.v, 14)}L${q(R.u1, R.v, 14)}L${q(R.u1, R.v + R.w, 14)}L${q(R.u0, R.v + R.w, 14)}Z`} fill="#5f7a3a" /><path d={`M${q(R.u0 + 8, R.v + 14, 15)}L${q(R.u1 - 8, R.v + 14, 15)}L${q(R.u1 - 8, R.v + R.w - 14, 15)}L${q(R.u0 + 8, R.v + R.w - 14, 15)}Z`} fill="#4a3322" />
      {[0, 1].map((row) => Array.from({length: n}, (_, k) => { const u = R.u0 + 34 + k * 58 + row * 22, p = to(u + du, R.v + 32 + row * 42, 16 + b); if (u > R.u1 - 24 || p[0] < -60 || p[0] > 1980 || p[1] < -60 || p[1] > 1150) return null; return <Plant key={`${row}${k}`} k={R.k} x={p[0]} y={p[1]} s={0.92 + 0.12 * ((k * 7 + row * 3) % 4) / 3} w={wave(t, 2, -p[0] / 1500 + 0.1 * row) * 5} n={k + row} />; }))}
    </g>;
  };
  // rakit bunga hanyut di saluran tengah
  const uB = -1650 + t * 3300, vB = -70, bb = wave(t, 3) * 3, bp = (u: number, v: number, z = 0) => pt(uB + u, vB + v, z + bb);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#3a94a6'}}>
      <defs><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fd0c9" /><stop offset="0.5" stopColor="#3f9fae" /><stop offset="1" stopColor="#1f6f8a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#w)" />
      {STR.map((s, i) => { const d = wave(t, 1, s.ph) * 26; return <path key={i} d={`M${pt(s.u + d, s.v)}L${pt(s.u + d + s.l, s.v)}`} stroke={s.c > 0.6 ? '#c9efe2' : s.c > 0.3 ? '#2a7f95' : '#6fc0c0'} strokeWidth={5 + s.c * 7} strokeLinecap="round" opacity={0.42} />; })}
      {RAFT.filter((q) => q.v < -100).map(raft)}
      {/* bot sayur */}
      <g>
        {[0, 1, 2, 3].map((i) => { const u = (t * 6 + i / 4) % 1; return <path key={i} d={`M${bp(-150 - u * 260, 14 - u * 46, -8)}L${bp(-120 - u * 220, 42, -8)}L${bp(-150 - u * 260, 70 + u * 46, -8)}`} stroke="#eafff4" strokeWidth={7 * (1 - u) + 1} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7 * (1 - u)} />; })}
        <path d={`M${bp(-170, 42, -20)}Q${bp(0, -26, -20)} ${bp(180, 42, -20)}Q${bp(0, 124, -20)} ${bp(-170, 42, -20)}Z`} fill="#164a5a" opacity={0.42} /><path d={`M${bp(-170, 42, 14)}Q${bp(0, 124, 4)} ${bp(180, 42, 16)}L${bp(150, 42, -10)}Q${bp(0, 110, -16)} ${bp(-150, 42, -10)}Z`} fill="#8f3f2a" /><path d={`M${bp(-170, 42, 14)}Q${bp(0, -26, 8)} ${bp(180, 42, 16)}Q${bp(0, 116, 8)} ${bp(-170, 42, 14)}Z`} fill="#d9683f" /><path d={`M${bp(-140, 42, 12)}Q${bp(0, -8, 6)} ${bp(150, 42, 14)}Q${bp(0, 98, 6)} ${bp(-140, 42, 12)}Z`} fill="#5f2f1e" />
        {Array.from({length: 26}, (_, i) => { const u = -100 + (i % 9) * 25, v = 24 + Math.floor(i / 9) * 15, p = to(uB + u, vB + v, 16 + bb + (i % 3) * 3); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}>{[0, 1, 2, 3, 4].map((q) => <circle key={q} cx={Math.cos((q / 5) * TAU) * 9} cy={Math.sin((q / 5) * TAU) * 8} r={8} fill={['#ffcf4a', '#f7f0dc', '#ef6f4f', '#d784c4'][(i * 7) % 4]} />)}<circle r={5} fill="#7a3a1c" /></g>; })}
      </g>
      {RAFT.filter((q) => q.v > -100).map(raft)}
      {/* cahaya air berkelip */}
      {Array.from({length: 34}, (_, i) => { const p = to(-1300 + (i * 331) % 2600, -180 + ((i * 53) % 200)), o = Math.max(0, wave(t, 2, i * 0.23)); return <path key={i} d={`M${p[0] - 14} ${p[1]}h28`} stroke="#fffbe6" strokeWidth={5} strokeLinecap="round" opacity={o * 0.7} />; })}
    </svg>
  );
};
void H;
