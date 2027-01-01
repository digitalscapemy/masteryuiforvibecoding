import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';
import {mod, hold, rnd, arr, F, pts, Shuttle, Racket, Grain, Svg, LG, RG} from './bm';

export const P0567MatchboxLabelDrawer: React.FC = () => {
  const t = useT(), o = hold(mod(t + 0.5), 0.06, 0.36, 0.64, 0.94), dx = 560 * o, K = '#22382c', C = '#f4e8c8', R = '#c9402e', G = '#2f6f52';
  return (
    <AbsoluteFill><Svg bg="#d9c8a0">
      <defs><RG id="g" r={0.85} s={[[0, '#e9dab5'], [1, '#bfa878']]} /><LG id="in" s={[[0, '#a8895a'], [1, '#d9bd8a']]} /></defs><rect width={W} height={H} fill="url(#g)" />{arr(40, (i) => { const q = rnd(i + 2); return <path key={i} d={`M${q() * W} ${q() * H}q${q() * 60} ${q() * 20 - 10} ${q() * 140} 0`} stroke="#a89060" strokeWidth={2} fill="none" opacity={0.35} />; })}
      <g transform="translate(330 250) rotate(-3)">
        <g transform={`translate(${F(dx)} 0)`}><rect x={24} y={36} width={752} height={540} rx={8} fill="#5a4522" opacity={0.3} /><rect x={12} y={10} width={756} height={540} rx={6} fill="#efe0b8" /><rect x={34} y={32} width={712} height={496} fill="url(#in)" /><path d="M34 32H746V74H34Z" fill="#5a4522" opacity={0.3} />
          {arr(11, (i) => { const q = rnd(i + 8), y = 92 + i * 39; return <g key={i} transform={`translate(${410 + (q() - 0.5) * 26} ${y}) rotate(${(q() - 0.5) * 5})`}><rect x={-330} y={-8} width={560} height={17} rx={3} fill={i % 2 ? '#f2ddb0' : '#e6cc98'} /><rect x={-330} y={3} width={560} height={6} fill="#b5935a" opacity={0.5} /><Shuttle x={252} y={0} s={0.66} rot={180} tilt={0.3} spin={i} line={2} pal={{v: '#fff', v2: '#f0dfc0', ln: K, th: K, cork: R, cork2: '#8f2418', band: K}} /></g>; })}</g>
        <rect x={20} y={34} width={800} height={580} rx={10} fill="#5a4522" opacity={0.3} /><rect width={800} height={560} rx={8} fill={C} /><path d="M0 530H800V552Q800 560 792 560H8Q0 560 0 552Z" fill="#5a3f34" /><path d={arr(80, (i) => `M${4 + i * 10} 533v24`).join('')} stroke="#7a5a4a" strokeWidth={3} strokeDasharray="4 4" />
        <rect x={22} y={22} width={756} height={488} fill={R} /><rect x={36} y={36} width={728} height={460} fill={C} /><rect x={46} y={46} width={708} height={440} fill={G} />{arr(24, (i) => <path key={i} d="M0 0L-38 -620H38Z" fill={i % 2 ? '#3f8a66' : G} transform={`translate(400 300) rotate(${i * 15 + t * 30})`} clipPath={undefined} />).filter(() => false)}
        <clipPath id="lb"><rect x={46} y={46} width={708} height={440} /></clipPath><g clipPath="url(#lb)">{arr(24, (i) => <path key={i} d="M0 0L-42 -620H42Z" fill={i % 2 ? '#3f8a66' : G} transform={`translate(400 300) rotate(${i * 15 + t * 30})`} />)}<circle cx={400} cy={280} r={196} fill={C} /><circle cx={400} cy={280} r={196} fill="none" stroke={K} strokeWidth={7} /><circle cx={400} cy={280} r={178} fill="none" stroke={R} strokeWidth={9} /><path d="M46 420H754V486H46Z" fill={R} /><path d="M46 420H754" stroke={K} strokeWidth={6} /><path d="M90 440H300M90 462H250M500 440H710M550 462H710" stroke={C} strokeWidth={8} strokeLinecap="round" />
          {[-1, 1].map((s) => <Racket key={s} x={400 + s * 84} y={214} s={0.56} rot={s * 32} n={9} line={6} ln={K} sw={3} fw={17} pal={{fr: R, fr2: C, gr: G, gr2: K, sh: C, st: K}} />)}<Shuttle x={400} y={212} s={1.1} rot={90} tilt={0.3} spin={0.2} line={2.6} pal={{v: '#fff8e2', v2: '#e6d5ab', ln: K, th: K, cork: R, cork2: '#8f2418', band: K}} /></g>{[[74, 74], [726, 74]].map(([x, y], i) => <path key={i} d={pts(arr(10, (j) => { const b = (j / 10) * TAU - Math.PI / 2, r = j % 2 ? 10 : 25; return [x + Math.cos(b) * r, y + Math.sin(b) * r]; }))} fill={C} />)}<path d="M0 0H800V16H0Z" fill="#fff" opacity={0.3} /></g>
    </Svg><Grain a={0.15} k={0.5} fib={900} dark="#5a4522" /></AbsoluteFill>
  );
};
