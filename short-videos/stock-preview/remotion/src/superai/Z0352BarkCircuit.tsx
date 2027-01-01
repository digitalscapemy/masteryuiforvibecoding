// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';


const r = mulberry32(352), COL = Array.from({length: 9}, (_, c) => c * 232 - 60), ED = COL.map((x, c) => Array.from({length: 16}, (_, j) => [x + (r() - 0.5) * 74, j * 76 - 40])), PL = COL.slice(0, 8).flatMap((_, c) => { const o: any[] = []; let j = 0; while (j < 15) { const n = 2 + Math.floor(r() * 3), e = Math.min(15, j + n); o.push([c, j, e, r()]); j = e; } return o; }), TX = Array.from({length: 420}, () => [r(), r(), 20 + r() * 80, r()]);
const edge = (c, j) => ED[c][j];
/** Kulit kayu beralur litar; cahaya ambar mengalir dalam rekahan. */
export const Z0352BarkCircuit: React.FC = () => {
  const t = useT();
  const GL = (d, n, p, w = 9) => <g><path d={d} stroke="#ff9a2c" strokeWidth={w * 3.4} opacity={0.16} /><path d={d} stroke="#c8621a" strokeWidth={w} /><path d={d} stroke="#ffd98a" strokeWidth={w * 0.75} pathLength={100} strokeDasharray="9 41" strokeDashoffset={-t * 50 * n - p} /></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="pl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a6446" /><stop offset="0.3" stopColor="#6b4a33" /><stop offset="1" stopColor="#3e281b" /></linearGradient><linearGradient id="vg" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0.15" /><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="0.72" stopColor="#0c0603" stopOpacity="0.45" /><stop offset="1" stopColor="#0c0603" stopOpacity="0.85" /></linearGradient></defs><rect width={W} height={H} fill="#1a0e08" />
<g fill="none" strokeLinecap="round" strokeLinejoin="round">{COL.map((_, c) => <g key={c}>{GL('M' + ED[c].map((p) => `${p[0].toFixed(0)} ${p[1]}`).join('L'), (c % 2 ? 1 : 2), c * 23)}</g>)}{PL.filter((p) => p[1] > 0).map(([c, j], i) => { const A = edge(c, j), B = edge(c + 1, j); return <g key={i}>{GL(`M${A}L${(A[0] + B[0]) / 2 - 20} ${A[1] + 10}L${(A[0] + B[0]) / 2 + 20} ${B[1] - 10}L${B}`, i % 2 ? 1 : 2, i * 37, 7)}</g>; })}</g>
{PL.map(([c, j, e, k], i) => { const g0 = 13, L = [], R = []; for (let q = j; q <= e; q++) { const a = edge(c, q), b = edge(c + 1, q), dy = q === j ? g0 * 0.8 : q === e ? -g0 * 0.8 : 0; L.push([a[0] + g0 + (q === j || q === e ? 12 : 0), a[1] + dy]); R.push([b[0] - g0 - (q === j || q === e ? 12 : 0), b[1] + dy]); } const d = 'M' + [...L, ...R.slice().reverse()].map((p) => p.map((v) => v.toFixed(0)).join(' ')).join('L') + 'Z', gw = 0.5 + 0.5 * wave(t, 1, i * 0.17); return <g key={i} strokeLinejoin="round"><path d={d} fill="#22130b" stroke="#22130b" strokeWidth={10} transform="translate(5 8)" opacity={0.7} /><path d={d} fill="url(#pl)" stroke="#5a3c29" strokeWidth={7} /><path d={d} fill={k > 0.5 ? '#9a7352' : '#4e3423'} opacity={0.25} /><g fill="none" strokeLinecap="round">{[0.14, 0.3, 0.47, 0.64, 0.82].map((u, h) => <path key={h} d={'M' + L.map((p, q) => `${(p[0] + (R[q][0] - p[0]) * u + 9 * Math.sin(q * 2.3 + h * 1.7 + i)).toFixed(0)} ${(p[1] + (q === 0 ? 14 : q === L.length - 1 ? -14 : 0)).toFixed(0)}`).join('L')} stroke={h % 2 ? '#a88160' : '#33200f'} strokeWidth={h % 2 ? 4 : 6} opacity={0.5} />)}</g><path d={'M' + L.map((p) => p.map((v) => v.toFixed(0)).join(' ')).join('L')} stroke="#ffb04a" strokeWidth={5} fill="none" opacity={0.25 + 0.4 * gw} />{i % 3 === 0 && (() => { const m = Math.floor(L.length / 2), x = (L[m][0] + R[m][0]) / 2, y = L[m][1] - 30; return <g><path d={`M${L[m][0]} ${y + 30}L${x - 40} ${y + 30}L${x - 20} ${y}H${x}`} stroke="#ffb04a" strokeWidth={5} fill="none" opacity={0.5 + 0.4 * gw} /><circle cx={x + 8} cy={y} r={13} fill="#2a170c" stroke="#ffb04a" strokeWidth={5} /><circle cx={x + 8} cy={y} r={5} fill="#ffe2a0" opacity={0.4 + 0.6 * gw} /></g>; })()}</g>; })}<rect width={W} height={H} fill="url(#vg)" />
    </svg></AbsoluteFill>
  );
};
