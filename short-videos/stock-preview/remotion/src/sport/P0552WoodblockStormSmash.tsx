import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Shuttle, Grain, Svg, LG} from './bm';

export const P0552WoodblockStormSmash: React.FC = () => {
  const t = useT(), B = '#1f4a78', D = '#0f2a4a', C = '#f2e8cf', R = '#c9402e';
  const swirl = (x: number, y: number, s: number, d: number, k: number) => { const P = (r: number, a: number) => `${F(Math.cos(a) * r)} ${F(Math.sin(a) * r)}`; const sp = (o: number) => 'M' + arr(60, (i) => P((160 - o) * (1 - i / 62) + 6, d * ((i / 59) * 11.2) + o * 0.006)).join('L'); return <g key={k} transform={`translate(${F(x)} ${F(y)}) scale(${s}) rotate(${F(d * t * 360)})`}><circle r={168} fill={C} /><path d={sp(0)} stroke={D} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={sp(20)} stroke={B} strokeWidth={7} fill="none" strokeLinecap="round" /></g>; };
  const band = (y: number, a: number, k: number, c: string, p: number, n = 1) => <path d={`M0 ${H}` + arr(49, (i) => `L${i * 40} ${F(y + a * wave(t, n, -i / 24 * k + p) + a * 0.4 * wave(t, n * 2, i / 12 + p))}`).join('') + `V${H}Z`} fill={c} />;
  const shx = 1130 + 20 * wave(t, 2), shy = 470 + 14 * wave(t, 2);
  return (
    <AbsoluteFill><Svg bg={C}>
      <defs><LG id="s" s={[[0, '#c9402e'], [0.16, '#e8b593'], [0.42, '#f2e8cf']]} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={420} cy={330} r={165} fill={R} />
      {arr(60, (i) => { const q = rnd(i + 4), k = 3 + (i % 3), u = mod(q() + t * k), x = q() * 2400 - 100; return <path key={i} d={`M${F(x - u * 420)} ${F(-120 + u * 1300)}l-38 118`} stroke={D} strokeWidth={3} opacity={0.5} />; })}
      {[[1500, 300, 1.15, 1], [1740, 190, 0.9, -1], [1290, 180, 0.72, 1], [1760, 440, 0.95, 1], [1540, 520, 0.7, -1]].map(([x, y, s, d], i) => swirl(x + 12 * wave(t, 1, i / 5), y, s, d, i))}<path d={`M1060 300C1180 330 1260 260 1340 300S1560 420 1700 380S1900 560 2000 520`} stroke={D} strokeWidth={9} fill="none" />
      <g transform={`translate(${shx} ${shy})`}>{arr(9, (i) => <path key={i} d={`M${-90 - i * 14} ${-150 + i * 26}L${-330 - (i % 3) * 90 - 30 * wave(t, 6, i / 9)} ${-320 + i * 26}`} stroke={i % 3 ? D : R} strokeWidth={i % 3 ? 6 : 11} strokeLinecap="round" />)}<Shuttle x={0} y={0} s={4} rot={35} tilt={0.3} spin={0.2} line={1.9} pal={{v: C, v2: '#bcd0d9', ln: D, cork: C, cork2: '#d9b98a', band: R, th: D}} /></g>
      {band(820, 26, 1, B, 0)}{[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = mod(i / 7 + t) * 2400 - 240, y = 800 + 26 * Math.sin(TAU * (t - x / 960)); return <g key={i} transform={`translate(${F(x)} ${F(y)})`}><path d="M-190 90C-170 -30 -60 -110 50 -100C110 -90 130 -50 104 -26C150 -20 150 20 116 30C60 -10 -10 10 -30 90Z" fill={B} stroke={D} strokeWidth={8} /><path d="M-170 90C-140 -6 -60 -70 30 -66M-130 90C-110 20 -60 -30 6 -36M-90 90C-76 40 -46 6 -4 -4" stroke={C} strokeWidth={6} fill="none" /><path d="M50 -100C90 -130 150 -110 150 -70C190 -66 196 -24 164 -12C176 20 140 44 116 30C150 20 150 -20 104 -26C130 -50 110 -90 50 -100Z" fill={C} stroke={D} strokeWidth={7} />{[[166, -96, 9], [200, -56, 7], [190, 4, 8], [140, -134, 6]].map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill={C} stroke={D} strokeWidth={4} />)}</g>; })}
      {band(930, 20, 1, '#3a6f9a', 0.3, 2)}<path d={arr(4, (j) => `M0 ${970 + j * 26}` + arr(25, (i) => `Q${i * 80 + 20 + 20 * wave(t, 1, j / 4)} ${958 + j * 26} ${i * 80 + 80} ${970 + j * 26}`).join('')).join('')} stroke={C} strokeWidth={4} fill="none" opacity={0.7} />{band(1030, 14, 1, D, 0.6, 2)}
      <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={D} strokeWidth={14} />
    </Svg><Grain a={0.15} k={0.5} fib={1400} dark="#0f2a4a" light="#fff6dc" /></AbsoluteFill>
  );
};
