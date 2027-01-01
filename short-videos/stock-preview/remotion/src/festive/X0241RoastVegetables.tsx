import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** dulang sayur panggang | lobak, kentang, kubis bunga kecil bergoyang mendesis | dulang besi | knolling atas | kolaj kertas | oren, hijau, ungu | kanan */
export const X0241RoastVegetables: React.FC = () => {
  const t = useT();
  const SHd = (d: string, c: string, e?: React.ReactNode) => <g><path d={d} fill="#1b1410" opacity={0.35} transform="translate(7 11)" /><path d={d} fill={c} />{e}</g>;
  const V = [
    SHd('M-30 -150L34 -146L50 -60L24 130L2 168L-18 132L-48 -50Z', '#f07f2a', <><path d="M-38 -90L10 -84M-30 -30L30 -36M-18 40L22 34M-8 92L14 90" stroke="#c9560f" strokeWidth={8} strokeLinecap="round" /><path d="M-20 -148L-46 -210L-8 -170L-2 -226L14 -172L50 -212L22 -148Z" fill="#4f9a4a" /></>),
    SHd('M-74 -20L-40 -66L30 -70L78 -24L70 40L14 72L-52 58Z', '#e8bd6a', <><path d="M-50 -10L-26 -42L24 -46L54 -14L48 26L8 46L-36 38Z" fill="#ffe3a0" /><path d="M-20 10l26 -8M6 24l22 -6" stroke="#b9792a" strokeWidth={7} strokeLinecap="round" /></>),
    SHd('M-54 -10L-30 -52L22 -56L56 -18L48 34L6 58L-42 42Z', '#4f8f3c', <><path d="M-38 -6L-18 -38L18 -40L40 -12L32 24L4 40L-28 30Z" fill="#a5cf6b" /><path d="M0 40V-20M0 10L-22 -12M0 10L22 -12M0 26L-20 14M0 26L20 14" stroke="#e7f5c0" strokeWidth={6} strokeLinecap="round" /></>),
    SHd('M-86 30Q-80 -60 0 -72Q80 -60 86 30Q40 52 0 50Q-40 52 -86 30Z', '#8b2f6b', <>{[66, 46, 26].map((r, i) => <path key={r} d={`M${-r} 26Q${-r + 4} ${-r * 0.8} 0 ${-r * 0.86}Q${r - 4} ${-r * 0.8} ${r} 26`} stroke={i % 2 ? '#c56aa5' : '#f3d3e6'} strokeWidth={9} fill="none" />)}</>),
    SHd('M-36 -40L0 -56L40 -36L44 20L10 50L-36 34Z', '#c93a3a', <><path d="M-20 -26L0 -36L22 -24" stroke="#ff9a8a" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-10 -52L2 -70L14 -50Z" fill="#4f9a4a" /></>)];
  const L: number[][] = [[0, 250, 300, -24], [0, 620, 800, 66], [0, 1010, 330, 12], [0, 330, 790, 100], [1, 480, 260, 10], [1, 800, 520, 40], [1, 190, 560, -20], [1, 1060, 790, 70], [1, 560, 540, 15], [2, 700, 260, 0], [2, 380, 520, 50], [2, 920, 680, -30], [2, 1100, 560, 20], [2, 180, 860, 0], [2, 860, 200, 60], [3, 830, 860, 14], [3, 250, 690, -160], [3, 620, 400, 190], [3, 1120, 180, 30], [4, 470, 650, 0], [4, 940, 480, 40], [4, 360, 200, 20], [4, 740, 690, 10], [4, 1000, 900, 60]];
  return <Sv bg="#35503f"><defs><R id="b" x={0.75} y={0.45} r={0.8} s="0 #5b7f63, .6 #3b5a47, 1 #213528" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(7).map((i) => <path key={i} d={P(N(20).map((k) => [1240 + k * 40, 60 + i * 170 + (k % 2 ? 18 : 0)]), false)} stroke="#8fb58f" strokeWidth={10} opacity={0.16} fill="none" />)}
    <path d="M60 90L1236 70L1250 1012L48 1020Z" fill="#14100e" opacity={0.5} transform="translate(18 24)" /><path d="M60 90L1236 70L1250 1012L48 1020Z" fill="#3f3a3c" /><path d="M96 126L1204 108L1214 976L86 984Z" fill="#575054" /><path d="M96 126L1204 108L1198 140L110 158Z" fill="#2b2628" />
    {rnd(4, 60, 4).map((q, i) => { const k = fr(q[2] + t * (2 + (i % 3))); return <circle key={i} cx={130 + q[0] * 1040} cy={170 + q[1] * 780} r={4 + 16 * k} fill="none" stroke="#ffc96a" strokeWidth={4} opacity={Math.sin(k * Math.PI) * 0.7} />; })}
    {L.map(([v, x, y, a], i) => <g key={i} transform={tr(x + 3 * wave(t, 6, i * 0.31), y + 3 * wave(t, 7, i * 0.17), 0.95 * (1 + 0.015 * wave(t, 5, i * 0.2)), a + 3.5 * wave(t, 3, i * 0.13))}>{V[v]}</g>)}
    {[[560, 940, 8], [1130, 420, 80], [110, 400, 95]].map(([x, y, a], i) => <g key={i} transform={tr(x, y, 1, a + 2 * wave(t, 4, i / 3))}><path d="M-120 0L120 -8" stroke="#6b7a3c" strokeWidth={7} />{N(16).map((k) => <path key={k} d={`M${-110 + k * 15} -3L${-96 + k * 15} ${k % 2 ? 24 : -28}`} stroke="#7fae5a" strokeWidth={8} strokeLinecap="round" />)}</g>)}
    {rnd(7, 60, 3).map((q, i) => <rect key={i} x={110 + q[0] * 1080} y={150 + q[1] * 810} width={7} height={7} fill={i % 3 ? '#fff' : '#1b1410'} opacity={0.8} transform={rot(q[2] * 90, 110 + q[0] * 1080, 150 + q[1] * 810)} />)}
  </Sv>;
};
