import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {mod, ss, arr, F, Shuttle, Racket, Grain, Svg, Cup} from './bm';

export const P0516CrossedRacketsCup: React.FC = () => {
  const t = useT(), C = {g: '#0f3d2e', c: '#f0e2bd', y: '#dca83a', d: '#1a5742'};
  const leaf = (i: number, s: number) => { const a = 2.8 - i * 0.19, r = 372, x = Math.sin(a) * r, y = 560 - Math.cos(a) * r, w = 3 * wave(t, 2, i / 14); return <g key={`${i}${s}`} transform={`translate(960 0) scale(${s} 1) translate(${F(x)} ${F(y)}) rotate(${F((a * 360) / TAU - 125 + w)})`}><path d="M0 0C14 -34 62 -46 96 -22C72 12 30 22 0 0Z" fill={i % 2 ? C.y : C.c} /><path d="M6 -3L80 -20" stroke={C.g} strokeWidth={4} /></g>; };
  return (
    <AbsoluteFill><Svg bg={C.g}>
      {arr(30, (i) => <path key={i} d="M0 0L-60 -1500H60Z" fill={C.d} opacity={0.55} transform={`translate(960 560) rotate(${i * 12 + t * 12})`} />)}
      <circle cx={960} cy={560} r={450} fill={C.g} /><circle cx={960} cy={560} r={450} fill="none" stroke={C.y} strokeWidth={9} /><circle cx={960} cy={560} r={428} fill="none" stroke={C.c} strokeWidth={3} />
      {arr(40, (i) => { const a = (i / 40) * TAU + (t * TAU) / 20; return <circle key={i} cx={960 + Math.cos(a) * 484} cy={560 + Math.sin(a) * 484} r={i % 2 ? 6 : 10} fill={i % 2 ? C.c : C.y} />; })}
      {[-1, 1].map((s) => <Racket key={s} x={960 + s * 205} y={330} s={0.98} rot={s * 36 + s * 1.5 * wave(t, 1)} n={13} sw={2.2} fw={13} pal={{fr: C.c, fr2: C.y, st: '#8fb09a', sh: C.c, gr: C.y, gr2: C.g}} />)}
      {arr(10, (i) => [leaf(i, 1), leaf(i, -1)])}
      <g transform="translate(960 0)"><g stroke={C.g} strokeWidth={14}><Cup x={0} y={790} s={1.28} c={C.y} d="#a87a1e" l="#fbe9b0" base={C.c} ln={C.g} lw={7} /></g></g>
      <Shuttle x={960} y={480} s={1.3} rot={90} tilt={0.3} spin={TAU * t / 4} line={1.7} pal={{v: C.c, v2: '#cdbb8c', ln: C.g, th: C.g, cork: '#fff6dc', cork2: '#c9b685', band: C.g}} />
      {arr(5, (i) => { const a = -Math.PI / 2 + (i - 2) * 0.36, k = 1 + 0.16 * wave(t, 2, i / 5); return <path key={i} d="M0 -30L9 -9L31 -9L14 5L20 27L0 14L-20 27L-14 5L-31 -9L-9 -9Z" fill={i === 2 ? C.y : C.c} transform={`translate(${960 + Math.cos(a) * 372} ${560 + Math.sin(a) * 372}) scale(${k * (i === 2 ? 1.4 : 1)}) rotate(${72 * ss(0, 1, mod(t * 2 + i * 0.1))})`} />; })}
      <path d="M0 60H360M0 84H330M1560 60H1920M1590 84H1920M0 1000H360M0 1024H330M1560 1000H1920M1590 1024H1920" stroke={C.y} strokeWidth={6} />
    </Svg><Grain a={0.11} /></AbsoluteFill>
  );
};
