import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Pintu emas berukir geometri: cahaya menyapu relief, roset bernafas. Tiada tulisan. */
const star = (r1: number, r2: number, n: number, rot = 0) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU + rot, r = i % 2 ? r2 : r1; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z';

/** Bentuk timbul: bayang kanan bawah, kilau kiri atas, muka ikut fasa cahaya. */
const Relief: React.FC<{d: string; lit: number; h?: number; base?: string}> = ({d, lit, h = 5, base = '#c9943a'}) => (
  <g><path d={d} transform={`translate(${h} ${h * 1.3})`} fill="#4b2f0b" opacity={0.75} /><path d={d} transform={`translate(${-h * 0.4} ${-h * 0.5})`} fill="#ffeeb4" />
    <path d={d} fill={base} /><path d={d} fill="#fff1b8" opacity={Math.min(0.85, 0.08 + lit * 0.8)} /></g>
);

const Panel: React.FC<{x: number; y: number; w: number; h: number; t: number; i: number}> = ({x, y, w, h, t, i}) => {
  const lit = (dx: number, dy: number) => pulse(t, (x + dx) / 2600 + (y + dy) / 2600, 0.075);
  const turn = 22.5 * (1 + wave(t, 1, i * 0.12)) / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#6d4511" /><rect x={-w / 2 + 6} y={-h / 2 + 7} width={w - 12} height={h - 13} fill="url(#k3pan)" />
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} fill="none" stroke="#ffe59b" strokeWidth={2.5} /><rect x={-w / 2 + 20} y={-h / 2 + 21} width={w - 40} height={h - 41} fill="none" stroke="#5e3a0c" strokeWidth={2} />
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], k) => { const px = a * (w / 2 - 46), py = b * (h / 2 - 46); return <g key={k} transform={`translate(${px} ${py})`}><Relief d={star(20, 9, 4, Math.PI / 4)} lit={lit(px, py)} h={3} /></g>; })}
      <Relief d={star(h * 0.36, h * 0.29, 8, 0)} lit={lit(0, 0)} base="#b17c28" />
      <g transform={`rotate(${turn})`}><Relief d={star(h * 0.3, h * 0.17, 8)} lit={lit(-20, -20)} /></g>
      <g transform={`rotate(${-turn})`}><Relief d={star(h * 0.17, h * 0.09, 8, TAU / 16)} lit={lit(10, 0)} h={4} base="#dcab4d" /></g>
      <circle r={h * 0.05} fill="#fff1b8" /><circle r={h * 0.05} cx={2} cy={2} fill="#b77f26" /><circle r={h * 0.018} cx={-3} cy={-3} fill="#fffbe5" />
      {[-1, 1].map((s) => <g key={s} transform={`translate(${s * (w / 2 - 70)} 0) scale(${s} 1)`}>
        {[-34, 0, 34].map((a) => <g key={a} transform={`rotate(${a})`}><Relief d="M-34 0C-24 -14 -2 -12 22 0C-2 12 -24 14 -34 0Z" lit={lit(s * (w / 2 - 70), a)} h={3} /></g>)}</g>)}
    </g>
  );
};

export const K103GoldenDoor: React.FC = () => {
  const t = useT(), sweep = ((t + 0.02) % 1) * 3400 - 700;
  return (
    <AbsoluteFill style={{background: '#16120f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k3pan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8a546" /><stop offset="0.5" stopColor="#95631b" /><stop offset="1" stopColor="#c28a33" /></linearGradient>
          <linearGradient id="k3fr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a4e14" /><stop offset="0.3" stopColor="#f6d47e" /><stop offset="0.6" stopColor="#b07a28" /><stop offset="1" stopColor="#5e390c" /></linearGradient>
          <linearGradient id="k3bk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0f0d0e" /><stop offset="0.7" stopColor="#221c1b" /><stop offset="1" stopColor="#15100f" /></linearGradient>
          <linearGradient id="k3sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff2c4" stopOpacity="0" /><stop offset="0.5" stopColor="#fff2c4" stopOpacity="0.3" /><stop offset="1" stopColor="#fff2c4" stopOpacity="0" /></linearGradient>
          <radialGradient id="k3vg" cx="0.66" cy="0.42" r="0.75"><stop offset="0.45" stopColor="#0c0705" stopOpacity="0" /><stop offset="1" stopColor="#0c0705" stopOpacity="0.72" /></radialGradient>
          <pattern id="k3cl" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 7H14" stroke="#fff" strokeWidth="1.2" opacity="0.05" /><path d="M7 0V14" stroke="#000" strokeWidth="1.5" opacity="0.25" /></pattern>
          <clipPath id="k3cp"><rect x={770} y={-10} width={1000} height={1100} /></clipPath>
        </defs>
        {/* kain hitam bertekstur dengan lipatan */}
        <rect width={W} height={H} fill="url(#k3bk)" />
        {Array.from({length: 9}, (_, i) => { const x = i * 92 + 14 * wave(t, 1, i * 0.17); return <path key={i} d={`M${x} 0C${x + 26} 360 ${x - 22} 700 ${x + 10} ${H}H${x + 46}C${x + 20} 700 ${x + 66} 360 ${x + 40} 0Z`} fill="#fff" opacity={0.03} />; })}
        <rect width={W} height={H} fill="url(#k3cl)" />
        <rect x={738} y={0} width={34} height={H} fill="#000" opacity={0.5} />
        {/* bingkai */}
        <rect x={770} y={0} width={1000} height={H} fill="url(#k3fr)" />
        {Array.from({length: 13}, (_, i) => [798, 1742].map((x) => <g key={`${i}${x}`} transform={`translate(${x} ${i * 90 + 2})`}><Relief d={star(24, 11, 6, TAU / 12)} lit={pulse(t, (x + i * 90) / 2600, 0.075)} h={3} /></g>))}
        <rect x={828} y={0} width={884} height={H} fill="#4a2d09" />
        {[0, 1].map((c) => [0, 1, 2].map((r) => <Panel key={`${c}${r}`} x={1052 + c * 436} y={150 + r * 390} w={400} h={360} t={t} i={c + r * 2} />))}
        <rect x={1254} y={0} width={32} height={H} fill="url(#k3fr)" /><path d="M1270 0V1080" stroke="#3b2206" strokeWidth={3} />
        {Array.from({length: 22}, (_, i) => <g key={i}><circle cx={1262} cy={i * 50 + 20} r={4.5} fill="#fff0b5" /><circle cx={1279} cy={i * 50 + 20} r={4.5} fill="#d9a848" /></g>)}
        {/* gelang pengetuk berayun */}
        {[1206, 1334].map((x, i) => { const a = wave(t, 1, i * 0.5) * 9; return <g key={x} transform={`translate(${x} 345)`}><Relief d={star(34, 27, 12)} lit={pulse(t, (x + 345) / 2600, 0.08)} h={4} />
          <g transform={`rotate(${a})`}><circle cy={48} r={44} fill="none" stroke="#3f2507" strokeWidth={17} transform="translate(6 8)" opacity={0.6} /><circle cy={48} r={44} fill="none" stroke="#b27d2b" strokeWidth={16} /><circle cy={46} cx={-2} r={44} fill="none" stroke="#ffeaa6" strokeWidth={5} /></g><circle r={13} fill="#f2cc73" /></g>; })}
        <g clipPath="url(#k3cp)"><path d={`M${sweep} 0h360l-500 ${H}h-360Z`} fill="url(#k3sw)" /></g>
        <rect width={W} height={H} fill="url(#k3vg)" />
      </svg>
    </AbsoluteFill>
  );
};
