import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** organ jalanan mini berpaip | engkol berputar, paip menyembul, buku tebuk bergerak | dataran | depan | vektor hiasan logam | burgundi, loyang | atas */
export const X0255StreetOrganBox: React.FC = () => {
  const t = useT();
  const pp = N(13).map((i) => { const d = Math.abs(i - 6), h = 330 - d * 34, k = Math.max(0, wave(t, 2 + (i % 4), i * 0.31)) ** 2; return {x: 700 + i * 43, h: h + 24 * k, k}; });
  const scr = (x: number, y: number, s: number, f = 1) => <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`} fill="none" stroke="url(#br)" strokeWidth={11} strokeLinecap="round"><path d="M0 0Q60 -70 120 -20Q140 30 96 42Q64 40 76 14M0 0Q70 30 60 90Q40 128 8 104Q-6 78 20 72" /></g>;
  return <Sv bg="#2b1020"><defs><R id="b" y={0.6} r={0.75} s="0 #7d2f4a, .5 #4a1830, 1 #1e0916" /><G id="br" v s="0 #fff0b8, .4 #e0a83c, .75 #a36a14, 1 #ecc468" /><G id="pi" s="0 #9a6a1c, .25 #fff3c4, .55 #dca53a, 1 #7c4f0c" /><G id="bx" v s="0 #a32645, .5 #84193a, 1 #4f0c24" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(3, 30, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 760} r={10 + q[2] * 40} fill={i % 2 ? '#ffc45e' : '#ff7a8a'} opacity={0.1 + 0.07 * wave(t, 1 + (i % 3), q[3])} />)}
    <rect y={960} width={W} height={120} fill="#160710" /><ellipse cx={960} cy={966} rx={540} ry={30} fill="#000" opacity={0.55} />
    {pp.map((p, i) => <g key={i}><rect x={p.x - 18} y={560 - p.h} width={36} height={p.h + 20} fill="url(#pi)" /><ellipse cx={p.x} cy={560 - p.h} rx={18} ry={7} fill="#5c3608" /><path d={`M${p.x - 9} ${530}h18l-4 -30h-10z`} fill="#3b1c06" />{p.k > 0.1 && <g opacity={p.k} stroke="#ffe9a8" strokeWidth={4} fill="none"><path d={`M${p.x - 14} ${540 - p.h - 24 * p.k}q14 -12 28 0M${p.x - 22} ${526 - p.h - 34 * p.k}q22 -18 44 0`} strokeLinecap="round" /></g>}</g>)}
    <path d="M640 560H1280L1310 600H610Z" fill="url(#br)" /><rect x={630} y={600} width={660} height={300} fill="url(#bx)" /><path d="M610 900H1310L1340 944H580Z" fill="url(#br)" /><rect x={660} y={630} width={600} height={240} rx={16} fill="none" stroke="url(#br)" strokeWidth={8} />{scr(700, 690, 0.9)}{scr(1220, 690, 0.9, -1)}
    <rect x={840} y={690} width={240} height={120} rx={12} fill="#1e0916" stroke="url(#br)" strokeWidth={8} /><path d="M840 690" />
    {[[650, 590], [1270, 590]].map(([x, y], i) => <g key={i} transform={tr(x, y - 18)}>{N(6).map((k) => <ellipse key={k} cy={-20} rx={12} ry={20} fill={i ? '#f2b6c2' : '#9fd6c6'} transform={rot(k * 60 + 360 * t * (i ? 1 : -1))} />)}<circle r={11} fill="#ffd66b" /></g>)}
    <svg x={360} y={720} width={480} height={60}><rect width={480} height={60} fill="#f3e4c2" />{N(6).map((r) => rnd(r + 30, 12, 2).map((q, i) => { const w = 14 + q[1] * 26, x = fr(q[0] + t) * 560 - 40; return <rect key={`${r}${i}`} x={x} y={5 + r * 9} width={w} height={5} fill="#3b1c20" />; }))}</svg><path d="M360 720H840M360 780H840" stroke="#c9a86a" strokeWidth={4} /><svg x={856} y={704} width={208} height={92}><rect width={208} height={92} fill="#f3e4c2" />{N(6).map((r) => rnd(r + 30, 10, 2).map((q, i) => <rect key={`${r}${i}`} x={fr(q[0] + t * 2) * 280 - 40} y={10 + r * 13} width={18 + q[1] * 34} height={7} fill="#3b1c20" />))}</svg>
    <path d={`M360 720Q330 750 360 780M352 790H300V840H348V890H300`} stroke="#f3e4c2" strokeWidth={0} fill="none" />{N(5).map((i) => <path key={i} d={`M${356 + (i % 2) * 20} ${784 + i * 30}L${376 - (i % 2) * 20} ${814 + i * 30}`} stroke="#e6d2a4" strokeWidth={9} strokeLinecap="round" />)}
    <g transform="translate(1460 750)"><rect x={-170} y={-13} width={170} height={26} fill="url(#br)" /><g transform={rot(360 * 3 * t)}><circle r={128} fill="none" stroke="#7a4e0c" strokeWidth={30} /><circle r={128} fill="none" stroke="#e0a83c" strokeWidth={20} />{N(6).map((i) => <path key={i} d="M-7 0L-5 -118H5L7 0Z" fill="#e0a83c" transform={rot(i * 60)} />)}<circle r={26} fill="#fff0b8" stroke="#7a4e0c" strokeWidth={6} /><circle cy={-128} r={26} fill="#e5483f" stroke="#7a1420" strokeWidth={6} /></g></g>
    {[700, 1220].map((x) => <g key={x} transform={`translate(${x} 950) ${rot(0)}`}><circle r={44} fill="#e0a83c" /><circle r={32} fill="#4f0c24" />{N(8).map((i) => <path key={i} d="M0 0V-34" stroke="#e0a83c" strokeWidth={6} transform={rot(i * 45)} />)}<circle r={10} fill="#fff0b8" /></g>)}
    {N(9).map((i) => { const k = fr(i / 9 + t), x = 720 + i * 60 + 40 * Math.sin(TAU * k + i); return <g key={i} transform={tr(x, 250 - k * 230, 0.7 + (i % 3) * 0.2, 10 * Math.sin(TAU * k))} opacity={Math.sin(k * Math.PI)}><ellipse rx={16} ry={12} fill="#ffd66b" transform="rotate(-20)" /><path d={i % 2 ? 'M13 -3V-64Q34 -54 32 -30' : 'M13 -3V-64H58V-10'} stroke="#ffd66b" strokeWidth={6} fill="none" />{i % 2 ? null : <ellipse cx={45} cy={-8} rx={16} ry={12} fill="#ffd66b" transform="rotate(-20 45 -8)" />}</g>; })}
  </Sv>;
};
