import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Shuttle, Grain, Svg, LG, RG} from './bm';

export const P0461UpdraftSpiral: React.FC = () => {
  const t = useT(), y = (u: number) => 960 - u * 900, rad = (u: number) => 70 + u * 190, P = (u: number, a: number) => [720 + Math.cos(a) * rad(u), y(u) + Math.sin(a) * rad(u) * 0.24, Math.sin(a)];
  const ribbon = (k: number, front: boolean) => { let d = ''; const N = 120; let pen = false; for (let i = 0; i <= N; i++) { const u = i / N, a = u * TAU * 3.2 + (k / 3) * TAU - t * TAU, p = P(u, a); if (p[2] > 0 === front) { d += `${pen ? 'L' : 'M'}${F(p[0])} ${F(p[1])}`; pen = true; } else pen = false; } return d; };
  const su = 0.5 + 0.34 * wave(t, 1), sa = su * TAU * 3.2 - t * TAU * 2, sp = P(su, sa), lv = arr(14, (i) => { const q = rnd(i + 4), u = mod(i / 14 + t * (1 + (i % 2))), a = u * TAU * 3 + q() * TAU + t * TAU; return {p: P(u, a), u, i, r: q() * 360 + t * 720, e: Math.min(1, u * 8, (1 - u) * 8)}; });
  const Leaf = (l: (typeof lv)[0]) => <g key={l.i} transform={`translate(${F(l.p[0])} ${F(l.p[1])}) rotate(${F(l.r)}) scale(${(0.8 + 0.4 * l.p[2]) * (0.3 + 0.7 * l.e)})`} opacity={l.e}><path d="M-26 0C-12 -20 14 -18 28 0C14 18 -12 16 -26 0Z" fill={['#f2a33c', '#4fb58a', '#e5694a'][l.i % 3]} /><path d="M-26 0H22" stroke="#fff" strokeWidth={2.5} opacity={0.6} /></g>;
  return (
    <AbsoluteFill><Svg bg="#e4f6ee">
      <defs><LG id="bg" s={[[0, '#f6fffb'], [1, '#bfe8d8']]} /><RG id="h" s={[[0, '#ffb26b', 0.7], [1, '#ffb26b', 0]]} /></defs><rect width={W} height={H} fill="url(#bg)" />
      {[1, 2, 3, 4].map((i) => <circle key={i} cx={720} cy={520} r={i * 210} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />)}
      <ellipse cx={720} cy={975} rx={330} ry={120} fill="url(#h)" opacity={0.8 + 0.2 * wave(t, 2)} /><ellipse cx={720} cy={992} rx={210} ry={44} fill="#2f6f62" /><ellipse cx={720} cy={980} rx={210} ry={44} fill="#3f8f7c" /><ellipse cx={720} cy={978} rx={166} ry={31} fill="#23564c" />{arr(5, (i) => <path key={i} d={`M${570 + i * 75} ${978 - 22 * Math.sin(((i + 0.5) / 5) * Math.PI)}V${978 + 22 * Math.sin(((i + 0.5) / 5) * Math.PI)}`} stroke="#ffb26b" strokeWidth={9} strokeLinecap="round" />)}
      {[0, 1, 2].map((k) => <path key={k} d={ribbon(k, false)} fill="none" stroke="#9fd8c4" strokeWidth={9} strokeLinecap="round" opacity={0.7} />)}{lv.filter((l) => l.p[2] < 0).map(Leaf)}
      {sp[2] < 0 && <Shuttle x={sp[0]} y={sp[1]} s={2.5} rot={90 + 16 * Math.cos(sa)} tilt={0.35} spin={TAU * t * 3} pal={{band: '#e5694a', v2: '#b5d3c8'}} />}
      {[0, 1, 2].map((k) => <path key={k} d={ribbon(k, true)} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.9} />)}{lv.filter((l) => l.p[2] >= 0).map(Leaf)}
      {sp[2] >= 0 && <Shuttle x={sp[0]} y={sp[1]} s={2.9} rot={90 + 16 * Math.cos(sa)} tilt={0.35} spin={TAU * t * 3} pal={{band: '#e5694a', v2: '#b5d3c8'}} />}
      <g transform="translate(1180 180)">{arr(13, (i) => <path key={i} d={`M0 ${i * 60}h${i % 4 ? 26 : 52}`} stroke="#3f8f7c" strokeWidth={6} strokeLinecap="round" />)}<path d={`M74 ${720 - su * 720 + 0}l44 -24v48Z`} fill="#e5694a" /></g>
    </Svg><Grain a={0.05} /></AbsoluteFill>
  );
};
