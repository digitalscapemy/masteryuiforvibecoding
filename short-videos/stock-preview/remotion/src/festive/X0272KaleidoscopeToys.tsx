import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** paparan kaleidoskop mainan kecil | cermin enam berputar | tiub kaleidoskop | depan simetri | simetri kaleidoskop | permata | corak penuh */
export const X0272KaleidoscopeToys: React.FC = () => {
  const t = useT();
  const R1 = 640, Cell = <g>{[['#e5383b', 120, 60, 1], ['#ffc53d', 260, 90, -1], ['#2fae7f', 400, 150, 1], ['#3f7fe0', 520, 120, -1], ['#b04fd0', 300, 190, 1], ['#ff8a3c', 470, 250, 1], ['#35c0c9', 170, 130, -1], ['#e5383b', 590, 260, -1]].map(([c, x, y, d], i) => <g key={i} transform={tr(+x + 26 * wave(t, 1, i / 8), +y + 30 * wave(t, 1, i / 8 + 0.25), 1, +d * 360 * t + i * 40)}>{[<path key="a" d={P(star(0, 0, 66, 29, 5))} fill={String(c)} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />, <g key="b"><rect x={-50} y={-34} width={100} height={68} fill={String(c)} /><path d="M-50 -34L-25 34L0 -34L25 34L50 -34" stroke="#fff" strokeWidth={6} fill="none" /><rect x={-56} y={-44} width={112} height={16} rx={6} fill="#fff" /><rect x={-56} y={28} width={112} height={16} rx={6} fill="#fff" /></g>, <g key="c"><circle r={50} fill={String(c)} />{N(6).map((k) => <path key={k} d="M0 0Q20 -24 0 -50Q-20 -24 0 0Z" fill="#fff" transform={rot(k * 60)} />)}</g>, <g key="d"><circle cx={-34} cy={-38} r={20} fill={String(c)} /><circle cx={34} cy={-38} r={20} fill={String(c)} /><circle r={50} fill={String(c)} /><ellipse cy={16} rx={25} ry={19} fill="#fff" /><circle cx={-18} cy={-10} r={6} fill="#1c1440" /><circle cx={18} cy={-10} r={6} fill="#1c1440" /><circle cy={10} r={7} fill="#1c1440" /></g>][i % 4]}</g>)}{N(12).map((i) => <circle key={i} cx={60 + i * 52} cy={30 + ((i * 47) % 220)} r={9 + (i % 3) * 5} fill={['#fff', '#ffe27a', '#7ef0d0'][i % 3]} opacity={0.6 + 0.35 * wave(t, 2, i / 12)} />)}</g>;
  const a = (30 * Math.PI) / 180, wd = P([[0, 0], [R1, 0], [R1, R1 * Math.tan(a)]]);
  const Hex = <g>{N(6).map((k) => <g key={k} transform={rot(k * 60)}><g clipPath="url(#w)"><path d={wd} fill="#331f78" />{Cell}</g><g transform="scale(1 -1)" clipPath="url(#w)"><path d={wd} fill="#251658" />{Cell}</g></g>)}</g>;
  return <Sv bg="#1c1440"><defs><clipPath id="w"><path d={wd} /></clipPath><R id="v" r={0.72} s="0 #fff .18, .3 #fff 0, .7 #0d0826 0, 1 #0d0826 .75" /></defs><g transform={`translate(960 540) rotate(${60 * t})`}>{Hex}{N(6).map((k) => { const b = (k * 60 * Math.PI) / 180, d = 2 * R1 * Math.cos(0) * 1; return <g key={k} transform={`translate(${d * Math.cos(b)} ${d * Math.sin(b)})`}>{Hex}</g>; })}<path d={N(6).map((k) => `M0 0L${1300 * Math.cos((k * Math.PI) / 3)} ${1300 * Math.sin((k * Math.PI) / 3)}`).join('')} stroke="#fff" strokeWidth={2} opacity={0.25} /><circle r={40} fill="#ffe27a" /><path d={P(star(0, 0, 34, 16, 6))} fill="#e5383b" /></g><rect width={W} height={H} fill="url(#v)" /></Sv>;
};
