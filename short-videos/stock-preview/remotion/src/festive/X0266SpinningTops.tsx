import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** tiga gasing kayu berputar | berputar dan berpresesi, garis warna | lantai licin | sisi rendah | 3D parametrik | pelangi vintaj | atas */
export const X0266SpinningTops: React.FC = () => {
  const t = useT();
  const prof = [[0, 0], [0.12, 0.1], [0.5, 0.34], [0.94, 0.52], [1, 0.58], [0.9, 0.66], [0.56, 0.76], [0.2, 0.82], [0.1, 0.88], [0.1, 1.3], [0.13, 1.36], [0, 1.4]];
  const Top: React.FC<{x: number; y: number; s: number; c: string[]; sp: number; pr: number; ph: number; fl?: boolean}> = ({x, y, s, c, sp, pr, ph, fl}) => { const a = TAU * (pr * t + ph), lean = 11 * Math.sin(a), sq = 0.24 + 0.05 * Math.cos(a), bands = prof.slice(0, -1).map((p, i) => [p, prof[i + 1]]); return <g transform={`translate(${x} ${y}) scale(1 ${fl ? -1 : 1}) rotate(${fl ? lean : lean})`}>{bands.map(([p, q], i) => { const y0 = -p[1] * s, y1 = -q[1] * s, r0 = p[0] * s, r1 = q[0] * s, m = 10; return <g key={i}><path d={`M${-r0} ${y0}A${r0} ${r0 * sq} 0 0 0 ${r0} ${y0}L${r1} ${y1}A${r1} ${r1 * sq} 0 0 ${q[1] > 0.58 ? 1 : 0} ${-r1} ${y1}Z`} fill={i > 7 ? '#8a5a30' : c[i % c.length]} />{i < 8 && N(m).map((k) => { const b = (k / m) * TAU + TAU * sp * t, z = Math.cos(b), w = 0.2; if (z < 0.05) return null; const s0 = Math.sin(b - w), s1 = Math.sin(b + w), d0 = Math.cos(b) * sq; return <path key={k} d={`M${r0 * s0} ${y0 + r0 * d0}L${r0 * s1} ${y0 + r0 * d0}L${r1 * s1} ${y1 + r1 * d0}L${r1 * s0} ${y1 + r1 * d0}Z`} fill={i % 2 ? '#fff' : '#000'} opacity={0.14 * z} />; })}</g>; })}<path d={`M${-0.78 * s} ${-0.47 * s}Q${-0.5 * s} ${-0.3 * s} ${-0.24 * s} ${-0.17 * s}`} stroke="#fff" strokeWidth={s * 0.05} opacity={0.5} fill="none" strokeLinecap="round" /><path d={`M${-0.06 * s} ${-0.9 * s}V${-1.28 * s}`} stroke="#e0b07a" strokeWidth={s * 0.04} strokeLinecap="round" /></g>; };
  const T0 = [{x: 470, y: 800, s: 210, c: ['#d9483b', '#f5e3c0', '#2f7f86', '#f0a93c'], sp: 6, pr: 2, ph: 0}, {x: 1000, y: 930, s: 290, c: ['#2f7f86', '#f5e3c0', '#d9483b', '#f0a93c', '#5b4a8c'], sp: 5, pr: 1, ph: 0.3}, {x: 1510, y: 820, s: 220, c: ['#f0a93c', '#5b4a8c', '#f5e3c0', '#d9483b'], sp: 7, pr: 2, ph: 0.6}];
  return <Sv bg="#e9d3ad"><defs><G id="b" v s="0 #f8ead0, .62 #ead2a6, .64 #b98a58, 1 #8a5c34" /><G id="fd" v s="0 #b98a58 .55, 1 #8a5c34 .96" /><R id="h" x={0.5} y={0.4} r={0.6} s="0 #fff8e4 .8, 1 #fff8e4 0" /></defs><rect width={W} height={H} fill="url(#b)" /><rect width={W} height={690} fill="url(#h)" />
    {T0.map((q, i) => <g key={i} opacity={0.5}><Top {...q} y={q.y + 4} fl /></g>)}<rect y={690} width={W} height={390} fill="url(#fd)" />{N(6).map((i) => <path key={i} d={`M0 ${712 + i * i * 12 + i * 14}H1920`} stroke="#6b4322" strokeWidth={2 + i} opacity={0.35} />)}
    {T0.map((q, i) => { const a = TAU * (q.pr * t + q.ph); return <g key={i}>{[1, 2].map((m) => <ellipse key={m} cx={q.x} cy={q.y} rx={q.s * (0.2 + 0.24 * m)} ry={q.s * (0.05 + 0.06 * m)} fill="none" stroke="#fff3d6" strokeWidth={4} opacity={0.4} strokeDasharray={`${q.s * 0.5} ${q.s * 0.3}`} strokeDashoffset={-q.s * 0.8 * t * 6} />)}<ellipse cx={q.x + 30 + 26 * Math.sin(a)} cy={q.y + 8} rx={q.s * 0.72} ry={q.s * 0.1} fill="#4a2a12" opacity={0.4} /><Top {...q} /></g>; })}
  </Sv>;
};
