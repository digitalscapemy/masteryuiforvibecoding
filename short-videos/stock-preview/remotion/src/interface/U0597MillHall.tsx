// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** kincir air menjana kuasa dewan data | roda air berputar, sungai mengalir | sungai | sisi | krayon | hijau, biru | kiri */
export const U0597MillHall: React.FC = () => {
  const t = useT();
  const cr = (d, c, w = 12, k = 0, o = 0.92) => <g key={k}><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o * 0.55} /><path d={d} stroke={c} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray="13 3 21 4 7 3" /></g>, hat = (d, id) => <g><path d={d} fill="#fbf6e8" /><path d={d} fill={`url(#${id})`} /></g>;
  const hp = (id, c, r, w = 9) => <pattern id={id} width="52" height="14" patternUnits="userSpaceOnUse" patternTransform={`rotate(${r})`}><rect width="52" height="14" fill={c} opacity=".38" /><path d="M0 4Q13 1 26 5T52 4M0 11Q13 14 26 10T52 11" stroke={c} strokeWidth={w * 0.5} fill="none" strokeDasharray="17 2 11 3" /></pattern>;
  const X = 1090, Y = 700, R0 = 190, wa = 360 * t;
  return (
    <AbsoluteFill style={{background: '#fbf6e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>{hp('g1', '#8cc46a', -18)}{hp('g2', '#5fa552', 12)}{hp('bl', '#4f9fd6', 4)}{hp('sk', '#a9d6ee', -8)}{hp('rd', '#e0604a', 30)}{hp('wl', '#f2c05a', 84)}{hp('gy', '#8f8a86', 78)}{hp('br', '#9a6a40', 62)}</defs><rect width={W} height={H} fill="#fbf6e8" />{A(13, (i) => cr(`M${60 + i * 150} ${60 + (i * 47) % 150}q60 -16 ${120 + (i % 3) * 20} 0`, '#a9d6ee', 13, i, 0.5))}<g transform={`translate(1640 190) rotate(${30 * wave(t, 1)})`}><circle r={74} fill="url(#wl)" />{cr('M74 0A74 74 0 1 1 73 -4', '#f2a93a', 12)}{A(10, (i) => <g key={i} transform={`rotate(${i * 36})`}>{cr('M98 0H138', '#f2a93a', 13)}</g>)}</g>
        {[0, 1].map((i) => { const u = fr(i / 2 + t); return <g key={i} transform={`translate(${-200 + u * 2320} ${170 + i * 110})`}><path d="M-110 30a36 36 0 0 1 8 -70a62 62 0 0 1 112 -14a46 46 0 0 1 74 42a26 26 0 0 1 -4 42Z" fill="#fff" />{cr('M-110 30a36 36 0 0 1 8 -70a62 62 0 0 1 112 -14a46 46 0 0 1 74 42a26 26 0 0 1 -4 42Z', '#7fb4d8', 10)}</g>; })}
        {hat('M0 640Q300 440 640 590Q900 480 1180 560Q1500 430 1920 600V860H0Z', 'g1')}{cr('M-10 640Q300 440 640 590Q900 480 1180 560Q1500 430 1930 600', '#6fae55', 13)}{hat('M0 780Q500 690 900 770H1920V1080H0Z', 'g2')}{cr('M-10 780Q500 690 900 770', '#3f8a44', 13)}
        {hat('M1180 470H1690V850H1180Z', 'wl')}{cr('M1180 850V470H1690V850', '#b9792c', 13)}{hat('M1140 480L1290 330H1590L1740 480Z', 'rd')}{cr('M1140 480L1290 330H1590L1740 480Z', '#b23a2a', 14)}{[0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${1290 + j * 98} 540)`}><rect width={74} height={230} fill="#3f5f7f" />{cr('M0 0H74V230H0Z', '#26405c', 9)}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{cr(`M14 ${26 + i * 44}H40`, '#a9d6ee', 9)}<circle cx={58} cy={26 + i * 44} r={8} fill={i % 2 ? '#ffe06a' : '#8ff08a'} opacity={0.6 + 0.4 * wave(t, 3, (i + j * 2) * 0.17)} /></g>)}</g>)}
        {hat('M760 560H1010V590H760Z', 'br')}{cr('M700 556H1040M700 592H1040M760 592V860M900 592V700', '#7a4f2a', 12)}<path d="M690 560H1040V582H690Z" fill="#4f9fd6" />{cr('M700 568H1040', '#2f7fb8', 8)}<path d="M700 574H1040" stroke="#e6f6ff" strokeWidth={8} strokeLinecap="round" strokeDasharray="36 54" strokeDashoffset={-90 * 6 * t} />
        <g transform={`translate(${X} ${Y}) rotate(${wa})`}>{A(12, (i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M${R0 - 34} -40H${R0 + 24}V-6H${R0 - 34}Z`} fill="url(#br)" />{cr(`M${R0 - 34} -40H${R0 + 24}V-6H${R0 - 34}`, '#7a4f2a', 9)}{i % 2 === 0 && cr(`M0 0H${R0 - 30}`, '#9a6a40', 15, 1)}</g>)}{cr(`M${R0} 0A${R0} ${R0} 0 1 1 ${R0 - 0.1} -4`, '#7a4f2a', 17)}{cr(`M${R0 - 44} 0A${R0 - 44} ${R0 - 44} 0 1 1 ${R0 - 44.1} -4`, '#9a6a40', 13)}<circle r={26} fill="#e0604a" />{cr('M26 0A26 26 0 1 1 25.9 -2', '#7a4f2a', 10)}</g>
        <path d="M1036 566Q1130 560 1290 620" stroke="none" fill="none" />{[0, 1, 2].map((i) => <path key={i} d={`M1036 ${568 + i * 9}Q${1230 - i * 24} ${560 + i * 10} ${1294 - i * 20} 690Q${1306 - i * 20} 780 ${1290 - i * 18} 880`} stroke={['#4f9fd6', '#8fd0f0', '#e6f6ff'][i]} strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="44 22" strokeDashoffset={-66 * (7 + i) * t} />)}
        {hat('M0 900Q300 860 620 890T1240 880T1920 900V1010Q1500 980 1000 1000T0 1010Z', 'bl')}{A(4, (i) => <path key={i} d={`M-300 ${906 + i * 28}` + A(16, () => 'q40 -20 80 0t80 0').join('')} stroke={['#2f7fb8', '#e6f6ff', '#4f9fd6', '#2f7fb8'][i]} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="118 42" transform={`translate(${160 * fr(t * (3 + i % 2))} 0)`} opacity={0.85} />)}
        {hat('M0 1000Q500 970 1000 996T1920 990V1080H0Z', 'g1')}{A(17, (i) => { const r = mulberry32(i + 5), x = 40 + i * 114 + r() * 50, y = 1060, h = 50 + r() * 34; return <g key={i} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 2, i * 0.2)})`}>{cr(`M0 10V${-h}`, '#3f8a44', 9)}{A(5, (j) => <circle key={j} cx={15 * Math.cos(j * TAU / 5)} cy={-h + 15 * Math.sin(j * TAU / 5)} r={10} fill={['#e0604a', '#f2a93a', '#c98fd6'][i % 3]} />)}<circle cy={-h} r={8} fill="#fff2b0" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
