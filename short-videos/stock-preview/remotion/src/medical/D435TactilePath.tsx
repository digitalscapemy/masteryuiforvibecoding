import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jubin taktil kuning untuk laluan cacat penglihatan: cahaya rendah menyapu bonjol dan alur, daun luruh melintas. Ruang teks tepi kelabu. */
const T0 = 480, X0 = 480, N = 6, D = T0 / N;
const LEAF = (() => { const r = mulberry32(21); return Array.from({length: 7}, (_, i) => ({y: 90 + (i / 7) * 900 + r() * 60, p: r(), s: 0.8 + r() * 0.7, c: ['#e0592a', '#c9381f', '#f0a13a'][i % 3], k: 1 + (i % 2), a: r()})); })();
const GRIT = (() => { const r = mulberry32(8); return Array.from({length: 420}, () => ({x: r() * W, y: r() * H, r: 0.8 + r() * 2.4, d: r()})); })();
export const D435TactilePath: React.FC = () => {
  const t = useT(), a = -0.6 + 0.75 * wave(t, 1), lx = Math.sin(a), ly = 0.62, el = 0.55 + 0.2 * wave(t, 1, 0.25), sh = 30 * (1.2 - el);
  const sweep = ((t * 2) % 1) * 3200 - 640;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="gy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8d949d" /><stop offset="1" stopColor="#6d747e" /></linearGradient><linearGradient id="yl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd23b" /><stop offset="1" stopColor="#eaa90f" /></linearGradient>
        <radialGradient id="bp" cx={0.5 - lx * 0.32} cy={0.5 - ly * 0.42} r="0.75"><stop offset="0" stopColor="#fff6bf" /><stop offset="0.35" stopColor="#ffd84d" /><stop offset="0.8" stopColor="#dd960c" /><stop offset="1" stopColor="#b87306" /></radialGradient>
        <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={lx > 0 ? '#fff0a0' : '#c07a08'} /><stop offset="0.5" stopColor="#ffd84d" /><stop offset="1" stopColor={lx > 0 ? '#c07a08' : '#fff0a0'} /></linearGradient>
        <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2430" stopOpacity="0.35" /><stop offset="0.4" stopColor="#1f2430" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gy)" />
      {[0, 240, 1440, 1680].map((x) => [0, 1, 2].map((j) => { const y = j * 480 - (x % 480 ? 240 : 0); return <g key={`${x}${j}`}><rect x={x + 4} y={y + 4} width={232} height={472} rx={5} fill={(x + j) % 3 ? '#fff' : '#20262f'} opacity={0.06} /><path d={`M${x + 2} ${y}V${y + 480}M${x} ${y + 2}H${x + 240}`} stroke="#555c66" strokeWidth={6} /><path d={`M${x + 7} ${y}V${y + 480}M${x} ${y + 7}H${x + 240}`} stroke="#aeb5bd" strokeWidth={2.4} opacity={0.7} /></g>; }))}
      <rect x={X0 + 10} y={0} width={970} height={H} fill="#30353f" opacity={0.35} /><rect x={X0} y={0} width={960} height={H} fill="url(#yl)" />
      {/* lajur kiri: bonjol amaran; kanan: alur arah */}
      {[0, 1, 2].map((j) => <g key={j} transform={`translate(${X0} ${j * T0 - 180})`}><rect x={3} y={3} width={T0 - 6} height={T0 - 6} rx={8} fill="#fff" opacity={j % 2 ? 0.05 : 0.12} />{Array.from({length: N * N}, (_, i) => { const x = (i % N) * D + D / 2, y = Math.floor(i / N) * D + D / 2; return <g key={i}><ellipse cx={x + lx * sh} cy={y + ly * sh} rx={29} ry={29} fill="#9c6204" opacity={0.42} /><circle cx={x} cy={y} r={27} fill="url(#bp)" /><circle cx={x - lx * 6} cy={y - 4} r={15} fill="#ffe680" opacity={0.75} /></g>; })}</g>)}
      {[0, 1, 2].map((j) => <g key={j} transform={`translate(${X0 + T0} ${j * T0 - 180})`}><rect x={3} y={3} width={T0 - 6} height={T0 - 6} rx={8} fill="#fff" opacity={j % 2 ? 0.12 : 0.05} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={42 + i * 110 + lx * sh} y={26 + ly * sh} width={62} height={T0 - 52} rx={31} fill="#9c6204" opacity={0.42} /><rect x={42 + i * 110} y={26} width={62} height={T0 - 52} rx={31} fill="url(#br)" /><rect x={62 + i * 110 - lx * 8} y={44} width={20} height={T0 - 92} rx={10} fill="#fff3a8" opacity={0.6} /></g>)}</g>)}
      {[0, 1, 2, 3].map((j) => <path key={j} d={`M${X0} ${j * T0 - 180}H${X0 + 960}`} stroke="#a86c06" strokeWidth={6} />)}<path d={`M${X0 + T0} 0V${H}M${X0} 0V${H}M${X0 + 960} 0V${H}`} stroke="#a86c06" strokeWidth={6} />
      {GRIT.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.r} fill={q.d > 0.5 ? '#fff' : '#3a2c0c'} opacity={0.16} />)}
      <rect x={sweep} y={-100} width={620} height={1300} fill="url(#sw)" transform={`rotate(14 ${sweep} 540)`} /><rect width={W} height={H} fill="url(#vg)" />
      {LEAF.map((l, i) => { const u = (l.p + t * l.k) % 1, x = -140 + u * (W + 280), y = l.y + Math.sin(TAU * (u * 2 + l.a)) * 46, h = 14 + 22 * Math.abs(Math.sin(TAU * (u * 3 + l.a))), r = u * 720 * (i % 2 ? 1 : -1) + l.a * 360, f = 0.55 + 0.45 * Math.abs(Math.cos(TAU * (u * 2 + l.a))), d = 'M0 62C-6 30 -44 40 -58 22C-40 16 -46 4 -58 -8C-38 -10 -30 -14 -32 -34C-16 -28 -8 -36 0 -62C8 -36 16 -28 32 -34C30 -14 38 -10 58 -8C46 4 40 16 58 22C44 40 6 30 0 62Z'; return <g key={i}><path transform={`translate(${x + lx * h * 1.6 + 10} ${y + h * 1.4}) rotate(${r}) scale(${l.s * f} ${l.s})`} d={d} fill="#4a3208" opacity={0.32} /><g transform={`translate(${x} ${y - h}) rotate(${r}) scale(${l.s * f} ${l.s})`}><path d={d} fill={l.c} /><path d="M0 84V-44M0 20L-36 14M0 20L36 14M0 -4L-32 -10M0 -4L32 -10" stroke="#7a2410" strokeWidth={4} opacity={0.6} strokeLinecap="round" /></g></g>; })}
    </svg></AbsoluteFill>
  );
};
