import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';
import {mod, arr, pts, Shuttle, Racket, Grain, Svg} from './bm';

const SH = [{c: '#e5533d', p: 'M300 380C560 400 900 520 1240 872', k: 4}, {c: '#f2a12e', p: 'M300 380C640 350 1150 420 1560 872', k: 3}, {c: '#2f9f7a', p: 'M300 380C560 -40 1400 -60 1660 872', k: 1}, {c: '#3f78c9', p: 'M300 380C560 250 900 300 1010 872', k: 2}, {c: '#8a5cc0', p: 'M300 380C700 240 1200 330 1430 872', k: 2}];
const bz = (d: string, u: number) => { const n = d.match(/-?\d+/g)!.map(Number), v = 1 - u, f = (i: number) => v ** 3 * n[i] + 3 * v * v * u * n[i + 2] + 3 * v * u * u * n[i + 4] + u ** 3 * n[i + 6]; return [f(0), f(1)]; };
export const P0456FiveShotPaths: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill><Svg bg="#f7efdd">
      <path d={arr(16, (i) => `M${i * 128} 0V${H}`).join('') + arr(9, (i) => `M0 ${i * 128}H${W}`).join('')} stroke="#e6d9bd" strokeWidth={3} />
      <path d="M90 880H1830" stroke="#2b3550" strokeWidth={14} strokeLinecap="round" /><path d={arr(14, (i) => `M${120 + i * 128} 880v24`).join('')} stroke="#2b3550" strokeWidth={6} />
      <rect x={872} y={620} width={16} height={260} fill="#2b3550" /><path d={arr(7, (i) => `M862 ${648 + i * 20}h36`).join('')} stroke="#2b3550" strokeWidth={5} /><rect x={856} y={606} width={48} height={24} rx={5} fill="#fff" stroke="#2b3550" strokeWidth={6} />
      {SH.map((s, i) => <path key={i} d={s.p} fill="none" stroke={s.c} strokeWidth={9} strokeDasharray="3 20" strokeLinecap="round" opacity={0.75} />)}
      {SH.map((s, i) => { const u = mod(t * s.k + i * 0.13), e = 1 - (1 - u) ** 1.25, f = Math.min(1, u * 14, (1 - u) * 14), a = bz(s.p, e), b = bz(s.p, Math.min(1, e + 0.01)), z = bz(s.p, Math.max(0, e - 0.01)); const L = bz(s.p, 1), hit = Math.max(0, 1 - u * 5); return <g key={i}><path d={pts(arr(14, (k) => bz(s.p, Math.max(0, e - k * 0.014))), false)} stroke={s.c} strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.55 * f} /><ellipse cx={L[0]} cy={880} rx={22 + (1 - hit) * 50} ry={7 + (1 - hit) * 14} fill="none" stroke={s.c} strokeWidth={6} opacity={hit} /><circle cx={L[0]} cy={880} r={14} fill={s.c} /><g opacity={f}><Shuttle x={a[0]} y={a[1]} s={1.15} rot={(Math.atan2(b[1] - z[1], b[0] - z[0]) * 360) / TAU} spin={TAU * t} line={2.4} pal={{ln: '#2b3550', th: '#2b3550', band: s.c, v2: '#dfe5ee'}} /></g></g>; })}
      <g transform={`rotate(${-34 + 8 * pulse(mod(t * 4), 0, 0.06)} 250 560)`}><Racket x={262} y={392} s={0.62} rot={0} n={12} line={5} ln="#2b3550" sw={2} fw={13} pal={{fr: '#e5533d', gr: '#2b3550', gr2: '#46527a', sh: '#fff', st: '#a9b0c0'}} /></g>
      <circle cx={300} cy={380} r={20 + 8 * wave(t, 4)} fill="none" stroke="#2b3550" strokeWidth={6} />
      {SH.map((s, i) => <g key={i} transform={`translate(${1190 + (i % 3) * 210} ${975 + Math.floor(i / 3) * 46})`}><circle r={13} fill={s.c} /><rect x={28} y={-7} width={110 - (i * 23) % 50} height={14} rx={7} fill="#2b3550" opacity={0.28} /></g>)}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
