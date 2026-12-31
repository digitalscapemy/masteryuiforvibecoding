import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Garis bersih: paip NFT lutsinar berliku tiga tingkat, air mengalir, akar beralun, sawi dan strawberi di atas. */
const INK = '#1f4a45', LY = [356, 640, 924], X0 = 300, X1 = 1620, R = 50;
const surf = (y: number, dir: number, t: number, x0 = X0, x1 = X1, amp = 5) => { let d = ''; for (let i = 0; i <= 90; i++) { const x = x0 + ((x1 - x0) * i) / 90, n = (x1 - x0) / 220; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y + amp * Math.sin(TAU * (6 * t * dir * -1 + (i / 90) * n)) + amp * 0.4 * Math.sin(TAU * (9 * t * dir * -1 + (i / 90) * n * 2.3))).toFixed(1)}`; } return d; };

const Pak: React.FC<{t: number; p: number}> = ({t, p}) => <g>{[[-54, 0.84], [54, 0.84], [-30, 1], [30, 1], [0, 1.08]].map(([a, s], i) => <g key={i} transform={`rotate(${a + 2.500 * wave(t, 2, p + i * 0.12)}) scale(${s})`}><path d="M-9 0C-16 -30 -12 -50 -5 -64H5C12 -50 16 -30 9 0Z" fill="#f4fbf2" stroke={INK} strokeWidth={3.500} /><path d="M0 -52C-34 -62 -42 -104 -22 -132C-10 -146 10 -146 22 -132C42 -104 34 -62 0 -52Z" fill={i === 4 ? '#8ed08a' : '#5fb57a'} stroke={INK} strokeWidth={3.500} /><path d="M0 -50V-128M0 -78L-18 -98M0 -78L18 -98" stroke="#e6f7dc" strokeWidth={3} fill="none" /></g>)}</g>;
const Straw: React.FC<{t: number; p: number}> = ({t, p}) => <g fill="none" strokeLinecap="round">
  {[[-58, 92], [54, 96], [-22, 118], [20, 124]].map(([a, l], i) => <g key={i} transform={`rotate(${a * 0.7 + 3 * wave(t, 2, p + i * 0.15)})`}><path d={`M0 0Q4 ${-l / 2} 0 ${-l}`} stroke={INK} strokeWidth={4.500} />{[-48, 0, 48].map((b, k) => <path key={k} transform={`translate(0 ${-l + 4}) rotate(${b})`} d="M0 0C-20 -10 -24 -34 -12 -46Q0 -56 12 -46C24 -34 20 -10 0 0Z" fill={k === 1 ? '#7cc77e' : '#4ea56c'} stroke={INK} strokeWidth={3.200} />)}</g>)}
  {[[-1, 0], [1, 0.3]].map(([d, q], i) => <g key={i}><path d={`M0 -20C${d * 40} -74 ${d * 74} -60 ${d * 78} -26`} stroke={INK} strokeWidth={4} /><g transform={`translate(${d * 78} -26) rotate(${7 * wave(t, 2, p + q)})`}><path d="M0 0C-22 2 -26 20 -14 38C-6 50 6 50 14 38C26 20 22 2 0 0Z" fill="#f0524f" stroke={INK} strokeWidth={3.500} /><path d="M-15 4Q0 -10 15 4L6 8L0 4L-6 8Z" fill="#5fb57a" stroke={INK} strokeWidth={3} />{[[-8, 16], [7, 15], [0, 26], [-6, 34], [7, 33]].map(([x, y], k) => <path key={k} d={`M${x} ${y}v4`} stroke="#ffe3b5" strokeWidth={3} />)}</g></g>)}</g>;

export const F026HydroPipe: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f8fbf7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f26w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9e6ea" /><stop offset="1" stopColor="#4fbccb" /></linearGradient>
          <radialGradient id="f26b" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dcefe6" /></radialGradient>
          <clipPath id="f26c">{LY.map((y) => <rect key={y} x={X0 - 8} y={y - R + 4} width={X1 - X0 + 16} height={2 * R - 8} rx={R - 4} />)}</clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#f26b)" />
        {/* bulatan pastel di belakang */}
        <circle cx={480} cy={470} r={300} fill="#e2f3dd" /><circle cx={1420} cy={760} r={360} fill="#daf0f0" />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${120 + i * 280} 0V${H}`} stroke={INK} strokeWidth={1.200} opacity={0.08} />)}
        {/* tiang */}
        {[470, 1450].map((x) => <g key={x}><path d={`M${x - 9} 330V1080M${x + 9} 330V1080`} stroke={INK} strokeWidth={3.500} />{LY.map((y) => <rect key={y} x={x - 24} y={y + R - 4} width={48} height={16} rx={6} fill="#fff" stroke={INK} strokeWidth={3.500} />)}</g>)}
        {/* selekoh */}
        {[[X1, LY[0], LY[1], 1], [X0, LY[1], LY[2], 0]].map(([x, a, b, s], i) => { const d = s ? `M${x - 8} ${a + 14}C${x + 128} ${a + 14} ${x + 128} ${b + 14} ${x - 8} ${b + 14}` : `M${x + 8} ${a + 14}C${x - 128} ${a + 14} ${x - 128} ${b + 14} ${x + 8} ${b + 14}`; const o = s ? `M${x - 8} ${a}C${x + 134} ${a} ${x + 134} ${b} ${x - 8} ${b}` : `M${x + 8} ${a}C${x - 134} ${a} ${x - 134} ${b} ${x + 8} ${b}`; return <g key={i} fill="none"><path d={o} stroke={INK} strokeWidth={2 * R + 7} /><path d={o} stroke="#eef9f9" strokeWidth={2 * R} /><path d={d} stroke="#6fcbd6" strokeWidth={56} /><path d={d} stroke="#c9f2f4" strokeWidth={9} strokeDasharray="60 40" strokeDashoffset={-100 * 9 * t} strokeLinecap="round" /><path d={d} stroke="#fff" strokeWidth={5} strokeDasharray="24 76" strokeDashoffset={-100 * 9 * t - 30} strokeLinecap="round" transform={`translate(${s ? 16 : -16} 0)`} /></g>; })}
        {/* paip masuk + keluar */}
        <path d={`M-20 ${LY[0] + 14}H${X0 + 20}`} stroke={INK} strokeWidth={47} /><path d={`M-20 ${LY[0] + 14}H${X0 + 20}`} stroke="#6fcbd6" strokeWidth={40} /><path d={`M-20 ${LY[0] + 14}H${X0 + 20}`} stroke="#fff" strokeWidth={6} strokeDasharray="40 60" strokeDashoffset={-100 * 9 * t} strokeLinecap="round" />
        <path d={`M${X1 - 20} ${LY[2] + 14}H1960`} stroke={INK} strokeWidth={47} /><path d={`M${X1 - 20} ${LY[2] + 14}H1960`} stroke="#6fcbd6" strokeWidth={40} /><path d={`M${X1 - 20} ${LY[2] + 14}H1960`} stroke="#fff" strokeWidth={6} strokeDasharray="40 60" strokeDashoffset={-100 * 9 * t} strokeLinecap="round" />
        {LY.map((y, l) => { const dir = l % 2 ? -1 : 1, wy = y - 2; return <g key={y}>
          <rect x={X0 - 12} y={y - R - 3} width={X1 - X0 + 24} height={2 * R + 6} rx={R} fill={INK} /><rect x={X0 - 8.500} y={y - R} width={X1 - X0 + 17} height={2 * R} rx={R} fill="#f1fafa" />
          <g clipPath="url(#f26c)"><path d={surf(wy, dir, t, X0 - 10, X1 + 10) + `V${y + R}H${X0 - 10}Z`} fill="url(#f26w)" />
            {[0, 1, 2].map((k) => <path key={k} d={`M${X0} ${y + 14 + k * 12}H${X1}`} stroke={k === 1 ? '#fff' : '#d2f4f6'} strokeWidth={4 - k * 0.6} strokeDasharray={`${36 + k * 20} ${84 - k * 20}`} strokeDashoffset={-dir * 120 * (8 + k) * t - k * 50} strokeLinecap="round" opacity={0.9} />)}
            {Array.from({length: 8}, (_, i) => { const x = X0 + 82 + i * 165; return <g key={i} fill="none" stroke="#fffdf2" strokeLinecap="round">{[-20, -10, 0, 9, 19].map((d, q) => <g key={q}><path d={`M${x + d * 0.7} ${y - 30}C${x + d} ${y - 6} ${x + d + dir * (14 + 7 * wave(t, 5, i * 0.21 + q * 0.1))} ${y + 12} ${x + d + dir * (34 + 11 * wave(t, 5, i * 0.21 + q * 0.1 + 0.15))} ${y + 22 + q * 4}`} stroke={INK} strokeWidth={6.500} opacity={0.5} /><path d={`M${x + d * 0.7} ${y - 30}C${x + d} ${y - 6} ${x + d + dir * (14 + 7 * wave(t, 5, i * 0.21 + q * 0.1))} ${y + 12} ${x + d + dir * (34 + 11 * wave(t, 5, i * 0.21 + q * 0.1 + 0.15))} ${y + 22 + q * 4}`} strokeWidth={4} /></g>)}</g>; })}
            {Array.from({length: 14}, (_, i) => { const u = ((3 + (i % 2)) * t + i * 0.23) % 1, x = dir > 0 ? X0 + (X1 - X0) * u : X1 - (X1 - X0) * u; return <circle key={i} cx={x} cy={y + 8 + ((i * 7) % 26)} r={(3 + (i % 3) * 1.600) * Math.min(1, u * 14, (1 - u) * 14)} fill="none" stroke="#fff" strokeWidth={2.600} />; })}
            <path d={surf(wy, dir, t, X0 - 10, X1 + 10)} stroke={INK} strokeWidth={3} fill="none" /></g>
          <path d={`M${X0 + 40} ${y - R + 13}H${X1 - 40}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
          {Array.from({length: 8}, (_, i) => { const x = X0 + 82 + i * 165; return <g key={i} transform={`translate(${x} ${y - R + 2})`}><g transform={`translate(0 -14) scale(${l === 0 ? 0.92 : 0.94})`}>{l === 1 ? <Straw t={t} p={i * 0.17} /> : <Pak t={t} p={i * 0.17 + l * 0.3} />}</g><path d="M-36 -16H36L28 16H-28Z" fill="#fff" stroke={INK} strokeWidth={3.500} strokeLinejoin="round" /><path d="M-18 -8L-15 10M0 -8V10M18 -8L15 10" stroke={INK} strokeWidth={3} /></g>; })}
        </g>; })}
      </svg>
    </AbsoluteFill>
  );
};
