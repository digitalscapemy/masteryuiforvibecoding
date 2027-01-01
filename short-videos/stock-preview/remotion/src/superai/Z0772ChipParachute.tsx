import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** cip turun perlahan dengan payung terjun | hanyut turun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const K = '#16161c', sw = 9 * wave(t, 2), X = 700 + 60 * wave(t, 1), Y = 420 + 26 * wave(t, 2, 0.25), cloud = (x: number, y: number, s: number, i: number) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 40C-200 40 -200 -30 -140 -30C-130 -90 -40 -100 -20 -56C20 -100 110 -80 104 -24C160 -30 170 40 116 40Z" fill="#fff" stroke={K} strokeWidth={11} strokeLinejoin="round" /><path d="M-90 -10q20 -30 54 -12M30 -20q22 -20 44 0" stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
return <>
  <rect width={W} height={H} fill="#39b8ee" />{N(28).flatMap((j) => N(49).map((i) => <circle key={`${i}${j}`} cx={i * 40 + (j % 2) * 20} cy={mod(j * 40 - 80 * t * 4, 1120) - 20} r={2.5 + 9 * mod(j * 40 - 80 * t * 4, 1120) / 1120} fill="#1f8fd0" />))}
  {N(5).map((i) => cloud([260, 1560, 1180, 1790, 420][i], 1260 - mod(i * 290 + 1450 * t, 1450), [0.9, 1.25, 0.75, 0.8, 0.6][i], i))}{N(12).map((i) => { const y = 1200 - mod(i * 233 + 1300 * 2 * t, 1300); return <path key={i} d={`M${80 + (i * 367) % 1800} ${y}v${60 + (i % 3) * 40}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />; })}
  <g transform={`translate(${X} ${Y}) rotate(${sw})`}>{[-330, -215, -90, 90, 215, 330].map((x, i) => <path key={i} d={`M${x} ${-20 + Math.abs(x) * 0.02}L${x * 0.28} 372`} stroke={K} strokeWidth={6} />)}
    <path d="M-350 -10C-350 -260 -180 -360 0 -360S350 -260 350 -10Q292 -64 233 -10Q175 -64 117 -10Q58 -64 0 -10Q-58 -64 -117 -10Q-175 -64 -233 -10Q-292 -64 -350 -10Z" fill="#fff" stroke={K} strokeWidth={14} strokeLinejoin="round" />{[[-350, -233, -230, -150], [-117, 0, -75, 0], [117, 233, 75, 150]].map(([a, b, p, q], i) => <path key={i} d={`M${a} -10C${a} -230 ${p} -350 0 -360C${q} -350 ${b} -230 ${b} -10Q${(a + b) / 2} -64 ${a} -10Z`} fill={['#ef3340', '#ef3340', '#ef3340'][i]} stroke={K} strokeWidth={9} strokeLinejoin="round" />)}<path d="M-290 -130Q-240 -250 -140 -300" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.85} /><circle cy={-362} r={17} fill="#ffd21f" stroke={K} strokeWidth={8} />
    <g transform={`translate(0 470) rotate(${-sw * 1.5})`}>{N(6).map((i) => <g key={i} stroke={K} strokeWidth={6}><rect x={-88 + i * 32} y={-136} width={17} height={34} fill="#ffd21f" /><rect x={-88 + i * 32} y={102} width={17} height={34} fill="#ffd21f" /><rect x={-136} y={-88 + i * 32} width={34} height={17} fill="#ffd21f" /><rect x={102} y={-88 + i * 32} width={34} height={17} fill="#ffd21f" /></g>)}<rect x={-106} y={-106} width={212} height={212} rx={22} fill="#26324f" stroke={K} strokeWidth={12} /><rect x={-64} y={-64} width={128} height={128} rx={14} fill="#39b8ee" stroke={K} strokeWidth={9} />{[-25, 25].map((x) => <ellipse key={x} cx={x} cy={-8} rx={10} ry={15 * (1 - 0.9 * pulse(mod(t * 3), 0.5, 0.03))} fill={K} />)}<path d="M-20 24Q0 42 20 24" stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-82} cy={-82} r={9} fill="#ffd21f" /></g></g>
  <Gr c={K} o={0.06} n={400} />
</>;
};

export const Z0772ChipParachute: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
