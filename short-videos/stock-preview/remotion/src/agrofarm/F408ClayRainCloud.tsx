import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Diorama plastisin: awan gebu menitiskan hujan, pucuk dalam petak kebun membesar dan mengecut bergilir. */
const r = mulberry32(408);
const PUFF = [[-250, 20, 105], [-150, -50, 135], [0, -92, 168], [150, -52, 140], [255, 18, 110], [-90, 42, 120], [70, 46, 125], [0, 14, 130], [-190, 48, 86], [190, 50, 90]];
const drops = Array.from({length: 22}, (_, i) => ({x: -270 + (i * 540) / 21 + (r() - 0.5) * 14, p: ((i * 8) % 22) / 22 + r() * 0.03, s: 0.8 + r() * 0.45, c: i % 3}));
const dents = Array.from({length: 26}, () => ({a: r() * 360, d: r(), x: r(), y: r()}));
const DC = ['b0', 'b1', 'b2'];

const Clay: React.FC<{x: number; y: number; rx: number; ry?: number; f: string; rot?: number; print?: number}> = ({x, y, rx, ry = rx, f, rot = 0, print = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><ellipse rx={rx} ry={ry} fill={`url(#${f})`} />{print > 0 && [0.25, 0.42, 0.59, 0.76].map((k) => <path key={k} d={`M${-rx * k * 0.5 - rx * 0.2} ${ry * k * 0.45 - ry * 0.35}A${rx * k * 0.6} ${ry * k * 0.5} 20 0 1 ${rx * k * 0.5 - rx * 0.2} ${-ry * k * 0.2 - ry * 0.28}`} stroke="#5a6a80" strokeOpacity={0.1 * print} strokeWidth={3} fill="none" />)}</g>
);

const Sprout: React.FC<{g: number; t: number; ph: number; k: number}> = ({g, t, ph, k}) => {
  const h = 40 + 150 * g, b = wave(t, 2, ph) * 5, L = (y: number, d: number, s: number, i: number) => <g key={`${y}${d}`} transform={`translate(0 ${-y}) rotate(${d * (62 - 14 * g) + wave(t, 2, ph + i * 0.2) * 5}) scale(${s})`}><path d="M0 4C-34 -14 -40 -70 0 -112C40 -70 34 -14 0 4Z" fill={`url(#g${(i + k) % 2})`} /><path d="M-2 -8C-4 -40 -2 -70 0 -92" stroke="#2f7a3a" strokeOpacity={0.4} strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
  return (
    <g transform={`rotate(${b})`}>
      <path d={`M0 6C-4 ${-h * 0.4} 4 ${-h * 0.7} 0 ${-h}`} stroke="#3f9148" strokeWidth={24} strokeLinecap="round" fill="none" /><path d={`M-5 2C-9 ${-h * 0.4} -1 ${-h * 0.7} -5 ${-h}`} stroke="#9ee07f" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
      {g > 0.35 && [L(h * 0.45, -1, (g - 0.3) * 1.05, 0), L(h * 0.55, 1, (g - 0.3) * 1.05, 1)]}{L(h - 4, -1, 0.42 + 0.42 * g, 1)}{L(h - 4, 1, 0.42 + 0.42 * g, 0)}
    </g>
  );
};

export const F408ClayRainCloud: React.FC = () => {
  const t = useT(), cx = 960 + wave(t, 1) * 26, cy = 300 + wave(t, 2, 0.1) * 12;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {([['w', '#ffffff', '#e3ecf6', '#9fb3cf'], ['b0', '#a9e6ff', '#3fa9e8', '#1768ac'], ['b1', '#c5f3f2', '#4cc5cf', '#1d7f92'], ['b2', '#c9d4ff', '#6f8ff0', '#3a50b5'], ['g0', '#c5f28f', '#6cc455', '#2f8740'], ['g1', '#a8e8a0', '#46ab5a', '#1f6d42'], ['so', '#a8704c', '#7a4a32', '#4a2a20'], ['so2', '#8f5b3e', '#653b29', '#3d211b'], ['y', '#fff0a0', '#ffcc3e', '#d98d1a'], ['o', '#ffc59a', '#f58a4c', '#b9502a']] as const).map(([i, a, b, c]) => <radialGradient key={i} id={i} cx="0.36" cy="0.26" r="0.85"><stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>)}
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9c2" /><stop offset="0.7" stopColor="#ffc2ae" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7a993" /><stop offset="1" stopColor="#ffcdb6" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe2a8" /><stop offset="0.4" stopColor="#f2b866" /><stop offset="1" stopColor="#b97a3c" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8c3a35" stopOpacity="0.55" /><stop offset="0.6" stopColor="#8c3a35" stopOpacity="0.22" /><stop offset="1" stopColor="#8c3a35" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={`M0 760Q960 730 1920 760V1080H0Z`} fill="url(#fl)" /><path d="M0 760Q960 730 1920 760" stroke="#fff" strokeOpacity={0.25} strokeWidth={10} fill="none" />
        {dents.map((d, i) => <path key={i} transform={`translate(${d.x * W} ${d.y * H}) rotate(${d.a})`} d="M-34 0Q0 -14 34 0" stroke={d.d > 0.5 ? '#fff' : '#c86a58'} strokeOpacity={0.16} strokeWidth={8} strokeLinecap="round" fill="none" />)}
        <ellipse cx={980} cy={968} rx={560} ry={78} fill="url(#sh)" />
        <path d="M500 800Q500 780 524 780H1396Q1420 780 1420 800L1452 940Q1454 962 1430 962H490Q466 962 468 940Z" fill="url(#wd)" />
        <path d="M516 790H1404L1412 832H508Z" fill="#4a2a20" />
        {Array.from({length: 22}, (_, i) => <Clay key={i} x={536 + i * 40.3} y={812 + (i % 2) * 6} rx={35} ry={26} f={i % 2 ? 'so' : 'so2'} />)}
        {[-300, -150, 0, 150, 300].map((x, i) => { const g = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (t - 0.12 * Math.abs(i - 2) - 0.02 * i)); return <g key={x} transform={`translate(${960 + x} ${806})`}><ellipse cx={10} cy={6} rx={54} ry={14} fill="#2b130f" opacity={0.35} /><g transform="scale(1.02)"><Sprout g={g} t={t} ph={i * 0.17} k={i} /></g></g>; })}
        {Array.from({length: 21}, (_, i) => <Clay key={i} x={532 + i * 42.6} y={838 + (i % 3) * 4} rx={37} ry={24} f={i % 2 ? 'so2' : 'so'} />)}
        <path d="M486 846Q960 838 1434 846L1452 940Q1454 962 1430 962H490Q466 962 468 940Z" fill="url(#wd)" />
        <path d="M480 902Q960 892 1444 902" stroke="#a76a32" strokeWidth={7} fill="none" opacity={0.6} /><path d="M488 854Q960 846 1430 854" stroke="#fff3cc" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
        {[560, 960, 1360].map((x) => <g key={x}><Clay x={x} y={880} rx={13} f="o" /><Clay x={x} y={930} rx={13} f="o" /></g>)}
        {drops.map((d, i) => {
          const p = (((t * 3 + d.p) % 1) + 1) % 1, y = cy + 90 + p * p * (740 - cy - 60), s = d.s * Math.min(1, p * 7), e = Math.max(0, (p - 0.92) / 0.08);
          return <g key={i} transform={`translate(${cx + d.x} ${y})`}><g transform={`scale(${s * (1 + e * 0.5)} ${s * (1 - e)})`}><path d="M0 -40C14 -16 22 -4 22 10A22 22 0 0 1 -22 10C-22 -4 -14 -16 0 -40Z" fill={`url(#${DC[d.c]})`} /><ellipse cx={-7} cy={4} rx={4} ry={9} fill="#fff" opacity={0.6} transform="rotate(16)" /></g></g>;
        })}
        <g transform={`translate(${cx} ${cy})`}>{PUFF.map(([x, y, s], i) => <Clay key={i} x={x} y={y} rx={s * (1 + 0.035 * wave(t, 2, i * 0.27))} ry={s * 0.94 * (1 + 0.035 * wave(t, 2, i * 0.27 + 0.4))} f="w" rot={i * 13} print={1} />)}</g>
        {[[250, 900, 1], [1690, 880, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={72} rx={120} ry={22} fill="url(#sh)" /><g transform={`rotate(${wave(t, 1, i * 0.3) * 4})`}><Clay x={0} y={0} rx={92} ry={78} f={i ? 'o' : 'y'} print={0.8} />{[[-20, -50], [20, -54], [0, -62]].map(([a, b], j) => <path key={j} d={`M${a * 0.4} -66Q${a} ${b - 50} ${a * 2} ${b - 56}`} stroke={j % 2 ? '#46ab5a' : '#6cc455'} strokeWidth={17} strokeLinecap="round" fill="none" />)}</g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
