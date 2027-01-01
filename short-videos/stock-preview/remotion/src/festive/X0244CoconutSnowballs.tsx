import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** biskut bola salji kelapa | bola bergolek menuruni cerun kelapa | cerun gula | sisi | minimal putih | putih, biru pucat | atas */
export const X0244CoconutSnowballs: React.FC = () => {
  const t = useT();
  const sl = (x: number) => 560 + 0.24 * x + 46 * Math.sin((x / 1920) * TAU * 1.0 - 0.6), bal = (k: number, r: number, i: number) => { const x = -200 + k * 2320, y = sl(x) - r, tl = (sl(x + 4) - sl(x - 4)) / 8, a = (x / r) * 57.3; return <g key={i}><ellipse cx={x + r * 0.5} cy={sl(x + r * 0.5) + 4} rx={r * 1.2} ry={r * 0.22} fill="#8fb4cf" opacity={0.4} transform={rot(Math.atan(tl) * 57.3, x + r * 0.5, sl(x + r * 0.5))} /><circle cx={x} cy={y} r={r} fill="url(#w)" /><g transform={`translate(${x} ${y}) rotate(${a})`}>{rnd(i + 3, 90, 4).map((q, k2) => { const b = q[0] * TAU, d = Math.sqrt(q[1]) * r; return <path key={k2} d={`M${d * Math.cos(b)} ${d * Math.sin(b)}l${Math.cos(q[2] * TAU) * r * 0.19} ${Math.sin(q[2] * TAU) * r * 0.19}`} stroke={k2 % 3 ? '#ffffff' : '#b9d0e0'} strokeWidth={r * 0.055} strokeLinecap="round" />; })}</g></g>; };
  return <Sv bg="#eaf3f9"><defs><G id="b" v s="0 #dcebf5, .6 #f3f9fc, 1 #ffffff" /><R id="w" x={0.36} y={0.3} r={0.8} s="0 #ffffff, .5 #eef5fa, 1 #a9c6da" /><G id="s" v s="0 #ffffff, 1 #d3e4ef" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={420} cy={300} r={190} fill="#fff" opacity={0.7} />
    <path d={P([...N(25).map((i) => [i * 80, sl(i * 80) - 150 + 40 * Math.sin(i * 0.5)]), [1920, 1080], [0, 1080]])} fill="#dfebf4" /><path d={P([...N(49).map((i) => [i * 40, sl(i * 40)]), [1920, 1080], [0, 1080]])} fill="url(#s)" />
    {rnd(6, 260, 4).map((q, i) => { const x = q[0] * 1920, y = sl(x) + 10 + q[1] * 480; return <path key={i} d={`M${x} ${y}l${8 + q[2] * 18} ${(q[3] - 0.5) * 16}`} stroke={i % 2 ? '#fff' : '#b7cddd'} strokeWidth={4} strokeLinecap="round" />; })}
    {[[0, 92], [0.2, 62], [0.37, 110], [0.58, 74], [0.77, 96]].map(([p, r], i) => bal(fr(p + t), r, i))}
    {rnd(12, 90, 5).map((q, i) => { const k = fr(q[0] + t), x = -260 + k * 2320 - 40, u = fr(q[1] + t * 5), y = sl(x) - Math.sin(u * Math.PI) * (30 + q[2] * 120); return <path key={i} d={`M${x} ${y}l${10 * Math.cos(q[3] * 9 + TAU * 3 * t)} ${10 * Math.sin(q[3] * 9 + TAU * 3 * t)}`} stroke="#9fbdd2" strokeWidth={4} strokeLinecap="round" opacity={0.7} />; })}
    <Snow p={fall(t, 7, 60)} c="#c5d9e6" o={0.8} />
  </Sv>;
};
