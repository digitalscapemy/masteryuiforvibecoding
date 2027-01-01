import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(749), WA = Array.from({length: 46}, () => [r() * W, r() * 700, 60 + r() * 170, Math.floor(r() * 4)]);
const ST = [['#e88a7a', '#fff6ea'], ['#7fb8a8', '#fff6ea'], ['#f0bd6a', '#fff6ea'], ['#8fa8d0', '#fff6ea'], ['#d99ab8', '#fff6ea']];
const FR = [['#f2933c', 26], ['#d8503f', 24], ['#8fb84a', 27], ['#f2cf4a', 25], ['#a8588c', 23]] as [string, number][];
/** Barisan gerai pasar membuka kanopi ketika matahari memanaskan dataran, cat air. */
export const N0749MarketAwnings: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), w = ss(0.1, 0.5, T) * (1 - ss(0.78, 1, T));
  return (
    <AbsoluteFill style={{background: '#fbe8d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs>{['#f9c9b0', '#fff0c8', '#c9dfe6', '#f2b8a8'].map((c, i) => <radialGradient key={i} id={'w' + i}><stop offset="0" stopColor={c} stopOpacity="0.55" /><stop offset="0.6" stopColor={c} stopOpacity="0.28" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcd8e6" /><stop offset="1" stopColor="#fbe3cc" /></linearGradient><radialGradient id="s"><stop offset="0" stopColor="#fff8dc" /><stop offset="0.3" stopColor="#ffe9a8" stopOpacity="0.8" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={1480} cy={270 - w * 60} r={330 + w * 90} fill="url(#s)" opacity={0.5 + w * 0.5} />{WA.map(([x, y, q, c], i) => <circle key={i} cx={x + wave(t, 1, i * 0.07) * 18} cy={y} r={q} fill={`url(#w${c})`} />)}
<g opacity={0.8}>{[[40, 250, 380, '#e9b59c'], [300, 210, 470, '#f2cfa0'], [520, 270, 400, '#d9a8a0'], [800, 200, 540, '#eec2a4'], [1010, 280, 420, '#d8b8c0'], [1300, 230, 490, '#f0c896'], [1540, 260, 390, '#e2ab98'], [1810, 200, 450, '#eebf9c']].map(([x, wd, h, c]: any, i) => <g key={i}><path d={`M${x} 740V${740 - h}L${x + wd / 2} ${680 - h}L${x + wd} ${740 - h}V740Z`} fill={c} /><path d={`M${x - 8} ${742 - h}L${x + wd / 2} ${672 - h}L${x + wd + 8} ${742 - h}L${x + wd + 8} ${760 - h}L${x + wd / 2} ${694 - h}L${x - 8} ${760 - h}Z`} fill="#b56a58" opacity={0.75} />{[0, 1, 2, 3].map((k) => <rect key={k} x={x + wd * (k % 2 ? 0.6 : 0.2)} y={790 - h + Math.floor(k / 2) * 110} width={wd * 0.2} height={60} rx={6} fill="#8a6a80" opacity={0.5} />)}</g>)}</g>
<path d="M0 730H1920V1080H0Z" fill="#e8cfae" />{Array.from({length: 60}, (_, i) => <ellipse key={i} cx={(i * 211) % 1920} cy={930 + (i * 37) % 150} rx={44 + (i % 4) * 8} ry={13} fill={i % 2 ? '#d9b990' : '#f2dfc4'} opacity={0.6} />)}
{ST.map(([a, b], n) => { const x = 196 + n * 382, o = ss(0.03 + n * 0.06, 0.24 + n * 0.06, T) * (1 - ss(0.78 + n * 0.02, 0.92 + n * 0.02, T)), ov = o + Math.sin(o * Math.PI) * 0.05, d = 26 + ov * 130, e = ov * 34; return <g key={n}><ellipse cx={x + 10} cy={926} rx={186} ry={20} fill="#a8805c" opacity={0.35} /><path d={`M${x - 160} 920V450M${x + 160} 920V450`} stroke="#8a5f48" strokeWidth={13} /><rect x={x - 156} y={560} width={312} height={200} fill="#fff8ea" opacity={0.25 + 0.3 * o} /><path d={`M${x - 176} 770H${x + 176}L${x + 166} 912H${x - 166}Z`} fill="#c99468" /><path d={`M${x - 176} 770H${x + 176}V792H${x - 176}Z`} fill="#e0b084" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${x - 130 + k * 64} 796L${x - 126 + k * 62} 908`} stroke="#a8764e" strokeWidth={4} />)}
  {[0, 1, 2].map((k) => <g key={k}>{Array.from({length: 7}, (_, i) => { const f = FR[(n + k) % 5]; return <circle key={i} cx={x - 128 + k * 110 + (i % 4) * 25 - (i > 3 ? -12 : 0)} cy={754 - (i > 3 ? 24 : 0)} r={f[1] * 0.58} fill={f[0]} opacity={0.9} />; })}</g>)}<path d={`M${x - 60} 480V${560 + wave(t, 2, n * 0.2) * 3}M${x + 60} 480V${556 + wave(t, 2, n * 0.3) * 3}`} stroke="#8a5f48" strokeWidth={4} /><circle cx={x - 60} cy={574} r={20} fill="#ffe9a8" opacity={0.5 + 0.5 * o} /><circle cx={x + 60} cy={570} r={20} fill="#ffe9a8" opacity={0.5 + 0.5 * o} />
  {Array.from({length: 8}, (_, i) => { const x0 = x - 168 + i * 42, x1 = x0 + 42, q = (X: number) => x + (X - x) * (1 + e / 170); return <g key={i}><path d={`M${x0} 440H${x1}L${q(x1)} ${440 + d}H${q(x0)}Z`} fill={i % 2 ? b : a} /><path d={`M${q(x0)} ${440 + d}H${q(x1)}V${452 + d}Q${(q(x0) + q(x1)) / 2} ${480 + d + wave(t, 4, i * 0.1 + n * 0.2) * 4} ${q(x0)} ${452 + d}Z`} fill={i % 2 ? '#f0e0cc' : a} /></g>; })}<rect x={x - 176} y={424} width={352} height={22} rx={10} fill="#8a5f48" /></g>; })}
{[0, 1, 2, 3].map((i) => { const u = md(t * 2 + i * 0.25), x = 300 + i * 400 + wave(t, 1, i * 0.3) * 40; return <g key={i} transform={`translate(${x} ${1000 + (i % 2) * 24 - Math.abs(wave(t, 8, i * 0.2)) * 5})`}><ellipse cx={4} cy={16} rx={30} ry={5} fill="#a8805c" opacity={0.4} /><path d={`M-26 0Q-10 -26 14 -18L22 -34Q36 -42 40 -28L50 -24L38 -20Q36 10 6 12Q-14 12 -26 0Z`} fill={i % 2 ? '#8d93a8' : '#b8a8b0'} /><path d="M0 12v6M12 12v6" stroke="#d8705a" strokeWidth={4} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
