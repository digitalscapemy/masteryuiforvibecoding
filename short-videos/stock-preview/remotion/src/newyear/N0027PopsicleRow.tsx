import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Dig, Svg, word} from './kit0104';
/** Empat aiskrim batang potongan kertas dengan digit; titisan cair turun dan membeku semula. */
const D = [0, 1, 2, 3].map((i) => word({txt: '2028'[i], font: 'geo', cx: 0, y: -150, h: 220})), C = [['#ff6b6b', '#ff9b8f', '#c9424d'], ['#2ec4b6', '#7be0d2', '#178f86'], ['#ffa62b', '#ffcb69', '#cf7710'], ['#6a7ff0', '#a3b1ff', '#4354b8']];
export const N0027PopsicleRow: React.FC = () => {
  const t = useT();
  const body = (d: number[]) => `M-150 -130C-150 -300 150 -300 150 -130L150 190C150 ${196 + d[4]} 112 ${200 + d[4]} 108 190Q96 176 84 190C80 ${204 + d[3]} 44 ${204 + d[3]} 40 190Q26 174 12 190C8 ${212 + d[2]} -34 ${212 + d[2]} -38 190Q-50 176 -62 190C-66 ${202 + d[1]} -98 ${202 + d[1]} -102 190Q-126 174 -150 190Z`;
  return (
    <AbsoluteFill style={{background: '#ffe3c2'}}>
      <Svg>
        <circle cx={960} cy={560} r={430} fill="#ffd199" /><circle cx={960} cy={560} r={330} fill="#ffbe7b" />
        {[0, 1, 2, 3].map((k) => { const y = 740 + k * 92, col = ['#8fd3e0', '#5db8cf', '#3696b8', '#237299'][k], w = (x: number) => y + 22 * Math.sin(x / 130 + k * 1.3 + TAU * t * (k % 2 ? 1 : -1)); const d = `M-20 1100${Array.from({length: 50}, (_, i) => `L${i * 40 - 20} ${w(i * 40).toFixed(1)}`).join('')}L1960 1100Z`; return <g key={k}><path d={d} fill="#0b3a55" opacity={0.18} transform="translate(0 -9)" /><path d={d} fill={col} /></g>; })}
        {D.map((g, i) => { const x = 330 + i * 420, a = wave(t, 1, i * 0.18) * 2.6, dr = [0, 1, 2, 3, 4].map((k) => 26 + 46 * (0.5 + 0.5 * wave(t, 1, i * 0.23 + k * 0.31))); return (
          <g key={i} transform={`translate(${x} ${500 + wave(t, 1, i * 0.18 + 0.25) * 12}) rotate(${a} 0 420)`}>
            <g transform="translate(14 20)" fill="#5a2a10" opacity={0.25}><path d={body(dr)} /><rect x={-34} y={180} width={68} height={250} rx={34} /></g>
            <rect x={-34} y={160} width={68} height={262} rx={34} fill="#e9bd83" /><rect x={-34} y={160} width={22} height={262} rx={11} fill="#f6d6a6" />
            <path d={body(dr)} fill={C[i][0]} /><path d="M-126 -126C-126 -268 126 -268 126 -126L126 170L-126 170Z" fill={C[i][1]} opacity={0.55} /><path d="M-118 -120C-118 -210 -70 -232 -40 -236C-84 -196 -84 -120 -84 -60L-84 100Q-102 120 -118 100Z" fill="#fff" opacity={0.5} />
            <Dig g={g} w={56} c={C[i][2]} dx={6} dy={9} opacity={0.6} /><Dig g={g} w={54} c="#fffaf0" />
          </g>); })}
        {[[140, 150], [1760, 210], [1500, 110]].map(([x, y], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 26} ${y})`}><path d="M-90 30C-130 30 -126 -22 -82 -18C-76 -66 -8 -70 6 -30C40 -58 92 -34 80 6C112 8 110 32 84 32Z" fill="#a3603a" opacity={0.15} transform="translate(8 12)" /><path d="M-90 30C-130 30 -126 -22 -82 -18C-76 -66 -8 -70 6 -30C40 -58 92 -34 80 6C112 8 110 32 84 32Z" fill="#fff8ee" /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
