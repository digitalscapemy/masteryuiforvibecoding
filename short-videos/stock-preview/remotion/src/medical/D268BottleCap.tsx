import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Claymation: penutup botol pil jingga berpusing naik, pil tanah liat melompat keluar berarka dan masuk semula, penutup turun. */
const r = mulberry32(268);
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const C = [['#fff7ea', '#e2cfae'], ['#6cc3f0', '#3a8cc0'], ['#ffd45c', '#d9a020'], ['#ff8fa8', '#d95f7e']];
const FLY = Array.from({length: 11}, (_, i) => ({x: (i - 5) * 62 + (r() - 0.5) * 30, h: 330 + r() * 190, d: i * 0.012 + r() * 0.03, s: r() * 720 - 360, c: i % 4, k: i % 3}));
const IN = Array.from({length: 26}, (_, i) => ({x: -108 + (i % 6) * 43 + (r() - 0.5) * 10, y: 280 - Math.floor(i / 6) * 48 + (r() - 0.5) * 12, a: r() * 180, c: i % 4, k: Math.floor(r() * 3)}));
const PR = Array.from({length: 22}, () => ({x: r() * W, y: r() * H, a: r() * 180}));
const Pill: React.FC<{c: number; k: number}> = ({c, k}) => {const [a, b] = C[c]; return k === 0 ? <g><rect x={-38} y={-19} width={76} height={42} rx={21} fill={b} /><rect x={-38} y={-22} width={76} height={40} rx={20} fill={a} /><path d="M0 -22H18A20 20 0 0 1 18 18H0Z" fill="#fff" opacity={0.75} /><path d="M-24 -12Q-6 -17 12 -13" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} /></g> : k === 1 ? <g><ellipse cy={3} rx={29} ry={28} fill={b} /><circle r={28} cy={-2} fill={a} /><path d="M-15 -2Q0 -6 15 -2" stroke={b} strokeWidth={6} strokeLinecap="round" fill="none" /><ellipse cx={-9} cy={-15} rx={9} ry={5} fill="#fff" opacity={0.7} /></g> : <g><ellipse cy={3} rx={37} ry={24} fill={b} /><ellipse rx={36} ry={23} fill={a} /><ellipse cx={-10} cy={-8} rx={13} ry={6} fill="#fff" opacity={0.65} /></g>;};
export const D268BottleCap: React.FC = () => {
  const t = useT(), c = (t * 2 + 0.42) % 1, f12 = Math.floor(c * 1), CX = 1280;
  const up = sm(0.02, 0.2, c) * (1 - sm(0.78, 0.97, c)), spin = (sm(0.02, 0.2, c) - sm(0.78, 0.97, c)) * 540, sq = Math.exp(-(((c - 0.26) / 0.04) ** 2)) * 0.07 - Math.exp(-(((c - 0.72) / 0.04) ** 2)) * 0.05; void f12;
  return (
    <AbsoluteFill style={{background: '#7cc6e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b5e3f5" /><stop offset="1" stopColor="#5fb0da" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58a8d2" /><stop offset="1" stopColor="#3f8cb8" /></linearGradient>
          <linearGradient id="bo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9630c" /><stop offset="0.2" stopColor="#ffa550" /><stop offset="0.65" stopColor="#f58222" /><stop offset="1" stopColor="#b84c05" /></linearGradient>
          <linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cfd8dd" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="1" stopColor="#a9b8c0" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1c4f6e" stopOpacity="0.55" /><stop offset="1" stopColor="#1c4f6e" stopOpacity="0" /></radialGradient>
          <clipPath id="in"><path d="M-150 -60H150V322Q150 344 126 344H-126Q-150 344 -150 322Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 850C500 826 1300 826 1920 850V1080H0Z" fill="url(#fl)" /><path d="M0 850C500 826 1300 826 1920 850" stroke="#9ad4ee" strokeWidth={9} fill="none" />
        {PR.map((p, i) => <path key={i} d="M-24 0Q0 -9 24 0M-18 8Q0 1 18 8" transform={`translate(${p.x} ${p.y}) rotate(${p.a})`} stroke="#2f7ea8" strokeWidth={4} fill="none" opacity={0.14} strokeLinecap="round" />)}
        <ellipse cx={CX} cy={950} rx={290} ry={34} fill="url(#sh)" />
        {/* pil hiasan di lantai */}
        {[[420, 930, 12, 0, 0], [560, 985, -20, 1, 1], [300, 1000, 40, 3, 2], [1690, 960, -14, 2, 0]].map(([x, y, a, q, k], i) => <g key={i}><ellipse cx={x + 6} cy={y + 24} rx={48} ry={10} fill="#1c4f6e" opacity={0.3} /><g transform={`translate(${x} ${y}) rotate(${a}) scale(1.15)`}><Pill c={q} k={k} /></g></g>)}
        <g transform={`translate(${CX} 940) scale(${1 + sq} ${1 - sq}) translate(0 -344)`}>
          <path d="M-168 -84Q-168 -110 -142 -112H142Q168 -110 168 -84V318Q168 352 130 352H-130Q-168 352 -168 318Z" fill="#9c4306" /><path d="M-156 -84H156V318Q156 344 128 344H-128Q-156 344 -156 318Z" fill="#7a3003" />
          <g clipPath="url(#in)">{IN.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y - Math.sin(c * TAU + i) * 3}) rotate(${p.a + Math.sin(c * TAU) * 5})`}><Pill c={p.c} k={p.k} /></g>)}</g>
          {/* pil melompat */}
          {FLY.map((p, i) => {const u = Math.min(1, Math.max(0, (c - 0.2 - p.d) / 0.5)), y = -40 - Math.sin(u * Math.PI) * p.h - 0, w = Math.sin(u * Math.PI); return u > 0 && u < 1 ? <g key={i} transform={`translate(${p.x * (0.4 + w * 1.15)} ${y}) rotate(${u * p.s}) scale(${0.9 + w * 0.35})`}><Pill c={p.c} k={p.k} /></g> : null;})}
          <path d="M-168 -84Q-168 -110 -142 -112H142Q168 -110 168 -84V318Q168 352 130 352H-130Q-168 352 -168 318Z" fill="url(#bo)" opacity={0.62} />
          <path d="M-120 60H120Q134 60 134 76V236Q134 252 120 252H-120Q-134 252 -134 236V76Q-134 60 -120 60Z" fill="#fffaf0" /><path d="M0 190C-54 150 -58 104 -30 100C-12 98 0 112 0 122C0 112 12 98 30 100C58 104 54 150 0 190Z" fill="#ff6f8f" /><path d="M-90 218Q0 212 90 218" stroke="#e2cfae" strokeWidth={11} strokeLinecap="round" fill="none" />
          <path d="M-136 -60C-142 60 -142 180 -136 290" stroke="#ffd9ae" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.7} />
          <path d="M-142 -128H142V-104H-142Z" fill="url(#bo)" />{[-122, -110].map((y) => <path key={y} d={`M-142 ${y}Q0 ${y + 8} 142 ${y}`} stroke="#b84c05" strokeWidth={4} fill="none" />)}
          {/* penutup berputar */}
          <g transform={`translate(${up * 250} ${-124 - up * 330 + Math.sin(c * TAU * 2) * 6 * up}) rotate(${up * 26})`}>
            <path d="M-158 -84Q-158 -104 -136 -104H136Q158 -104 158 -84V4Q158 16 144 16H-144Q-158 16 -158 4Z" fill="url(#cp)" /><path d="M-158 -10V4Q-158 16 -144 16H144Q158 16 158 4V-10Q0 14 -158 -10Z" fill="#8fa1ab" opacity={0.6} />
            {Array.from({length: 24}, (_, i) => {const a = (i / 24) * TAU + (spin * Math.PI) / 180, z = Math.cos(a); return z > 0.05 ? <path key={i} d={`M${Math.sin(a) * 154} -84V0`} stroke="#9fb1ba" strokeWidth={9 * z + 2} strokeLinecap="round" opacity={0.75} /> : null;})}<path d="M-120 -96Q0 -104 110 -97" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
