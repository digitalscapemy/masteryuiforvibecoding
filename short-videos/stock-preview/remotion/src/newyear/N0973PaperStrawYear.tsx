import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

/** penyedut kertas berjalur membentuk 2028: jalur berputar sepanjang penyedut. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sg: Record<string, number[][]> = {2: [[0.02, 0.24, 0.3, 0], [0.3, 0, 0.78, 0.03], [0.78, 0.03, 0.98, 0.3], [0.98, 0.3, 0.02, 0.98], [0, 1, 1, 1]], 0: [[0.28, 0, 0.75, 0], [0.75, 0, 1, 0.3], [1, 0.27, 1, 0.73], [1, 0.7, 0.75, 1], [0.75, 1, 0.25, 1], [0.25, 1, 0, 0.7], [0, 0.73, 0, 0.27], [0, 0.3, 0.28, 0]], 8: [[0.28, 0, 0.72, 0], [0.72, 0, 0.9, 0.24], [0.9, 0.22, 0.1, 0.72], [0.1, 0.7, 0.28, 1], [0.28, 1, 0.72, 1], [0.72, 1, 0.9, 0.7], [0.9, 0.72, 0.1, 0.22], [0.1, 0.24, 0.28, 0]]};
const S = ['2', '0', '2', '8'].flatMap((d, j) => sg[d].map((s, i) => ({x: 960 - 700 + j * 380 + s[0] * 260, y: 320 + s[1] * 440, x2: 960 - 700 + j * 380 + s[2] * 260, y2: 320 + s[3] * 440, c: (i + j) % 3, i: i + j * 3})));
const C = [['#e8364f', '#fff8f2'], ['#2aa79b', '#fff8f2'], ['#f7a325', '#fff8f2']];

export const N0973PaperStrawYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#ffd9dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs>{C.map((c, i) => <pattern key={i} id={`s${i}`} width={34} height={60} patternUnits="userSpaceOnUse" patternTransform={`translate(${34 * md(t * (4 + i))} 0) skewX(-32)`}><rect width={34} height={60} fill={c[1]} /><rect width={17} height={60} fill={c[0]} /></pattern>)}<LG id="v" s="#000@0.28 #fff@0.5:0.3 #fff@0:0.55 #000@0.3" /></defs>
<rect {...R(W, H)} fill="#ffd9dc" />{rep(17, (i) => <rect key={i} x={i * 120} width={60} height={H} fill="#ffcfd3" />)}
{S.map((s, i) => { const l = Math.hypot(s.x2 - s.x, s.y2 - s.y) + 26, a = (Math.atan2(s.y2 - s.y, s.x2 - s.x) * 180) / Math.PI, b = pulse(t, s.i / 26 + 0.1, 0.05) * 16; return <g key={i}><rect x={-l / 2} y={-19} width={l} height={38} rx={4} transform={`translate(${(s.x + s.x2) / 2 + 10} ${(s.y + s.y2) / 2 + 16}) rotate(${a})`} fill="#8b2f45" opacity={0.18} /><g transform={`translate(${(s.x + s.x2) / 2} ${(s.y + s.y2) / 2 - b}) rotate(${a})`}><rect x={-l / 2} y={-19} width={l} height={38} rx={5} fill={`url(#s${s.c})`} /><rect x={-l / 2} y={-19} width={l} height={38} rx={5} fill="url(#v)" /><ellipse cx={l / 2 - 3} rx={5} ry={17} fill="#fff4ee" /><ellipse cx={l / 2 - 3} rx={3} ry={12} fill="#7b4250" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
