import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** balang rempah Christmas pada rak | serbuk berlapis beralun dalam balang, bintang lawang berpusing | rak dinding | depan | garis tinta dan warna | rempah, krim | atas */
export const X0237SpiceJarShelf: React.FC = () => {
  const t = useT();
  const J = [[190, ['#b5521c', '#e39a3a'], 0], [470, ['#7a2a14', '#c0482a'], 1], [750, ['#e2b23a', '#f3d77e'], 2], [1030, ['#5b3a22', '#9a6a3e'], 3], [1310, ['#7f8f3a', '#b9c469'], 4], [1590, ['#a33a55', '#dd7f86'], 5]] as [number, string[], number][];
  const Ob = (k: number) => [<g key="a">{N(8).map((i) => <g key={i} transform={rot(i * 45)}><path d="M0 -6Q17 -28 0 -58Q-17 -28 0 -6Z" fill="#8a4a22" stroke="#3a1d0e" strokeWidth={4} /><ellipse cy={-32} rx={4} ry={8} fill="#e2a25a" /></g>)}<circle r={8} fill="#3a1d0e" /></g>, <g key="b"><path d="M-60 -12H60V12H-60Z" fill="#b5682f" stroke="#3a1d0e" strokeWidth={5} /><path d="M-60 -2H60" stroke="#3a1d0e" strokeWidth={3} /><ellipse cx={60} rx={7} ry={12} fill="#e2a25a" stroke="#3a1d0e" strokeWidth={4} /></g>, <g key="c"><ellipse rx={36} ry={30} fill="#b98250" stroke="#3a1d0e" strokeWidth={5} /><path d="M-26 -8Q-8 6 4 -14M-16 14Q6 2 24 12M8 -4Q20 -12 28 -2" stroke="#6b3d1e" strokeWidth={4} fill="none" /></g>][k % 3];
  return <Sv bg="#f8efe0"><defs><R id="b" x={0.5} y={0.4} r={0.8} s="0 #fffaf0, .6 #f8ecd8, 1 #dcc3a0" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(8, 30, 4).map((q, i) => <ellipse key={i} cx={q[0] * 1920} cy={q[1] * 1080} rx={60 + q[2] * 200} ry={30 + q[3] * 90} fill={i % 2 ? '#e8b98a' : '#f3d9b0'} opacity={0.12} />)}
    <rect x={0} y={900} width={W} height={40} fill="#a8703f" stroke="#3a1d0e" strokeWidth={6} /><path d="M0 912H1920" stroke="#d6a06a" strokeWidth={6} />{N(12).map((i) => <path key={i} d={`M${i * 170} ${926 + (i % 2) * 5}q70 -6 130 0`} stroke="#6b3d1e" strokeWidth={3} fill="none" />)}{[250, 1670].map((x) => <path key={x} d={`M${x} 940V1020Q${x + 4} 1060 ${x + 70} 940`} fill="#8a5a30" stroke="#3a1d0e" strokeWidth={6} />)}
    {J.map(([x, c, k]) => { const w = 200, top = 560 + (k % 2) * 40, L = (y: number, am: number, p: number) => N(9).map((i) => [x - w / 2 + 12 + (i * (w - 24)) / 8, y + am * Math.sin(i * 0.9 + p - TAU * t * (1 + (k % 2)))]); const ys = [top + 90, top + 170, top + 250]; return <g key={k}><ellipse cx={x + 12} cy={900} rx={120} ry={10} fill="#6b3d1e" opacity={0.4} />
        {ys.map((y, j) => <path key={j} d={P(L(y, 12 - j * 2, j * 1.4 + k), false) + `L${x + w / 2 - 12} 888H${x - w / 2 + 12}Z`} fill={j % 2 ? c[1] : c[0]} stroke="#3a1d0e" strokeWidth={4} />)}{rnd(k + 2, 40, 3).map((q, i) => <circle key={i} cx={x + (q[0] - 0.5) * 160} cy={ys[0] + 26 + q[1] * (870 - ys[0] - 26)} r={2 + q[2] * 3} fill={i % 2 ? '#fff3d8' : '#3a1d0e'} opacity={0.3} />)}
        <path d={`M${x - w / 2} ${top + 40}Q${x - w / 2} ${top} ${x - 74} ${top - 10}H${x + 74}Q${x + w / 2} ${top} ${x + w / 2} ${top + 40}V880Q${x + w / 2} 898 ${x + w / 2 - 18} 898H${x - w / 2 + 18}Q${x - w / 2} 898 ${x - w / 2} 880Z`} fill="#dff0ee" fillOpacity={0.22} stroke="#3a1d0e" strokeWidth={6} /><path d={`M${x - w / 2 + 18} ${top + 50}V850`} stroke="#fff" strokeWidth={10} opacity={0.7} strokeLinecap="round" /><rect x={x - 84} y={top - 58} width={168} height={50} rx={8} fill={k % 2 ? '#c98f52' : '#b3352f'} stroke="#3a1d0e" strokeWidth={6} /><path d={`M${x - 70} ${top - 44}H${x + 50}`} stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
        <g transform={tr(x, top - 130 - 24 * (0.5 + 0.5 * wave(t, 2, k / 6)), 1, (k % 3 ? 14 * wave(t, 1, k / 6) : 45 * 8 * t))}>{Ob(k)}</g></g>; })}
    <path d="M0 40Q480 130 960 60T1920 40" stroke="#6b3d1e" strokeWidth={6} fill="none" />{N(9).map((i) => { const x = 110 + i * 213, y = 52 + 34 * Math.sin((x / 1920) * TAU) + 24; return <g key={i} transform={`translate(${x} ${y}) ${rot(8 * wave(t, 1, i / 9))}`}><path d="M0 -20V34" stroke="#6b3d1e" strokeWidth={4} /><circle cy={80} r={46} fill="#ea8c2a" stroke="#3a1d0e" strokeWidth={5} /><circle cy={80} r={37} fill="#ffd28a" />{N(8).map((k) => <path key={k} d="M0 74Q12 56 7 46Q0 42 -7 46Q-12 56 0 74Z" fill="#f2a03c" transform={rot(k * 45, 0, 80)} />)}</g>; })}
  </Sv>;
};
