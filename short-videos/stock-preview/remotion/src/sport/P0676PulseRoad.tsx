import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, pl, seq, Sv} from './P0601StartCorral';

const R = '#e23b3b', N = 2, LP = 1920;
/** bentuk ECG berkala 960 */
const ecg = (x: number) => { const u = fr(x / 960); const g = (c: number, w: number, a: number) => a * Math.exp(-(((u - c) / w) ** 2)); return g(0.2, 0.04, 44) + g(0.33, 0.026, -44) + g(0.41, 0.04, 300) + g(0.5, 0.028, -80) + g(0.68, 0.06, 92) + 8 * Math.sin(TAU * u); };
/** Garis nadi bertukar menjadi jalan berbukit hingga kaki langit. */
export const P0676PulseRoad: React.FC = () => {
  const t = useT(), off = t * LP * N / 2, base = 640, y = (x: number, d: number) => base + d * 46 - ecg(x + off) * (1 - d * 0.13) + 0, xs = seq(161, (i) => i * 12);
  const edge = (d: number, w: number) => xs.map((x) => [x, y(x, d) + w]);
  return (
    <Sv bg="#fbf1e4">
      <defs><G id="b" s={[[0, '#fdf6ec'], [1, '#f6dfc8']]} /><G id="f" s={[[0, R, 0.3], [1, R, 0]]} /><G id="ed" a={[0, 0, 1, 0]} s={[[0, '#fbf1e4', 1], [0.1, '#fbf1e4', 0], [0.9, '#fbf1e4', 0], [1, '#fbf1e4', 1]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(28, (i) => <path key={i} d={`M${i * 74 - fr(off / 74) * 74} 0V${H}`} stroke="#eccfb4" strokeWidth={i % 5 ? 1 : 1} opacity={0.5} />)}{seq(15, (i) => <path key={i} d={`M0 ${i * 74}H${W}`} stroke="#eccfb4" strokeWidth={1} opacity={0.5} />)}
      <circle cx={1440} cy={300} r={96 + 10 * Math.max(0, wave(t, 2, -0.15)) ** 6 * 1.6} fill={R} opacity={0.92} />{seq(2, (i) => { const u = fr(t * 2 - i * 0.5 + 0.6); return <circle key={i} cx={1440} cy={300} r={96 + 130 * u} fill="none" stroke={R} strokeWidth={5 * (1 - u)} opacity={1 - u} />; })}
      <path d={pl([...edge(5, 0), [1920, H], [0, H]])} fill="url(#f)" />
      {/* papan anak panah di puncak */}
      {seq(4, (i) => { const wx = (Math.floor(off / 960) + i - 1) * 960 + 860, x = wx - off; const b = y(x, 0) ; return <g key={i}><path d={`M${x} ${b + 10}v-128`} stroke="#3a2b33" strokeWidth={9} /><path d={`M${x - 46} ${b - 150}h72l30 27l-30 27h-72Z`} fill="#fff" stroke="#3a2b33" strokeWidth={7} strokeLinejoin="round" /></g>; })}
      {/* permukaan jalan: riben antara dua tepi */}
      <path d={pl([...edge(0, 0), ...edge(5, 0).reverse()])} fill="#3a2b33" /><path d={pl([...edge(5, 0), ...edge(5, 34).reverse()])} fill="#1d141a" />
      <path d={pl(edge(0, 0), false)} stroke={R} strokeWidth={15} fill="none" strokeLinejoin="round" /><path d={pl(edge(5, 0), false)} stroke={R} strokeWidth={17} fill="none" strokeLinejoin="round" />
      {seq(23, (i) => { const s = 96, x0 = i * s - fr(off / s) * s - 40, q = seq(6, (k) => [x0 + k * 9, y(x0 + k * 9, 2.5)]), q2 = seq(6, (k) => [x0 + (5 - k) * 9 + 3, y(x0 + (5 - k) * 9 + 3, 2.5) + 11]); return <path key={i} d={pl([...q, ...q2])} fill="#fbf1e4" />; })}
      {/* titik cahaya berlari di garis tengah */}
      {(() => { const x = 620, p = [x, y(x, 2.5)]; return <g>{seq(16, (i) => { const X = x - i * 13; return <circle key={i} cx={X} cy={y(X, 2.5)} r={lerp(20, 3, i / 16)} fill="#ffd27a" opacity={0.5 * (1 - i / 16)} />; })}<circle cx={p[0]} cy={p[1]} r={30} fill={R} opacity={0.3} /><circle cx={p[0]} cy={p[1]} r={17} fill="#fff" stroke={R} strokeWidth={7} /></g>; })()}
      <rect width={W} height={H} fill="url(#ed)" />
    </Sv>
  );
};
