import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const CW = 76, CH = 52, r = mulberry32(737), TX = Array.from({length: 26 * 21}, () => r());
const key = new Map(CELLS.map(([i, j, n]) => [`${i},${j}`, n as number]));
/** Sel hamparan terisi warna satu demi satu membentuk 2028. */
export const N0737SheetCells: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), cu = md(t * 1) * 161, ci = Math.floor(cu) % 23, cj = Math.floor(cu / 23) % 7;
  return (
    <AbsoluteFill style={{background: '#ffffff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#fbfdfb" /><rect width={W} height={56} fill="#1f8a5b" /><circle cx={40} cy={28} r={11} fill="#fff" opacity={0.9} /><rect x={74} y={18} width={230} height={18} rx={9} fill="#fff" opacity={0.85} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1400 + i * 84} y={16} width={56} height={24} rx={8} fill="#fff" opacity={0.25} />)}<rect y={56} width={W} height={44} fill="#e8f3ec" />{Array.from({length: 26}, (_, i) => <rect key={i} x={84 + i * CW + 26} y={72} width={24} height={11} rx={5} fill={i - 1 === ci ? '#1f8a5b' : '#a9cbb8'} />)}
<rect y={100} width={70} height={H} fill="#e8f3ec" />{Array.from({length: 20}, (_, j) => <rect key={j} x={25} y={120 + j * CH} width={20} height={11} rx={5} fill="#a9cbb8" />)}
{Array.from({length: 20}, (_, j) => <path key={j} d={`M70 ${100 + j * CH}H1920`} stroke="#d5e5db" strokeWidth={2} />)}{Array.from({length: 26}, (_, i) => <path key={i} d={`M${70 + i * CW} 56V1080`} stroke="#d5e5db" strokeWidth={2} />)}
{Array.from({length: 25 * 18}, (_, k) => { const i = k % 25, j = Math.floor(k / 25), v = TX[k]; const inY = i >= 1 && i < 24 && j >= 2 && j < 16; return !inY && v > 0.35 && <rect key={k} x={84 + i * CW} y={120 + j * CH} width={18 + v * 30} height={11} rx={5} fill="#cfdcd4" />; })}
{Array.from({length: 161}, (_, k) => { const i = k % 23, j = Math.floor(k / 23), n = key.get(`${i},${j}`), a = 0.02 + (i / 23) * 0.28 + ((k * 37) % 11) * 0.006, g = ss(a, a + 0.05, T) * (1 - ss(0.82 + ((k * 53) % 17) * 0.006, 0.88 + ((k * 53) % 17) * 0.006, T)), x = 70 + (i + 1) * CW, y = 100 + (j * 2 + 2) * CH; if (n === undefined) return <g key={k}>{TX[k] > 0.3 && <rect x={x + 14} y={y + 20} width={16 + TX[k] * 30} height={11} rx={5} fill="#dbe7df" />}{TX[k + 200] > 0.3 && <rect x={x + 14} y={y + 72} width={16 + TX[k + 200] * 30} height={11} rx={5} fill="#dbe7df" />}</g>; const c = ['#1f8a5b', '#35b57c', '#1f8a5b', '#35b57c'][n]; return <g key={k}>{[0, 1].map((h) => { const s = cl(g * 1.3 - h * 0.15); return s > 0.01 && <g key={h}><rect x={x + 1 + (1 - s) * CW / 2} y={y + 1 + h * CH + (1 - s) * CH / 2} width={(CW - 2) * s} height={(CH - 2) * s} fill={c} opacity={0.88 + 0.12 * wave(t, 2, i * 0.05)} />{s > 0.9 && <rect x={x + 14} y={y + 20 + h * CH} width={18 + TX[k + h * 99] * 28} height={11} rx={5} fill="#fff" opacity={0.6} />}</g>; })}</g>; })}
<rect x={70 + (ci + 1) * CW} y={100 + (cj * 2 + 2) * CH} width={CW} height={CH * 2} fill="none" stroke="#ff8a3c" strokeWidth={7} /><rect x={70 + (ci + 2) * CW - 9} y={100 + (cj * 2 + 4) * CH - 9} width={18} height={18} fill="#ff8a3c" stroke="#fff" strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
