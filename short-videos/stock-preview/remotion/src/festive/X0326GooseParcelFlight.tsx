import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** angsa liar membawa bungkusan kecil | formasi V mengepak sayap | langit senja | sisi | gradasi langit grafik | sian, ungu | bawah */
export const X0326GooseParcelFlight: React.FC = () => {
  const t = useT();
  const Gs: React.FC<{x: number; y: number; s: number; p: number}> = ({x, y, s, p}) => { const f = Math.sin(TAU * (t * 9 + p)), g = Math.sin(TAU * (t * 9 + p) - 0.9), dy = -7 * f; return <g transform={tr(x, y + dy, s)}><path d="M-6 24L-20 74M10 24L24 74" stroke="#2b2a5c" strokeWidth={4} /><g transform={`translate(2 74) ${rot(5 * wave(t, 3, p))}`}><rect x={-30} y={0} width={60} height={46} fill="#f2b04a" /><path d="M-6 0H6V46H-6ZM-30 18H30V28H-30Z" fill="#e5487a" /><path d="M0 0q-24 -22 -22 -3q5 7 22 3q24 -22 22 -3q-5 7 -22 3" fill="#e5487a" /></g>
      <path d={`M-6 -8Q20 ${-60 * f} 40 ${-120 * f - 20 * g}Q64 ${-150 * f - 34 * g} 92 ${-160 * f - 60 * g}Q60 ${-96 * f - 26 * g} 44 ${-60 * f}Q36 ${-20 * f} 30 6Z`} fill="#3a4a8c" transform="translate(-34 -6) scale(.8)" /><path d="M-108 6Q-84 -12 -40 -18Q30 -30 76 -10Q40 26 -20 26Q-70 24 -108 6Z" fill="#dfe6f5" /><path d="M-108 6Q-84 -12 -40 -18Q10 -26 50 -18Q-20 -6 -108 6Z" fill="#8f9fd0" /><path d="M-96 2L-140 -10L-132 8L-142 22Z" fill="#2b2a5c" /><path d="M62 -14Q100 -24 130 -34Q150 -44 168 -34L196 -28L168 -22Q150 -16 132 -18Q100 2 70 4Z" fill="#2b2a5c" /><path d="M140 -24Q150 -38 156 -24Q150 -16 140 -24Z" fill="#fff" /><path d="M168 -34L196 -28L168 -22Z" fill="#f2b04a" />
      <path d={`M-30 -14Q-10 ${-70 * f} 10 ${-140 * f - 24 * g}Q30 ${-190 * f - 40 * g} 66 ${-214 * f - 80 * g}Q44 ${-130 * f - 30 * g} 40 ${-80 * f}Q40 ${-30 * f} 36 0Z`} fill="#5f74c0" /><path d={`M-22 -12Q0 ${-64 * f} 14 ${-118 * f - 18 * g}L26 ${-60 * f}L24 -4Z`} fill="#a9b8ea" /></g>; };
  return <Sv bg="#5a4fb8"><defs><G id="b" v s="0 #2f2a7a, .35 #5f58c9, .6 #4fb0dc, .8 #9fe3e0, 1 #ffe0c9" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(4, 50, 3).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 380} r={1.5 + q[2] * 2.5} fill="#fff" opacity={0.5 + 0.4 * wave(t, 2, q[2])} />)}{N(5).map((i) => <path key={i} d={P([...N(33).map((k) => [k * 60, 520 + i * 74 + 30 * Math.sin(TAU * ((k / 32) * (1 + (i % 2)) + t * (i % 2 ? 1 : -1)) + i)]), [1920, 1080], [0, 1080]])} fill={['#7fd0e0', '#9fe0e0', '#c3ece4', '#e6f0e0', '#fbe9d8'][i]} opacity={0.35} />)}
    {[[0.1, 620, 1.3], [0.45, 720, 1], [0.75, 560, 0.8]].map(([p, y, s], i) => <g key={i} transform={tr(2260 - fr(p + t) * 2640, y, s)} opacity={0.5}><path d="M-220 24Q-250 -8 -170 -22Q-140 -74 -60 -50Q0 -100 80 -44Q190 -56 210 -2Q250 24 190 32Z" fill="#fff" /></g>)}
    {[[0, 0], [1, -1], [1, 1], [2, -2], [2, 2], [3, -3], [3, 3]].sort((a, b) => a[1] - b[1]).map(([d, s], i) => <Gs key={i} x={1330 - d * 290 + 24 * wave(t, 1, i * 0.13)} y={340 + s * 66 + 14 * wave(t, 2, i * 0.21)} s={0.74 + s * 0.05} p={i * 0.19} />)}
    {rnd(8, 26, 4).map((q, i) => { const u = fr(q[0] + t * 2); return <path key={i} d={`M${2100 - u * 2300} ${120 + q[1] * 560}h${70 + q[2] * 130}`} stroke="#fff" strokeWidth={3 + q[3] * 3} strokeLinecap="round" opacity={0.4 * Math.sin(u * Math.PI)} />; })}
  </Sv>;
};
