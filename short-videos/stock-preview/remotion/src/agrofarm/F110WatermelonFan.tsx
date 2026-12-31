import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tujuh keping tembikai pada satu paksi membuka dan menutup seperti kipas di atas kain petak. Ruang teks atas. */
const N = 7, R = 560, HA = 11.5; // separuh sudut sekeping (darjah)
const D = Math.PI / 180;
const wedge = (r: number, h = HA) => `M0 0L${Math.sin(-h * D) * r} ${-Math.cos(h * D) * r}A${r} ${r} 0 0 1 ${Math.sin(h * D) * r} ${-Math.cos(h * D) * r}Z`;
const SEEDS = Array.from({length: N}, (_, k) => { const r = mulberry32(k * 5 + 2); return Array.from({length: 13}, (_, i) => { const d = 170 + (i / 13) * 290 + r() * 16, a = (r() - 0.5) * 2 * (HA - 3.4 - 500 / d * 0.8); return {d, a, q: (r() - 0.5) * 40}; }); });
const Piece: React.FC<{k: number}> = ({k}) => (
  <g>
    <path d={wedge(R)} fill="#1f6b3a" />
    <path d={[-9, -4.5, 0, 4.5, 9].map((a) => { const x = Math.sin(a * D), y = -Math.cos(a * D); return `M${x * (R - 24)} ${y * (R - 24)}L${x * R} ${y * R}`; }).join('')} stroke="#7dc05c" strokeWidth={13} />
    <path d={wedge(R - 22)} fill="#a6d67a" /><path d={wedge(R - 38)} fill="#eef7d6" /><path d={wedge(R - 58)} fill="#ff8a86" /><path d={wedge(R - 76)} fill="#f2434f" />
    <path d={wedge(R * 0.62)} fill="#e62f42" /><path d={wedge(R * 0.3)} fill="#f2525c" />
    {SEEDS[k].map((s, i) => { const x = Math.sin(s.a * D) * s.d, y = -Math.cos(s.a * D) * s.d; return <g key={i} transform={`translate(${x} ${y}) rotate(${s.a + s.q})`}><path d="M0 -15C10 -5 10 9 0 13C-10 9 -10 -5 0 -15Z" fill="#a81528" transform="translate(2 4)" /><path d="M0 -15C10 -5 10 9 0 13C-10 9 -10 -5 0 -15Z" fill="#2a1417" /><path d="M-3 -4C-5 1 -4 5 -2 7" stroke="#b98a80" strokeWidth={2.4} strokeLinecap="round" fill="none" /></g>; })}
    <path d={`M0 0L${Math.sin(-HA * D) * R} ${-Math.cos(HA * D) * R}`} stroke="#fff" strokeWidth={5} opacity={0.42} /><path d={`M0 0L${Math.sin(HA * D) * R} ${-Math.cos(HA * D) * R}`} stroke="#8d0f24" strokeWidth={5} opacity={0.4} />
  </g>
);
const cloth = (() => { const s: React.ReactNode[] = [], q = 120; for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { const a = i % 2, b = j % 2; s.push(<rect key={`${i}-${j}`} x={i * q} y={j * q} width={q} height={q} fill={a && b ? '#fdf8ea' : a || b ? '#bfe2d3' : '#7cc3ac'} />); } return s; })();

export const F110WatermelonFan: React.FC = () => {
  const t = useT(), c = 0.5 - 0.5 * Math.cos(TAU * (t + 0.36)), o = c * c * (3 - 2 * c), px = 960, py = 1010;
  const ang = (k: number) => (k - (N - 1) / 2) * (3.2 + o * 22.2) + wave(t, 2, k * 0.06) * 1.2;
  return (
    <AbsoluteFill style={{background: '#bfe2d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="li" cx="0.5" cy="0.1" r="1"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.75" /><stop offset="0.45" stopColor="#fffbe0" stopOpacity="0.12" /><stop offset="1" stopColor="#0d5b52" stopOpacity="0.28" /></radialGradient>
          <pattern id="wv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2H8M0 6H8" stroke="#fff" strokeWidth="1" opacity="0.22" /><path d="M2 0V8M6 0V8" stroke="#1d6a5a" strokeWidth="1" opacity="0.1" /></pattern>
        </defs>
        {cloth}<rect width={W} height={H} fill="url(#wv)" /><rect width={W} height={H} fill="url(#li)" />
        {/* daun pudina + biji bertabur */}
        {[[150, 860, 20, 1.1], [330, 990, -40, 0.8], [1770, 840, 160, 1.1], [1620, 1000, 215, 0.85]].map(([x, y, r, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, i * 0.23) * 7}) scale(${s})`}>{[0, 52, -52].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M6 6C36 -36 92 -40 132 4C92 44 36 40 6 14Z" fill="#0f5b48" opacity={0.25} transform="translate(8 12)" /><path d="M0 0C30 -42 86 -46 126 -2C86 38 30 34 0 0Z" fill="#3f9b56" /><path d="M0 0C30 34 86 38 126 -2Z" fill="#2c7d48" /><path d="M2 0H118M26 -2l16 -16M50 -2l18 -20M76 -2l14 -16M28 0l16 14M54 0l16 16M78 0l12 12" stroke="#a5dc98" strokeWidth={2.4} fill="none" /></g>)}</g>
        ))}
        {/* bayang */}
        <g transform={`translate(${px + 14} ${py + 24})`} opacity={0.2}>{Array.from({length: N}, (_, k) => <path key={k} d={wedge(R + 4)} transform={`rotate(${ang(k)})`} fill="#0b4a45" />)}</g>
        {Array.from({length: N}, (_, k) => (
          <g key={k} transform={`translate(${px} ${py}) rotate(${ang(k)})`}>
            {k > 0 && <path d={wedge(R)} transform={`rotate(${-1.6 - o})`} fill="#5c0a18" opacity={0.26} />}
            <Piece k={k} />
          </g>
        ))}
        <circle cx={px + 4} cy={py + 6} r={27} fill="#0b4a45" opacity={0.3} /><circle cx={px} cy={py} r={26} fill="#fdf8ea" /><circle cx={px} cy={py} r={18} fill="#f3b62f" /><circle cx={px - 5} cy={py - 6} r={6} fill="#fff3c4" />
      </svg>
    </AbsoluteFill>
  );
};
