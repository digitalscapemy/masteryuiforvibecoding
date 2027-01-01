import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const BARS = Array.from({length: 23}, (_, i) => { const c = CELLS.filter((q) => q[0] === i); return {i, c, h: 7 - Math.min(7, ...c.map((q) => q[1] as number))}; });
/** Carta lajur naik sehingga puncak lajurnya membentuk 2028. */
export const N0701ColumnChart: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5);
  return (
    <AbsoluteFill style={{background: '#eaf3f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7fbfb" /><stop offset="1" stopColor="#cfe3e6" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 8}, (_, j) => <g key={j}><path d={`M210 ${890 - j * 92}H1760`} stroke="#b9d2d6" strokeWidth={3} strokeDasharray={j ? '10 12' : 'none'} /><rect x={120} y={882 - j * 92} width={56} height={14} rx={7} fill="#9dbcc2" /></g>)}
{BARS.map(({i, c}) => { const d = Math.floor(i / 6), g = ss(0.02 + i * 0.012, 0.16 + i * 0.012, T) * (1 - ss(0.84 + i * 0.003, 0.95 + i * 0.003, T)), x = 228 + i * 66, ov = g + Math.sin(g * Math.PI) * 0.08; return <g key={i}><rect x={x} y={890 - 644 * ov} width={54} height={644 * ov} rx={6} fill={['#1f3b63', '#1c8f86', '#1f3b63', '#1c8f86'][d]} opacity={i % 6 === 5 ? 0.05 : 0.12} />{c.map((q, k) => { const r = 6 - (q[1] as number), y = 890 - (r * 92 + 88) * ov; return <g key={k}><rect x={x + 5} y={y + 7} width={54} height={84 * g} rx={6} fill="#1f3b63" opacity={0.18} /><rect x={x} y={y} width={54} height={84 * g} rx={6} fill={['#22467a', '#2bb8a4', '#22467a', '#2bb8a4'][d]} /><rect x={x + 6} y={y + 7} width={9} height={Math.max(0, 70 * g)} rx={4} fill="#fff" opacity={0.28} /></g>; })}</g>; })}
<path d="M210 120V890H1780" stroke="#1f3b63" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M194 140L210 112L226 140M1760 874L1790 890L1760 906" stroke="#1f3b63" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />{Array.from({length: 23}, (_, i) => <circle key={i} cx={255 + i * 66} cy={926} r={7 + 3 * pulse(t * 2, i / 23, 0.06)} fill="#ff8a5c" />)}
      </svg>
    </AbsoluteFill>
  );
};
