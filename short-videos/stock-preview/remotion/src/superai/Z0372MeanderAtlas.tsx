// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';


const CL = ['#c8452e', '#e08a4a', '#edb96a', '#9fb56a', '#4f8a5a', '#2f6a50'];
/** Sungai berliku belajar laluan baru; jalur lama berwarna beralih, peta kontur. */
export const Z0372MeanderAtlas: React.FC = () => {
  const t = useT();
  const NN = 430, riv = (o) => { const T = TAU * (t + o), w = 1.5 + 0.16 * Math.sin(T + 1), st = 21; let x = -260, y = 540 + 46 * Math.sin(T) - 150 * Math.cos(-T) * 0.9; const P: any[] = []; for (let i = 0; i < NN; i++) { const s = i * st, a = w * Math.sin((s / 1060) * TAU - T) + 0.25 * Math.sin((s / 530) * TAU + T); x += Math.cos(a) * st; y += Math.sin(a) * st; P.push([x, y]); } const m = P.reduce((q, p) => q + p[1], 0) / NN; return P.map((p) => [p[0], p[1] - m + 540]); }, d = (o) => 'M' + riv(o).map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L'), R0 = riv(0);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#f3ead2" /><g fill="none" stroke="#2f6a50" opacity={0.42}>{Array.from({length: 14}, (_, k) => { const s = k < 7 ? -1 : 1, j = k % 7; return <path key={k} d={'M' + Array.from({length: 81}, (_, i) => { const x = i * 24, b = s < 0 ? 210 - j * 36 : 870 + j * 36; return `${x} ${(b + (34 + j * 3) * Math.sin(x / 260 + j * 0.34 + k) + 18 * Math.sin(x / 120 - j * 0.2) + 5 * wave(t, 1, x / 1920 + j * 0.1)).toFixed(1)}`; }).join('L')} strokeWidth={j % 3 === 0 ? 5 : 2.2} />; })}</g>{[[330, 90], [1480, 120], [420, 1000], [1600, 980]].map(([x, y], k) => <g key={k} fill="none" stroke="#2f6a50" opacity={0.55}>{[1, 2, 3, 4].map((j) => <ellipse key={j} cx={x} cy={y} rx={j * 27 + 3 * wave(t, 1, k * 0.2)} ry={j * 16} strokeWidth={j === 4 ? 5 : 2.5} transform={`rotate(${k * 24} ${x} ${y})`} />)}</g>)}
<g fill="none" strokeLinecap="round" strokeLinejoin="round">{CL.slice().reverse().map((c, i) => { const o = -0.042 * (5 - i) - 0.03; return <path key={c} d={d(o)} stroke={c} strokeWidth={54 - i * 2} opacity={0.62} />; })}<path d={d(0)} stroke="#f3ead2" strokeWidth={66} /><path d={d(0)} stroke="#1f5a78" strokeWidth={50} /><path d={d(0)} stroke="#4f9ab8" strokeWidth={30} /><path d={d(0)} stroke="#d8f0f5" strokeWidth={5} pathLength={120} strokeDasharray="3 7" strokeDashoffset={-t * 60} /></g>
{Array.from({length: 54}, (_, i) => { const x = (i * 1187 + 30) % 1900, y = i % 2 ? 50 + ((i * i * 47 + i * 29) % 170) : 870 + ((i * i * 53 + i * 31) % 170); return <g key={i} transform={`translate(${x} ${y})`} fill="#2f6a50" opacity={0.8}><path d="M0 -17L9 4H-9Z" /><path d="M-2 4H2V11H-2Z" /></g>; })}<g fill="none" stroke="#c8452e" strokeWidth={5}>{[95, 160, 235].map((x, i) => { const q = R0[x]; return <g key={x} transform={`translate(${q[0]} ${q[1]})`}><circle r={26 + 5 * wave(t, 2, i / 3)} /><circle r={7} fill="#c8452e" /></g>; })}</g>
    </svg></AbsoluteFill>
  );
};
