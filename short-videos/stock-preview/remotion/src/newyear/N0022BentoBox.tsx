import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, useT, wave} from '../lib';
import {Dig, Svg, clamp, mod, word} from './kit0104';
/** Kotak bekal Jepun: empat petak nasi dengan digit rumput laut. */
const D = [0, 1, 2, 3].map((i) => word({txt: '2028'[i], font: 'geo', cx: 0, y: -98, h: 196}));
export const N0022BentoBox: React.FC = () => {
  const t = useT(), hop = (i: number) => Math.abs(Math.sin(Math.PI * clamp(mod(t * 2 - i * 0.07) / 0.3))) * 16;
  return (
    <AbsoluteFill style={{background: '#264a7c'}}>
      <Svg>
        {Array.from({length: 8}, (_, j) => Array.from({length: 13}, (_, i) => <g key={`${i}-${j}`} transform={`translate(${i * 160 + (j % 2) * 80} ${j * 140 + 40})`} stroke="#6f93c4" strokeWidth={4} fill="none" opacity={0.55}><path d="M0 -70L80 0L0 70L-80 0Z" /><path d="M0 -44L50 0L0 44L-50 0Z" /><rect x={-9} y={-9} width={18} height={18} fill="#6f93c4" stroke="none" transform="rotate(45)" /></g>))}
        <rect x={124} y={150} width={1690} height={830} rx={70} fill="#0d1f3b" opacity={0.5} />
        <rect x={110} y={120} width={1700} height={830} rx={70} fill="#8e1f1c" /><rect x={110} y={120} width={1700} height={806} rx={70} fill="#c23a2e" /><rect x={146} y={156} width={1628} height={734} rx={44} fill="#2a1210" />
        {D.map((g, i) => { const x = 348 + i * 408, y = 372; return (
          <g key={i}><rect x={x - 186} y={y - 200} width={372} height={404} rx={34} fill="#4a1d18" />
            <g transform={`translate(${x} ${y - hop(i)})`}>
              <rect x={-170} y={-176} width={340} height={360} rx={70} fill="#d9d4c5" /><rect x={-170} y={-184} width={340} height={352} rx={74} fill="#fffdf4" />
              {Array.from({length: 74}, (_, k) => { const q = mulberry32(k + i * 100), a = q() * 300 - 150, b = q() * 310 - 160; return <ellipse key={k} cx={a} cy={b} rx={9} ry={5} fill={k % 2 ? '#eee8d8' : '#fff'} stroke="#ded7c4" strokeWidth={1.4} transform={`rotate(${q() * 180} ${a} ${b})`} />; })}
              <Dig g={g} w={56} c="#9bb0a0" dx={4} dy={7} opacity={0.5} /><Dig g={g} w={54} c="#14261c" /><Dig g={g} w={38} c="#21402e" /><Dig g={g} w={5} c="#4f7a5b" dx={-12} dy={-14} strokeDasharray="34 26" />
            </g></g>); })}
        <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${246 + i * 118} ${742 - hop(i + 4)}) rotate(${wave(t, 1, i * 0.2) * 5})`}><rect x={-54} y={-78} width={108} height={150} rx={28} fill="#d99a24" /><rect x={-54} y={-84} width={108} height={140} rx={28} fill="#ffd25a" /><path d="M-26 -14C-26 -50 30 -50 30 -12C30 20 -6 22 -6 0C-6 -14 12 -14 12 -2" stroke="#e5a62b" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}</g>
        <rect x={580} y={628} width={18} height={250} fill="#3aa357" /><path d={Array.from({length: 9}, (_, k) => `M${560} ${632 + k * 28}l28 -14l0 28Z`).join('')} fill="#57c272" />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${690 + (i % 2) * 130} ${694 + Math.floor(i / 2) * 120 - hop(i + 6)})`}><circle r={58} fill="#2c6a35" />{[0, 1, 2, 3, 4, 5, 6].map((k) => <circle key={k} cx={Math.cos(k * 0.9) * 34} cy={Math.sin(k * 0.9) * 30 - 8} r={27} fill={k % 2 ? '#4fa955' : '#6cc468'} />)}</g>)}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1030 + i * 120} ${742 - hop(i + 8)}) rotate(${-18 + wave(t, 1, i * 0.2 + 0.4) * 5})`}><path d="M-44 70Q-62 -30 0 -84Q62 -30 44 70Q0 92 -44 70Z" fill="#e8623a" /><path d="M-40 40Q0 62 42 40M-48 6Q0 30 50 6M-38 -30Q0 -10 40 -30" stroke="#ffd9c4" strokeWidth={10} fill="none" /><path d="M0 -84L-30 -122L0 -106L30 -122Z" fill="#c53c22" /></g>)}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1452 + i * 106} ${744 - hop(i + 10)}) rotate(${wave(t, 1, i * 0.3) * 9})`}><circle r={51} fill="#a81d2b" cy={6} /><circle r={50} fill={i === 1 ? '#8cc152' : '#e23b46'} /><path d="M-26 -14A30 30 0 0 1 4 -32" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 -40L9 -62L-9 -62Z" fill="#3f8f3a" transform={`rotate(${a}) scale(.8)`} />)}</g>)}
      </Svg>
    </AbsoluteFill>
  );
};
