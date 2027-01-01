// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';


const INK = '#0d0f1a', r = mulberry32(274);
const UP = [[[0, -20], [60, -190], [170, -300], [210, -170], [120, -70]], [[170, -300], [330, -400], [380, -260], [210, -170]], [[330, -400], [520, -420], [560, -290], [380, -260]], [[520, -420], [620, -350], [610, -220], [560, -290]], [[120, -70], [210, -170], [380, -260], [400, -130], [230, -40]], [[380, -260], [560, -290], [610, -220], [540, -110], [400, -130]], [[0, -20], [120, -70], [230, -40], [110, 30], [0, 20]], [[230, -40], [400, -130], [540, -110], [430, -10], [290, 30], [110, 30]]];
const LO = [[[0, 20], [110, 30], [170, 120], [80, 170], [0, 90]], [[110, 30], [290, 30], [330, 130], [170, 120]], [[290, 30], [430, 10], [470, 130], [400, 220], [330, 130]], [[170, 120], [330, 130], [300, 260], [190, 250], [80, 170]], [[330, 130], [400, 220], [370, 330], [300, 260]], [[190, 250], [300, 260], [370, 330], [330, 420], [240, 360]], [[80, 170], [190, 250], [240, 360], [140, 310]]];
const CU = ['#2a6be0', '#3f9bff', '#7a3fe0', '#ffb52e', '#16b5c9', '#5a2fd0', '#1f4fc0', '#ff8f2e'], CL = ['#7a3fe0', '#16b5c9', '#ffb52e', '#2a6be0', '#ff8f2e', '#ffd76a', '#5a2fd0'];
const BG = []; for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { const q = (a, b) => [a * 180 - 40 + ((a * 67 + b * 41) % 80), b * 160 - 50 + ((a * 31 + b * 73) % 80)]; BG.push([[q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)], r(), i, j]); }
const pd = (p) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z', ctr = (p) => [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length];
/** Rama-rama bersayap litar mengepak perlahan, kaca warna berbingkai hitam. */
export const Z0274CircuitButterfly: React.FC = () => {
  const t = useT();
  const f = 0.64 + 0.36 * wave(t, 3), sk = 0.12 * wave(t, 3, 0.25), wg = (L, C, s, k0) => L.map((p0, i) => { const p = p0.map(([x, y]) => [x * f * s, y + x * sk]), [cx, cy] = ctr(p), d = Math.hypot(...ctr(p0)) / 700, g = pulse(t * 3 % 1, d % 1, 0.13); return <g key={k0 + i}><path d={pd(p)} fill={C[i]} /><path d={pd(p.map(([x, y]) => [cx + (x - cx) * 0.72, cy + (y - cy) * 0.72]))} fill="#fff" opacity={0.16 + g * 0.55} /><path d={pd(p)} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d={`M${p[0][0]} ${p[0][1]}L${cx} ${p[0][1] + (cy - p[0][1]) * 0.4}L${cx} ${cy}`} stroke={INK} strokeWidth={5} fill="none" /><circle cx={cx} cy={cy} r={11 + g * 6} fill={g > 0.3 ? '#fff6c9' : '#ffd76a'} stroke={INK} strokeWidth={5} /></g>; });
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="gl"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.9" /><stop offset="0.5" stopColor="#ffe3a0" stopOpacity="0.3" /><stop offset="1" stopColor="#ffe3a0" stopOpacity="0" /></radialGradient></defs><rect width={W} height={H} fill={INK} />
{BG.map(([p, s, i, j], k) => <path key={k} d={pd(p)} fill={['#f6e3b4', '#fdf2d4', '#d6ecd9', '#f3cfa4', '#c5e3ea'][Math.floor(s * 5)]} opacity={0.72 + 0.26 * wave(t, 1, i * 0.07 - j * 0.09)} stroke={INK} strokeWidth={9} strokeLinejoin="round" />)}<circle cx={960} cy={540} r={640} fill="url(#gl)" opacity={0.75 + 0.2 * wave(t, 3)} />
<g transform={`translate(960 ${560 - 26 * wave(t, 3, 0.1)}) rotate(${4 * wave(t, 1)}) scale(1.14)`}>{wg(LO, CL, 1, 'a')}{wg(LO, CL, -1, 'b')}{wg(UP, CU, 1, 'c')}{wg(UP, CU, -1, 'd')}
<g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-10 -96Q-60 -220 -130 -250M10 -96Q60 -220 130 -250" fill="none" strokeWidth={9} strokeLinecap="round" /><circle cx={-134} cy={-252} r={15} fill="#ffb52e" /><circle cx={134} cy={-252} r={15} fill="#ffb52e" /><path d="M-26 -60Q-30 -110 0 -112Q30 -110 26 -60Z" fill="#ff8f2e" /><path d="M-28 -60H28L32 40H-32Z" fill="#ffb52e" /><path d="M-28 -60H28L30 -12H-30Z" fill="#16b5c9" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-28 + i * 4} ${40 + i * 38}H${28 - i * 4}L${25 - i * 4} ${78 + i * 38}H${-25 + i * 4}Z`} fill={['#2a6be0', '#ffd76a'][i % 2]} />)}<circle cx={-12} cy={-88} r={7} fill="#fff" strokeWidth={5} /><circle cx={12} cy={-88} r={7} fill="#fff" strokeWidth={5} /></g></g>
    </svg></AbsoluteFill>
  );
};
