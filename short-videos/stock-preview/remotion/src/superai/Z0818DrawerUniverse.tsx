// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const I = (x, y, z) => [1010 + (x - y) * 0.866, 640 + (x + y) * 0.5 - z], r = mulberry32(33), ST = rg(46, () => [r(), r(), r(), 3 + r() * 6]), GS = rg(240, (i) => { const a = Math.sqrt(r()), arm = i % 2; return [a, arm * Math.PI + a * 4.4 + (r() - 0.5) * 0.9, r()]; });
const box = (x0, y0, z0, x1, y1, z1) => ({t: pl([I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1)]), l: pl([I(x0, y1, z1), I(x1, y1, z1), I(x1, y1, z0), I(x0, y1, z0)]), r: pl([I(x1, y0, z1), I(x1, y1, z1), I(x1, y1, z0), I(x1, y0, z0)])});
const Box = ({b, c}) => <g strokeLinejoin="round" strokeWidth={7}><path d={b.l} fill={c[1]} stroke={c[1]} /><path d={b.r} fill={c[2]} stroke={c[2]} /><path d={b.t} fill={c[0]} stroke={c[0]} /></g>;
/** laci meja terbuka berisi galaksi: laci keluar masuk, bintang naik. */
export const Z0818DrawerUniverse: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * t), e = ss(0.04, 0.9, o), d = 30 + 330 * e, M = ['#a9e4cf', '#7fcbb1', '#5fae98'], x0 = -190, x1 = 190, y0 = -200, y1 = 200, c = I(0, y1 + d / 2 - 6, 130);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#dff3ec'], [1, '#a8d8cb']]} /><RG id="sp" s={[[0, '#fff', 1], [0.2, '#ffd6f2', 0.8], [0.5, '#9a7bff', 0.5], [1, '#2a1f6e', 0]]} /><RG id="up" s={[[0, '#b9a2ff', 0.7], [1, '#b9a2ff', 0]]} /><clipPath id="in"><path d={pl([I(x0 + 26, y1 - 40, 132), I(x1 - 26, y1 - 40, 132), I(x1 - 26, y1 + d - 24, 132), I(x0 + 26, y1 + d - 24, 132)])} /></clipPath><filter id="bl" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation={12} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={pl([I(x0 - 20, y0, -150), I(x1 + 60, y0, -150), I(x1 + 60, y1 + d + 50, -150), I(x0 - 20, y1 + d + 50, -150)])} fill="#2f6f63" opacity={0.35} filter="url(#bl)" />
        {[[x0 + 10, y1 - 50], [x1 - 50, y0 + 10], [x1 - 50, y1 - 50]].map(([x, y], i) => <Box key={i} b={box(x, y, -150, x + 40, y + 40, -70)} c={['#e8b98a', '#c98f5f', '#a87349']} />)}
        <Box b={box(x0, y0, -70, x1, y1, 210)} c={M} />
        <path d={pl([I(x0 + 20, y1, 165), I(x1 - 20, y1, 165), I(x1 - 20, y1, 60), I(x0 + 20, y1, 60)])} fill="#274f63" />
        <Box b={box(x0 + 20, y1, -52, x1 - 20, y1 + 14, 42)} c={['#c4efdf', '#97dcc4', '#6fbba5']} /><ellipse cx={I(0, y1 + 22, -4)[0]} cy={I(0, y1 + 22, -4)[1]} rx={22} ry={22} fill="#ffb15e" /><ellipse cx={I(0, y1 + 22, -4)[0] - 6} cy={I(0, y1 + 22, -4)[1] - 7} rx={7} ry={6} fill="#fff" opacity={0.6} />
        {/* laci */}<path d={pl([I(x0 + 24, y1, 150), I(x1 - 24, y1, 150), I(x1 - 24, y1 + d, 150), I(x0 + 24, y1 + d, 150)])} fill="#1b1550" />
        <g clipPath="url(#in)"><g transform={`translate(${c[0]} ${c[1]})`}><ellipse rx={330} ry={190} fill="url(#sp)" opacity={0.95} />{GS.map(([a, b, q], i) => { const A = b - t * TAU, x = a * 230 * Math.cos(A), y = a * 230 * Math.sin(A); return <circle key={i} cx={(x - y) * 0.866} cy={(x + y) * 0.5} r={1.6 + 4.4 * q * (1 - a * 0.5)} fill={['#fff', '#ffd2f0', '#a9c8ff', '#ffe6a3'][i % 4]} opacity={0.9} />; })}</g></g>
        <path d={pl([I(x0 + 24, y1, 150), I(x0 + 24, y1 + d, 150), I(x0 + 24, y1 + d, 176), I(x0 + 24, y1, 176)])} fill="#d6f4e9" opacity={0} />
        <path d={pl([I(x1 - 24, y1 + 4, 166), I(x1 - 24, y1 + d, 166), I(x1 - 24, y1 + d, 66), I(x1 - 24, y1 + 4, 66)])} fill="#5aa692" /><path d={pl([I(x1 - 40, y1 + 4, 166), I(x1 - 24, y1 + 4, 166), I(x1 - 24, y1 + d, 166), I(x1 - 40, y1 + d, 166)])} fill="#c4efdf" /><path d={pl([I(x0 + 24, y1 + 4, 166), I(x0 + 40, y1 + 4, 166), I(x0 + 40, y1 + d, 166), I(x0 + 24, y1 + d, 166)])} fill="#c4efdf" />
        <Box b={box(x0 + 14, y1 + d, 58, x1 - 14, y1 + d + 20, 172)} c={['#d6f7ea', '#a5e6cf', '#74c0aa']} /><circle cx={I(0, y1 + d + 30, 112)[0]} cy={I(0, y1 + d + 30, 112)[1]} r={24} fill="#ffb15e" /><circle cx={I(0, y1 + d + 30, 112)[0] - 7} cy={I(0, y1 + d + 30, 112)[1] - 8} r={8} fill="#fff" opacity={0.6} />
        <ellipse cx={c[0]} cy={c[1] - 130} rx={300} ry={280} fill="url(#up)" opacity={0.55 * e} />
        {ST.map(([p, q, s, z], i) => { const k = fr(t * 2 + p), x = c[0] + (q - 0.5) * 330 + (s - 0.5) * 240 * k, y = c[1] - 20 - k * 520 + (q - 0.5) * 80, R = z * Math.sin(Math.PI * k) * e * 1.7; return <path key={i} d={`M${x} ${y - R * 2}L${x + R * 0.6} ${y - R * 0.6}L${x + R * 2} ${y}L${x + R * 0.6} ${y + R * 0.6}L${x} ${y + R * 2}L${x - R * 0.6} ${y + R * 0.6}L${x - R * 2} ${y}L${x - R * 0.6} ${y - R * 0.6}Z`} fill={['#ffcf6b', '#ff9ad0', '#8d7bff', '#ffffff'][i % 4]} />; })}
        {/* lampu dan buku di atas kabinet */}<Box b={box(-150, -150, 210, -10, 30, 236)} c={['#ff9f8a', '#e77c6a', '#c9604f']} /><Box b={box(-136, -140, 236, -20, 20, 258)} c={['#ffe09a', '#edc069', '#cf9f48']} /><ellipse cx={I(110, -60, 212)[0]} cy={I(110, -60, 212)[1]} rx={50} ry={28} fill="#5b4fa0" /><rect x={I(110, -60, 212)[0] - 6} y={I(110, -60, 212)[1] - 130} width={12} height={130} fill="#7468c0" /><path d={`M${I(110, -60, 212)[0] - 66} ${I(110, -60, 212)[1] - 110}l30-86h72l30 86Z`} fill="#8d7bff" /><ellipse cx={I(110, -60, 212)[0]} cy={I(110, -60, 212)[1] - 110} rx={66} ry={16} fill="#ffe9b0" />
      </svg>
    </AbsoluteFill>
  );
};
