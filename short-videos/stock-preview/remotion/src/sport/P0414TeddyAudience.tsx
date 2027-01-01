import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mix, rnd, arr, F, Grain, Svg, LG, RG} from './bm';

const B = (() => { const q = rnd(12), P = ['#b9794a', '#d9a06a', '#8a5636', '#e9c9a0', '#a8b4d8', '#e7a9b6']; return arr(5, (r) => arr(9 - (r < 2 ? 0 : r === 2 ? 1 : 2), (i) => ({r, i, c: P[Math.floor(q() * 6)], p: q(), g: ['#ffe066', '#7dffcf', '#ff8ad1', '#8fd3ff'][Math.floor(q() * 4)]}))); })();
export const P0414TeddyAudience: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill><Svg bg="#5b4a7a">
      <defs><LG id="bg" s={[[0, '#3d2f63'], [1, '#a77fa8']]} /><RG id="hl" cx={0.35} cy={0.28} r={0.8} s={[[0, '#fff', 0.5], [0.45, '#fff', 0.04], [0.75, '#2a1038', 0.16], [1, '#2a1038', 0.5]]} />{['#ffe066', '#7dffcf', '#ff8ad1', '#8fd3ff'].map((c, i) => <RG key={i} id={`s${i}`} s={[[0, c, 0.75], [1, c, 0]]} />)}</defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {arr(4, (i) => <path key={i} d={`M${300 + i * 440} -40L${300 + i * 440 + 260 * wave(t, 1, i / 4) - 160} 760H${300 + i * 440 + 260 * wave(t, 1, i / 4) + 160}Z`} fill="#fff" opacity={0.06} />)}
      {B.map((row, r) => { const s = 0.62 + r * 0.17, y = 420 + r * 165, n = row.length; return <g key={r}>{row.map((b, i) => { const x = W / 2 + (i - (n - 1) / 2) * (225 * s + 44), sw = wave(t, 2, b.r * 0.12 + i * 0.05), up = Math.abs(wave(t, 2, b.p * 0.25)) * 16, gi = ['#ffe066', '#7dffcf', '#ff8ad1', '#8fd3ff'].indexOf(b.g); const Ball = (q: {cx: number; cy: number; rx: number; ry?: number; f?: string}) => <g><ellipse cx={q.cx} cy={q.cy} rx={q.rx} ry={q.ry ?? q.rx} fill={q.f ?? b.c} /><ellipse cx={q.cx} cy={q.cy} rx={q.rx} ry={q.ry ?? q.rx} fill="url(#hl)" /></g>; return (
        <g key={i} transform={`translate(${F(x)} ${F(y - up)}) scale(${s}) rotate(${F(sw * 7)})`}>
          <g transform={`rotate(${F(18 + 26 * sw)} 70 20)`}><circle cx={104} cy={-128} r={95} fill={`url(#s${gi})`} /><rect x={94} y={-176} width={20} height={112} rx={10} fill={b.g} /><rect x={99} y={-168} width={6} height={96} rx={3} fill="#fff" opacity={0.8} /><rect x={95} y={-66} width={18} height={40} rx={6} fill="#fff" /><Ball cx={92} cy={-20} rx={30} ry={46} /></g>
          <Ball cx={-88} cy={6} rx={30} ry={46} /><Ball cx={0} cy={62} rx={92} ry={100} /><ellipse cx={0} cy={72} rx={56} ry={66} fill={mix(b.c, '#ffffff', 0.45)} />
          <Ball cx={-56} cy={-124} rx={30} /><Ball cx={56} cy={-124} rx={30} /><circle cx={-56} cy={-122} r={15} fill={mix(b.c, '#ffffff', 0.5)} /><circle cx={56} cy={-122} r={15} fill={mix(b.c, '#ffffff', 0.5)} /><Ball cx={0} cy={-70} rx={80} ry={72} />
          <Ball cx={0} cy={-46} rx={34} ry={26} f={mix(b.c, '#ffffff', 0.55)} /><ellipse cx={0} cy={-58} rx={12} ry={8} fill="#2b1b22" /><circle cx={-30} cy={-82} r={8.5} fill="#2b1b22" /><circle cx={30} cy={-82} r={8.5} fill="#2b1b22" /><circle cx={-27} cy={-85} r={3} fill="#fff" /><circle cx={33} cy={-85} r={3} fill="#fff" /><path d="M-12 -42Q0 -30 12 -42" stroke="#2b1b22" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>); })}<rect x={0} y={y + 120 * s} width={W} height={26} fill={mix('#6d5796', '#3a2b58', r / 5)} /></g>; })}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
