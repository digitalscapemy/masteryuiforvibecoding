import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const CW = 30, CHH = 30, COLS = 52, RW = 30;
const key = new Map(CELLS.map(([i, j, n]) => [`${(i as number) * 2},${(j as number) * 2}`, n]));
const on = (c: number, r: number) => { const i = Math.floor((c - 3) / 2) * 2, j = Math.floor(r / 2) * 2; return key.has(`${i},${j}`) ? key.get(`${i},${j}`) : -1; };
const ST = (x: number, y: number) => `M${x} ${y}l${CW / 2} ${CHH * 0.48}l${CW / 2} ${-CHH * 0.48}v${CHH * 0.62}l${-CW / 2} ${CHH * 0.48}l${-CW / 2} ${-CHH * 0.48}Z`;
const LAY = Array.from({length: RW}, (_, r) => { const g: Record<string, string> = {a: '', b: '', c: '', d: ''}; for (let c = 0; c < COLS; c++) { const x = 180 + c * CW, y = 120 + r * CHH, q = on(c, r - 7); const k = q >= 0 && r >= 7 && r < 21 ? (q % 2 ? 'c' : 'b') : r % 12 === 2 || r % 12 === 3 && (c % 2) ? (r === 2 || r === 3 || r > 23 ? 'd' : 'a') : (r === 25 || r === 4) && c % 4 < 2 ? 'b' : 'a'; g[k] += ST(x, y); } return g; });
/** Jarum mengait menganyam baris demi baris kain bercorak 2028. */
export const N0666KnittingRows: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), h = ss(0.0, 0.42, T), un = ss(0.72, 0.99, T), rows = Math.max(3, Math.round((h * (1 - un)) * (RW - 3)) + 3), fr = (T < 0.42 || T > 0.72) ? 1 : 0.25, k = wave(t, 20) * fr, yB = 120 + rows * CHH + 10;
  return (
    <AbsoluteFill style={{background: '#7a2433'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#e9d3b8" /><stop offset="1" stopColor="#b98f6c" /></radialGradient><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d79c" /><stop offset="0.5" stopColor="#c98f4a" /><stop offset="1" stopColor="#8a5526" /></linearGradient><radialGradient id="y" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#d8445a" /><stop offset="1" stopColor="#7a1a2c" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${i * 130}Q900 ${i * 130 - 30} 1920 ${i * 130 + 10}`} stroke="#a67c58" strokeWidth={5} fill="none" opacity={0.35} />)}
<rect x={176} y={126} width={COLS * CW + 20} height={rows * CHH + 12} rx={8} fill="#4a2414" opacity={0.3} transform="translate(12 16)" /><rect x={180} y={120} width={COLS * CW} height={rows * CHH + 14} fill="#7d1c2e" />
{LAY.slice(0, rows).map((g, r) => <g key={r}><path d={g.a} fill="#b52c42" /><path d={g.b} fill="#fff2d8" /><path d={g.c} fill="#ffc857" /><path d={g.d} fill="#fff2d8" /></g>)}
{Array.from({length: COLS}, (_, c) => <ellipse key={c} cx={197 + c * CW} cy={yB + 6} rx={12} ry={20} fill="none" stroke="#b52c42" strokeWidth={10} />)}
<g transform={`translate(0 ${k * 5}) rotate(${-1.5 + k * 1.4} 200 ${yB})`}><rect x={90} y={yB - 12} width={1740} height={26} rx={13} fill="url(#n)" /><circle cx={84} cy={yB + 1} r={34} fill="#d98f3c" /><circle cx={74} cy={yB - 9} r={10} fill="#fff" opacity={0.6} /></g>
<g transform={`translate(${k * 24} ${-k * 8}) rotate(${26 + k * 5} 1690 ${yB + 10})`}><path d={`M1560 ${yB}L1600 ${yB - 13}H2300V${yB + 13}H1600Z`} fill="url(#n)" /></g><path d={`M${1700 + k * 20} ${yB + 20}C1760 ${yB + 120} 1880 ${Math.min(900, yB + 260)} 1800 ${900}`} stroke="#b52c42" strokeWidth={12} fill="none" strokeLinecap="round" />
<g transform={`translate(1790 940) rotate(${(h - un) * 500})`}><circle r={120} fill="url(#y)" />{[0, 40, 80, 120].map((q) => <path key={q} d="M-104 -50Q0 -104 104 -50M-116 -16Q0 -70 116 -16M-114 20Q0 -34 114 20M-100 58Q0 6 100 58" stroke="#e8687c" strokeWidth={6} fill="none" opacity={0.45} transform={`rotate(${q})`} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
