// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** roda penukar haba berputar | roda sarang berputar, udara panas dan sejuk | saluran udara | depan | mekanikal 3D | tembaga, biru | kiri */
export const U0571ExchangerWheel: React.FC = () => {
  const t = useT();
  const X = 1310, Y = 540, air = (y, c, dir, i) => { const n = 260; return <path key={`${y}${i}`} d={`M700 ${y}` + A(25, (j) => `L${700 + j * 52} ${(y + 12 * Math.sin(j * 0.5 + TAU * t * 2 * -dir + i)).toFixed(1)}`).join('')} stroke={c} strokeWidth={10} strokeLinecap="round" fill="none" strokeDasharray="120 140" strokeDashoffset={-dir * n * 4 * t + i * 83} opacity={0.75} />; };
  return (
    <AbsoluteFill style={{background: '#122031'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.68" cy="0.5" r="0.8" c="#27405a,#182a3f,#101b2a" /><LG id="rim" c="#f2c19a,#b8693c,#6f3a20,#d08a5a" /><RG id="hub" cx="0.38" cy="0.34" r="0.8" c="#ffe3c9,#c97a48,#5f2f18" /><LG id="tint" c="#ff8a4a88,#ff8a4a33,#4fb0ff33,#3f9dff99" /><pattern id="hc" width="28" height="48.5" patternUnits="userSpaceOnUse"><path d="M14 0V8L0 16V32L14 40V48.5M14 8L28 16V32L14 40" stroke="#5a2f1a" strokeWidth="3.5" fill="none" /></pattern><clipPath id="up"><rect x="600" y="0" width="1320" height="520" /></clipPath><clipPath id="dn"><rect x="600" y="560" width="1320" height="520" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" /><g><rect x={820} y={50} width={980} height={980} rx={34} fill="#3a4f66" /><rect x={820} y={50} width={980} height={980} rx={34} fill="none" stroke="#7f97ad" strokeWidth={8} /><rect x={850} y={80} width={920} height={920} rx={20} fill="#1c2c3f" />{[[850, 90], [1770, 90], [850, 990], [1770, 990]].map(([x, y], i) => <circle key={i} cx={x + (i % 2 ? -22 : 22)} cy={y + (i > 1 ? -12 : 12)} r={11} fill="#9fb3c6" />)}</g>
        <circle cx={X} cy={Y} r={446} fill="url(#rim)" /><circle cx={X} cy={Y} r={416} fill="#3d2013" /><g transform={`rotate(${360 * t} ${X} ${Y})`}><circle cx={X} cy={Y} r={410} fill="#c4774a" />{A(5, (i) => <circle key={i} cx={X} cy={Y} r={380 - i * 62} fill="none" stroke="#e7a67a" strokeWidth={5} opacity={0.5} />)}<circle cx={X} cy={Y} r={410} fill="url(#hc)" />{A(8, (i) => <g key={i} transform={`translate(${X} ${Y}) rotate(${i * 45})`}><path d="M-13 -60L-9 -412H9L13 -60Z" fill="#f0bd95" stroke="#5a2f1a" strokeWidth={4} /></g>)}{A(24, (i) => <circle key={i} cx={X + 430 * Math.cos(i * TAU / 24)} cy={Y + 430 * Math.sin(i * TAU / 24)} r={8} fill="#5a2f1a" />)}</g><circle cx={X} cy={Y} r={412} fill="url(#tint)" />
        <path d={`M850 ${Y - 20}H1770V${Y + 20}H850Z`} fill="#54697f" /><path d={`M850 ${Y - 20}H1770V${Y - 10}H850Z`} fill="#8fa5b9" /><circle cx={X} cy={Y} r={74} fill="url(#hub)" stroke="#5a2f1a" strokeWidth={6} />{A(6, (i) => <circle key={i} cx={X + 50 * Math.cos(i * TAU / 6 + TAU * t)} cy={Y + 50 * Math.sin(i * TAU / 6 + TAU * t)} r={8} fill="#5a2f1a" />)}
        <g clipPath="url(#up)">{A(5, (i) => air(170 + i * 74, ['#ffb27a', '#ff8a4a'][i % 2], 1, i * 2))}</g><g clipPath="url(#dn)">{A(5, (i) => air(614 + i * 74, ['#8fd0ff', '#4fb0ff'][i % 2], -1, i * 2))}</g>
        <g transform="translate(1700 930)"><rect x={-50} y={-34} width={100} height={68} rx={10} fill="#8fa5b9" /><circle r={24} fill="#27405a" /><g transform={`rotate(${360 * 9 * t})`}><path d="M-4 -20H4V20H-4ZM-20 -4V4H20V-4Z" fill="#f0bd95" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
