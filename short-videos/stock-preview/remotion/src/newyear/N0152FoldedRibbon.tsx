import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {Svg, word} from './kit0104';
/** Jalur kertas merah dilipat di setiap penjuru membentuk 2028; lipatan terbuka bergilir. */
const SEG: Record<string, [number, number][]> = {'2': [[0, 0], [86, 0], [86, 68], [6, 68], [6, 138], [98, 138]], '0': [[6, 0], [88, 0], [88, 138], [6, 138], [6, -4]], '8': [[88, 69], [6, 69], [6, 0], [88, 0], [88, 138], [6, 138], [6, 62]]};
const G = word({y: 312, h: 400, gap: 62}), WD = 66, C = [['#e8413c', '#b3211f', '#ff7a6b'], ['#2b59c3', '#17367f', '#6f95ee'], ['#e8413c', '#b3211f', '#ff7a6b'], ['#119a8e', '#07645c', '#58d0c2']];
export const N0152FoldedRibbon: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ffc93c'}}>
      <Svg>
        {Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 200 - 620} 0H${i * 200 - 520}L${i * 200 + 20} 1080H${i * 200 - 80}Z`} fill="#ffd257" />)}
        {[1, 0].map((sh) => <g key={sh} transform={sh ? 'translate(18 26)' : ''} opacity={sh ? 0.26 : 1}>{G.map((g) => { const P = SEG[g.ch].map(([x, y]) => [g.x + x * g.s, g.y + y * g.s]), n = P.length - 1, [A, B, D] = C[g.i], h = WD / 2; return <g key={g.i}>{P.slice(0, -1).map((a, i) => { const b = P[i + 1], dx = Math.sign(Math.round(b[0] - a[0])), dy = Math.sign(Math.round(b[1] - a[1])), f = Math.max(0, wave(t, 1, -g.i * 0.16 - i * 0.07)) ** 3, lift = f * 13, x0 = a[0] - dx * (i ? h : 0), y0 = a[1] - dy * (i ? h : 0), x1 = b[0] + dx * (i < n - 1 ? h : 0), y1 = b[1] + dy * (i < n - 1 ? h : 0), px = -dy * h, py = dx * h, nx = i < n - 1 ? P[i + 2] : null, sg = nx ? Math.sign((nx[0] - b[0]) * px + (nx[1] - b[1]) * py) || 1 : 1, id = `f${sh}${g.i}${i}`; const poly4 = i < n - 1 ? `M${x0 + px} ${y0 + py - lift}L${x0 - px} ${y0 - py - lift}L${sg > 0 ? x1 - 0 * px - dx * WD - px : x1 - px} ${sg > 0 ? y1 - dy * WD - py : y1 - py}L${sg > 0 ? x1 + px : x1 - dx * WD + px} ${sg > 0 ? y1 + py : y1 - dy * WD + py}Z` : `M${x0 + px} ${y0 + py - lift}L${x0 - px} ${y0 - py - lift}L${x1 - px} ${y1 - py}L${x1} ${y1}L${x1 + px} ${y1 + py}Z`; const vert = dy !== 0; return <g key={i}><defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x0} y1={y0} x2={x1} y2={y1}><stop offset="0" stopColor={vert ? B : A} /><stop offset="0.22" stopColor={vert ? A : D} /><stop offset="0.8" stopColor={A} /><stop offset="1" stopColor={B} /></linearGradient></defs><path d={poly4} fill={sh ? '#8a5a00' : `url(#${id})`} />{!sh && <path d={`M${x0 - px * 0.72} ${y0 - py * 0.72 - lift}L${x1 - px * 0.72 - dx * 50} ${y1 - py * 0.72 - dy * 50}`} stroke="#fff" strokeWidth={4} strokeDasharray="14 10" opacity={0.55} />}
            {i < n - 1 && !sh && <path d={sg > 0 ? `M${x1 - dx * WD - px} ${y1 - dy * WD - py}L${x1 + px} ${y1 + py}L${x1 - dx * WD + px} ${y1 - dy * WD + py}Z` : `M${x1 - px} ${y1 - py}L${x1 - dx * WD + px} ${y1 - dy * WD + py}L${x1 - dx * WD - px} ${y1 - dy * WD - py}Z`} fill={D} opacity={0.55 + 0.45 * f} />}</g>; })}</g>; })}</g>)}
        {[[150, 150, 0], [1770, 160, 1], [170, 930, 1], [1750, 920, 0], [960, 140, 1], [960, 940, 0]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${14 * wave(t, 1, i * 0.17)})`}><path d="M0 -62L54 0L0 62L-54 0Z" fill={k ? '#2b59c3' : '#e8413c'} /><path d="M0 -62L54 0H0Z" fill={k ? '#6f95ee' : '#ff7a6b'} /><path d="M0 62L-54 0H0Z" fill={k ? '#17367f' : '#b3211f'} /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
