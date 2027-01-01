import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const YR = [2, 0, 2, 8];
const RUN = (() => { const o: number[][] = []; for (let n = 0; n < 4; n++) for (let j = 0; j < 7; j++) { let i = 0; const row = BM[YR[n]][j]; while (i < 5) { if (row[i] === '1') { let k = i; while (k < 5 && row[k] === '1') k++; o.push([n * 6 + i, j, k - i, n]); i = k; } else i++; } } return o; })();
const C = ['#ff7c8f', '#ffd05c', '#5fe3c0', '#8fa8ff'];
/** Bar garis masa projek meluncur sehingga menyusun 2028. */
export const N0716GanttBars: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), k = ss(0.02, 0.34, T) * (1 - ss(0.74, 0.97, T)), pl = 230 + md(t * 1) * 1500;
  return (
    <AbsoluteFill style={{background: '#20244a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#1b1f42" /><rect x={90} y={90} width={1740} height={900} rx={30} fill="#262b58" /><rect x={90} y={90} width={1740} height={84} rx={30} fill="#31376e" />{['#ff7c8f', '#ffd05c', '#5fe3c0'].map((c, i) => <circle key={c} cx={136 + i * 34} cy={132} r={10} fill={c} />)}{Array.from({length: 24}, (_, i) => <g key={i}><path d={`M${230 + i * 66} 196V960`} stroke="#353c78" strokeWidth={i % 6 === 5 ? 5 : 2} /><rect x={244 + i * 66} y={124} width={38} height={15} rx={7} fill={i % 6 === 5 ? '#4a5396' : '#424a8a'} /></g>)}
{Array.from({length: 7}, (_, j) => <g key={j}><rect x={110} y={212 + j * 104} width={1700} height={92} rx={12} fill={j % 2 ? '#2a3062' : '#2d3369'} /><circle cx={150} cy={258 + j * 104} r={20} fill={C[j % 4]} opacity={0.85} /><rect x={180} y={244 + j * 104} width={34} height={9} rx={4} fill="#6b75bf" /><rect x={180} y={262 + j * 104} width={24} height={9} rx={4} fill="#4a5396" /></g>)}
{RUN.map(([i, j, l, n], q) => { const a = ((q * 53) % 19) - ((q * 31) % 7) * 1.4, sl = Math.max(0, Math.min(23 - l, a < 0 ? a + 19 : a)), kk = ss(0, 1, cl(k * 1.3 - ((q * 7) % 10) * 0.03)), x = 236 + (sl + (i - sl) * kk) * 66, w = l * 66 * (1 + (1 - kk) * 0.5 * wave(t, 2, q * 0.13)) - 8; return <g key={q}><rect x={x + 4} y={228 + j * 104 + 7} width={w} height={62} rx={18} fill="#12152f" opacity={0.5} /><rect x={x} y={228 + j * 104} width={w} height={62} rx={18} fill={C[n]} /><rect x={x} y={228 + j * 104} width={w * (0.35 + 0.3 * wave(t, 1, q * 0.17) + 0.3)} height={62} rx={18} fill="#fff" opacity={0.18} /><rect x={x + 16} y={240 + j * 104} width={Math.max(0, w - 34)} height={8} rx={4} fill="#fff" opacity={0.5} /></g>; })}
<g opacity={cl(md(t) * 10) * cl((1 - md(t)) * 10)}><path d={`M${pl} 190V960`} stroke="#fff" strokeWidth={6} strokeDasharray="14 10" /><circle cx={pl} cy={188} r={16} fill="#fff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
