import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam bunga: dua belas jenis kuntum mengelilingi bulatan mekar bergilir apabila lebah tiba, plat botani di atas kertas. */
const CX = 960, CY = 540, RX = 640, RY = 392;
const ss = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const at = (u: number, k = 1): [number, number] => [CX + RX * k * Math.sin(TAU * u), CY - RY * k * Math.cos(TAU * u)];
const rn = mulberry32(284);
type F = {n: number; l: number; w: number; c: [string, string]; h: string; lay: number; tip: number};
const FL: F[] = [
  {n: 5, l: 104, w: 0.62, c: ['#5b6fd6', '#b9c6ff'], h: '#fff3b0', lay: 1, tip: 0}, {n: 16, l: 92, w: 0.17, c: ['#f7f3ea', '#ffffff'], h: '#f2b62e', lay: 2, tip: 0},
  {n: 6, l: 98, w: 0.5, c: ['#f2785c', '#ffc2a8'], h: '#7a2f1c', lay: 1, tip: 1}, {n: 8, l: 100, w: 0.34, c: ['#f5b52c', '#ffe08a'], h: '#a65a12', lay: 2, tip: 0},
  {n: 5, l: 100, w: 0.6, c: ['#d84a78', '#ffb3cb'], h: '#ffe08a', lay: 1, tip: 1}, {n: 12, l: 94, w: 0.24, c: ['#8f62c9', '#d9c2f5'], h: '#ffd65a', lay: 2, tip: 1},
  {n: 6, l: 104, w: 0.42, c: ['#fff6ec', '#ffe3ec'], h: '#e58aa8', lay: 1, tip: 1}, {n: 9, l: 94, w: 0.36, c: ['#e2563a', '#ffa66b'], h: '#4a1d14', lay: 2, tip: 0},
  {n: 5, l: 102, w: 0.66, c: ['#3f9bb0', '#b5e6e6'], h: '#fff7cf', lay: 1, tip: 0}, {n: 14, l: 94, w: 0.2, c: ['#f08fb0', '#ffd5e2'], h: '#f2b62e', lay: 2, tip: 1},
  {n: 7, l: 98, w: 0.42, c: ['#fbe9a6', '#fffbe2'], h: '#c98a1e', lay: 1, tip: 1}, {n: 8, l: 102, w: 0.4, c: ['#4d57ad', '#9fb0f2'], h: '#ffe9a0', lay: 2, tip: 1},
];
const petal = (l: number, w: number, tip: number) => tip ? `M0 0C${l * w * 0.9} ${-l * 0.25} ${l * w * 0.8} ${-l * 0.72} 0 ${-l}C${-l * w * 0.8} ${-l * 0.72} ${-l * w * 0.9} ${-l * 0.25} 0 0Z` : `M0 0C${l * w * 0.5} ${-l * 0.3} ${l * w * 1.05} ${-l * 0.98} 0 ${-l * 0.96}C${-l * w * 1.05} ${-l * 0.98} ${-l * w * 0.5} ${-l * 0.3} 0 0Z`;
const LV = Array.from({length: 132}, (_, i) => ({u: i / 132 + rn() * 0.004, s: i % 2 ? 1 : -1, l: 42 + rn() * 44, a: 24 + rn() * 46, c: ['#5f8a55', '#7ba36a', '#46704a', '#95b67c'][Math.floor(rn() * 4)], p: rn(), b: rn() > 0.86}));
const FIB = Array.from({length: 240}, () => ({x: rn() * W, y: rn() * H, a: rn() * 180, l: 8 + rn() * 20, o: 0.05 + rn() * 0.1}));
const VINE = [-0.022, 0.022].map((o, j) => 'M' + Array.from({length: 241}, (_, i) => at(i / 240, 1 + o * Math.sin((i / 240) * TAU * 14 + j * Math.PI)).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z');

export const M284FlowerClock: React.FC = () => {
  const t = useT();
  const fly = t + 0.008 * wave(t, 12), [bx0, by0] = at(fly, 1.0 + 0.035 * wave(t, 12, 0.25)), [bx1, by1] = at(fly + 0.004, 1), ang = (Math.atan2(by1 - by0, bx1 - bx0) * 180) / Math.PI;
  return (
    <AbsoluteFill style={{background: '#f6eeda'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx="0.5" cy="0.48" r="0.75"><stop offset="0" stopColor="#fffaec" /><stop offset="0.7" stopColor="#f5ead0" /><stop offset="1" stopColor="#dcc596" /></radialGradient>
          {FL.map((f, i) => <linearGradient key={i} id={`p${i}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={f.c[0]} /><stop offset="0.75" stopColor={f.c[1]} /><stop offset="1" stopColor={f.c[1]} /></linearGradient>)}
          <radialGradient id="sh"><stop offset="0" stopColor="#5a4420" stopOpacity="0.4" /><stop offset="1" stopColor="#5a4420" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />{FIB.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} 4 ${f.l} 0`} stroke="#a58244" strokeWidth={1.5} fill="none" opacity={f.o} />)}
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="#8a7440" strokeWidth={3} opacity={0.7} /><rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke="#8a7440" strokeWidth={1.4} opacity={0.7} />
        {/* muka jam: tanda halus dan jarum bayang */}
        <ellipse cx={CX} cy={CY} rx={RX * 0.72} ry={RY * 0.68} fill="none" stroke="#b79b5c" strokeWidth={2.4} opacity={0.75} /><ellipse cx={CX} cy={CY} rx={RX * 0.7} ry={RY * 0.655} fill="none" stroke="#b79b5c" strokeWidth={1.2} opacity={0.6} />
        {Array.from({length: 60}, (_, i) => { const a = at(i / 60, 0.7), b = at(i / 60, i % 5 ? 0.685 : 0.665); const k = 0.95; return <path key={i} d={`M${a[0]} ${CY + (a[1] - CY) * k}L${b[0]} ${CY + (b[1] - CY) * k}`} stroke="#9c7f42" strokeWidth={i % 5 ? 1.6 : 3.4} opacity={0.8} />; })}
        {/* sulur */}
        {VINE.map((d, i) => <path key={i} d={d} fill="none" stroke={i ? '#56764a' : '#7c9a5e'} strokeWidth={6} />)}
        {LV.map((l, i) => { const [x, y] = at(l.u), [x2, y2] = at(l.u + 0.002), a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + l.s * l.a + wave(t, 2, l.p) * 4})`}>{l.b ? <><path d={`M0 0Q${l.l * 0.4} ${-6 * l.s} ${l.l * 0.8} 0`} stroke="#56764a" strokeWidth={3} fill="none" /><circle cx={l.l * 0.86} r={9} fill="#d9573f" /><circle cx={l.l * 0.83} cy={-3} r={3} fill="#fff" opacity={0.7} /></> : <><path d={`M0 0C${l.l * 0.25} ${-l.l * 0.32} ${l.l * 0.75} ${-l.l * 0.26} ${l.l} 0C${l.l * 0.75} ${l.l * 0.26} ${l.l * 0.25} ${l.l * 0.32} 0 0Z`} fill={l.c} /><path d={`M4 0H${l.l * 0.9}`} stroke="#fff" strokeWidth={1.6} opacity={0.45} /></>}</g>; })}
        {/* kuntum */}
        {FL.map((f, i) => { const u = i / 12, [x, y] = at(u); let d = (((t - u) % 1) + 1) % 1; const o = ss(d / 0.09) * (1 - ss((d - 0.5) / 0.3)), k = 0.3 + 0.7 * o, sw = wave(t, 2, u) * 3; d = 0; return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${u * 360 + sw + (1 - o) * -28})`}>
            <circle cx={6} cy={10} r={f.l * (0.7 + 0.5 * o)} fill="url(#sh)" />
            {Array.from({length: 5}, (_, j) => <path key={j} transform={`rotate(${j * 72 + 20})`} d={petal(f.l * (0.62 + 0.06 * o), 0.3, 1)} fill="#5f8a55" />)}
            {Array.from({length: f.lay}, (_, L) => Array.from({length: f.n}, (_, j) => <g key={`${L}${j}`} transform={`rotate(${((j + L * 0.5) * 360) / f.n + (1 - o) * 40 * (L ? -1 : 1)}) scale(${(0.42 + 0.58 * o) * (L ? 0.74 : 1)} ${k * (L ? 0.74 : 1)})`}><path d={petal(f.l, f.w, f.tip)} fill={`url(#p${i})`} stroke={f.c[0]} strokeWidth={2} /><path d={`M0 ${-f.l * 0.18}V${-f.l * 0.74}`} stroke={f.c[0]} strokeWidth={1.8} opacity={0.55} /></g>))}
            <circle r={8 + 13 * o} fill={f.h} />{Array.from({length: 10}, (_, j) => <circle key={j} cx={(6 + 11 * o) * Math.cos(j * 2.4) * Math.sqrt((j + 1) / 10)} cy={(6 + 11 * o) * Math.sin(j * 2.4) * Math.sqrt((j + 1) / 10)} r={2.6} fill={i % 2 ? '#fff3c4' : '#8a5a18'} opacity={0.8 * o} />)}
            {o > 0.02 && Array.from({length: 6}, (_, j) => <circle key={j} cx={Math.cos(j * 1.05) * f.l * 1.12 * o} cy={Math.sin(j * 1.05) * f.l * 1.12 * o} r={3.4 * Math.sin(Math.PI * o)} fill="#e8b93e" />)}
          </g>); })}
        {/* lebah */}
        <g transform={`translate(${bx0 + 16} ${by0 + 30}) rotate(${ang}) scale(1.15)`} opacity={0.2}><ellipse rx={30} ry={15} fill="#4a3410" /></g>
        <g transform={`translate(${bx0} ${by0}) rotate(${ang}) scale(1.15)`}>{[-1, 1].map((s) => <g key={s} transform={`scale(1 ${s})`}><ellipse cx={-2} cy={-24} rx={12} ry={24} transform={`rotate(${-24 + wave(t, 50) * 18} 0 -6)`} fill="#dff0f5" stroke="#7fa3b0" strokeWidth={1.6} opacity={0.85} /></g>)}<ellipse cx={-6} rx={27} ry={15} fill="#f2b52c" stroke="#3a2410" strokeWidth={2.4} /><path d="M-18 -13Q-13 0 -18 13M-6 -15Q-1 0 -6 15M6 -13Q11 0 6 13" stroke="#3a2410" strokeWidth={6} fill="none" /><circle cx={24} r={11} fill="#3a2410" /><path d="M31 -6Q40 -14 46 -12M31 6Q40 14 46 12" stroke="#3a2410" strokeWidth={2.4} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
