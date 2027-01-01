import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Atas tegak minimal: seekor border collie mengelilingi kawanan; kawanan mengalir sebagai bentuk organik. */
const N = 150, FL = R(5, N, (r, i) => { const g = i * 2.39996, q = Math.sqrt((i + 0.5) / N); return [g, q, r(), r()]; }), PD = R(6, 26, (r) => [r() * W, r() * H, r()]);
const cen = (t: number) => [820 + Math.cos(t * TAU) * 250, 540 + Math.sin(t * TAU) * 120];
const dog = (t: number): [number, number] => { const [x, y] = cen(t), a = t * TAU * 3, sq = 1 + 0.12 * Math.sin(t * TAU * 5); return [x + Math.cos(a) * 400 * sq, y + Math.sin(a) * 330 * sq]; };
export const G0101BorderCollie: React.FC = () => {
  const t = useT(), [cx, cy] = cen(t), [dx, dy] = dog(t), [ex, ey] = dog(t + 0.004), da = Math.atan2(ey - dy, ex - dx), dd = Math.atan2(dy - cy, dx - cx), rn = wave(t, 30);
  return (
    <AbsoluteFill style={{background: '#5fa35a'}}><Svg>
      <defs>{rg('b', [[0, '#8cc76f'], [0.6, '#62a75a'], [1, '#3b7a4a']], 0.42, 0.45, 0.8)}</defs><rect width={W} height={H} fill="url(#b)" />
      {Array.from({length: 15}, (_, i) => <path key={i} d={sm(Array.from({length: 9}, (_, j) => [j * 260 - 80, i * 84 - 30 + Math.sin(j * 0.9 + i * 0.5) * 46]).flat(), false)} stroke={i % 2 ? '#4f9450' : '#8fcb74'} strokeWidth={5} opacity={0.35} fill="none" />)}
      {PD.map(([x, y, q], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.6}><path d="M-14 0q4 -16 -2 -26M0 0v-30M14 0q-4 -16 2 -26" stroke={q > 0.5 ? '#3b7a4a' : '#a8dc86'} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
      <path d={sm(Array.from({length: 60}, (_, i) => dog(t - 0.012 * (i + 1) * 0.9)).flat(), false)} stroke="#fff" strokeWidth={5} strokeDasharray="2 18" strokeLinecap="round" opacity={0.6} fill="none" />
      <path d="M1620 120H1830V330H1620" fill="#4f9450" opacity={0.5} /><path d="M1620 220V120H1830V330H1620V290" stroke="#f3e6c4" strokeWidth={11} fill="none" />{[[1620, 120], [1725, 120], [1830, 120], [1830, 225], [1830, 330], [1725, 330], [1620, 330]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill="#c9a66a" />)}
      {FL.map(([g, q, a, z], i) => { const an = g + wave(t, 1, a) * 0.3, dist = Math.cos(an - dd), sq = 1 - Math.max(0, dist) ** 2 * 0.34, r0 = q * 245 * sq * (1 + 0.06 * wave(t, 2, a)), x = cx + Math.cos(an) * r0 * 1.15 - Math.cos(dd) * 20, y = cy + Math.sin(an) * r0 - Math.sin(dd) * 20, hd = t * TAU + Math.PI / 2 + Math.max(0, dist) * (wave(t, 2, z) * 0.6) + wave(t, 3, z) * 0.3, bl2 = z > 0.95; return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((hd * 180) / Math.PI).toFixed(1)})`}><ellipse cx={5} cy={8} rx={19} ry={13} fill="#234f2e" opacity={0.3} /><path d="M-18 0C-20 -10 -10 -15 0 -12C12 -14 18 -6 16 0C18 6 12 14 0 12C-10 15 -20 10 -18 0Z" fill={bl2 ? '#3a3330' : '#fffdf4'} /><ellipse cx={20} cy={0} rx={8} ry={6} fill={bl2 ? '#211c1a' : '#3a3330'} /><path d={`M16 -5l-3 -7M16 5l-3 7`} stroke="#3a3330" strokeWidth={4} strokeLinecap="round" /></g>; })}
      <g transform={`translate(${dx} ${dy}) rotate(${(da * 180) / Math.PI}) scale(1.25)`}><ellipse cx={4} cy={10} rx={40} ry={15} fill="#234f2e" opacity={0.35} />{[[-20, 1], [-20, -1], [18, 1], [18, -1]].map(([x, s], i) => <ellipse key={i} cx={x + (i % 3 ? 1 : -1) * rn * 14} cy={s * 13} rx={11} ry={5} fill={i > 1 ? '#fff' : '#1b1b1f'} />)}<path d={`M-34 0Q-52 ${rn * 5} -70 ${rn * 12}`} stroke="#1b1b1f" strokeWidth={10} strokeLinecap="round" fill="none" /><circle cx={-70} cy={rn * 12} r={6} fill="#fff" /><path d={sm([-38, 0, -28, -14, 0, -13, 22, -15, 30, 0, 22, 15, 0, 13, -28, 14])} fill="#1b1b1f" /><path d="M14 -14Q26 0 14 14L26 12Q34 0 26 -12Z" fill="#fff" /><path d="M36 -10L24 -18L30 -6ZM36 10L24 18L30 6Z" fill="#1b1b1f" /><ellipse cx={42} rx={16} ry={11} fill="#1b1b1f" /><path d="M36 -3H60V3H36Z" fill="#fff" /><circle cx={60} r={3.4} fill="#1b1b1f" /></g>
      {R(9, 4, (r, i) => { const u = (t + r()) % 1; return <ellipse key={i} cx={u * 2900 - 480} cy={200 + i * 230} rx={260} ry={90} fill="#1f4f34" opacity={0.13} />; })}
    </Svg></AbsoluteFill>
  );
};
