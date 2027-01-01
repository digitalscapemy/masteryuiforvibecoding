import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const V = 'M0 0L9 7L18 0V9L9 16L0 9Z';
const ROW = (y: number) => y;
/** Anjing dachshund memakai baju sejuk rajut bercorak 2028, badannya memanjang dan memendek. */
export const N0610DachshundSweater: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), L = 840 + 420 * k, x0 = 960 - L / 2 - 30, sx = L / 1260, b = Math.abs(wave(t, 8)) * 6, CW = 1260 / 70;
  return (
    <AbsoluteFill style={{background: '#ffc9cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="n" width="18" height="16" patternUnits="userSpaceOnUse"><rect width="18" height="16" fill="#1c2b57" /><path d={V} fill="#2c4180" /></pattern><pattern id="wl" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M45 20q10 -16 20 0q0 16 -20 30q-20 -14 -20 -30q10 -16 20 0z" fill="#ffb5be" /></pattern></defs>
<rect width={W} height={H} fill="url(#wl)" />
<rect y={830} width={W} height={250} fill="#e9818f" /><ellipse cx={960} cy={930} rx={860} ry={110} fill="#fff3ea" /><ellipse cx={960} cy={930} rx={790} ry={90} fill="none" stroke="#1c2b57" strokeWidth={10} strokeDasharray="34 22" /><ellipse cx={960} cy={936} rx={L / 2 + 140} ry={26} fill="#c9a79c" opacity={0.7} />
<path d={`M${x0 + 20} 640Q${x0 - 120} 600 ${x0 - 130 + wave(t, 12) * 26} ${480 + Math.abs(wave(t, 12)) * 12}`} stroke="#8a4b2a" strokeWidth={34} strokeLinecap="round" fill="none" />
{[x0 + 70, x0 + 150, x0 + L - 130, x0 + L - 50].map((x, i) => <g key={i}><path d={`M${x} 760V${900 - (i % 2) * 8}`} stroke={i % 2 ? '#9c5831' : '#7a4023'} strokeWidth={56} /><ellipse cx={x + 12} cy={912 - (i % 2) * 8} rx={46} ry={22} fill={i % 2 ? '#9c5831' : '#7a4023'} /></g>)}
<rect x={x0 - 20} y={566 - b} width={L + 60} height={250} rx={125} fill="#9c5831" />
<g transform={`translate(${x0} ${548 - b}) scale(${sx} 1)`}><path d="M0 24Q0 0 24 0H1236Q1260 0 1260 24V264Q1260 288 1236 288H24Q0 288 0 264Z" fill="url(#n)" />
  {CELLS.map(([i, j, n], q) => { const c = i * 2 + 12, y = j * 2 + 2; return <path key={q} transform={`translate(${c * CW} ${y * 16})`} d={[0, 18].flatMap((X) => [0, 16].map((Y) => `M${X} ${Y}l9 7l9 -7v9l-9 7l-9 -7z`)).join('')} fill={n % 2 ? '#ffd36b' : '#fff3ea'} />; })}
  {Array.from({length: 70}, (_, i) => <path key={i} d={`M${i * 18} 0l9 7l9 -7v9l-9 7l-9 -7zM${i * 18} 272l9 7l9 -7v9l-9 7l-9 -7z`} fill={i % 2 ? '#ff6f7d' : '#fff3ea'} />)}
  <path d="M0 24Q0 0 24 0H1236Q1260 0 1260 24V60H0Z" fill="#fff" opacity={0.1} /><path d="M0 220H1260V264Q1260 288 1236 288H24Q0 288 0 264Z" fill="#0a1230" opacity={0.25} /></g>
<rect x={x0 + L - 24} y={536 - b} width={50} height={312} rx={22} fill="#ff6f7d" />{Array.from({length: 12}, (_, i) => <rect key={i} x={x0 + L - 24} y={548 + i * 25 - b} width={50} height={7} fill="#d94d60" />)}<rect x={x0 - 24} y={536 - b} width={40} height={312} rx={18} fill="#ff6f7d" />
<g transform={`translate(${x0 + L + 30} ${540 - b}) rotate(${wave(t, 2) * 5})`}><path d="M-40 110C-70 -20 -10 -130 80 -120C150 -112 170 -60 260 -40C310 -26 310 30 262 38C190 50 120 40 90 70C60 110 20 140 -40 110Z" fill="#9c5831" /><path d="M150 20C200 6 260 10 292 6C300 30 280 38 262 38C210 46 170 42 150 20Z" fill="#d99a62" /><circle cx={290} cy={-26} r={20} fill="#1d1210" /><circle cx={110} cy={-56} r={15} fill="#1d1210" /><circle cx={115} cy={-61} r={5} fill="#fff" /><path d={`M50 -100C-30 -110 -60 -20 ${-44 + wave(t, 4) * 14} 80C-30 120 20 110 34 60C44 10 60 -40 50 -100Z`} fill="#6b361c" /><path d={`M210 40q10 ${34 + wave(t, 12) * 10} 30 ${32 + wave(t, 12) * 10}q14 -6 6 -34z`} fill="#ff7d8c" /></g>
      </svg>
    </AbsoluteFill>
  );
};
