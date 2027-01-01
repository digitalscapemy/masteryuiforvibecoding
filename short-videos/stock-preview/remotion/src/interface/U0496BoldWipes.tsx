// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** peralihan bentuk geometri | bulatan, bilah dan segi tiga menyapu skrin | satah | depan | bauhaus | merah, biru, kuning, krim | penuh */
export const U0496BoldWipes: React.FC = () => {
  const t = (useT() + 0.1) % 1;
  const C = ['#f3ead7', '#d8342a', '#1f4fa3', '#f2b81e'], q = t * 4, n = Math.floor(q + 1e-6) % 4, f = q - Math.floor(q + 1e-6), e = (a, b) => { const k = cl((f - a) / (b - a)); return k < 0.5 ? 4 * k ** 3 : 1 - Math.pow(-2 * k + 2, 3) / 2; }, bg = C[n], nx = C[(n + 1) % 4], Kk = '#1a1a1d';
  const dec = (k, u) => k === 0 ? <><circle cx={1400} cy={540} r={260 * u} fill="#d8342a" /><rect x={300} y={540 - 30 * u} width={620 * u} height={60 * u} fill={Kk} /><path d={`M300 ${400}h${300 * u}v${-20}h${-300 * u}Z`} fill="#1f4fa3" /></> : k === 1 ? <>{A(5, (i) => <rect key={i} x={260 + i * 130} y={800 - 500 * u * (0.4 + i * 0.15)} width={80} height={500 * u * (0.4 + i * 0.15)} fill={i % 2 ? Kk : '#f3ead7'} />)}<path d={`M1400 ${540 - 260 * u}A${260 * u} ${260 * u} 0 0 1 1400 ${540 + 260 * u}Z`} fill="#f2b81e" /></> : k === 2 ? <><path d={`M480 ${800}L${480 + 250 * u} ${800 - 480 * u}L${480 + 500 * u} 800Z`} fill="#f2b81e" />{A(4, (i) => <circle key={i} cx={1380} cy={540} r={Math.max(0, (270 - i * 66) * u)} fill={i % 2 ? '#1f4fa3' : '#f3ead7'} />)}</> : <>{A(9, (i) => <rect key={i} x={360 + (i % 3) * 170} y={290 + Math.floor(i / 3) * 170} width={130 * u} height={130 * u} fill={['#1f4fa3', Kk, '#d8342a'][(i + Math.floor(i / 3)) % 3]} />)}<path d={`M1130 810V${810 - 540 * u}A540 540 0 0 1 ${1130 + 540 * u} 810Z`} fill="#f3ead7" /></>;
  const wp = n === 0 ? <circle cx={1400} cy={540} r={1600 * e(0.62, 1)} fill={nx} /> : n === 1 ? <>{A(8, (i) => <rect key={i} x={i * 240} y={i % 2 ? 1080 - 1080 * e(0.6 + i * 0.02, 0.84 + i * 0.022) : 0} width={241} height={1080 * e(0.6 + i * 0.02, 0.84 + i * 0.022)} fill={nx} />)}</> : n === 2 ? <path d={`M-20 1100L${-20 + 3900 * e(0.62, 1)} 1100L-20 ${1100 - 2400 * e(0.62, 1)}Z`} fill={nx} /> : <>{A(32, (i) => { const x = i % 8, y = Math.floor(i / 8), s = e(0.58 + (x + y) * 0.022, 0.78 + (x + y) * 0.022); return <path key={i} d={`M${x * 240 + 120} ${y * 270 + 135 - 290 * s}L${x * 240 + 120 + 290 * s} ${y * 270 + 135}L${x * 240 + 120} ${y * 270 + 135 + 290 * s}L${x * 240 + 120 - 290 * s} ${y * 270 + 135}Z`} fill={nx} />; })}</>;
  return (
    <AbsoluteFill style={{background: '#f3ead7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill={bg} /><g>{dec(n, e(0.04, 0.4))}</g>{wp}
      </svg>
    </AbsoluteFill>
  );
};
