import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kawaii: taman mikrobiom dalam usus besar, bakteria baik menari sambil bunga serat tumbuh kembang. */
const r = mulberry32(61);
const PAL = [['#7ed3b2', '#3f9f86'], ['#ffb26b', '#e07c3a'], ['#8fb8ff', '#4f7fd8'], ['#ffd35c', '#dd9f1f'], ['#ff9ec1', '#d75f92'], ['#b69cf0', '#7a5cc7']];
const B = [[420, 640, 0, 1.15], [700, 760, 1, 1], [980, 650, 2, 1.25], [1240, 770, 3, 1.05], [1500, 640, 4, 1.15], [250, 800, 5, 0.9], [1690, 800, 0, 0.9]].map(([x, y, c, s], i) => ({x, y, c, s, k: i % 4, p: i * 0.17}));
const SM = Array.from({length: 40}, () => ({x: r() * W, y: 380 + r() * 430, c: Math.floor(r() * 6), s: 0.5 + r() * 0.6, p: r(), k: Math.floor(r() * 3)}));
const FL = Array.from({length: 17}, (_, i) => ({x: 40 + i * 115 + (r() - 0.5) * 50, h: 60 + r() * 90, c: Math.floor(r() * 6), p: r()}));
const WALL = (y: number, dir: number, t: number, q: number) => {
  let d = `M-60 ${dir > 0 ? -40 : 1120}V${y}`;
  for (let i = 0; i < 6; i++) {const x0 = -60 + i * 340, dd = dir * (150 + 16 * wave(t, 2, i * 0.17)) * q; d += `C${x0 + 30} ${y - dd * 0.9} ${x0 + 310} ${y - dd * 0.9} ${x0 + 340} ${y}`;}
  return d + `V${dir > 0 ? -40 : 1120}Z`;
};
const Face: React.FC<{b: number}> = ({b}) => <g><ellipse cx={-17} cy={-4} rx={6.5} ry={8 * b} fill="#3a2342" /><ellipse cx={17} cy={-4} rx={6.5} ry={8 * b} fill="#3a2342" />{b > 0.5 && <><circle cx={-15} cy={-7} r={2.4} fill="#fff" /><circle cx={19} cy={-7} r={2.4} fill="#fff" /></>}<path d="M-8 9Q0 18 8 9" stroke="#3a2342" strokeWidth={4} fill="none" strokeLinecap="round" /><ellipse cx={-31} cy={8} rx={8} ry={5} fill="#ff7f94" opacity={0.6} /><ellipse cx={31} cy={8} rx={8} ry={5} fill="#ff7f94" opacity={0.6} /></g>;

