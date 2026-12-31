import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kraf kertas: layang-layang berekor blok lilin merah menjunam, tali mengetat dan menariknya naik semula. */
const r = mulberry32(8), HX = 1760, HY = 1120;
const pos = (t: number) => { const a = TAU * t; return [930 + 330 * Math.sin(a) + 60 * Math.sin(2 * a + 1), 430 + 235 * Math.sin(2 * a) * 0.75 - 90 * Math.cos(a)]; };
const TAIL = Array.from({length: 13}, (_, i) => ({h: 44 + r() * 70, up: i === 4 || i === 9, wk: 16 + r() * 22}));
const CL = [[200, 180, 1.2, 1], [760, 860, 1.5, 1], [1330, 130, 0.9, 1], [1650, 560, 1.1, 1], [80, 680, 0.8, 1]];
export const W013KiteCandles: React.FC = () => {
  const t = useT(), [x, y] = pos(t), [x1, y1] = pos(t + 0.004), v = Math.atan2(y1 - y, x1 - x), an = 26 * wave(t, 1, 0.1) + 26 * wave(t, 2, 0.55) + 4 * wave(t, 9);
  const R = (an * Math.PI) / 180, bot = [x - Math.sin(R) * 196, y + Math.cos(R) * 196];
  const tail = TAIL.map((c, i) => { const d = (i + 1) * 0.019, [a, b] = pos(t - d), g = (i + 1) * 66, w = 26 * (i + 1) ** 0.5 * wave(t, 6, -i * 0.12); return {...c, x: bot[0] + (a - x) * 0.9 + w - (i + 1) * 9, y: bot[1] + g * 0.62 + (b - y) * 0.85, i}; });
  const path = 'M' + [bot, ...tail.map((q) => [q.x, q.y])].map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L');
  const sag = 60 + 130 * (0.5 + 0.5 * wave(t, 2, 0.2));
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#5fb4e6, #a6dcf4 60%, #e4f5fb)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w13p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#000" stopOpacity=".16" /></linearGradient>
        </defs>
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M-50 ${150 + i * 150 + 20 * wave(t, 1, i * 0.2)}q240 -70 480 0t480 0t480 0t480 0t480 0`} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="120 360" strokeDashoffset={-t * 480 * (2 + (i % 2)) - i * 90} opacity={0.55} strokeLinecap="round" />)}
        {CL.map(([cx, cy, s, n], i) => { const X = ((cx - t * n * 2400) % 2400 + 2400) % 2400 - 240; return <g key={i} transform={`translate(${X} ${cy}) scale(${s})`}>{[[10, 14, '#4f94bd', 0.25], [0, 0, '#fff', 1]].map(([a, b, c, o]: any, k) => <path key={k} transform={`translate(${a} ${b})`} d="M-150 40a46 46 0 0 1 18 -88a74 74 0 0 1 132 -34a60 60 0 0 1 104 38a44 44 0 0 1 26 84Z" fill={c} opacity={o} />)}<path d="M-110 26a30 30 0 0 1 14 -52a52 52 0 0 1 90 -22" fill="none" stroke="#d8edf6" strokeWidth={6} strokeLinecap="round" /></g>; })}
        <path d={`M${x} ${y}Q${(x + HX) / 2 - sag * 0.4} ${(y + HY) / 2 + sag} ${HX} ${HY}`} fill="none" stroke="#fdf8ee" strokeWidth={4.5} />
        <path d={path} transform="translate(16 24)" fill="none" stroke="#3d84ad" strokeOpacity={0.25} strokeWidth={7} /><path d={path} fill="none" stroke="#fdf3df" strokeWidth={7} strokeLinejoin="round" />
        {tail.map((q) => { const rot = 14 * wave(t, 6, -q.i * 0.12) + (v > 0 ? 6 : -6) * 0; return <g key={q.i} transform={`translate(${q.x} ${q.y}) rotate(${rot})`}><path d={`M-3 ${-q.h / 2 - q.wk}h6v${q.h + q.wk * 2}h-6Z`} fill={q.up ? '#1c8a68' : '#a8232a'} /><rect x={-21 + 7} y={-q.h / 2 + 10} width={42} height={q.h} rx={4} fill="#3d84ad" opacity={0.28} /><rect x={-21} y={-q.h / 2} width={42} height={q.h} rx={4} fill={q.up ? '#2fb68a' : '#e8453f'} /><rect x={-21} y={-q.h / 2} width={21} height={q.h} rx={4} fill="#fff" opacity={0.16} /></g>; })}
        <g transform={`translate(${x} ${y}) rotate(${an})`}>
          <path d="M0 -170L150 -20L0 200L-150 -20Z" transform="translate(20 30)" fill="#3d84ad" opacity={0.28} />
          <path d="M0 -170L150 -20H0Z" fill="#ef5a4c" /><path d="M0 -170L-150 -20H0Z" fill="#ffd166" /><path d="M0 200L150 -20H0Z" fill="#ffe7b0" /><path d="M0 200L-150 -20H0Z" fill="#c9343b" />
          <path d="M0 -170L150 -20L0 200L-150 -20Z" fill="url(#w13p)" /><path d="M0 -170V200M-150 -20Q0 -44 150 -20" fill="none" stroke="#8a5a34" strokeWidth={8} strokeLinecap="round" />
          
          <circle cy={-22} r={11} fill="#fff6e2" stroke="#8a5a34" strokeWidth={5} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
