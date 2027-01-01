import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const R = 41, HX = R * Math.sqrt(3), HY = R * 1.5;
const hex = (x: number, y: number, q: number) => `M${Array.from({length: 6}, (_, i) => `${(x + q * Math.sin((i * TAU) / 6)).toFixed(1)} ${(y - q * Math.cos((i * TAU) / 6)).toFixed(1)}`).join('L')}Z`;
const C0 = Array.from({length: 19}, (_, j) => Array.from({length: 29}, (_, i) => ({x: i * HX + (j % 2 ? HX / 2 : 0) - 20, y: j * HY - 20, i, j}))).flat();
const key = new Set(CELLS.map(([i, j]) => `${i + 3},${j + 6}`));
const ON = C0.filter((c) => key.has(`${c.i},${c.j}`) || false), set = new Set(ON);
const BEE = [[240, 250, 0.1, 30], [1500, 190, 0.5, 200], [1010, 900, 0.8, 120], [420, 860, 0.3, 300], [1740, 760, 0.65, 250]];
/** Sel sarang lebah terisi madu membentuk 2028 sementara lebah merayap di atasnya. */
export const N0611HoneycombBees: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#5a2d08'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="h" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff2a8" /><stop offset="0.45" stopColor="#ffb61e" /><stop offset="1" stopColor="#d97a06" /></radialGradient><radialGradient id="e" cx="0.5" cy="0.6" r="0.7"><stop offset="0" stopColor="#3b1a04" /><stop offset="1" stopColor="#7d430f" /></radialGradient><radialGradient id="v"><stop offset="0.5" stopColor="#2a0f00" stopOpacity="0" /><stop offset="1" stopColor="#2a0f00" stopOpacity="0.3" /></radialGradient></defs>
<rect width={W} height={H} fill="#e39a2d" />
{C0.map((c, i) => <path key={i} d={hex(c.x, c.y, R - 5)} fill="url(#e)" stroke="#b36a17" strokeWidth={3} />)}
{ON.map((c, i) => { const f = 0.72 + 0.28 * wave(t, 2, -(c.i + c.j * 0.6) * 0.035); return <g key={i}><path d={hex(c.x, c.y, R - 4)} fill="#ff9d0a" /><path d={hex(c.x, c.y, (R - 6) * (0.72 + 0.28 * f))} fill="url(#h)" /><ellipse cx={c.x - 9} cy={c.y - 14} rx={11 * f} ry={6} fill="#fff" opacity={0.35 + 0.55 * f} transform={`rotate(-28 ${c.x - 9} ${c.y - 14})`} /></g>; })}
<rect width={W} height={H} fill="url(#v)" />
{BEE.map(([x, y, p, a], i) => { const q = TAU * (t + p), dx = Math.cos(q) * 90, dy = Math.sin(q) * 60, an = (Math.atan2(Math.cos(q) * 60, -Math.sin(q) * 90) * 180) / Math.PI; return <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${an}) scale(1.25)`}><ellipse cx={4} cy={12} rx={60} ry={30} fill="#2a0f00" opacity={0.35} />{[-1, 1].map((s) => [-20, 2, 24].map((l, n) => <path key={s + '' + n} d={`M${l} ${s * 20}l${8 + wave(t, 24, n * 0.33 + (s > 0 ? 0.5 : 0)) * 10} ${s * 24}`} stroke="#22120a" strokeWidth={6} strokeLinecap="round" />))}<ellipse cx={-22} rx={44} ry={26} fill="#ffc42e" /><path d="M-38 -24Q-32 0 -38 24M-20 -26Q-13 0 -20 26M-54 -18Q-50 0 -54 18" stroke="#2b170c" strokeWidth={10} fill="none" /><circle cx={26} r={23} fill="#8a5418" /><circle cx={54} r={16} fill="#2b170c" /><path d="M64 -8q14 -10 24 -6M64 8q14 10 24 6" stroke="#2b170c" strokeWidth={4} fill="none" />{[-1, 1].map((s) => <ellipse key={s} cx={-8} cy={s * 26} rx={40} ry={15} fill="#eaf6ff" opacity={0.72} transform={`rotate(${s * (148 + wave(t, 40, p) * 10) + 180} 20 ${s * 12})`} />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