export const D213ColonGarden: React.FC = () => {
  const t = useT();
  const bac = (k: number, c: string[], ph: number) => {
    const w = wave(t, 4, ph) * 9;
    const hair = (n: number, rx: number, ry: number) => Array.from({length: n}, (_, i) => {const a = (i / n) * TAU, x = Math.cos(a) * rx, y = Math.sin(a) * ry; return <path key={i} d={`M${x} ${y}q${Math.cos(a) * 14 + w * 0.6} ${Math.sin(a) * 14} ${Math.cos(a) * 26 + w} ${Math.sin(a) * 26}`} stroke={c[1]} strokeWidth={6} fill="none" strokeLinecap="round" />;});
    if (k === 0) return <g>{hair(16, 88, 46)}<rect x={-92} y={-50} width={184} height={100} rx={50} fill={c[0]} stroke={c[1]} strokeWidth={6} /><path d="M-62 -30H20" stroke="#fff" strokeWidth={11} opacity={0.55} strokeLinecap="round" /><circle cx={62} cy={14} r={9} fill={c[1]} opacity={0.35} /><circle cx={-66} cy={18} r={7} fill={c[1]} opacity={0.35} /></g>;
    if (k === 1) return <g><circle cx={-44} r={50} fill={c[0]} stroke={c[1]} strokeWidth={6} /><circle cx={44} r={50} fill={c[0]} stroke={c[1]} strokeWidth={6} /><rect x={-40} y={-34} width={80} height={68} fill={c[0]} /><path d="M-70 -24A34 34 0 0 1 -34 -36" stroke="#fff" strokeWidth={10} opacity={0.55} fill="none" strokeLinecap="round" /></g>;
    if (k === 2) return <g><path d={`M-120 ${20 + w}C-80 -60 -50 -50 0 0S80 60 124 ${-20 - w}`} stroke={c[1]} strokeWidth={82} fill="none" strokeLinecap="round" /><path d={`M-120 ${20 + w}C-80 -60 -50 -50 0 0S80 60 124 ${-20 - w}`} stroke={c[0]} strokeWidth={70} fill="none" strokeLinecap="round" /><path d={`M-118 ${2 + w}C-86 -58 -56 -56 -24 -34`} stroke="#fff" strokeWidth={9} opacity={0.5} fill="none" strokeLinecap="round" /></g>;
    return <g>{[0, 1, 2].map((i) => <path key={i} d={`M0 0L${Math.cos(-Math.PI / 2 + i * 2.094) * 78} ${Math.sin(-Math.PI / 2 + i * 2.094) * 78}`} stroke={c[1]} strokeWidth={76} strokeLinecap="round" />)}{[0, 1, 2].map((i) => <path key={i} d={`M0 0L${Math.cos(-Math.PI / 2 + i * 2.094) * 78} ${Math.sin(-Math.PI / 2 + i * 2.094) * 78}`} stroke={c[0]} strokeWidth={64} strokeLinecap="round" />)}<path d="M-14 -84A20 20 0 0 1 8 -98" stroke="#fff" strokeWidth={8} opacity={0.6} fill="none" strokeLinecap="round" /></g>;
  };
  return (
    <AbsoluteFill style={{background: '#ffe5ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3f0" /><stop offset="1" stopColor="#ffd9e2" /></linearGradient>
          <linearGradient id="w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f08aa0" /><stop offset="1" stopColor="#ffb5bf" /></linearGradient>
          <linearGradient id="w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb5bf" /><stop offset="1" stopColor="#ee7f98" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SM.map((s, i) => <g key={i} transform={`translate(${s.x + wave(t, 1, s.p) * 46} ${s.y + wave(t, 2, s.p) * 20}) rotate(${wave(t, 1, s.p + 0.3) * 40}) scale(${s.s})`} opacity={0.5}>{s.k === 0 ? <rect x={-30} y={-12} width={60} height={24} rx={12} fill={PAL[s.c][0]} /> : s.k === 1 ? <circle r={17} fill={PAL[s.c][0]} /> : <path d="M-30 6Q-15 -20 0 0T30 -6" stroke={PAL[s.c][0]} strokeWidth={15} fill="none" strokeLinecap="round" />}</g>)}
        <path d={WALL(130, 1, t, 0.4)} fill="#d9627f" transform="translate(0 16)" opacity={0.3} /><path d={WALL(130, 1, t, 0.55)} fill="url(#w1)" />
        <path d={WALL(900, -1, t, 0.55)} fill="#d9627f" transform="translate(0 -14)" opacity={0.3} /><path d={WALL(900, -1, t, 0.55)} fill="url(#w2)" />
        {Array.from({length: 5}, (_, i) => <g key={i} opacity={0.5}><path d={`M${280 + i * 340} 130V-20`} stroke="#d9627f" strokeWidth={9} /><path d={`M${280 + i * 340} 900V1100`} stroke="#d9627f" strokeWidth={9} /></g>)}
        {/* bunga serat */}
        {FL.map((f, i) => {
          const g = 0.72 + 0.28 * wave(t, 1, f.p), s = wave(t, 2, f.p) * 9, y = 960 + (i % 3) * 30, hh = f.h * (0.8 + g * 0.3);
          return (
            <g key={i} transform={`translate(${f.x} ${y})`}>
              <path d={`M0 20Q${s * 0.3} ${-hh * 0.5} ${s} ${-hh}`} stroke="#4fa57b" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${s * 0.3} ${-hh * 0.4}q24 -22 40 -8q-14 20 -40 8`} fill="#69c194" />
              <g transform={`translate(${s} ${-hh}) scale(${g}) rotate(${s * 2})`}>{Array.from({length: 6}, (_, k) => <ellipse key={k} rx={12} ry={18} cy={-19} transform={`rotate(${k * 60})`} fill={PAL[f.c][0]} stroke={PAL[f.c][1]} strokeWidth={3} />)}<circle r={12} fill="#fff4c2" /></g>
            </g>
          );
        })}
        {B.map((b, i) => {
          const j = Math.abs(wave(t, 3, b.p)), sq = 1 + (0.5 - j) * 0.12, bl = Math.min(1, Math.abs(((t * 2 + b.p) % 1) - 0.5) * 26 + 0.12);
          return (
            <g key={i} transform={`translate(${b.x + wave(t, 1, b.p) * 26} ${b.y})`}>
              <ellipse cy={96} rx={92 * b.s * (1.05 - j * 0.35)} ry={11} fill="#c4506f" opacity={0.22} />
              <g transform={`translate(0 ${-j * 58}) rotate(${wave(t, 3, b.p + 0.1) * 9}) scale(${b.s * sq} ${b.s / sq})`}>{bac(b.k, PAL[b.c], b.p)}<Face b={bl} /></g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
