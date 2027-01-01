import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];

/** Bar muat naik mengisi di bawah digit 2028 berongga yang turut terisi, vektor rata. */
export const N0788LoadingYear: React.FC = () => {
  const t = useT();
  const T = md(t + 0.8), p = T < 0.66 ? [0, 0.18, 0.24, 0.52, 0.6, 0.86, 1].reduce((v, q, i, A) => (i && T / 0.66 >= (i - 1) / 6 ? A[i - 1] + (q - A[i - 1]) * ss(0, 1, T * 6 / 0.66 - (i - 1)) : v), 0) : 1, out = ss(0.9, 0.99, T), pop = T > 0.66 && T < 0.9 ? Math.sin(Math.PI * cl((T - 0.66) / 0.09)) : 0, full = T > 0.66 ? 1 : 0;
  const FY = 690 - p * (690 - 220) * 1.02 + out * 480;
  const wv = (o: number, A: number) => `M-50 1100V${FY + o}${Array.from({length: 11}, (_, i) => `q50 ${-A * 2} 100 0t100 0`).join('')}V1100Z`;
  return (
    <AbsoluteFill style={{background: '#f4f8ff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><clipPath id="c"><path d={YR.map((d, n) => BF[d].replace(/([MLHVQZ])([^MLHVQZ]*)/g, (_, k, v) => { const a = v.trim().split(/[ ,]+/).filter(Boolean).map(Number), X = (q: number) => 200 + n * 395 + q * 3.3, Y = (q: number) => 220 + q * 2.9; return k + (k === 'H' ? a.map(X) : k === 'V' ? a.map(Y) : a.map((q: number, i: number) => (i % 2 ? Y(q) : X(q)))).join(' '); })).join('')} clipRule="evenodd" /></clipPath><clipPath id="b"><rect x={270} y={806} width={1380} height={72} rx={36} /></clipPath></defs>
<rect width={W} height={H} fill="#f4f8ff" />{Array.from({length: 33}, (_, i) => Array.from({length: 19}, (_, j) => <circle key={i + '-' + j} cx={i * 60} cy={j * 60} r={3.5} fill="#cfdef6" />))}{[[180, 150, '#ffd25a'], [1740, 180, '#ff9db0'], [1660, 960, '#9fe3c6'], [220, 960, '#b9a8ff']].map(([x, y, c]: any, i) => <circle key={i} cx={x + wave(t, 1, i * 0.25) * 30} cy={y + wave(t, 1, i * 0.25 + 0.25) * 30} r={54 + i * 6} fill={c} opacity={0.55} />)}
<g transform={`translate(960 450) scale(${1 + pop * 0.035}) translate(-960 -450)`}>{YR.map((d, n) => <path key={n} d={BF[d]} transform={`translate(${200 + n * 395} 220) scale(3.3 2.9)`} fill="#fff" fillRule="evenodd" />)}<g clipPath="url(#c)"><g transform={`translate(${-md(t * 3) * 200 + 0} 0)`}><path d={wv(-16, 9)} fill="#9cc4ff" /></g><g transform={`translate(${-200 + md(t * 4) * 200} 0)`}><path d={wv(0, 8)} fill="#2f7bff" /></g>{Array.from({length: 18}, (_, i) => { const u = md(t * 3 + i * 0.217); return <circle key={i} cx={250 + ((i * 313) % 1450)} cy={690 - u * 430} r={6 + (i % 3) * 4} fill="#bcd8ff" opacity={690 - u * 430 > FY + 24 ? 0.8 : 0} />; })}</g>{YR.map((d, n) => <path key={n} d={BF[d]} transform={`translate(${200 + n * 395} 220) scale(3.3 2.9)`} fill="none" stroke="#17336b" strokeWidth={3.4} strokeLinejoin="round" />)}</g>
<rect x={258} y={794} width={1404} height={96} rx={48} fill="#fff" stroke="#17336b" strokeWidth={10} /><g clipPath="url(#b)"><rect x={270 + out * 1400} y={806} width={1380 * p} height={72} fill="#2f7bff" /><g transform={`translate(${md(t * 10) * 60} 0)`}>{Array.from({length: 26}, (_, i) => <path key={i} d={`M${210 + i * 60} 878l40 -72h26l-40 72Z`} fill="#5f9bff" opacity={210 + i * 60 + md(t * 10) * 60 + 66 < 270 + 1380 * p && 210 + i * 60 + md(t * 10) * 60 > 270 + out * 1400 ? 1 : 0} />)}</g></g>
<g transform={`translate(${cl(270 + 1380 * p, 320, 1640)} 842)`} opacity={1 - out}><circle r={52 + 8 * wave(t, 5) + pop * 20} fill={full ? '#35c98a' : '#ffb52c'} /><circle r={38} fill="#fff" />{full ? <path d="M-17 1L-5 14L18 -12" stroke="#35c98a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M0 -22A22 22 0 1 1 -22 0" stroke="#ffb52c" strokeWidth={10} fill="none" strokeLinecap="round" transform={`rotate(${t * 360 * 10})`} />}</g>
      </svg>
    </AbsoluteFill>
  );
};
