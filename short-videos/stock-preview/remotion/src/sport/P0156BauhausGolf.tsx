import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Bentuk asas pada grid: suku bulatan berputar 90° berlangkah bergilir, bendera segi tiga dan bola menyatukan gubahan. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const qt = (t: number, n: number, p: number) => { const x = t * n + p, i = Math.floor(x), f = x - i; return 90 * (i + ss(0.3, 0.8, f)); };
const QU: [number, number, string, number][] = [[200, 200, '#1f4e9c', 0], [500, 200, '#e2b020', 0.25], [200, 500, '#d6362c', 0.5], [500, 500, '#1c1c1c', 0.75], [800, 500, '#1f4e9c', 0.4], [200, 800, '#e2b020', 0.6]];

export const P0156BauhausGolf: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f3ead6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#f3ead6" />{A(7, (i) => <path key={i} d={`M${50 + i * 300} 0V1080M0 ${50 + i * 300}H1920`} stroke="#1c1c1c" strokeWidth={2} opacity={0.14} />)}<rect x={50} y={50} width={300} height={300} fill="#f0c9b8" /><rect x={350} y={350} width={300} height={300} fill="#c9d6e0" /><rect x={650} y={350} width={300} height={300} fill="#f0e2b0" /><rect x={50} y={650} width={300} height={300} fill="#d6e0d0" />
        {QU.map(([x, y, c, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? -1 : 1) * qt(t, 4, p)})`}><path d="M-150 150V-150A300 300 0 0 1 150 150Z" fill={c} /><path d="M-150 150V-50A200 200 0 0 1 50 150Z" fill="#f3ead6" opacity={0.9} /><path d="M-150 150V30A120 120 0 0 1 -30 150Z" fill={c} /></g>)}
        <circle cx={950} cy={350} r={290} fill="#d6362c" /><g transform={`translate(950 350) rotate(${qt(t, 4, 0.1)})`}><path d="M0 -290A290 290 0 0 1 290 0H0Z" fill="#a8241c" /><path d="M0 0H-290A290 290 0 0 1 0 -290Z" fill="#e8604a" /></g><path d="M350 950A300 300 0 0 1 950 950Z" fill="#e2b020" />{A(7, (i) => <path key={i} d={`M${650 - 260 + i * 37} 950A${260 - i * 37} ${260 - i * 37} 0 0 1 ${650 + 260 - i * 37} 950`} stroke="#1c1c1c" strokeWidth={5} fill="none" strokeDasharray="26 20" strokeDashoffset={-46 * (i % 2 ? 2 : -2) * t} opacity={0.75} />)}
        <rect x={932} y={110} width={30} height={840} fill="#1c1c1c" /><path d={`M962 110L${1330 + 24 * wave(t, 2)} ${232 + 10 * wave(t, 2, 0.2)}L962 356Z`} fill="#1f4e9c" /><path d={`M962 170L${1200 + 16 * wave(t, 2)} ${232 + 8 * wave(t, 2, 0.2)}L962 294Z`} fill="#f3ead6" /><rect x={50} y={950} width={1230} height={24} fill="#1c1c1c" /><g transform={`translate(1140 824) rotate(${qt(t, 4, 0.55)})`}><circle r={126} fill="#fff" stroke="#1c1c1c" strokeWidth={12} /><path d="M0 -120A120 120 0 0 1 0 120Z" fill="#1c1c1c" />{A(36, (i) => { const x = -100 + (i % 6) * 40, y = -100 + Math.floor(i / 6) * 40; return x * x + y * y < 11000 && <circle key={i} cx={x} cy={y} r={9} fill={x > 0 ? '#fff' : '#1c1c1c'} />; })}</g>{A(5, (i) => <rect key={i} x={1310} y={720 + i * 46} width={90 + 60 * (0.5 + 0.5 * wave(t, 2, i * 0.12))} height={20} fill={i % 2 ? '#d6362c' : '#1c1c1c'} />)}
      </svg>
    </AbsoluteFill>
  );
};
