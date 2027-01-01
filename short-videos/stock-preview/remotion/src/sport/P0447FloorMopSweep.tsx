import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, lerp, ss, rnd, arr, F, Svg, LG} from './bm';

export const P0447FloorMopSweep: React.FC = () => {
  const t = useT(), P = (k: number) => { const q = mod(k) * 4, i = Math.floor(q), u = q - i, e = ss(0, 1, u); const ys = [180, 420, 660, 900]; return i % 2 === 0 ? [lerp(330, 1590, e), ys[i], 0] : [lerp(1590, 330, e), ys[i], 180]; };
  const q = mod(t) * 4, i0 = Math.floor(q), fr = q - i0, ys = [200, 430, 660, 890], turn = ss(0.84, 1, fr), e = ss(0, 0.86, fr), dir = i0 % 2 ? -1 : 1, x = lerp(dir > 0 ? 300 : 1620, dir > 0 ? 1620 : 300, e) + dir * 0 * turn, y = lerp(ys[i0], i0 === 3 ? 200 : ys[i0 + 1], turn), ang = (i0 % 2 ? 180 : 0) + 180 * turn; void P;
  return (
    <AbsoluteFill><Svg bg="#2166b8">
      <defs><LG id="f" x2={1} y2={1} s={[[0, '#2f7fd6'], [1, '#1c5aa6']]} /><LG id="wr" x2={1} y2={0} s={[[0, '#fff', 0], [0.5, '#fff', 0.34], [1, '#fff', 0]]} /><LG id="wl" x1={1} x2={0} y2={0} s={[[0, '#fff', 0], [0.5, '#fff', 0.34], [1, '#fff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#f)" />{arr(33, (i) => <path key={i} d={`M${i * 60} 0V${H}`} stroke="#184f94" strokeWidth={2} opacity={0.35} />)}
      <path d="M0 96H1920M960 0V1080M0 545H1920M420 0V96" stroke="#fff" strokeWidth={20} opacity={0.95} />
      {ys.map((Y, i) => { const age = mod(t - i / 4), full = i % 2 ? 'wl' : 'wr'; const pr = i === i0 ? e : 1, op = i === i0 ? 1 : Math.exp(-(age - 0.25) * 3.4) * ss(1.0, 0.8, age) ; const x0 = i % 2 ? 1620 - pr * 1320 : 300; return <g key={i} opacity={op}><rect x={x0 - 40} y={Y - 104} width={1320 * pr + 80} height={208} rx={18} fill="#8fd0ff" opacity={0.28} /><rect x={x0} y={Y - 90} width={1320 * pr} height={60} fill={`url(#${full})`} /><path d={arr(7, (k) => `M${x0} ${Y - 78 + k * 26}h${1320 * pr}`).join('')} stroke="#fff" strokeWidth={2.5} opacity={0.32} /></g>; })}
      {arr(16, (i) => { const r = rnd(i + 4), X = 360 + r() * 1200, k = i % 4, Y = ys[k] + (r() - 0.5) * 150, hit = k / 4 + (((k % 2 ? 1620 - X : X - 300) / 1320) * 0.75) * 0.25 + 0.02, a = mod(t - hit), vis = ss(0.35, 0.6, a); return <g key={i} opacity={vis * 0.9}><ellipse cx={X} cy={Y} rx={10 + r() * 8} ry={7 + r() * 6} fill="#bfe6ff" /><circle cx={X - 3} cy={Y - 3} r={3} fill="#fff" /></g>; })}
      <g transform={`translate(${F(x)} ${F(y)}) rotate(${F(ang)})`}><g transform="translate(12 16)" opacity={0.28}><rect x={-26} y={-120} width={62} height={240} rx={16} fill="#071d3a" /><path d="M-10 0L-420 60" stroke="#071d3a" strokeWidth={18} /></g>
        {arr(25, (i) => <path key={i} d={`M4 ${-114 + i * 9.5}Q${F(28 + 6 * wave(t, 16, i / 7))} ${-112 + i * 9.5} ${F(46 + 7 * wave(t, 16, i / 7 + 0.2))} ${-114 + i * 9.5 + 4 * wave(t, 16, i / 5)}`} stroke={i % 2 ? '#fff' : '#ffe27a'} strokeWidth={9} strokeLinecap="round" fill="none" />)}<rect x={-26} y={-120} width={44} height={240} rx={14} fill="#ffc62b" /><rect x={-20} y={-112} width={11} height={224} rx={5} fill="#fff" opacity={0.5} /><path d="M-10 0L-420 60" stroke="#e7edf4" strokeWidth={17} strokeLinecap="round" /><path d="M-300 42L-420 60" stroke="#e2543f" strokeWidth={21} strokeLinecap="round" /><circle r={19} cx={-6} fill="#1c3a66" /></g>
    </Svg></AbsoluteFill>
  );
};
