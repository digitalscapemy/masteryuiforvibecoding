import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gouache: kapsul batisfera kuning diturunkan ke laut dalam melepasi tebing bertingkat seperti bar carta; dunia laut naik satu tempoh penuh. */
const PER = 2400, r = mulberry32(143), BX = 640, BY = 560;
const FISH = Array.from({length: 26}, (_, i) => ({x: r() * W, y: r() * PER, s: 0.5 + r() * 0.9, d: i % 2 ? 1 : -1, k: 1, c: ['#f2c14e', '#ef7f5a', '#8fd6cf', '#dfeee4'][Math.floor(r() * 4)], p: r()}));
const JEL = Array.from({length: 7}, () => ({x: 1050 + r() * 800, y: r() * PER, s: 0.6 + r() * 0.8, p: r()}));
const PLK = Array.from({length: 120}, () => ({x: r() * W, y: r() * PER, s: 2 + r() * 5, o: 0.2 + r() * 0.5}));
const STEP = Array.from({length: 10}, (_, i) => ({y: i * 240, w: [330, 250, 290, 190, 230, 140, 200, 110, 170, 280][i]}));
const STEPR = Array.from({length: 8}, (_, i) => ({y: i * 300 + 120, w: [120, 210, 90, 170, 70, 230, 130, 60][i]}));
const COR = Array.from({length: 20}, (_, i) => ({i: i % 10, u: 0.2 + r() * 0.7, h: 40 + r() * 60, c: ['#ef7f5a', '#f2a5a0', '#7cc7b3'][Math.floor(r() * 3)], p: r()}));
export const W043BathysphereDive: React.FC = () => {
  const t = useT(), Y = (y: number, k = 1, m = 260) => ((y - t * PER * k) % PER + PER) % PER - m, sw = 9 * wave(t, 1), rot = 4 * wave(t, 1, 0.12);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1f7f8c 0%, #14606f 45%, #0b3b50 100%)'}}>
      <svg width={W} height={H}>
        <defs><linearGradient id="w43b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe28a" stopOpacity=".6" /><stop offset="1" stopColor="#fbe28a" stopOpacity="0" /></linearGradient><radialGradient id="w43g"><stop offset="0" stopColor="#ffeaa0" stopOpacity=".55" /><stop offset="1" stopColor="#ffeaa0" stopOpacity="0" /></radialGradient></defs>
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-100 + i * 260} -20q80 540 ${-40 + i * 10} 1120h150q40 -560 -20 -1120Z`} fill={i % 2 ? '#2a93a0' : '#0f5364'} opacity={0.16 + 0.05 * wave(t, 1, i * 0.2)} />)}
        {PLK.map((p, i) => <circle key={i} cx={p.x + 10 * wave(t, 1, i * 0.07)} cy={Y(p.y, 1, 40)} r={p.s} fill="#cdeee6" opacity={p.o} />)}
        {STEPR.map((s, i) => { const y = Y(s.y, 1, 340); return <g key={i}><path d={`M${W + 10} ${y}H${W - s.w - 40}q-26 6 -22 40l10 ${270}H${W + 10}Z`} fill="#0f5264" /><path d={`M${W + 10} ${y}H${W - s.w - 40}q-26 6 -22 26q40 14 110 4T${W + 10} ${y + 22}Z`} fill="#2f8f94" /></g>; })}
        {FISH.map((f, i) => { const x = ((f.x + f.d * t * 2200 * f.k) % 2200 + 2200) % 2200 - 140, y = Y(f.y, 1, 120) + 16 * wave(t, 3, f.p); return <g key={i} transform={`translate(${x} ${y}) scale(${f.s * f.d} ${f.s})`}><path d={`M-40 0q-34 ${-24 + 10 * wave(t, 12, f.p)} -44 -26q8 26 0 52q12 -4 44 -26Z`} fill={f.c} /><path d="M-48 0Q0 -44 52 0Q0 44 -48 0Z" fill={f.c} /><path d="M-10 -20Q10 0 -10 20M-26 -14Q-10 0 -26 14" stroke="#0b3b50" strokeWidth={5} fill="none" opacity={0.35} /><circle cx={32} cy={-6} r={5} fill="#0b2b3c" /></g>; })}
        {JEL.map((j, i) => { const y = Y(j.y, 1, 260), q = wave(t, 4, j.p); return <g key={i} transform={`translate(${j.x + 14 * wave(t, 1, j.p)} ${y}) scale(${j.s})`}>{[-36, -14, 10, 34].map((x, k) => <path key={k} d={`M${x} 20q${14 * wave(t, 3, j.p + k * 0.2)} 50 0 90t${10 * wave(t, 3, j.p + 0.4)} 80`} stroke="#f6c3c0" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.75} />)}<path d={`M${-62 - 5 * q} 24Q${-60 - 6 * q} ${-66 + 8 * q} 0 ${-68 + 8 * q}Q${60 + 6 * q} ${-66 + 8 * q} ${62 + 5 * q} 24Q32 8 0 24Q-32 8 ${-62 - 5 * q} 24Z`} fill="#f2a5a0" /><path d={`M-38 -14Q-30 -46 0 -50`} stroke="#fde3da" strokeWidth={9} strokeLinecap="round" fill="none" /></g>; })}
        {STEP.map((s, i) => { const y = Y(s.y, 1, 300); return <g key={i}><path d={`M-10 ${y}H${s.w}q30 4 26 44l-14 220H-10Z`} fill="#0a4152" /><path d={`M-10 ${y}H${s.w}q30 4 24 28q-60 18 -130 4T-10 ${y + 28}Z`} fill="#e0a65a" /><path d={`M20 ${y + 80}h${s.w * 0.4}M50 ${y + 140}h${s.w * 0.3}`} stroke="#155b6c" strokeWidth={12} strokeLinecap="round" />{COR.filter((c) => c.i === i).map((c, k) => <path key={k} transform={`translate(${c.u * s.w} ${y + 6}) rotate(${6 * wave(t, 2, c.p)})`} d={`M0 0V${-c.h}M0 ${-c.h * 0.35}q-20 -6 -22 ${-c.h * 0.4}M0 ${-c.h * 0.5}q20 -6 22 ${-c.h * 0.35}`} stroke={c.c} strokeWidth={13} strokeLinecap="round" fill="none" />)}</g>; })}
        <path d={`M${BX} -10Q${BX + sw * 0.4} 200 ${BX + sw} ${BY - 206}`} stroke="#0b2b3c" strokeWidth={13} fill="none" /><path d={`M${BX} -10Q${BX + sw * 0.4} 200 ${BX + sw} ${BY - 206}`} stroke="#d9e6df" strokeWidth={6} strokeDasharray="16 10" fill="none" />
        <g transform={`translate(${BX + sw} ${BY}) rotate(${rot})`}>
          <path d="M120 40L900 330L700 760Z" fill="url(#w43b)" /><circle cx={150} cy={64} r={130} fill="url(#w43g)" />
          <path d="M-74 -168h148l-20 -44h-108Z" fill="#c9553e" /><circle cy={-214} r={17} fill="none" stroke="#c9553e" strokeWidth={11} />
          <circle r={174} fill="#c78a24" /><circle cx={-8} cy={-8} r={164} fill="#f2c14e" /><path d="M-140 -60A150 150 0 0 1 -40 -146" stroke="#fdeab0" strokeWidth={24} strokeLinecap="round" fill="none" /><path d="M-160 40A166 166 0 0 0 120 120" stroke="#dba237" strokeWidth={22} strokeLinecap="round" fill="none" />
          {Array.from({length: 14}, (_, i) => { const a = i * 0.4488; return <circle key={i} cx={-8 + 142 * Math.cos(a)} cy={-8 + 142 * Math.sin(a)} r={7} fill="#a56d17" />; })}
          <circle cx={-10} cy={-14} r={82} fill="#7a4a22" /><circle cx={-10} cy={-14} r={64} fill="#0d4a5c" /><path d="M-54 -44L-30 -26L-14 -40L6 2L20 -10L40 26" stroke="#ff7a5e" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-56 -40A56 56 0 0 1 -28 -66" stroke="#c8f2ea" strokeWidth={8} strokeLinecap="round" fill="none" />
          <path d="M104 26l66 14v50l-66 -12Z" fill="#c9553e" /><ellipse cx={172} cy={66} rx={15} ry={27} fill="#fff6d2" />
          <path d="M-120 150l-30 60h60ZM110 150l40 56h-60Z" fill="#c9553e" /><path d="M-170 212H170" stroke="#7a4a22" strokeWidth={16} strokeLinecap="round" />
        </g>
        {Array.from({length: 22}, (_, i) => { const u = (t * 4 + i * 0.137) % 1; return <circle key={i} cx={BX + (i % 2 ? 150 : -160) + 26 * wave(t, 4, i * 0.21)} cy={BY - 60 - u * 620} r={(5 + (i % 5) * 4) * Math.min(1, u * 5)} fill="none" stroke="#dff7f0" strokeWidth={5} opacity={1 - u} />; })}
      </svg>
    </AbsoluteFill>
  );
};
