import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** penekan biskut spritz logam | menekan keluar bunga doh satu demi satu | dulang | sisi | poster mid-century | teal, mustard | atas */
export const X0211SpritzPress: React.FC = () => {
  const t = useT();
  const n = 6, sp = 236, sh = fr(t * n), mv = seg(sh, 0.55, 0.95), dn = win(sh, 0.0, 0.14, 0.4, 0.54), grow = seg(sh, 0.1, 0.4), px = 960, ty = 820;
  const Ck = (x: number, s: number, k: number, key: number) => <g key={key} transform={`translate(${x} ${ty}) scale(${s} ${s * 0.5})`}><ellipse cy={22} rx={100} ry={96} fill="#0d3c40" opacity={0.3} />{N(8).map((i) => <ellipse key={i} cy={-58} rx={31} ry={44} fill={k % 2 ? '#f0b94a' : '#f4cf7c'} stroke="#b9791f" strokeWidth={5} transform={rot(i * 45 + 22)} />)}<circle r={30} fill={k % 2 ? '#d9992b' : '#e2ad4a'} /><ellipse cy={-6} rx={17} ry={17} fill="#c8362f" /><circle cx={-5} cy={-12} r={5} fill="#ffb8a8" /></g>;
  return <Sv bg="#1f7f80"><defs><G id="m" s="0 #6f8f93, .2 #dbe8e6, .45 #a9c0c0, .7 #f3faf7, 1 #5f8084" /><R id="b" x={0.5} y={0.5} r={0.75} s="0 #35a09c, 1 #17696c" /></defs>
    <rect width={W} height={H} fill="url(#b)" />
    {N(24).map((i) => <path key={i} d={`M960 560L${960 + 1400 * Math.cos((i * TAU) / 24 + 0.06)} ${560 + 1400 * Math.sin((i * TAU) / 24 + 0.06)}L${960 + 1400 * Math.cos((i * TAU) / 24 + 0.19)} ${560 + 1400 * Math.sin((i * TAU) / 24 + 0.19)}Z`} fill="#5cc0b4" opacity={0.13} />)}
    {[[250, 250, 60], [1660, 230, 74], [1480, 430, 34], [430, 460, 38]].map(([x, y, r], i) => <g key={i} transform={tr(x, y, 1, 90 * t + i * 20)} stroke="#f4cf7c" strokeWidth={5} opacity={0.75}>{N(4).map((k) => <path key={k} d={`M0 ${-r}V${r}`} transform={rot(k * 45)} />)}<circle r={7} fill="#f4cf7c" /></g>)}
    <rect y={740} width={W} height={340} fill="#e9a93a" /><path d="M0 740H1920V756H0Z" fill="#f7c765" />
    <path d="M-60 900L40 752H1880L1980 900V936H-60Z" fill="#2f4d55" /><path d="M-60 900L40 752H1880L1980 900Z" fill="#49707a" /><path d="M0 890L70 764H1850L1920 890Z" fill="#3c606a" />
    {N(6).map((i) => Ck(px - (i + mv) * sp, i ? 1 : 0.02 + 0.98 * grow, Math.floor(t * n) - i + 12, i))}
    <g transform={`translate(${px} ${-96 * (1 - dn)})`}><ellipse cx={0} cy={ty + 96 * (1 - dn)} rx={110} ry={30} fill="#0d3c40" opacity={0.25 * dn} />
      <path d="M-66 776L-54 720H54L66 776Z" fill="#c68a24" /><rect x={-112} y={650} width={224} height={74} rx={12} fill="#d79a2e" /><path d={N(10).map((i) => `M${-98 + i * 22} 656v62`).join('')} stroke="#8f5f12" strokeWidth={5} />
      <rect x={-96} y={250} width={192} height={402} fill="url(#m)" /><rect x={-62} y={300 + 190 * grow * dn} width={124} height={330 - 190 * grow * dn} rx={6} fill="#f4cf7c" stroke="#47686c" strokeWidth={6} /><rect x={-66} y={286 + 190 * grow * dn} width={132} height={26} rx={6} fill="#47686c" />
      <rect x={-112} y={204} width={224} height={60} rx={14} fill="#d79a2e" /><path d={N(10).map((i) => `M${-98 + i * 22} 210v48`).join('')} stroke="#8f5f12" strokeWidth={5} /><rect x={-13} y={90 + 90 * grow * dn} width={26} height={130} fill="url(#m)" />
      <g transform={`translate(0 ${90 * grow * dn})`}><path d="M-120 84Q0 40 120 84V104Q0 74 -120 104Z" fill="#c8362f" /><circle cx={-122} cy={94} r={24} fill="#c8362f" /><circle cx={122} cy={94} r={24} fill="#c8362f" /><circle cx={-128} cy={88} r={7} fill="#ff9c8a" /></g></g>
  </Sv>;
};
