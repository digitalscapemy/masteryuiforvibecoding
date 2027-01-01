// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const koch = (R, it) => { let P = rg(3, (i) => [R * Math.sin(i * TAU / 3), -R * Math.cos(i * TAU / 3)]); for (let n = 0; n < it; n++) { const Q = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], dx = (b[0] - a[0]) / 3, dy = (b[1] - a[1]) / 3; Q.push(a, [a[0] + dx, a[1] + dy], [a[0] + dx * 1.5 + dy * 0.866, a[1] + dy * 1.5 - dx * 0.866], [a[0] + 2 * dx, a[1] + 2 * dy]); }); P = Q; } return pl(P); };
const LV = [[590, 5, '#6f9fd0'], [500, 4, '#8fb7de'], [410, 4, '#aecbe8'], [322, 3, '#c9def1'], [236, 3, '#deebf7'], [156, 2, '#eef5fb'], [84, 1, '#ffffff']].map(([R, k, c]) => [koch(R, k), c, R]);
const D = [[250, 220, 70], [1700, 250, 54], [1650, 850, 84], [230, 850, 60]].map((d) => [...d, koch(d[2], 3)]);
/** lengkung Koch berlapis kertas: lapisan tepi makin halus berputar. */
export const Z0812KochFlake: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#4c7fb8'], [1, '#2f5e97']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {D.map((d, i) => <g key={i} transform={`translate(${d[0]} ${d[1] + 16 * wave(t, 1, i * 0.25)}) rotate(${(i % 2 ? -1 : 1) * t * 120})`}><path d={d[3]} fill="#21497c" opacity={0.5} transform={`rotate(${(i % 2 ? 1 : -1) * t * 120}) translate(8 12) rotate(${(i % 2 ? -1 : 1) * t * 120})`} /><path d={d[3]} fill="#a9c9e8" /></g>)}
        <g transform="translate(960 540) scale(0.87)">{LV.map(([d, c, R], i) => { const a = (i % 2 ? -1 : 1) * t * 60 * (i > 4 ? 2 : 1) + (i % 2) * 30, s = 1 + 0.035 * wave(t, 1, -i * 0.13); return <g key={i}><g transform={`translate(${9 + i} ${15 + i * 1.5}) scale(${s}) rotate(${a})`}><path d={d} fill="#173a68" opacity={0.2} /></g><g transform={`translate(${4} ${6}) scale(${s}) rotate(${a})`}><path d={d} fill="#173a68" opacity={0.28} /></g><g transform={`scale(${s}) rotate(${a})`}><path d={d} fill={c} stroke="#fff" strokeWidth={1.6} strokeOpacity={0.7} /></g></g>; })}<circle r={16} fill="#6f9fd0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
