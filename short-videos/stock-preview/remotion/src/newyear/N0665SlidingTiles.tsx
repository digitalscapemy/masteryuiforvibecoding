import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const C = [['#f26a5b', '#c9473a'], ['#ffd166', '#d9a33a'], ['#4fb0c6', '#2f8aa0'], ['#f7f1e3', '#d3c8b0']];
const FIN = [[0, 1, 2, 3], [4, 5, 6, 7]];
const MV: [number, number][] = [[1, 3], [1, 2], [0, 2], [0, 1], [1, 1], [1, 0], [0, 0], [0, 1], [0, 2], [0, 3], [1, 3]];
const ST = (() => { let g: number[][] = [[0, 1, 2, 3], [4, 5, 6, -1]]; const s = [g]; let e = [1, 3]; for (const m of MV.slice(1)) { g = g.map((r) => r.slice()); g[e[0]][e[1]] = g[m[0]][m[1]]; g[m[0]][m[1]] = -1; e = m; s.push(g); } const back = s.slice(0, -1).reverse(); return s.concat(back); })();
const pos = (g: number[][], k: number) => { for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) if (g[j][i] === k) return [i, j]; return [3, 1]; };
/** Teka-teki jubin gelongsor: jubin bergerak sehingga membentuk 2028. */
export const N0665SlidingTiles: React.FC = () => {
  const t = useT();
  const n = ST.length - 1, T = md(t), q = cl((T - 0.16) / 0.84) * n, a = Math.min(n - 1, Math.floor(q)), v = ss(0.12, 0.88, q - a);
  return (
    <AbsoluteFill style={{background: '#1f6a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a947f" /><stop offset="1" stopColor="#124a40" /></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a52" /><stop offset="1" stopColor="#8a5228" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#w)" />{Array.from({length: 11}, (_, i) => Array.from({length: 7}, (_, j) => <circle key={i + '-' + j} cx={i * 190 + (j % 2) * 95} cy={j * 180} r={26 + 8 * wave(t, 1, i * 0.1 + j * 0.13)} fill="none" stroke="#fff" strokeWidth={4} opacity={0.08} />))}
<rect x={310} y={150} width={1320} height={800} rx={50} fill="#06241e" opacity={0.45} /><rect x={290} y={120} width={1340} height={800} rx={50} fill="url(#f)" /><path d="M330 150H1590" stroke="#eab983" strokeWidth={8} strokeLinecap="round" opacity={0.7} /><rect x={340} y={170} width={1240} height={700} rx={24} fill="#3a2212" /><rect x={340} y={170} width={1240} height={26} fill="#22130a" opacity={0.7} />
{[0, 1, 2, 3, 4, 5, 6].map((k) => { const A = pos(ST[a], k), B = pos(ST[a + 1], k), x = A[0] + (B[0] - A[0]) * v, y = A[1] + (B[1] - A[1]) * v, c = C[k < 4 ? k : (k + 1) % 4]; return <g key={k} transform={`translate(${352 + x * 305} ${182 + y * 342})`}><rect x={6} y={10} width={296} height={332} rx={30} fill="#1a0e06" opacity={0.6} /><rect width={296} height={332} rx={30} fill={c[1]} /><rect width={296} height={318} rx={30} fill={c[0]} /><rect x={12} y={10} width={272} height={292} rx={22} fill="none" stroke="#fff" strokeWidth={5} opacity={0.4} />
  {k < 4 ? <g transform="translate(72 50) scale(1.52 1.34)"><path d={BF[YR[k]]} fillRule="evenodd" fill={k % 2 ? '#3a2212' : k === 2 ? '#fff' : '#fff'} transform="translate(0 0)" /></g> : <g transform="translate(148 158)">{k === 4 ? <path d="M0 -84L24 -26L86 -22L38 18L54 78L0 46L-54 78L-38 18L-86 -22L-24 -26Z" fill="#3a2212" opacity={0.85} /> : k === 5 ? <g stroke="#fff" strokeWidth={17} strokeLinecap="round">{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${-32 - (i % 2) * 8}V${-84}`} transform={`rotate(${i * 30})`} />)}</g> : <path d="M0 80C-110 0 -84 -84 -34 -80C-10 -78 0 -56 0 -46C0 -56 10 -78 34 -80C84 -84 110 0 0 80Z" fill="#e8604c" />}</g>}</g>; })}
{T < 0.16 && Array.from({length: 14}, (_, i) => { const u = T / 0.16, q2 = (i / 14) * TAU; return <path key={i} transform={`translate(${960 + Math.cos(q2) * (680 + u * 120)} ${345 + Math.sin(q2) * (260 + u * 80)}) scale(${Math.sin(Math.PI * u)})`} d="M0 -30Q3 -3 30 0Q3 3 0 30Q-3 3 -30 0Q-3 -3 0 -30Z" fill="#ffe9a8" />; })}
      </svg>
    </AbsoluteFill>
  );
};
