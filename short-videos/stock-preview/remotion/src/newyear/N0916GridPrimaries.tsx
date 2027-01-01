import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** 2028 dalam grid garis hitam warna utama: petak bertukar warna. */
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const B: Record<string, number[][]> = {2: [[0, 0, 3, 1], [2, 1, 1, 2], [0, 3, 3, 1], [0, 4, 1, 2], [0, 6, 3, 1]], 0: [[0, 0, 3, 1], [0, 1, 1, 5], [2, 1, 1, 5], [0, 6, 3, 1]], 8: [[0, 0, 3, 1], [0, 1, 1, 2], [2, 1, 1, 2], [0, 3, 3, 1], [0, 4, 1, 2], [2, 4, 1, 2], [0, 6, 3, 1]]};
const S = 104, X0 = 960 - S * 7.5, Y0 = 176, C = ['#d8261c', '#1c3fa0', '#f5c518', '#15151a'];
const K = ['2', '0', '2', '8'].flatMap((d, j) => B[d].map((b, i) => ({x: X0 + (j * 4 + b[0]) * S, y: Y0 + b[1] * S, w: b[2] * S, h: b[3] * S, i: i + j * 5, j})));
const V = [0, 1, 2, 3].flatMap((j) => [0, 1, 2, 3].map((q) => X0 + (j * 4 + q) * S)), HH = rep(8, (i) => Y0 + i * S);
const BK = [[0, 0, 0, 1], [0, 5, 0, 6], [15, 7, 17, 9], [15, 2, 17, 3], [6, 7, 9, 9], [3, 0, 4, 2], [7, 4, 8, 6], [11, 1, 12, 3], [11, 5, 12, 7], [3, 4, 4, 5]];

export const N0916GridPrimaries: React.FC = () => {
  const t = useT();
const cy = (i: number) => { const u = t * 4 + i * 0.37, n = Math.floor(u), k = ss(0.8, 1, u - n); return mix(C[md(n + i, 4)], C[md(n + 1 + i, 4)], k); };
  return (
    <AbsoluteFill style={{background: '#f7f4ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#f7f4ec" />{BK.map((b, i) => { const x = b[0] === 0 ? 0 : X0 + b[0] * S, x2 = b[2] === 0 ? X0 : b[2] === 17 ? W : X0 + b[2] * S, y = b[1] === 0 ? 0 : Y0 + b[1] * S, y2 = b[3] === 9 ? H : Y0 + b[3] * S; return <rect key={i} x={x} y={y} width={x2 - x} height={y2 - y} fill={C[i % 3]} opacity={0.14 + 0.12 * wave(t, 1, i * 0.19)} />; })}
<g stroke="#15151a" strokeWidth={5} opacity={0.9}>{V.filter((_, i) => i % 4 === 0 || i % 4 === 3).map((x) => <path key={x} d={`M${x} 0V${H}`} />)}{[0, 3, 4, 7].map((i) => <path key={i} d={`M0 ${HH[i]}H${W}`} />)}</g>
{K.map((k) => <rect key={`${k.x}-${k.y}`} x={k.x} y={k.y} width={k.w} height={k.h} fill={cy(k.i)} stroke="#15151a" strokeWidth={13} />)}
{[[-1, 2, 0.35], [12, 0, 0.5], [3, 7, 0.1]].map(([, , p], i) => { const m = md(t + p); return i % 2 ? <rect key={i} x={X0 + 11.5 * S - 15} y={m * 1140 - 30} width={30} height={30} fill="#d8261c" /> : <rect key={i} x={m * 1980 - 30} y={(i ? HH[7] : HH[0]) - 15} width={30} height={30} fill={i ? '#1c3fa0' : '#f5c518'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
