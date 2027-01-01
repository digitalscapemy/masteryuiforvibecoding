import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};

/** Anak panah mengenai sasaran memanah yang menjadi angka sifar dalam 2028. */
export const N0703BullseyeZero: React.FC = () => {
  const t = useT();
  const AR = [[0.1, -8, 6, 0], [0.24, 30, -36, 8], [0.38, -42, 30, -9]];
  const hitS = AR.reduce((s, [h]) => s + (t > h ? Math.exp(-(t - h) * 40) * Math.sin((t - h) * 260) : 0), 0) * 9, out = ss(0.84, 0.94, t);
  return (
    <AbsoluteFill style={{background: '#f6e9d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="w" width="220" height="96" patternUnits="userSpaceOnUse"><rect width="220" height="96" fill="#f6e9d8" /><path d="M0 48H220M0 0V48M110 48V96" stroke="#ead7bf" strokeWidth="4" /></pattern></defs>
<rect width={W} height={H} fill="url(#w)" /><path d="M0 900H1920V1080H0Z" fill="#b9794a" /><path d="M0 900H1920V922H0Z" fill="#d99a66" />{Array.from({length: 10}, (_, i) => <path key={i} d={`M0 ${940 + i * 15}H1920`} stroke="#9c6238" strokeWidth={3} opacity={0.5} />)}
{[[250, 0], [1040, 1], [1430, 2]].map(([x, k]) => { const d = k === 2 ? 8 : 2; return <g key={k} transform={`translate(${x} ${260}) scale(2.9 3.3)`}><path d={BF[d]} fillRule="evenodd" fill="#8a4f2c" opacity={0.3} transform="translate(5 6)" /><path d={BF[d]} fillRule="evenodd" fill="#1f3a5f" /><path d={BF[d]} fillRule="evenodd" fill="none" stroke="#fff" strokeWidth={1.6} strokeDasharray="5 4" opacity={0.5} transform="translate(3 4.6) scale(0.94)" /></g>; })}
<g transform={`translate(790 530) rotate(${hitS * 0.5})`}><path d="M-120 200L-170 400M120 200L170 400M0 210V390" stroke="#7a4a2a" strokeWidth={26} strokeLinecap="round" /><ellipse cx={12} cy={16} rx={208} ry={268} fill="#8a4f2c" opacity={0.3} />{[['#fff8ec', 1], ['#d8323c', 0.84], ['#fff8ec', 0.66], ['#d8323c', 0.48], ['#ffc93c', 0.28]].map(([c, q]: any) => <ellipse key={q} rx={200 * q} ry={262 * q} fill={c} stroke="#7a1f24" strokeOpacity={0.2} strokeWidth={4} />)}
  {AR.map(([h, x, y, r], i) => { const u = cl((t - h + 0.035) / 0.035), vis = t > h - 0.035 ? 1 : 0, vb = t > h ? Math.exp(-(t - h) * 30) * Math.sin((t - h) * 420) * 7 : 0; return vis > 0 && <g key={i} opacity={1 - out} transform={`translate(${x + (1 - u) * 1100 + out * 60} ${y - (1 - u) * 260 + out * 300}) rotate(${-14 + r + vb})`}><path d="M6 6L300 6" stroke="#5a2f1c" strokeWidth={10} opacity={u < 1 ? 0 : 0.28} transform="rotate(12)" /><path d="M0 0H300" stroke="#c98a4a" strokeWidth={13} /><path d="M0 -4H300" stroke="#f0c48a" strokeWidth={4} /><path d="M-6 0L26 -13V13Z" fill="#5d6a78" /><path d="M236 -6L276 -44H336L300 -4ZM236 6L276 44H336L300 4Z" fill={['#2fa39a', '#f0803c', '#6a55b8'][i]} /></g>; })}
  {AR.map(([h, x, y], i) => t > h && t < h + 0.06 && <g key={i} transform={`translate(${x} ${y})`} opacity={1 - (t - h) / 0.06}>{Array.from({length: 10}, (_, k) => <path key={k} d={`M0 ${-40 - (t - h) * 1600}v-34`} stroke="#7a1f24" strokeWidth={9} strokeLinecap="round" transform={`rotate(${k * 36})`} />)}</g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
