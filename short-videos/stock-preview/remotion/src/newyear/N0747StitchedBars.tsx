import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const BX = [[660, 200, '#e0654a'], [790, 290, '#e8a33c'], [920, 250, '#3f9a8c'], [1050, 390, '#4f74b8'], [1180, 480, '#a04f86']] as [number, number, string][];
/** Graf bar disulam naik jahitan demi jahitan pada kain linen dalam gelung sulam. */
export const N0747StitchedBars: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), g = (i: number) => ss(0.02 + i * 0.07, 0.2 + i * 0.07, T) * (1 - ss(0.84 + i * 0.01, 0.95 + i * 0.01, T)), act = BX.findIndex((_, i) => g(i) > 0.02 && g(i) < 0.99 && T < 0.6);
  const ai = act < 0 ? 4 : act, rows = (i: number) => Math.floor((BX[i][1] / 9) * g(i)), ny = 760 - rows(ai) * 9, v = md(t * 24), nx = BX[ai][0] + (v < 0.5 ? v * 2 : 2 - v * 2) * 88, nv = T > 0.01 && T < 0.5 ? 1 : 0, rest = 1 - ss(0, 0.03, T) * (1 - ss(0.47, 0.53, T)), X = nx + (1560 - nx) * rest, Y = ny + (840 - ny) * rest;
  return (
    <AbsoluteFill style={{background: '#b9a58a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="l" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#efe4d0" /><path d="M0 3.5H14M0 10.5H14" stroke="#e0d2b8" strokeWidth="3.6" /><path d="M3.5 0V14M10.5 0V14" stroke="#f9f1e2" strokeWidth="3" opacity="0.7" /></pattern><pattern id="k" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="60" height="60" fill="#3f6f86" /><path d="M0 0H60M0 0V60" stroke="#4f8098" strokeWidth="6" /></pattern><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6b87a" /><stop offset="0.5" stopColor="#b5803f" /><stop offset="1" stopColor="#8a5a28" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#k)" /><path d="M300 -20Q200 300 260 560T330 1100H1660Q1740 800 1660 520T1640 -20Z" fill="#12303e" opacity={0.3} transform="translate(14 14)" /><path d="M300 -20Q200 300 260 560T330 1100H1660Q1740 800 1660 520T1640 -20Z" fill="url(#l)" /><path d="M420 -20Q360 300 430 500M1520 1100Q1610 800 1540 560" stroke="#d3c3a6" strokeWidth={17} fill="none" opacity={0.5} />
<circle cx={968} cy={556} r={480} fill="none" stroke="#5c4630" strokeWidth={46} opacity={0.25} /><circle cx={960} cy={540} r={462} fill="url(#l)" /><circle cx={960} cy={540} r={480} fill="none" stroke="url(#w)" strokeWidth={42} /><circle cx={960} cy={540} r={462} fill="none" stroke="#8a5a28" strokeWidth={4} /><circle cx={960} cy={540} r={484} fill="none" stroke="#f4d39c" strokeWidth={5} opacity={0.6} /><rect x={916} y={16} width={88} height={54} rx={10} fill="#c9a24a" /><rect x={940} y={0} width={40} height={40} rx={8} fill="#e8c874" />
<path d="M620 240V778H1330" stroke="#5c4630" strokeWidth={10} strokeDasharray="20 7" fill="none" /><path d="M602 268L620 236L638 268M1302 760L1334 778L1302 796" stroke="#5c4630" strokeWidth={9} fill="none" strokeDasharray="14 5" />{[0, 1, 2, 3].map((j) => <path key={j} d={`M640 ${660 - j * 110}H1310`} stroke="#c9b48c" strokeWidth={5} strokeDasharray="12 16" />)}
{BX.map(([x, h, c], i) => <g key={i}>{g(i) > 0 && Array.from({length: rows(i)}, (_, k) => <path key={k} d={`M${x} ${760 - k * 9 + (k % 2) * 2}L${x + 88} ${757 - k * 9 - (k % 2) * 1}`} stroke={c} strokeWidth={8.4} strokeLinecap="round" />)}{g(i) > 0 && Array.from({length: rows(i)}, (_, k) => <path key={'s' + k} d={`M${x + 6} ${757 - k * 9 + (k % 2) * 2}L${x + 82} ${754 - k * 9 - (k % 2) * 1}`} stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.3} />)}</g>)}
{[[700, 360, '#e0654a'], [820, 300, '#3f9a8c']].map(([x, y, c]: any, i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.05 * wave(t, 2, i * 0.3)})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 -9Q-16 -30 0 -44Q16 -30 0 -9" stroke={c} strokeWidth={7} fill="none" transform={`rotate(${a})`} strokeLinecap="round" />)}<circle r={7} fill="#e8a33c" /></g>)}
<path d={`M${X} ${Y}Q${X + 120} ${Y + 160 + wave(t, 6) * 10} ${1500} ${900}T1760 1000`} stroke={BX[ai][2]} strokeWidth={6} fill="none" /><g transform={`translate(${X} ${Y}) rotate(${40 + rest * 30})`}><path d="M6 10L-150 16" stroke="#5c4630" strokeWidth={7} opacity={0.25} transform="translate(10 14)" /><path d="M10 0L-150 -7Q-166 0 -150 7Z" fill="#dfe6ea" stroke="#7f8a94" strokeWidth={2.5} /><path d="M-146 0H-124" stroke="#5c6670" strokeWidth={5} strokeLinecap="round" /></g>
<g transform="translate(1770 940)">{[[0, 0, '#e0654a'], [-70, 70, '#3f9a8c'], [60, 80, '#4f74b8']].map(([x, y, c]: any, i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={58} ry={52} fill="#12303e" opacity={0.3} cx={6} cy={10} /><circle r={54} fill={c} />{[-34, -17, 0, 17, 34].map((q) => <path key={q} d={`M-50 ${q * 0.7}Q0 ${q + 20} 50 ${q * 0.7}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.3} />)}<circle r={17} fill="#efe4d0" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
