import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Pop art: empat panel kambing Saanen mengunyah, titik halftone, warna bertukar bergilir. */
const SETS = [['#ff3f8e', '#ffe14a', '#1b1b3a', '#fff'], ['#18b7d9', '#ff5a36', '#1b1b3a', '#fff'], ['#ffd21f', '#7a35c9', '#1b1b3a', '#fff'], ['#55c94f', '#ff7ab8', '#1b1b3a', '#fff']];
const DOT = Array.from({length: 24 * 14}, (_, i) => [(i % 24) * 40 + (Math.floor(i / 24) % 2) * 20, Math.floor(i / 24) * 40]);
export const G0034SaanenPop: React.FC = () => {
  const t = useT();
  const goat = (i: number) => {
    const q = (t * 4 + i) % 4, a = Math.floor(q), f = ease((q - a - 0.72) / 0.28), C = [0, 1, 2, 3].map((j) => mix(SETS[a][j].length === 4 ? '#ffffff' : SETS[a][j], SETS[(a + 1) % 4][j].length === 4 ? '#ffffff' : SETS[(a + 1) % 4][j], f)), ph = t * 8 + i * 0.25, ch = Math.sin(ph * TAU) * 14, cy = Math.max(0, Math.cos(ph * TAU)) * 12, x = (i % 2) * 960, y = (i >> 1) * 540, er = wave(t, 2, i * 0.25) * 8, K = C[2];
    return <g key={i} transform={`translate(${x} ${y})`}><clipPath id={'p' + i}><rect width={960} height={540} /></clipPath><g clipPath={`url(#p${i})`}>
      <rect width={960} height={540} fill={C[0]} /><path d={DOT.map(([X, Y]) => { const r = Math.max(0, 15 * (1 - Math.hypot(X - 480, Y - 300) / 620) + 3 * wave(t, 2, (X + Y) / 900)); return r > 1.5 ? `M${X - r} ${Y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0` : ''; }).join('')} fill={C[1]} />
      <g transform="translate(492 -6)" stroke={K} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
        <path d={sm([-140, 420, -230, 560, 240, 560, 150, 420])} fill="#fff" />
        {[-1, 1].map((s) => <g key={s}><path d={tube([s * 44, 130, s * 72, 70, s * 128, 34], [20, 16, 4])} fill={C[1]} /><path d={sm([s * 92, 180, s * 180, 130 + er, s * 268, 126 + er * 1.6, s * 240, 190 + er, s * 110, 232])} fill="#fff" /><path d={sm([s * 130, 180, s * 190, 152 + er, s * 238, 146 + er * 1.6, s * 210, 184 + er, s * 136, 204])} fill={C[0]} strokeWidth={5} /></g>)}
        <path d={sym([0, 112, 70, 124, 108, 190, 98, 280, 74, 350, 0, 380])} fill="#fff" />
        <g transform={`translate(${ch} ${cy})`}><path d={sym([0, 350, 74, 356, 76, 414, 40, 450, 0, 456])} fill="#fff" /><path d={`M-18 454Q-26 510 ${-6 + wave(t, 3, i * 0.2) * 10} 538Q20 500 18 454`} fill="#fff" /></g>
        <path d={sym([0, 310, 66, 316, 82, 366, 50, 400, 0, 404])} fill={C[1]} /><path d="M-36 346l18 16M36 346l-18 16M0 366V398" strokeWidth={8} fill="none" /><path d={`M-54 ${398}Q0 ${414 + cy} 54 398`} fill="none" />
        {[-1, 1].map((s) => <g key={s}><path d={sm([s * 34, 222, s * 62, 196, s * 100, 206, s * 96, 232, s * 62, 242])} fill={C[1]} strokeWidth={7} /><rect x={s * 68 - 16} y={213} width={32} height={12} rx={5} fill={K} strokeWidth={0} /><path d={`M${s * 36} 184q${s * 32} -20 ${s * 64} 0`} strokeWidth={6} fill="none" /></g>)}
        {[0, 1, 2, 3].map((j) => <path key={j} d={`M${ch + 46} ${420 + cy + j * 3}q${60 + j * 14} ${-20 + j * 16} ${104 + j * 14} ${-30 + j * 30 + cy}`} stroke={K} strokeWidth={15} fill="none" />)}{[0, 1, 2, 3].map((j) => <path key={j} d={`M${ch + 46} ${420 + cy + j * 3}q${60 + j * 14} ${-20 + j * 16} ${104 + j * 14} ${-30 + j * 30 + cy}`} stroke={C[1]} strokeWidth={7} fill="none" />)}
        <path d="M-70 150q-14 40 -8 90M72 260q-4 40 -16 70" stroke={C[0]} strokeWidth={8} fill="none" />
      </g></g></g>;
  };
  return <AbsoluteFill style={{background: '#1b1b3a'}}><Svg>{[0, 1, 2, 3].map(goat)}<path d="M960 0V1080M0 540H1920M7 0V1080M1913 0V1080M0 7H1920M0 1073H1920" stroke="#1b1b3a" strokeWidth={16} /></Svg></AbsoluteFill>;
};
