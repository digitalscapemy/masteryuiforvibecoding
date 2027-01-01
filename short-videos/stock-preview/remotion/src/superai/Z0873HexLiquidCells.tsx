// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const R = 118, HX = R * Math.sqrt(3), CE = rg(66, (n) => { const i = n % 11, j = Math.floor(n / 11); return [i * HX + (j % 2) * HX / 2 - 60, j * R * 1.5 + 30, i, j]; }), hex = (q) => pl(rg(6, (i) => pol(0, 0, q, Math.PI / 6 + i * TAU / 6)));
/** sel heksagon kaca diisi cecair: aras naik turun beralun. */
export const Z0873HexLiquidCells: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#eaf7f6'], [1, '#c4e0e0']]} /><clipPath id="c"><path d={hex(R - 15)} /></clipPath>{[['#7fe8d8', '#12908c'], ['#ffe98a', '#f0a81e'], ['#5fc8e0', '#1c5f9a']].map((c, i) => <LG key={i} id={`l${i}`} u={[0, -100, 0, 100]} s={[[0, c[0]], [1, c[1]]]} />)}<LG id="gl" u={[-90, -90, 90, 90]} s={[[0, '#fff', 0.65], [0.45, '#fff', 0.05], [1, '#fff', 0.25]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {CE.map(([x, y, i, j], n) => { const f = 0.5 + 0.42 * wave(t, 1, -(x * 0.00042 + y * 0.00052)) + 0.06 * wave(t, 2, hs(i, j)), ly = lp(98, -98, f), k = hs(i + 3, j + 5) < 0.17 ? 1 : hs(i + 3, j + 5) > 0.8 ? 2 : 0, ph = hs(j, i), W1 = pl([...rg(9, (s) => [-112 + s * 28, ly + 7 * Math.sin(s * 0.9 + TAU * (2 * t + ph))]), [112, 130], [-112, 130]]), W2 = pl([...rg(9, (s) => [-112 + s * 28, ly - 8 + 7 * Math.sin(s * 0.8 + 2 - TAU * (2 * t + ph))]), [112, 130], [-112, 130]]);
          return <g key={n} transform={`translate(${x} ${y})`}><path d={hex(R - 5)} fill="#7fb0b2" opacity={0.3} transform="translate(5 9)" /><path d={hex(R - 5)} fill="#fff" /><path d={hex(R - 13)} fill="#d3e9ea" /><g clipPath="url(#c)"><path d={W2} fill={`url(#l${k})`} opacity={0.5} /><path d={W1} fill={`url(#l${k})`} />{rg(4, (b) => { const u = fr(t * 2 + hs(n, b)); const yy = lp(104, ly, u); return <circle key={b} cx={(hs(b, n) - 0.5) * 130} cy={yy} r={4 + 6 * hs(n, b + 7)} fill="#fff" opacity={0.5 * Math.sin(Math.PI * u)} />; })}</g><path d={hex(R - 15)} fill="url(#gl)" /><path d="M-78-38L-4-82" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
