import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Berus kering berlapis: dinding debu gergasi bergulung melalui bandar gurun, menara hilang dan muncul semula. */
const r = mulberry32(365);
const TW = Array.from({length: 24}, (_, i) => ({x: i * 82 - 20 + r() * 26, w: 40 + r() * 38, h: 160 + r() * 330 + (i % 6 === 2 ? 170 : 0), k: Math.floor(r() * 4), l: Math.floor(r() * 3)}));
const WALL = Array.from({length: 150}, () => ({u: r(), v: r(), s: 60 + r() * 150, p: r(), k: Math.floor(r() * 4), d: r() > 0.5 ? 1 : -1}));
const BR = Array.from({length: 190}, () => ({x: r() * (W + 600), y: 120 + r() * 900, l: 80 + r() * 360, h: 2 + r() * 11, p: r(), k: 1 + Math.floor(r() * 3), c: ['#f3d9a0', '#c98f4c', '#8f5a2c', '#e8bd78'][Math.floor(r() * 4)], o: 0.12 + r() * 0.3}));
const tower = (q: (typeof TW)[0], i: number, f: string, hi: string) => { const y = 880 - q.h; return <g key={i}>{q.k === 0 ? <path d={`M${q.x} 900V${y + 40}C${q.x + 4} ${y} ${q.x + q.w - 4} ${y - 20} ${q.x + q.w} ${y - 60}V900Z`} fill={f} /> : q.k === 1 ? <path d={`M${q.x} 900V${y}L${q.x + q.w / 2} ${y - 90}L${q.x + q.w} ${y}V900Z`} fill={f} /> : <rect x={q.x} y={y} width={q.w} height={q.h + 20} fill={f} />}{q.k === 2 && <path d={`M${q.x + q.w / 2} ${y}v-70`} stroke={f} strokeWidth={6} />}<path d={`M${q.x + 5} ${y + 40}V890`} stroke={hi} strokeWidth={6} opacity={0.5} />{Array.from({length: Math.floor(q.h / 34)}, (_, k) => <path key={k} d={`M${q.x + 14} ${y + 46 + k * 32}h${q.w - 24}`} stroke={hi} strokeWidth={5} opacity={0.3} />)}</g>; };
export const W365SandstormCity: React.FC = () => {
  const t = useT(), adv = 0.5 - 0.5 * Math.cos(TAU * t), X = 620 + adv * 620;
  return (
    <AbsoluteFill style={{background: '#e9bd7a'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s365" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stopColor="#c07a38" /><stop offset=".5" stopColor="#e9b872" /><stop offset="1" stopColor="#fbe6b8" /></linearGradient><radialGradient id="n365"><stop offset="0" stopColor="#fffbe8" /><stop offset=".3" stopColor="#fff2c6" stopOpacity=".9" /><stop offset=".34" stopColor="#ffecb4" stopOpacity=".4" /><stop offset="1" stopColor="#ffecb4" stopOpacity="0" /></radialGradient>{['#e5b26a', '#c98842', '#a9682e', '#7c451f'].map((c, i) => <radialGradient key={c} id={`d365${i}`} cx=".62" cy=".32" r=".75"><stop offset="0" stopColor={['#f8d9a0', '#e3aa62', '#c98a48', '#a3642f'][i]} /><stop offset=".6" stopColor={c} /><stop offset="1" stopColor={c} stopOpacity=".0" /></radialGradient>)}<linearGradient id="h365" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9682e" /><stop offset=".72" stopColor="#b97a3a" stopOpacity=".92" /><stop offset="1" stopColor="#c98842" stopOpacity="0" /></linearGradient><linearGradient id="g365" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d79a52" /><stop offset="1" stopColor="#7c451f" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s365)" /><circle cx={1540} cy={270} r={330} fill="url(#n365)" opacity={0.95 - adv * 0.35} />
      {TW.filter((q) => q.l === 0).map((q, i) => tower(q, i, '#d9a868', '#f3d39a'))}{TW.filter((q) => q.l === 1).map((q, i) => tower(q, i, '#b57c48', '#e3b478'))}{TW.filter((q) => q.l === 2).map((q, i) => tower(q, i, '#84532f', '#c08a54'))}
      <path d="M-10 880C300 858 700 890 1100 870S1700 860 1930 878V1100H-10Z" fill="url(#g365)" />{[930, 985, 1040].map((y, i) => <path key={y} d={`M-10 ${y}C300 ${y - 24} 640 ${y + 18} 960 ${y - 6}S1600 ${y - 20} 1930 ${y}`} stroke="#f0c684" strokeWidth={6} fill="none" opacity={0.4 - i * 0.08} />)}
      {/* badan ribut */}
      <rect x={-20} y={40} width={X + 120} height={1060} fill="url(#h365)" opacity={0.96} />
      {WALL.map((w, i) => { const tw = TAU * (t * 2 * w.d + w.p), lean = (1 - w.v) * 230 * Math.sin((1 - w.v) * 2.2), bx = X * (0.12 + w.u * 0.98) - 130 + lean - (w.v > 0.8 ? 50 : 0), by = 60 + w.v * 860 - 120 * w.u * (1 - w.v), x = bx + Math.cos(tw) * 42, y = by + Math.sin(tw) * 32, R = w.s * (1.35 - w.v * 0.35) * (0.7 + w.u * 0.4); return {i, x, y, R, u: w.u, k: w.u > 0.72 ? w.k % 2 : 1 + (w.k % 3)}; }).sort((a, b) => a.u - b.u).map((q) => <circle key={q.i} cx={q.x} cy={q.y} r={q.R} fill={`url(#d365${q.k})`} />)}
      {/* sapuan berus kering */}
      {BR.map((b, i) => { const q = (t * b.k + b.p) % 1, x = -500 + ((b.x / (W + 600) + q) % 1) * (W + 900), y = b.y + 16 * Math.sin(TAU * q + i); const e = ((b.x / (W + 600) + q) % 1); return <path key={i} d={`M${x} ${y}q${b.l * 0.3} ${-b.h * 1.6} ${b.l * 0.6} ${-b.h * 0.3}t${b.l * 0.4} ${-b.h * 0.6}`} stroke={b.c} strokeWidth={b.h} strokeLinecap="round" strokeDasharray={i % 3 ? undefined : `${b.l * 0.4} 9 ${b.l * 0.16} 7`} fill="none" opacity={b.o * Math.min(1, e * 8, (1 - e) * 8) * (x < X + 260 ? 1.5 : 0.7)} />; })}
      {/* palma gurun terlentur */}
      {[[1330, 930, 1], [1500, 960, 1.25], [1780, 940, 1.05]].map(([x, y, s], i) => { const b = 26 + adv * 60 + 9 * wave(t, 4, i * 0.2); return <g key={x} transform={`translate(${x} ${y}) scale(${s})`} stroke="#4a2814" fill="none" strokeLinecap="round"><path d={`M0 0Q4 -90 ${b} -170`} strokeWidth={13} />{[-150, -110, -60, -20, 20, 50].map((a, k) => <path key={a} transform={`translate(${b} -170) rotate(${a * (1 - adv * 0.45) + adv * 12 + 5 * wave(t, 5, k * 0.17)})`} d="M0 0Q50 -22 104 12" strokeWidth={10} />)}</g>; })}
    </svg></AbsoluteFill>
  );
};
