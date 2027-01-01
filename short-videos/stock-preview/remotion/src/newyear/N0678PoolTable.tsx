import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const B = [['#f2b632', 0], ['#d8323c', 0], ['#2f6fd0', 1], ['#5a2f9c', 1], ['#1f9c5c', 1], ['#e8702a', 0], ['#16181c', 0]] as [string, number][];
const P0 = [[560, 540], [820, 540], [1080, 540], [1340, 540]];
/** Bola biliard bertanda 2028 bergolek di meja hijau, dilihat dari atas. */
export const N0678PoolTable: React.FC = () => {
  const t = useT();
  const T = md(t), W1 = (x: number, y: number, a: number, b: number, k: number, p: number) => [x + Math.sin(TAU * (k * T + p)) * a, y + Math.sin(TAU * (k * T * 2 + p * 2)) * b];
  const sp = 0.5 - 0.5 * Math.cos(TAU * T), BL = [...P0.map(([x, y], n) => ({x: x + sp * [-170, -60, 60, 170][n], y: y + sp * [-150, 170, -180, 140][n], c: B[n], d: YR[n], r: sp * 360 * [-1, 1, -1, 1][n], k: n})), ...[[700, 250, 0.1], [1160, 850, 0.4], [1620, 260, 0.75]].map(([x, y, p], n) => { const q = W1(x, y, 50, 40, 1, p); return {x: q[0], y: q[1], c: B[4 + n], d: -1, r: T * 360, k: n + 4}; })];
  return (
    <AbsoluteFill style={{background: '#4a2414'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#2aa46c" /><stop offset="1" stopColor="#0f6040" /></radialGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a65a2c" /><stop offset="1" stopColor="#5c2c14" /></linearGradient><radialGradient id="s" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.12" /><stop offset="0.7" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.5" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#w)" /><rect x={60} y={60} width={1800} height={960} rx={40} fill="#0c4a30" /><rect x={96} y={96} width={1728} height={888} rx={18} fill="url(#g)" />{Array.from({length: 180}, (_, i) => <path key={i} d={`M${110 + (i * 197) % 1690} ${110 + (i * 89) % 860}h${7 + (i % 4) * 3}`} stroke="#0f6040" strokeWidth={2} opacity={0.5} />)}
<path d="M520 96V984" stroke="#fff" strokeWidth={3} opacity={0.25} /><circle cx={1340} cy={540} r={6} fill="#fff" opacity={0.4} />{[[86, 86], [960, 70], [1834, 86], [86, 994], [960, 1010], [1834, 994]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={58} fill="#c9a24a" /><circle cx={x} cy={y} r={48} fill="#0a0a0c" /></g>)}{Array.from({length: 14}, (_, i) => { const x = 230 + (i % 7) * 243; return x === 959 ? null : <path key={i} d={`M${x} ${i < 7 ? 20 : 1040}l11 11l-11 11l-11 -11z`} fill="#f4e3bd" />; })}
{BL.map((b) => <ellipse key={b.k} cx={b.x + 22} cy={b.y + 30} rx={108} ry={100} fill="#06301f" opacity={0.5} />)}
{BL.map((b) => <g key={b.k} transform={`translate(${b.x} ${b.y})`}><clipPath id={'c' + b.k}><circle r={104} /></clipPath><circle r={104} fill={b.c[1] ? '#fbf6ea' : b.c[0]} /><g clipPath={`url(#c${b.k})`}>{b.c[1] ? <rect x={-110} y={-62} width={220} height={124} fill={b.c[0]} transform={`rotate(${b.d < 0 ? b.r : b.r * 1})`} /> : null}{b.d < 0 && <circle cx={Math.cos((b.r * Math.PI) / 180) * 40} cy={Math.sin((b.r * Math.PI) / 180) * 30} r={34} fill="#fbf6ea" />}</g>{b.d >= 0 && <g transform={`rotate(${b.r})`}><circle r={60} fill="#fbf6ea" /><g transform="translate(-29 -44) scale(0.58 0.55)"><path d={BF[b.d]} fillRule="evenodd" fill="#16181c" /></g></g>}<circle r={104} fill="url(#s)" /></g>)}
<g transform={`translate(${250 - sp * 60} ${880}) rotate(-24)`}><path d="M-900 -15L60 -9V9L-900 15Z" fill="#06301f" opacity={0.4} transform="translate(16 26)" /><path d="M-900 -15L60 -9V9L-900 15Z" fill="#e6bd7c" /><path d="M-900 -15L-420 -12V12L-900 15Z" fill="#2a1420" /><rect x={40} y={-9} width={24} height={18} fill="#fbf6ea" /><rect x={62} y={-9} width={12} height={18} rx={5} fill="#3f7fd0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
