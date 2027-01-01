import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, wave} from '../lib';
import {Svg, mod, sm, word} from './kit0104';
/** Piza kartun garis tebal, pepperoni tersusun jadi 2028. */
const G = word({y: 375, h: 330, font: 'geo', gap: 44}), PP = G.flatMap((g) => { const a = g.pts(61); return (g.ch === '2' ? a : a.slice(0, -1)).map((p) => ({...p, i: g.i})); });
const r0 = mulberry32(15), OL = Array.from({length: 17}, (_, i) => ({a: (i / 17) * TAU + r0() * 0.2, d: 0.8 + r0() * 0.1, k: i % 3})), BB = Array.from({length: 26}, () => ({x: 960 + (r0() - 0.5) * 1300, y: 545 + (r0() - 0.5) * 760, r: 16 + r0() * 24, ph: r0(), k: 1 + Math.floor(r0() * 2)})).filter((b) => ((b.x - 960) / 790) ** 2 + ((b.y - 540) / 440) ** 2 < 0.75);
const blob = (rx: number, ry: number, n: number, k: number, t: number) => `${Array.from({length: 120}, (_, i) => { const a = (i / 120) * TAU, q = 1 + k * Math.sin(a * n + TAU * t) + k * 0.6 * Math.sin(a * (n + 4) - TAU * t); return `${i ? 'L' : 'M'}${(960 + Math.cos(a) * rx * q).toFixed(1)} ${(540 + Math.sin(a) * ry * q).toFixed(1)}`; }).join('')}Z`;
export const N0015PizzaPepperoni: React.FC = () => {
  const t = useT(), O = '#3b1410';
  return (
    <AbsoluteFill style={{background: '#2b7a78'}}>
      <Svg>
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M960 540L${960 + 1400 * Math.cos((i / 14) * TAU + t * (TAU / 14))} ${540 + 1400 * Math.sin((i / 14) * TAU + t * (TAU / 14))}L${960 + 1400 * Math.cos(((i + 0.5) / 14) * TAU + t * (TAU / 14))} ${540 + 1400 * Math.sin(((i + 0.5) / 14) * TAU + t * (TAU / 14))}Z`} fill="#329089" />)}
        <ellipse cx={975} cy={566} rx={905} ry={525} fill={O} opacity={0.4} />
        <path d={blob(880, 510, 9, 0.006, 0)} fill="#d98b3a" stroke={O} strokeWidth={11} /><path d={blob(850, 484, 11, 0.008, 0)} fill="#efb056" /><path d={blob(800, 446, 8, 0.01, 0)} fill="#c92f22" stroke={O} strokeWidth={6} /><path d={blob(768, 420, 12, 0.022, t)} fill="#ffd257" /><path d={blob(700, 370, 7, 0.03, t)} fill="#ffe084" opacity={0.75} />
        {BB.map((b, i) => { const q = mod(t * b.k + b.ph), s = sm(0, 0.6, q) * (1 - sm(0.86, 0.94, q)); return <g key={i}><circle cx={b.x} cy={b.y} r={b.r * (0.5 + 0.5 * s)} fill="#f2b13c" /><circle cx={b.x - 3} cy={b.y - 4} r={b.r * 0.85 * s} fill="#fff0b3" /><circle cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.35} r={b.r * 0.18 * s} fill="#fff" /></g>; })}
        {OL.map((o, i) => <g key={i} transform={`translate(${960 + Math.cos(o.a) * 860 * o.d} ${540 + Math.sin(o.a) * 470 * o.d}) rotate(${i * 50 + wave(t, 1, i * 0.1) * 8})`}>{o.k === 0 ? <><circle r={25} fill="#31402b" stroke={O} strokeWidth={5} /><circle r={10} fill="#ffd257" stroke={O} strokeWidth={4} /></> : o.k === 1 ? <><path d="M-40 0Q-10 -34 46 -6Q20 30 -40 0Z" fill="#3fa34d" stroke={O} strokeWidth={5} /><path d="M-32 0Q5 -6 36 -5" stroke="#1f6b31" strokeWidth={4} fill="none" /></> : <path d="M-26 12Q-20 -30 24 -18Q34 -6 26 2Q0 -12 -12 16Q-22 24 -26 12Z" fill="#f6e3c5" stroke={O} strokeWidth={5} />}</g>)}
        {PP.map((p, i) => { const b = Math.max(0, wave(t, 1, -p.x / 1500)) ** 4, s = 1 + b * 0.16; return <g key={i} transform={`translate(${p.x} ${p.y - b * 8}) rotate(${i * 67 + b * 20}) scale(${s})`}><circle cx={3} cy={6} r={37} fill={O} opacity={0.35} transform={`rotate(${-i * 67})`} /><circle r={35} fill="#b5231d" stroke={O} strokeWidth={6} /><circle r={27} fill="#dd4233" /><circle cx={-9} cy={-8} r={5} fill="#a31c18" /><circle cx={11} cy={2} r={6} fill="#a31c18" /><circle cx={-5} cy={13} r={4} fill="#a31c18" /><path d="M-20 -12A24 24 0 0 1 2 -23" stroke="#ff9480" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
      </Svg>
    </AbsoluteFill>
  );
};
