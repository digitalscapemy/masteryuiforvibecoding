import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mandala bunga cengkih emas: setiap gelang berpusing satu langkah simetri dan mengembang bergilir. */
const Clove: React.FC<{o?: number}> = ({o = 0}) => ( // hujung batang di (0,0), kepala ke atas (y negatif)
  <g>
    <path d="M-7 0C-10 -40 -15 -90 -17 -126H17C15 -90 10 -40 7 0C3 6 -3 6 -7 0Z" fill="url(#gd)" stroke="#5a3408" strokeWidth={2} />
    <path d="M-3 -6L-8 -118M4 -6L7 -118" stroke="#fff0bd" strokeWidth={1.8} opacity={0.6} />
    {[-1, 1].map((d) => <path key={d} d={`M${d * 6} -120C${d * 20} -128 ${d * (34 + 12 * o)} -140 ${d * (42 + 16 * o)} ${-172 + 14 * o}C${d * (24 + 8 * o)} -164 ${d * 10} -150 ${d * 2} -138Z`} fill="url(#gd2)" stroke="#5a3408" strokeWidth={2} />)}
    <circle cy={-160 - 8 * o} r={25} fill="url(#ball)" stroke="#5a3408" strokeWidth={2} /><path d={`M-23 ${-164 - 8 * o}Q0 ${-178 - 8 * o} 23 ${-164 - 8 * o}M0 ${-185 - 8 * o}V${-137 - 8 * o}`} stroke="#6d420c" strokeWidth={1.8} fill="none" opacity={0.8} />
    <path d="M-12 -128C-14 -142 -8 -152 0 -154C8 -152 14 -142 12 -128Z" fill="url(#gd)" stroke="#5a3408" strokeWidth={2} />
  </g>
);
const Ring: React.FC<{n: number; r: number; s: number; rot: number; o: (i: number) => number; flip?: boolean}> = ({n, r, s, rot, o, flip}) => <g transform={`rotate(${rot})`}>{Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n}) translate(0 ${-r - (flip ? 175 * s : 0)}) scale(${s} ${flip ? -s : s})`}><Clove o={o(i)} /></g>)}</g>;
const petals = (n: number, r: number, l: number, w: number, extra: React.SVGProps<SVGPathElement>, rot = 0) => <g transform={`rotate(${rot})`}>{Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n}) translate(0 ${-r})`} d={`M0 0C${-w} ${-l * 0.3} ${-w * 0.8} ${-l * 0.75} 0 ${-l}C${w * 0.8} ${-l * 0.75} ${w} ${-l * 0.3} 0 0Z`} {...extra} />)}</g>;
const stars = (() => { const r = mulberry32(8); return Array.from({length: 90}, () => ({x: r() * W, y: r() * H, r: 0.8 + r() * 2.4, p: r()})); })();

export const F181CloveMandala: React.FC = () => {
  const t = useT(), b = (p: number) => 0.5 + 0.5 * Math.cos(TAU * (t * 1 + p));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#3a2f86" /><stop offset="0.4" stopColor="#221a5c" /><stop offset="1" stopColor="#0c0928" /></radialGradient>
          <linearGradient id="gd" x1="0" x2="1"><stop offset="0" stopColor="#ffe9a6" /><stop offset="0.45" stopColor="#d99b33" /><stop offset="1" stopColor="#81500f" /></linearGradient>
          <linearGradient id="gd2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe39a" /><stop offset="1" stopColor="#a86a16" /></linearGradient>
          <radialGradient id="ball" cx="0.36" cy="0.32" r="0.75"><stop offset="0" stopColor="#fff6cf" /><stop offset="0.4" stopColor="#eab24a" /><stop offset="1" stopColor="#7d4a0c" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffdf9a" opacity={0.3 + 0.3 * wave(t, 2, s.p)} />)}
        <circle cx={960} cy={540} r={620} fill="url(#gl)" opacity={0.55 + 0.25 * b(0)} />
        <g transform="translate(960 540)">
          {petals(24, 452, 74 + 10 * b(0.5), 40, {fill: '#2b2170', stroke: '#e9b550', strokeWidth: 3}, t * 15)}{petals(24, 452, 44 + 8 * b(0.5), 22, {fill: '#c98a2c', stroke: 'none', opacity: 0.8}, t * 15)}
          <circle r={456} fill="#1a1450" stroke="#e9b550" strokeWidth={5} /><circle r={440} fill="none" stroke="#e9b550" strokeWidth={1.8} />
          <Ring n={24} r={262 + 12 * b(0.1)} s={0.92} rot={-t * 15} o={(i) => 0.5 + 0.5 * Math.cos(TAU * (t * 2 - (i - t) / 8))} />
          <g transform={`rotate(${-t * 15})`}>{Array.from({length: 24}, (_, i) => <circle key={i} transform={`rotate(${i * 15 + 7.5}) translate(0 -410)`} r={9 + 3 * wave(t, 2, (i - t) / 8)} fill="url(#ball)" />)}</g>
          {petals(16, 170, 112 + 12 * b(0.25), 46, {fill: '#5a2a78', stroke: '#ffd37a', strokeWidth: 3}, t * 22.5)}{petals(16, 176, 70 + 10 * b(0.25), 22, {fill: '#e0a53e', opacity: 0.85}, t * 22.5)}
          <circle r={186} fill="#20185e" stroke="#e9b550" strokeWidth={4} />
          <Ring n={12} r={66 + 8 * b(0.6)} s={0.6} rot={t * 30} o={(i) => 0.5 + 0.5 * Math.cos(TAU * (t * 2 + (i + t) / 6))} />
          <circle r={70} fill="#120d3a" stroke="#ffd37a" strokeWidth={4} />{petals(8, 8, 52 + 6 * b(0), 20, {fill: 'url(#gd2)', stroke: '#5a3408', strokeWidth: 2}, -t * 45)}<circle r={15} fill="url(#ball)" />
        </g>
        {[[0, 0, 0], [W, 0, 90], [W, H, 180], [0, H, 270]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><circle r={150} fill="#1a1450" stroke="#e9b550" strokeWidth={4} />{petals(12, 60, 78, 26, {fill: '#5a2a78', stroke: '#ffd37a', strokeWidth: 2.5}, t * 30)}<circle r={58} fill="url(#ball)" opacity={0.9} />{Array.from({length: 7}, (_, k) => <circle key={k} cx={200 + k * 34} cy={24} r={6 - k * 0.6} fill="#e9b550" />)}{Array.from({length: 7}, (_, k) => <circle key={k} cy={200 + k * 34} cx={24} r={6 - k * 0.6} fill="#e9b550" />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
