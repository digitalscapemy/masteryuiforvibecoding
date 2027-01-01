import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Pop grafik penuh bingkai: guarana membuka menampakkan biji bulat seperti mata yang melirik bergilir. */
export const G0188GuaranaEyes: React.FC = () => {
  const t = useT(), K = '#14110f', it: React.ReactNode[] = [];
  const cell = (x: number, y: number, s: number, p: number, k: string, c: number) => { const o = gate((t * 2 + p) % 1, 0.02, 0.1, 0.72, 0.84), lx = wave(t, 2, p * 0.5 + 0.1) * 13, ly = wave(t, 1, p) * 8, RD = ['#e5252f', '#f23a3a', '#c91a2a'][c]; return <g key={k} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, p) * 5})`}><ellipse cx={10} cy={16} rx={132} ry={126} fill={K} opacity={0.2} /><path d="M0 -118C-6 -150 14 -170 6 -200" stroke={K} strokeWidth={15} fill="none" strokeLinecap="round" /><circle r={120} fill={RD} stroke={K} strokeWidth={10} /><clipPath id={'c' + k}><path d={`M-90 4C-84 ${-118 * o + 4} 84 ${-118 * o + 4} 90 4C84 ${118 * o + 5} -84 ${118 * o + 5} -90 4Z`} /></clipPath>{o > 0.01 && <g clipPath={`url(#c${k})`}><circle r={120} fill="#fff" /><g transform={`translate(${lx} ${ly})`}><circle r={52} fill={K} /><circle r={37} fill="#3a211a" /><circle cx={-16} cy={-18} r={13} fill="#fff" /><circle cx={18} cy={16} r={6} fill="#fff" opacity={0.6} /></g></g>}<path d={`M-90 4C-84 ${-118 * o + 4} 84 ${-118 * o + 4} 90 4C84 ${118 * o + 5} -84 ${118 * o + 5} -90 4Z`} fill="none" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M-76 -66Q-54 -92 -24 -100" stroke="#ffc2b5" strokeWidth={14} fill="none" strokeLinecap="round" /></g>; };
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const x = 60 + i * 305 + (j % 2) * 152 - 60, y = 130 + j * 285, p = ((i * 3 + j * 5) % 8) / 8; it.push(cell(x, y, 0.92 + ((i * 5 + j * 3) % 3) * 0.1, p, j + '_' + i, (i + j) % 3)); }
  return (
    <AbsoluteFill style={{background: '#fff'}}><Svg>
      <rect width={W} height={H} fill="#fbf6ee" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${-1200 + ((i + t * 2) % 24) * 160} 1100L${-100 + ((i + t * 2) % 24) * 160} -20H${-20 + ((i + t * 2) % 24) * 160}L${-1120 + ((i + t * 2) % 24) * 160} 1100Z`} fill="#f9d9d2" opacity={Math.min(1, ((i + t * 2) % 24) * 0.6, (24 - ((i + t * 2) % 24)) * 0.6)} />)}
      {[0, 1, 2, 3].map((j) => <path key={j} d={Array.from({length: 41}, (_, i) => { const x = -40 + i * 50, y = -30 + j * 285 + Math.sin(x / 150 + j * 2) * 34 + wave(t, 1, x / 900 + j * 0.2) * 7; return `${i ? 'L' : 'M'}${x} ${y.toFixed(1)}`; }).join('')} stroke={K} strokeWidth={17} fill="none" strokeLinecap="round" />)}{R(5, 30, (r, i) => { const j = i % 4, x = r() * W, y = -30 + j * 285 + Math.sin(x / 150 + j * 2) * 34, a = (i % 2 ? 1 : -1) * (50 + r() * 50) + (r() > 0.5 ? 180 : 0); return <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, r()) * 7})`}><path d="M0 0C30 -50 110 -60 170 -10C120 46 40 46 0 0Z" fill={i % 3 ? '#fff' : K} stroke={K} strokeWidth={9} /><path d="M10 0Q80 -14 150 -8M50 -6l22 -24M90 -10l22 -20M50 -4l24 20M90 -8l22 20" stroke={i % 3 ? K : '#fff'} strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
      {it}
    </Svg></AbsoluteFill>
  );
};
