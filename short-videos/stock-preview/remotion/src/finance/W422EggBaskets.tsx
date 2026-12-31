import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache top-down: telur melompat keluar satu demi satu dari satu bakul ke bakul-bakul lain. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const BK = [{x: 1150, y: 560, r: 245}, {x: 1590, y: 300, r: 165}, {x: 1640, y: 780, r: 175}, {x: 700, y: 820, r: 170}, {x: 760, y: 270, r: 155}];
const EC = ['#bfe0e2', '#f6e7d0', '#d9b48c', '#a9cfd6', '#fbf3e6', '#e8c7a4'];
/** 8 telur; setiap satu keluar pada tOut dan kembali serentak-bergilir pada tIn. */
const EG = [[-95, -70, 1, -40, 20], [25, -120, 1, 45, -20], [120, -40, 2, -45, -20], [95, 80, 2, 45, 25], [-25, 115, 3, 42, 15], [-125, 45, 3, -42, -18], [-35, -10, 4, -5, 0], [40, 10, 0, 40, 10]].map((e, i) => ({x: e[0], y: e[1], b: e[2], dx: e[3], dy: e[4], c: EC[i % 6], r: i * 47}));
const BR = (() => { const r = mulberry32(12); return Array.from({length: 150}, () => ({x: r() * W, y: r() * H, l: 140 + r() * 320, w: 20 + r() * 46, o: 0.05 + r() * 0.09, c: r() > 0.5 ? '#fff' : '#c9b08c'})); })();
const Egg: React.FC<{c: string; s: number; rot: number}> = ({c, s, rot}) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M0 -62C36 -62 50 -12 50 14C50 46 28 62 0 62C-28 62 -50 46 -50 14C-50 -12 -36 -62 0 -62Z" fill={c} /><path d="M44 -8C52 34 30 60 0 62C-22 62 -40 52 -47 34C-14 48 30 36 44 -8Z" fill="#8a6a50" opacity={0.28} /><path d="M-24 -26C-20 -42 -10 -50 0 -52" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} />{[[-14, 10], [12, -14], [18, 22], [-24, 26], [2, 36], [-4, -30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4 + (i % 3)} fill="#7a5a44" opacity={0.4} />)}</g>;
const Basket: React.FC<{r: number; seed: number}> = ({r, seed}) => { const q = mulberry32(seed), n = Math.round(r / 5.2); return <g><circle r={r} fill="#8a5a2c" /><circle r={r * 0.8} fill="#5c3a1c" />{Array.from({length: Math.round(r / 4)}, (_, i) => { const a = q() * TAU, d = q() * r * 0.7, l = 30 + q() * 50; return <path key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${q() * 180})`} d={`M${-l} 0Q0 ${-14 + q() * 28} ${l} 0`} stroke={['#e8c26a', '#d2a34a', '#f3d88e', '#b98a38'][i % 4]} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  {[0.98, 0.9, 0.82].map((k, j) => Array.from({length: n}, (_, i) => <path key={`${j}${i}`} transform={`rotate(${((i + (j % 2) * 0.5) / n) * 360})`} d={`M${-r * k * 0.075} ${-r * k}Q0 ${-r * k - 13} ${r * k * 0.075} ${-r * k}`} stroke={j === 1 ? '#b57c3e' : i % 2 ? '#d9a35c' : '#c48c48'} strokeWidth={13} strokeLinecap="round" fill="none" />))}</g>; };
export const W422EggBaskets: React.FC = () => {
  const t = useT();
  const st = EG.map((e, i) => { const o = BK[0], d = BK[e.b]; const a = 0.06 + i * 0.055, b = 0.62 + (6 - i) * 0.04; const u = e.b === 0 ? 0 : ez((t - a) / 0.085) - ez((t - b) / 0.085); return {e, i, x: o.x + e.x + (d.x + e.dx - o.x - e.x) * u, y: o.y + e.y + (d.y + e.dy - o.y - e.y) * u, h: Math.sin(Math.PI * u), u}; });
  const nudge = (k: number) => st.reduce((s, q) => s + (q.e.b === k && k ? Math.sin(Math.min(1, Math.max(0, (q.u - 0.8) / 0.2)) * Math.PI) : 0), 0);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 3H12M0 9H12" stroke="#fff" strokeWidth={2} opacity={0.16} /><path d="M3 0V12M9 0V12" stroke="#a88c62" strokeWidth={1.6} opacity={0.14} /></pattern></defs>
      <rect width={W} height={H} fill="#ecdfc8" />{BR.map((b, i) => <path key={i} d={`M${b.x - b.l / 2} ${b.y}q${b.l / 2} ${-10 + (i % 5) * 5} ${b.l} 0`} stroke={b.c} strokeWidth={b.w} strokeLinecap="round" fill="none" opacity={b.o * 2} />)}
      <path d="M0 0H470L250 1080H0Z" fill="#a9cbd0" opacity={0.65} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${40 + i * 78} 0L${-180 + i * 78} 1080`} stroke="#fff" strokeWidth={i % 2 ? 7 : 16} opacity={0.6} />)}<rect width={W} height={H} fill="url(#ln)" />
      {[[430, 520, 20, 1], [1330, 930, -60, 0.9], [1360, 110, 130, 0.85], [480, 130, -30, 0.7]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.3) * 5}) scale(${s})`}><path d="M-6 90C-4 40 4 -20 0 -90" stroke="#6f8a4e" strokeWidth={7} fill="none" />{[-70, -44, -18, 10, 38].map((yy, k) => <g key={k}><path d={`M0 ${yy}C24 ${yy - 34} 60 ${yy - 30} 74 ${yy - 14}C52 ${yy + 6} 22 ${yy + 12} 0 ${yy}Z`} fill="#8fae66" /><path d={`M0 ${yy + 12}C-24 ${yy - 20} -58 ${yy - 16} -70 ${yy}C-50 ${yy + 20} -20 ${yy + 24} 0 ${yy + 12}Z`} fill="#7b9a57" /></g>)}</g>)}
      {BK.map((b, i) => { const k = Math.min(1, Math.max(0, nudge(i))); return <g key={i} transform={`translate(${b.x} ${b.y})`}><ellipse cx={18} cy={26} rx={b.r * 1.07} ry={b.r * 1.07} fill="#6d4c2c" opacity={0.28} /><g transform={`rotate(${i * 30}) scale(${1 - 0.035 * k})`}><Basket r={b.r} seed={i + 3} /></g></g>; })}
      {st.sort((a, b) => a.h - b.h).map((q) => <g key={q.i}><ellipse cx={q.x + 10 + q.h * 60} cy={q.y + 16 + q.h * 90} rx={50} ry={54} fill="#5c3a1c" opacity={0.32 - 0.14 * q.h} /><g transform={`translate(${q.x} ${q.y})`}><Egg c={q.e.c} s={0.98 + 0.42 * q.h} rot={q.e.r + q.u * 360 + wave(t, 2, q.i * 0.13) * 3} /></g></g>)}
    </svg></AbsoluteFill>
  );
};
