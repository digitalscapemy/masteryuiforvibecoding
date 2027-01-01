import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(695);
const PB = Array.from({length: 60}, (_, i) => [i * 34 + r() * 14, r(), 34 + r() * 30]);
const LF = Array.from({length: 9}, () => [r(), r() * 400 - 200, r() * 360, r()]);
const BT = [[0.02, -130, '#ff6b5e'], [0.14, 70, '#fff'], [0.27, -40, '#ffd166'], [0.4, 120, '#fff'], [0.52, -110, '#7bc86c'], [0.64, 30, '#fff'], [0.76, 130, '#ff9fb8'], [0.88, -70, '#fff']] as [number, number, string][];
const dk = (h: string) => ({'#ff6b5e': ['#d9483c', '#ff8f82'], '#fff': ['#cfdbe4', '#f4f8fb'], '#ffd166': ['#dba83a', '#ffe09a'], '#7bc86c': ['#56a348', '#a0dd94'], '#ff9fb8': ['#dd7893', '#ffc0d0']} as any)[h];
/** Armada bot kertas lipat hanyut di aliran air hujan dari atas. */
export const N0695PaperBoatStream: React.FC = () => {
  const t = useT();
  const cy = (x: number) => 560 + Math.sin((x / 1920) * TAU) * 90;
  return (
    <AbsoluteFill style={{background: '#3f8fa8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fc0cc" /><stop offset="0.5" stopColor="#3f97ae" /><stop offset="1" stopColor="#6fc0cc" /></linearGradient></defs>
<rect width={W} height={H} fill="#8a8f7a" />{Array.from({length: 11}, (_, j) => Array.from({length: 17}, (_, i) => <rect key={i + '-' + j} x={i * 122 - 60 + (j % 2) * 60} y={j * 104 - 20} width={114} height={96} rx={14} fill={['#9da38c', '#949a84', '#a7ad96'][(i * 3 + j) % 3]} />))}
<path d={`M-20 ${cy(0) - 260}${Array.from({length: 41}, (_, i) => `L${i * 50} ${cy(i * 50) - 262 + Math.sin(i * 1.3) * 12}`).join('')}${Array.from({length: 41}, (_, i) => `L${2000 - i * 50} ${cy(2000 - i * 50) + 262 + Math.sin(i * 1.7) * 12}`).join('')}Z`} fill="#4a5a50" /><path d={`M-20 ${cy(0) - 240}${Array.from({length: 41}, (_, i) => `L${i * 50} ${cy(i * 50) - 240 + Math.sin(i * 1.3) * 12}`).join('')}${Array.from({length: 41}, (_, i) => `L${2000 - i * 50} ${cy(2000 - i * 50) + 240 + Math.sin(i * 1.7) * 12}`).join('')}Z`} fill="url(#g)" />
{Array.from({length: 46}, (_, i) => { const x = md(i * 199 + t * 2200 * (1 + (i % 2)), 2200) - 140, o = ((i * 61) % 420) - 210; return <path key={i} d={`M${x} ${cy(x) + o}Q${x + 50} ${cy(x + 50) + o - 10} ${x + 110} ${cy(x + 110) + o}`} stroke="#e4f8f8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />; })}
{LF.map(([p, o, a, q], i) => { const x = md(p + t) * 2200 - 140; return <g key={i} transform={`translate(${x} ${cy(x) + o}) rotate(${a + t * 360 * (i % 2 ? 1 : -1)}) scale(${0.7 + q * 0.5})`}><path d="M0 40C-34 18 -30 -24 0 -46C30 -24 34 18 0 40Z" fill={i % 2 ? '#e8a23c' : '#c9582c'} /><path d="M0 50V-36" stroke="#7a3414" strokeWidth={4} /></g>; })}
{BT.map(([p, o, c], i) => { const u = md(p + t * 1), x = u * 2360 - 220, y = cy(x) + o + wave(t, 3, p) * 12, a = (Math.atan2(cy(x + 10) - cy(x - 10), 20) * 180) / Math.PI + wave(t, 2, p * 3) * 9, [d, l] = dk(c); return <g key={i}>{[0, 1].map((k) => { const v = md(t * 4 + i * 0.3 + k / 2); return <path key={k} d={`M${x - 70 - v * 90} ${y - 20 - v * 56}Q${x - 20 - v * 70} ${y} ${x - 70 - v * 90} ${y + 20 + v * 56}`} stroke="#e4f8f8" strokeWidth={5 * (1 - v) + 1} fill="none" opacity={1 - v} />; })}<g transform={`translate(${x} ${y}) rotate(${a}) scale(1.25)`}><path d="M-104 0L-50 -44H50L104 0L50 44H-50Z" fill="#1f5f70" opacity={0.4} transform="translate(8 14)" /><path d="M-104 0L-50 -44H50L104 0Z" fill={l} /><path d="M-104 0L-50 44H50L104 0Z" fill={d} /><path d="M-62 0L-34 -26H34L62 0L34 26H-34Z" fill={d} /><path d="M-62 0L-34 -26H34L62 0Z" fill={c} opacity={0.5} /><path d="M-54 0L0 -30L54 0Z" fill={l} /><path d="M-54 0L0 30L54 0Z" fill={c === '#fff' ? '#e1e9ef' : c} /><path d="M-54 0H54" stroke={d} strokeWidth={4} /><path d="M-104 0L-62 0M62 0H104" stroke="#fff" strokeWidth={3} opacity={0.6} /></g></g>; })}
{PB.map(([x, p, q], i) => { const top = i % 2, y = cy(x) + (top ? -262 : 262); return <g key={i}><ellipse cx={x + 4} cy={y + 8} rx={q} ry={q * 0.7} fill="#33403a" opacity={0.45} /><ellipse cx={x} cy={y} rx={q} ry={q * 0.72} fill={['#b9b4a4', '#9b9788', '#cfc9b6'][i % 3]} /><ellipse cx={x - q * 0.25} cy={y - q * 0.25} rx={q * 0.45} ry={q * 0.22} fill="#fff" opacity={0.3} /></g>; })}
{Array.from({length: 24}, (_, i) => { const u = md(t * 3 + i * 0.137), x = (i * 397 + Math.floor(0) * 1) % 1920, y = cy(x) + ((i * 83) % 400) - 200; return <ellipse key={i} cx={x} cy={y} rx={6 + u * 46} ry={4 + u * 30} fill="none" stroke="#fff" strokeWidth={4 * (1 - u) + 0.5} opacity={0.8 * (1 - u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
