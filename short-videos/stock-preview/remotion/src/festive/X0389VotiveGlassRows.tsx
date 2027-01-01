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

/** barisan lilin gelas merah | api berkelip berombak | gereja gelap | depan | bokeh realistik | rubi, hitam | atas */
export const X0389VotiveGlassRows: React.FC = () => {
  const t = useT();
  const rows = [{y: 560, s: 0.56, n: 19, b: 1}, {y: 660, s: 0.72, n: 15, b: 0.8}, {y: 790, s: 0.94, n: 12, b: 0.5}, {y: 960, s: 1.24, n: 9, b: 0.2}];
  return <Sv bg="#0d0407"><defs><R id="b" x={0.5} y={0.75} r={0.75} s="0 #5c1018, .5 #2a080e, 1 #0a0305" /><R id="g" s="0 #ffcf7a .8, .25 #ff6a3a .35, 1 #ff2a1a 0" /><G id="gl" s="0 #4a0610, .15 #b81424, .3 #ff6a5a, .45 #c8182a, .8 #8a0c1a, 1 #3a040c" /><R id="in" x={0.5} y={0.35} r={0.6} s="0 #fff0b0 .95, .35 #ffa04a .7, 1 #ff3a2a 0" /><R id="bk" s="0 #ff7a4a .5, .8 #ff5a3a .35, .95 #ffb08a .45, 1 #ff5a3a 0" /><G id="m" v s="0 #c99a4a, .2 #6b4a1c, 1 #1f1206" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(5, 46, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={250 + q[1] * 290} r={18 + q[2] * 34} fill="url(#bk)" opacity={(0.3 + 0.35 * q[3]) * (0.75 + 0.25 * wave(t, 2 + (i % 3), q[3]))} />)}
    {rows.map((r, j) => <g key={j}><path d={`M-10 ${r.y + 4}H1930V${r.y + 22 * r.s + 10}H-10Z`} fill="url(#m)" /><path d={`M-10 ${r.y + 22 * r.s + 10}H1930V${r.y + 130}H-10Z`} fill="#14060a" />{N(r.n).map((i) => { const x = ((i + 0.5 + (j % 2 ? 0 : 0)) / r.n) * 1980 - 30, lv = 0.72 + 0.28 * Math.sin(TAU * (t * 3 - x / 900 + j * 0.2)), ph = ((i * 7 + j * 3) % 13) / 13, f = 1 + 0.09 * wave(t, 7 + (i % 3), ph); return <g key={i} transform={tr(x, r.y, r.s)}><circle cy={-60} r={150} fill="url(#g)" opacity={0.5 * lv} /><ellipse cy={8} rx={64} ry={10} fill="#ff4a2a" opacity={0.4 * lv} /><path d="M-46 -116L-38 0Q0 14 38 0L46 -116Q0 -104 -46 -116Z" fill="url(#gl)" /><path d="M-46 -116L-38 0Q0 14 38 0L46 -116Q0 -104 -46 -116Z" fill="url(#in)" opacity={0.55 + 0.4 * lv} /><path d="M-36 -34Q0 -24 36 -34L34 -4Q0 8 -34 -4Z" fill="#ffe2b8" opacity={0.42} /><path d="M0 -32V-44" stroke="#2a0a08" strokeWidth={4} /><path d={`M0 -42Q-13 -56 0 ${-92 * f}Q13 -56 0 -42Z`} fill="#ffb03a" transform={rot(5 * wave(t, 3, ph), 0, -42)} /><path d={`M0 -43Q-6 -52 0 ${-70 * f}Q6 -52 0 -43Z`} fill="#fffbe0" /><ellipse cy={-116} rx={46} ry={11} fill="#5c0a14" stroke="#ff9a8a" strokeWidth={3.5} /><path d="M-32 -96L-27 -20" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55} /><path d="M33 -92L30 -60" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.35} /></g>; })}<rect y={r.y - 160 * r.s} width={W} height={r.s * 200} fill="#14060a" opacity={r.b * 0.2} /></g>)}
    {rnd(8, 40, 4).map((q, i) => { const k = fr(q[1] + t); return <circle key={i} cx={q[0] * 1920 + 30 * wave(t, 1, q[2])} cy={900 - 640 * k} r={1.5 + q[3] * 3} fill="#ffb07a" opacity={0.6 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
