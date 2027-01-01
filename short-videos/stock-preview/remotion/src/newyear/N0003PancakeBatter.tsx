import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, wave} from '../lib';
import {Dig, Svg, mod, sm, word} from './kit0104';
/** Adunan lempeng bentuk 2028 atas kuali besi, gelembung pecah dan mentega cair. */
const G = word({y: 350, h: 385, font: 'round', gap: 48});
const R = mulberry32(5), BUB = G.flatMap((g) => g.pts(26).map((p) => ({x: p.x + (R() - 0.5) * 52, y: p.y + (R() - 0.5) * 52, r: 3 + R() * 8, ph: R(), k: 1 + Math.floor(R() * 3)})));
export const N0003PancakeBatter: React.FC = () => {
  const t = useT(), br = 0.5 + 0.5 * wave(t, 1, -0.25);
  return (
    <AbsoluteFill style={{background: '#d9e4dc'}}>
      <Svg>
        <defs>
          <radialGradient id="pan" cx="0.42" cy="0.35" r="0.75"><stop offset="0" stopColor="#4a4d55" /><stop offset="0.6" stopColor="#2c2e35" /><stop offset="1" stopColor="#17181d" /></radialGradient>
          <linearGradient id="bat" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#fbe3a4" /><stop offset="1" stopColor="#eebd62" /></linearGradient>
          <radialGradient id="bt"><stop offset="0" stopColor="#fff3b0" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe17a" stopOpacity="0" /></radialGradient>
        </defs>
        {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 160} y={0} width={80} height={H} fill="#c5d6cb" />)}
        <ellipse cx={980} cy={590} rx={1010} ry={600} fill="#000" opacity={0.18} />
        <path d="M1780 480L1990 430L1990 690L1780 640Z" fill="#8a4f2d" /><path d="M1790 500L1990 455L1990 500L1790 535Z" fill="#b2703f" />
        <ellipse cx={960} cy={550} rx={960} ry={585} fill="#0e0f13" /><ellipse cx={960} cy={545} rx={930} ry={556} fill="#565a64" /><ellipse cx={960} cy={552} rx={905} ry={535} fill="url(#pan)" />
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={960} cy={552} rx={840 - i * 130} ry={495 - i * 80} fill="none" stroke="#5d616c" strokeWidth={2} opacity={0.35} />)}
        <ellipse cx={960} cy={552} rx={800} ry={360} fill="url(#bt)" opacity={0.5 + br * 0.5} />
        <Dig g={G} w={120 + br * 5} c="#0b0b0e" dx={10} dy={16} opacity={0.45} />
        <Dig g={G} w={114 + br * 5} c="#8f4d17" /><Dig g={G} w={104 + br * 5} c="#c98331" /><Dig g={G} w={91 + br * 6} c="#e7aa4c" /><Dig g={G} w={76 + br * 8} c="#f6d184" /><Dig g={G} w={50} c="#fbe2a6" dx={-6} dy={-7} />
        {BUB.map((b, i) => { const q = mod(t * b.k + b.ph), s = q < 0.7 ? sm(0, 0.7, q) : 1 - sm(0.7, 0.78, q) * 1, pop = sm(0.7, 0.78, q) * (1 - sm(0.78, 1, q)); return (
          <g key={i}><circle cx={b.x} cy={b.y} r={b.r * 0.75} fill="#b87526" opacity={0.25 + 0.6 * pop} /><circle cx={b.x} cy={b.y} r={b.r * s} fill="#ffedc0" stroke="#d79a45" strokeWidth={2} /><circle cx={b.x - b.r * 0.3 * s} cy={b.y - b.r * 0.35 * s} r={b.r * 0.28 * s} fill="#fff" /></g>); })}
        <g transform={`translate(${1500 + wave(t, 1) * 40} ${905 + wave(t, 1, 0.25) * 12}) rotate(${wave(t, 1) * 7})`}>
          <ellipse cx={4} cy={18} rx={105 + br * 16} ry={42 + br * 7} fill="#ffe27b" opacity={0.75} /><path d="M-56 -22L30 -40L62 -12L-24 8Z" fill="#fff6bf" /><path d="M-56 -22L-24 8L-24 34L-56 4Z" fill="#f2cf59" /><path d="M-24 8L62 -12L62 14L-24 34Z" fill="#fbe08a" />
        </g>
        {[[300, 330], [250, 760], [1700, 300], [520, 905], [1130, 205]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1.1 + 0.06 * wave(t, 2, i * 0.2)})`}><circle r={34} fill="#1d1e24" opacity={0.5} cx={4} cy={7} /><circle r={32} fill="#3d4fa0" /><circle r={32} fill="#6d80d8" opacity={0.5} clipPath="none" cx={-5} cy={-6} style={{r: 22} as React.CSSProperties} /><path d="M-9 -8L0 -3L9 -9L6 1L11 9L0 6L-9 10L-6 1Z" fill="#232e66" /></g>)}
        {[620, 960, 1320].map((x, i) => <path key={i} d={Array.from({length: 21}, (_, j) => `${j ? 'L' : 'M'}${x + Math.sin(j * 0.45 - TAU * (t * 2 + i * 0.3)) * (6 + j * 2.2)} ${270 - j * 12}`).join('')} fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.1} />)}
      </Svg>
    </AbsoluteFill>
  );
};
