import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro gelang punggung botol kaca di kaki kubah emas Singapura: cahaya berlari dari botol ke botol, kaustik amber dan hijau. */
const r = mulberry32(93);
const HUE = [32, 26, 128, 36, 20, 96, 30, 150];
// tiga baris di atas permukaan silinder besar, pusat di kanan skrin sedikit
const ROWS = [{y: 560, R: 92}, {y: 742, R: 92}, {y: 924, R: 92}];
const PER = 17, CYL = 1750, SW = 2 * Math.PI / 60;
type B = {row: number; a: number; hue: number; k: number; j: number; bub: {x: number; y: number; s: number}[]};
const BOT: B[] = ROWS.flatMap((_, row) => Array.from({length: PER}, (_, i) => ({row, a: (i - (PER - 1) / 2 + (row % 2) * 0.5) * SW * 1.06, hue: HUE[Math.floor(r() * HUE.length)], k: r(), j: r(), bub: Array.from({length: 5}, () => { const q = r() * TAU, d = 20 + r() * 42; return {x: Math.cos(q) * d, y: Math.sin(q) * d, s: 1.6 + r() * 3.6}; })})));

export const M140BottleBand: React.FC = () => {
  const t = useT();
  const X = (a: number) => 1000 + Math.sin(a) * CYL, dip = (a: number) => (1 - Math.cos(a)) * -210;
  const sun = -1300 + ((t * 2 + 0.46) % 1) * 4600; // pancaran cahaya melintas
  return (
    <AbsoluteFill style={{background: '#1b120c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0.35"><stop offset="0" stopColor="#7a4a0c" /><stop offset="0.3" stopColor="#d99a26" /><stop offset="0.52" stopColor="#ffe08a" /><stop offset="0.7" stopColor="#d9962a" /><stop offset="1" stopColor="#6b3c0a" /></linearGradient>
          <linearGradient id="gd2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.4" stopColor="#d9962a" /><stop offset="1" stopColor="#5a320a" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a1a10" /><stop offset="0.5" stopColor="#5a3a1f" /><stop offset="1" stopColor="#22140c" /></linearGradient>
          <radialGradient id="glow"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.9" /><stop offset="0.4" stopColor="#ffc95a" stopOpacity="0.35" /><stop offset="1" stopColor="#ffb03a" stopOpacity="0" /></radialGradient>
          {[...new Set(HUE)].map((h) => <radialGradient key={h} id={`b${h}`} cx="0.4" cy="0.36" r="0.72"><stop offset="0" stopColor={`hsl(${h} 95% ${h > 80 ? 62 : 68}%)`} /><stop offset="0.4" stopColor={`hsl(${h} 88% ${h > 80 ? 34 : 44}%)`} /><stop offset="1" stopColor={`hsl(${h - 6} 90% ${h > 80 ? 10 : 15}%)`} /></radialGradient>)}
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff8da" stopOpacity="0.7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <radialGradient id="vg" cx="0.52" cy="0.55" r="0.75"><stop offset="0.45" stopColor="#0c0604" stopOpacity="0" /><stop offset="1" stopColor="#0c0604" stopOpacity="0.8" /></radialGradient>
          <clipPath id="dm"><path d="M-200 -60H2140V372Q970 470 -200 372Z" /></clipPath>
        </defs>
        {/* kubah emas licin di atas */}
        <path d="M-200 -60H2140V372Q970 470 -200 372Z" fill="url(#gd)" />
        <g clipPath="url(#dm)">{Array.from({length: 13}, (_, i) => { const a = (i - 6) * 0.115, x = 1000 + Math.sin(a) * 1900; return <path key={i} d={`M${x} 470Q${x * 0.93 + 70} 200 ${x * 0.8 + 200} -60`} stroke="#6b3c0a" strokeWidth={4} fill="none" opacity={0.42} />; })}{Array.from({length: 13}, (_, i) => { const a = (i - 6) * 0.115, x = 1008 + Math.sin(a) * 1900; return <path key={i} d={`M${x} 470Q${x * 0.93 + 70} 200 ${x * 0.8 + 200} -60`} stroke="#fff3c0" strokeWidth={2.5} fill="none" opacity={0.5} />; })}
          <rect x={sun - 330} y={-80} width={660} height={620} fill="url(#sh)" transform="skewX(-10)" opacity={0.8} /></g>
        {/* dinding gelang */}
        <path d="M-200 372Q970 470 2140 372V1200H-200Z" fill="url(#wl)" />
        {[[372, 74], [1010, 60]].map(([y, h], k) => <g key={k}><path d={`M-200 ${y}Q970 ${y + 98} 2140 ${y}V${y + h}Q970 ${y + h + 98} -200 ${y + h}Z`} fill="url(#gd2)" /><path d={`M-200 ${y + 7}Q970 ${y + 105} 2140 ${y + 7}`} stroke="#fff6d2" strokeWidth={5} fill="none" opacity={0.8} />{Array.from({length: 40}, (_, i) => { const a = (i - 19.5) * 0.041, x = X(a); return <circle key={i} cx={x} cy={y + h / 2 + 49 + dip(a) * 0.9} r={14 * Math.cos(a)} fill="#fff0b8" stroke="#7a4a0c" strokeWidth={4} opacity={0.9} />; })}</g>)}
        {/* botol */}
        {BOT.map((b, i) => {
          const row = ROWS[b.row], c = Math.cos(b.a), x = X(b.a), y = row.y + dip(b.a) + 38, R = row.R, hit = Math.exp(-(((x - sun - (b.row - 1) * -90) / 250) ** 2)), tw = 0.5 + 0.5 * wave(t, 1 + (i % 2), b.k), L = 0.42 + 0.58 * hit + 0.12 * tw, dd = (sun - x) / 520, sx = dd * Math.exp((1 - dd * dd) / 2);
          if (x < -120 || x > W + 120) return null;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${c} 1)`}>
              <circle r={R + 6} cx={5} cy={8} fill="#0c0604" opacity={0.75} /><circle r={R} fill={`url(#b${b.hue})`} /><circle r={R} fill="#0c0604" opacity={0.6 - 0.6 * Math.min(1, L)} />
              <circle r={R - 9} fill="none" stroke={`hsl(${b.hue} 90% 12%)`} strokeWidth={12} opacity={0.55} /><circle r={R - 18} fill="none" stroke={`hsl(${b.hue + 8} 100% 78%)`} strokeWidth={3.5} opacity={0.25 + 0.6 * L} />
              {/* lekuk tengah (punt) dan pembiasan */}
              <circle r={42} cx={-sx * 5} cy={-3} fill={`hsl(${b.hue - 4} 92% ${b.hue > 80 ? 15 : 20}%)`} opacity={0.8} /><circle r={33} cx={-sx * 9} cy={-6} fill={`hsl(${b.hue + 6} 98% ${b.hue > 80 ? 46 : 56}%)`} opacity={0.3 + 0.6 * L} /><circle r={16} cx={-sx * 13} cy={-9} fill={`hsl(${b.hue + 14} 100% 84%)`} opacity={0.24 + 0.7 * L} />
              <path d={`M${-R + 22} ${-8}A${R - 22} ${R - 22} 0 0 1 ${-12} ${-R + 23}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.3 + 0.55 * L} transform={`rotate(${sx * 46 + 14})`} /><path d={`M${R - 26} 22A${R - 22} ${R - 22} 0 0 1 24 ${R - 28}`} stroke={`hsl(${b.hue + 10} 100% 80%)`} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.25 + 0.6 * L} transform={`rotate(${sx * 46})`} />
              {b.bub.map((q, k) => <circle key={k} cx={q.x} cy={q.y} r={q.s} fill="#fff" opacity={0.18 + 0.35 * L} />)}
              <circle r={R} fill="none" stroke="#c98a2c" strokeWidth={6} opacity={0.8} />
              {hit > 0.06 && <circle r={R * 1.75} fill="url(#glow)" opacity={hit * 0.5} />}
              {hit > 0.3 && <path d={`M0 ${-70 * hit}L5 -5L${70 * hit} 0L5 5L0 ${70 * hit}L-5 5L${-70 * hit} 0L-5 -5Z`} fill="#fffbe6" transform={`translate(${-34} ${-38}) rotate(${b.j * 40})`} opacity={(hit - 0.3) * 1.3} />}
            </g>);
        })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
