import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(88);
const ST = Array.from({length: 420}, () => ({x: r() * W, y: r() * 860, s: 0.7 + r() ** 3 * 3.4, k: 1 + Math.floor(r() * 4), p: r(), c: ['#fff', '#cfe0ff', '#ffe9c9'][Math.floor(r() * 3)]}));
const NEB = Array.from({length: 26}, () => { const u = r(); return {x: 150 + u * 1700, y: 700 - u * 560 + (r() - 0.5) * 240, a: 160 + r() * 260, b: 70 + r() * 120, c: Math.floor(r() * 3)}; });
// Buruj kunci: kepala, batang, gigi
const K = [[560, 300], [640, 210], [760, 200], [840, 280], [830, 400], [730, 470], [610, 430], [1000, 392], [1160, 470], [1310, 545], [1450, 612], [1400, 720], [1290, 668], [1200, 640], [1245, 512]];
const E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [4, 7], [7, 8], [8, 14], [14, 9], [9, 10], [10, 11], [9, 12], [14, 13]];
const ridge = (y: number, a: number, s: number, seed: number) => { const q = mulberry32(seed), ph = [q(), q(), q()]; return `M0 ${H}` + Array.from({length: 97}, (_, i) => { const x = i * 20; return `L${x} ${(y - a * Math.abs(Math.sin(x / s + ph[0] * 6)) - a * 0.4 * Math.abs(Math.sin(x / (s * 0.37) + ph[1] * 6)) - a * 0.12 * Math.sin(x / 23 + ph[2] * 6)).toFixed(1)}`; }).join('') + `L${W} ${H}Z`; };
const R = [ridge(930, 150, 330, 3), ridge(985, 110, 260, 9), ridge(1040, 70, 210, 15)];
/** Buruj berbentuk kunci: garis menyambung bintang satu demi satu, kemudian pudar; meteor melintas atas gunung. */
export const Y029KeyConstellation: React.FC = () => {
  const t = useT(), u = (t + 0.55) % 1;
  return (
    <AbsoluteFill style={{background: '#070b24'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060920" /><stop offset="0.45" stopColor="#131b4e" /><stop offset="0.75" stopColor="#31408a" /><stop offset="1" stopColor="#7a78b8" /></linearGradient>
          {['#5a5ad8', '#b06fd0', '#4aa0d8'].map((c, i) => <radialGradient key={c} id={`n${i}`}><stop offset="0" stopColor={c} stopOpacity="0.26" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <radialGradient id="g"><stop offset="0" stopColor="#fff" /><stop offset="0.16" stopColor="#dfeaff" stopOpacity="0.75" /><stop offset="1" stopColor="#7fa4ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient>
          {['#3a4588', '#1f2860', '#0c1136'].map((c, i) => <linearGradient key={c} id={`r${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={['#6c6fae', '#39407f', '#0a0d28'][i]} /></linearGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {NEB.map((n, i) => <ellipse key={i} cx={n.x} cy={n.y} rx={n.a} ry={n.b} fill={`url(#n${n.c})`} transform={`rotate(-20 ${n.x} ${n.y})`} opacity={0.8 + 0.2 * wave(t, 1, i * 0.13)} />)}
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={0.55 + 0.42 * wave(t, s.k, s.p)} />)}
        <g transform={`translate(0 ${-90 + wave(t, 1) * 5})`}>
          {E.map(([a, b], i) => { const k = ss(0.05 + i * 0.032, 0.09 + i * 0.032, u), o = 1 - ss(0.84, 0.98, u), [x0, y0] = K[a], [x1, y1] = K[b]; return k > 0 && <g key={i} opacity={o} strokeLinecap="round"><path d={`M${x0} ${y0}L${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k}`} stroke="#8fb2ff" strokeWidth={14} opacity={0.18} /><path d={`M${x0} ${y0}L${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k}`} stroke="#dce8ff" strokeWidth={3.2} /></g>; })}
          {K.map(([x, y], i) => { const f = E.findIndex((e) => e[0] === i || e[1] === i), on = ss(0.05 + f * 0.032, 0.1 + f * 0.032, u) * (1 - ss(0.86, 0.98, u)), q = 34 + on * 46 + 8 * wave(t, 3, i * 0.17); return <g key={i} transform={`translate(${x} ${y})`}><circle r={q} fill="url(#g)" opacity={0.6 + 0.4 * on} /><path d={`M0 ${-q * 0.95}L4 -4L${q * 0.95} 0L4 4L0 ${q * 0.95}L-4 4L${-q * 0.95} 0L-4 -4Z`} fill="#fff" opacity={0.35 + 0.6 * on} transform={`rotate(${t * 90})`} /><circle r={6 + 3 * on} fill="#fff" /></g>; })}
        </g>
        {[[0.12, 1500, 60], [0.62, 420, 40], [0.88, 1180, 30]].map(([p, x, y], i) => { const v = (((t - p) % 1) + 1) % 1 / 0.09; return v < 1 && <g key={i} transform={`translate(${x - v * 520} ${y + v * 250}) rotate(154)`} opacity={Math.sin(Math.PI * v)}><rect x={-260} y={-2} width={260} height={4} rx={2} fill="url(#m)" /><circle r={4.5} fill="#fff" /></g>; })}
        {R.map((d, i) => <g key={i}><path d={d} fill={`url(#r${i})`} />{i < 2 && <rect y={840 + i * 80} width={W} height={120} fill="#8f90cf" opacity={0.08} />}</g>)}
        {Array.from({length: 46}, (_, i) => { const x = i * 43 + ((i * 29) % 24), y = 1010 + ((i * 17) % 40) - 40 * Math.sin(x / 260), h = 70 + ((i * 53) % 80); return <path key={i} d={`M${x} ${y + 60 - h - 40}L${x + 13} ${y + 60 - h * 0.6}H${x + 7}L${x + 21} ${y + 60 - h * 0.25}H${x + 12}L${x + 28} ${y + 90}H${x - 28}L${x - 12} ${y + 60 - h * 0.25}H${x - 21}L${x - 7} ${y + 60 - h * 0.6}H${x - 13}Z`} fill="#05081f" />; })}
        <rect y={1040} width={W} height={40} fill="#05081f" />
        
      </svg>
    </AbsoluteFill>
  );
};
