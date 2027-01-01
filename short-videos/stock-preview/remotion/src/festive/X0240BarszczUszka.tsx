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

/** sup bit Poland dengan ladu uszka | ladu terapung berpusar, krim berputar | taplak bersulam | atas | cecair kartun | merah bit, putih | sisi */
export const X0240BarszczUszka: React.FC = () => {
  const t = useT();
  const cx = 960, cy = 540, sp = (q: number) => P(N(80).map((i) => { const u = i / 79, a = u * TAU * 1.6 + q * Math.PI + TAU * t, r = 24 + u * 250; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }), false);
  const Us = <g><path d="M-74 20Q-90 -40 -40 -44Q-10 -74 24 -52Q86 -50 76 14Q60 58 8 50Q-54 66 -74 20Z" fill="#d8a368" transform="translate(5 9)" opacity={0.7} /><path d="M-74 20Q-90 -40 -40 -44Q-10 -74 24 -52Q86 -50 76 14Q60 58 8 50Q-54 66 -74 20Z" fill="#f6dfb0" /><path d="M-50 14Q-40 -26 0 -26Q44 -26 52 10Q20 36 -4 30Q-34 40 -50 14Z" fill="#fff3d2" /><path d="M-22 -40Q0 -8 30 -48" stroke="#d3a25c" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-34 6Q-20 -12 2 -12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
  const Fo: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => <g transform={tr(x, y, s, a)}>{[-1, 1].map((q) => <g key={q} transform={`scale(${q} 1)`}><path d="M0 60Q90 50 120 -30Q60 -20 0 60Z" fill="#2f8a53" /><path d="M10 50Q60 30 100 -14" stroke="#9ed3a2" strokeWidth={4} fill="none" /><circle cx={130} cy={40} r={20} fill="#2c62a8" /><circle cx={130} cy={40} r={8} fill="#f5c542" /><path d="M0 64Q70 80 130 40" stroke="#2f8a53" strokeWidth={6} fill="none" /></g>)}{N(8).map((i) => <ellipse key={i} cy={-46} rx={24} ry={42} fill={i % 2 ? '#d7263d' : '#f0506a'} transform={rot(i * 45)} />)}<circle r={26} fill="#f5c542" /><circle r={12} fill="#a3202f" /></g>;
  return <Sv bg="#f4ece0"><defs><R id="s" x={0.44} y={0.4} r={0.62} s="0 #c81f4b, .55 #9c1038, 1 #5c0724" /><R id="bo" s=".8 #fffdf8, .9 #f3ece0, 1 #d8cdbb" /></defs><rect width={W} height={H} fill="#f4ece0" /><path d={N(49).map((i) => `M${i * 40} 0V1080`).join('') + N(28).map((i) => `M0 ${i * 40}H1920`).join('')} stroke="#e4d8c4" strokeWidth={2} />
    {[90, 1830].map((x) => <g key={x}><path d={`M${x - 74} 0V1080M${x + 74} 0V1080`} stroke="#c22437" strokeWidth={8} /><path d={N(12).map((j) => `M${x} ${j * 98 - 40}l44 44l-44 44l-44 -44z`).join('')} fill="#c22437" /><path d={N(12).map((j) => `M${x} ${j * 98 - 16}l20 20l-20 20l-20 -20z`).join('')} fill="#f4ece0" /></g>)}
    <circle cx={cx + 18} cy={cy + 30} r={478} fill="#8a7458" opacity={0.35} /><circle cx={cx} cy={cy} r={478} fill="url(#bo)" /><circle cx={cx} cy={cy} r={466} fill="none" stroke="#c22437" strokeWidth={7} />
    {N(8).map((i) => { const a = (i / 8) * TAU; return <Fo key={i} x={cx + 407 * Math.cos(a)} y={cy + 407 * Math.sin(a)} s={0.44} a={(a * 180) / Math.PI + 90} />; })}
    <circle cx={cx} cy={cy} r={344} fill="#cfc0a8" /><circle cx={cx} cy={cy} r={336} fill="url(#s)" />
    {[0, 1].map((q) => <g key={q} fill="none" strokeLinecap="round"><path d={sp(q)} stroke="#f3a9ba" strokeWidth={30} opacity={0.35} /><path d={sp(q)} stroke="#fff1ea" strokeWidth={15} opacity={0.9} /></g>)}
    {N(7).map((i) => { const a = TAU * (i / 7 + t) + 0.2, r = i % 2 ? 215 : 235, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); return <g key={i} transform={tr(x, y, 0.84 + 0.02 * wave(t, 3, i / 7), i * 51 + 360 * t)}>{Us}</g>; })}
    {rnd(3, 26, 4).map((q, i) => { const a = TAU * (q[0] + t), r = 40 + q[1] * 270; return <g key={i} transform={tr(cx + r * Math.cos(a), cy + r * Math.sin(a), 0.8 + q[2] * 0.6, q[3] * 360 + 360 * t)}><path d="M-16 0H16M-6 0L-14 -10M2 0L-6 -12M10 0L2 -12M-2 0L-10 10M8 0L0 11" stroke="#57a04f" strokeWidth={4} strokeLinecap="round" /></g>; })}
    {rnd(9, 18, 3).map((q, i) => { const a = q[0] * TAU, r = q[1] * 300; return <circle key={i} cx={cx + r * Math.cos(a)} cy={cy + r * Math.sin(a)} r={8 + q[2] * 14} fill="none" stroke="#ffb35a" strokeWidth={3} opacity={0.35 + 0.25 * wave(t, 2, q[2])} />; })}
    <path d={`M${cx - 250} ${cy - 170}A300 300 0 0 1 ${cx - 90} ${cy - 284}`} stroke="#fff" strokeWidth={12} opacity={0.35} fill="none" strokeLinecap="round" />
  </Sv>;
};
