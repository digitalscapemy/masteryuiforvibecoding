import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const r = mulberry32(705), NT = CELLS.map(([i, j, n]) => ({x: 168 + (i as number) * 70, y: 190 + (j as number) * 92, n: n as number, a: (r() - 0.5) * 9, p: r(), k: r()}));
const C = [['#ffe14f', '#e8c22c'], ['#ff8fb8', '#e06a98'], ['#7fdcf0', '#4fb8d0'], ['#b6ec7a', '#8dcb4c']];
const EX = [[90, 110], [1830, 190], [1780, 900], [110, 930], [620, 950], [1240, 960]];
const Nt = ({x, y, a, c, l, s = 1, m}: any) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={`M-38 -42H38V${40 - l * 16}L-38 46Z`} fill="#4a5a60" opacity={0.16 + l * 0.1} transform={`translate(${5 + l * 6} ${8 + l * 10})`} /><path d={`M-38 -42H38V${28 - l * 30}Q${30 - l * 12} ${42 - l * 14} ${20 - l * 16} ${44 - l * 4}H-38Z`} fill={c[0]} /><path d={`M38 ${28 - l * 30}Q${30 - l * 12} ${42 - l * 14} ${20 - l * 16} ${44 - l * 4}Q${26 - l * 12} ${22 - l * 20} 38 ${28 - l * 30}Z`} fill={c[1]} /><path d="M-38 -42H38V-28H-38Z" fill={c[1]} opacity={0.4} />{m && <path d="M-24 -10H22M-24 6H14M-24 22H4" stroke={c[1]} strokeWidth={6} strokeLinecap="round" />}</g>;
/** Nota lekat berwarna berkibar di dinding pejabat membentuk 2028. */
export const N0705StickyWall: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#dfe5e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2f5f5" /><stop offset="1" stopColor="#c6d0d2" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M0 0L900 1080H1300L400 0ZM620 0L1520 1080H1680L780 0Z" fill="#fff" opacity={0.3 + 0.1 * wave(t, 1)} /><path d="M640 0V1080M1280 0V1080" stroke="#b9c4c6" strokeWidth={5} />
{EX.map(([x, y], i) => <Nt key={i} x={x} y={y} a={((i * 37) % 24) - 12} c={C[i % 4]} l={0.3 + 0.3 * wave(t, 2, i * 0.2)} s={1.1} m />)}
{NT.map((q, i) => { const g = pulse(t * 2, q.x / 2100, 0.07); return <Nt key={i} x={q.x} y={q.y} a={q.a + g * 7 * Math.sin(TAU * t * 12 + q.p * 6)} c={C[q.n]} l={cl(0.2 + 0.16 * wave(t, 2, q.p) + g * 0.8)} s={0.98 + g * 0.04} m={q.k > 0.55} />; })}
{(() => { const u = md(t * 1 + 0.2); return <g opacity={cl(u * 8) * cl((1 - u) * 8)} transform={`translate(${300 + u * 1400} ${880 + Math.sin(u * 14) * 60 - u * 120}) rotate(${Math.sin(u * 18) * 50})`}><Nt x={0} y={0} a={0} c={C[0]} l={0.6} /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
