import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Svg, hold, mod, sm} from './kit0104';
/** Cat air: bunga snowdrop menolak salji, naik dan mengangguk. */
const S0 = [[300, 870, 1.0], [470, 930, 1.35], [640, 860, 0.9], [830, 950, 1.5], [1020, 880, 1.05], [1210, 940, 1.4], [1400, 870, 0.95], [1570, 935, 1.3], [1740, 880, 1]].map(([x, y, s], i) => ({x, y, s, d: (i % 3) * 0.03 + i * 0.008, f: i % 2 ? 1 : -1})).sort((a, b) => a.y - b.y);
export const N0083SnowdropRise: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#cfdfe9,#e9eff0 50%,#f4efe6)'}}>
      <Svg>
        <defs><radialGradient id="wc"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.7" stopColor="#f4f8fb" /><stop offset="1" stopColor="#c6d8e6" /></linearGradient><linearGradient id="lfg" x1="0" x2="1"><stop offset="0" stopColor="#8fbf92" /><stop offset="1" stopColor="#4f8f70" /></linearGradient></defs>
        {Array.from({length: 26}, (_, i) => <ellipse key={i} cx={(i * 397) % 1920} cy={120 + ((i * 173) % 560)} rx={120 + (i % 5) * 50} ry={70 + (i % 4) * 34} fill={['#a8c4d8', '#c5d8cf', '#e6d5cf', '#b9cfe0'][i % 4]} opacity={0.13} />)}
        {Array.from({length: 11}, (_, i) => { const x = 60 + i * 190, h = 420 + (i % 4) * 90; return <g key={i} opacity={0.28}><path d={`M${x - 11} 760L${x - 5} ${760 - h}L${x + 5} ${760 - h}L${x + 12} 760Z`} fill="#7f97a8" />{[0.35, 0.52, 0.68, 0.82].map((f, j) => <path key={j} d={`M${x} ${760 - h * f}q${(j % 2 ? 1 : -1) * 50} -30 ${(j % 2 ? 1 : -1) * 84} -90`} stroke="#7f97a8" strokeWidth={7 - j} fill="none" />)}</g>; })}
        <circle cx={1400} cy={240} r={210} fill="url(#wc)" /><circle cx={1400} cy={240} r={64} fill="#fff6de" />
        <path d="M0 760Q300 690 640 745T1260 720T1920 750V1090H0Z" fill="#e3ecf2" /><path d="M0 800Q400 740 800 790T1920 780V1090H0Z" fill="#f2f7fa" />
        {S0.map((p, i) => { const k = 1 - hold(t, 0.34 + p.d, 0.52 + p.d, 0.56 + p.d, 0.86 + p.d), n = wave(t, 2, -p.x / 1500) * 5, h = 290 * p.s * (0.12 + 0.88 * k), top = p.y - h, op = sm(0.35, 1, k), cx = p.x + p.f * 52 * p.s * k; return (
          <g key={i}>
            <clipPath id={`sn${i}`}><rect x={p.x - 260} y={-50} width={520} height={p.y + 50} /></clipPath>
            <g clipPath={`url(#sn${i})`}>
              {[-1, 1].map((s) => <path key={s} d={`M${p.x + s * 7} ${p.y + 20}C${p.x + s * 20} ${p.y - h * 0.4} ${p.x + s * 40 * p.s} ${p.y - h * 0.62} ${p.x + s * (66 * p.s + n)} ${p.y - h * 0.74}C${p.x + s * 48 * p.s} ${p.y - h * 0.45} ${p.x + s * 34} ${p.y - h * 0.2} ${p.x + s * 24} ${p.y + 20}Z`} fill="url(#lfg)" opacity={0.92} />)}
              <path d={`M${p.x} ${p.y + 20}C${p.x} ${p.y - h * 0.6} ${p.x + p.f * 6} ${top - 16} ${cx - p.f * 14} ${top - 6}Q${cx} ${top} ${cx} ${top + 22 * p.s}`} stroke="#6fa57c" strokeWidth={7 * p.s} fill="none" strokeLinecap="round" />
              <g transform={`translate(${cx} ${top + 18 * p.s}) rotate(${n * 1.5 + p.f * -6}) scale(${p.s * (0.45 + 0.55 * k)})`}><ellipse cy={6} rx={11} ry={14} fill="#5c9a68" />{[[-34, 1], [34, 1], [0, 0]].map(([a, b], j) => <g key={j} transform={`translate(0 14) rotate(${a * (0.25 + 0.75 * op)})`}><path d={b ? 'M0 0C-27 26 -27 78 0 100C27 78 27 26 0 0Z' : 'M0 0C-22 22 -24 62 0 74C24 62 22 22 0 0Z'} fill="url(#pt)" stroke="#a9c0d0" strokeWidth={2} /></g>)}<path d="M-14 74Q0 62 14 74L8 86Q0 76 -8 86Z" fill="#6fb07a" /><path d="M0 14C-20 34 -20 80 0 96C20 80 20 34 0 14Z" fill="#fff" stroke="#b7cad8" strokeWidth={2} opacity={0.95} /></g>
            </g>
            <ellipse cx={p.x} cy={p.y + 6} rx={92 * p.s} ry={26 * p.s} fill="#fbfdff" /><path d={`M${p.x - 80 * p.s} ${p.y + 2}Q${p.x - 20} ${p.y - 17 * p.s} ${p.x + 74 * p.s} ${p.y + 2}`} stroke="#c5d6e3" strokeWidth={4} fill="none" opacity={0.7} />
          </g>); })}
        <path d="M0 1000Q500 950 960 1005T1920 985V1090H0Z" fill="#fff" />
        {Array.from({length: 70}, (_, i) => { const q = mod(t * (1 + (i % 2)) + i * 0.137); return <circle key={i} cx={((i * 283) % 1920) + 30 * Math.sin(TAU * (q + i * 0.21))} cy={-20 + q * 1120} r={3 + (i % 5) * 1.7} fill="#fff" opacity={0.9} />; })}
      </Svg>
    </AbsoluteFill>
  );
};
