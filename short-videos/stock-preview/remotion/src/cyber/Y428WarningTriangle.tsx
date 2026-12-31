import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Pop art: segi tiga amaran dengan kilat, letupan bergerigi berdenyut dan titik halftone jejari. */
const star = (n: number, a: number, b: number, w: (i: number) => number) => 'M' + Array.from({length: n * 2}, (_, i) => { const r = (i % 2 ? a : b) * w(i), q = (i / (n * 2)) * TAU; return `${(r * Math.cos(q)).toFixed(1)} ${(r * Math.sin(q)).toFixed(1)}`; }).join('L') + 'Z';
const tri = (s: number) => `M${-14 * s} ${-250 * s}Q0 ${-274 * s} ${14 * s} ${-250 * s}L${262 * s} ${176 * s}Q${274 * s} ${204 * s} ${244 * s} ${206 * s}H${-244 * s}Q${-274 * s} ${204 * s} ${-262 * s} ${176 * s}Z`;
export const Y428WarningTriangle: React.FC = () => {
  const t = useT(), b = Math.max(0, wave(t, 5)) ** 2, CX = 690, CY = 560;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#19b5d8'}}>
      <defs><clipPath id="tc"><path d={tri(0.8)} /></clipPath><clipPath id="sc"><path d={star(17, 420, 590, () => 1)} /></clipPath></defs>
      <rect width={W} height={H} fill="#19b5d8" />
      {/* halftone jejari bergerak keluar */}
      {Array.from({length: 16}, (_, k) => { const e = (k + t * 4) % 16, R = 420 + e * 105; return Array.from({length: 44}, (_, i) => { const a = ((i + (k % 2) * 0.5) / 44) * TAU, x = CX + R * Math.cos(a), y = CY + R * Math.sin(a), r = Math.min(24, 5 + e * 1.7) * Math.min(1, (16 - e) / 2); return x > -30 && x < W + 30 && y > -30 && y < H + 30 && <circle key={`${k}-${i}`} cx={x} cy={y} r={r} fill="#0b86a8" />; }); })}
      <path d="M1290 -20L1940 -20V1100H1120Z" fill="#19b5d8" /><path d="M1290 -20L1120 1100H1096L1266 -20Z" fill="#fff" /><path d="M1262 -20L1092 1100H1070L1240 -20Z" fill="#131313" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${1420 + i * 90} 1100L${1590 + i * 90} -20`} stroke="#4fd0ea" strokeWidth={16} strokeDasharray="120 90" strokeDashoffset={(i % 2 ? 1 : -1) * 210 * 2 * t} opacity={0.6} strokeLinecap="round" />)}
      <g transform={`translate(${CX} ${CY})`}>
        <path d={star(17, 420, 590, () => 1)} fill="#131313" transform={`translate(20 26) rotate(${(360 / 17) * t}) scale(${1 + 0.06 * b})`} />
        <g transform={`rotate(${(360 / 17) * t}) scale(${1 + 0.06 * b})`}>
<path d={star(17, 420, 590, () => 1)} fill="#fff" stroke="#131313" strokeWidth={15} strokeLinejoin="round" />
          <path d={star(17, 350, 480, () => 1)} fill="#f0322c" stroke="#131313" strokeWidth={11} strokeLinejoin="round" />
        </g>
        <g transform={`rotate(${4 * wave(t, 10) * (1 - b)}) scale(${1.16 + 0.1 * b})`}>
          <path d={tri(1)} fill="#131313" transform="translate(16 20)" /><path d={tri(1)} fill="#ffd91f" stroke="#131313" strokeWidth={18} strokeLinejoin="round" /><path d={tri(0.8)} fill="#fff6c4" />
          <g clipPath="url(#tc)">{Array.from({length: 11}, (_, i) => Array.from({length: 11}, (_, k) => <circle key={i * 11 + k} cx={-230 + i * 46 + (k % 2) * 23} cy={-220 + k * 40} r={Math.max(0, Math.min(17, (k - 3) * 2.7))} fill="#ffb300" />))}</g>
          <path d={tri(0.8)} fill="none" stroke="#131313" strokeWidth={10} strokeLinejoin="round" />
          <path d="M46 -150L-84 34H-14L-46 160L92 -34H20Z" fill="#131313" transform="translate(9 11)" /><path d="M46 -150L-84 34H-14L-46 160L92 -34H20Z" fill="#f0322c" stroke="#131313" strokeWidth={12} strokeLinejoin="round" /><path d="M24 -96L-42 0" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
        </g>
      </g>
      {[[170, 170, 0], [1130, 170, 0.33], [140, 930, 0.6], [1080, 960, 0.8]].map(([x, y, p], i) => { const s = 0.7 + 0.35 * Math.max(0, wave(t, 5, p)); return <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${20 * wave(t, 5, p + 0.2)})`}><path d={star(4, 24, 86, () => 1)} fill="#ffd91f" stroke="#131313" strokeWidth={11} strokeLinejoin="round" /></g>; })}
    </svg>
  );
};
