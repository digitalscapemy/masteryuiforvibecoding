import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, W, wave} from '../lib';
import {arr, Svg, LG} from './bm';

const CO = ['#1f4fd8', '#ffc928', '#ffffff', '#0f2f8c'];
export const P0413CheeringClapperWave: React.FC = () => {
  const t = useT(), rows = 7, cols = 15;
  return (
    <AbsoluteFill><Svg bg="#123a9c">
      <defs><LG id="c0" s={[[0, '#0c2a7a'], [0.5, '#3f76ff'], [1, '#143fb8']]} x2={1} y2={0} /><LG id="c1" s={[[0, '#c98a00'], [0.5, '#ffe27a'], [1, '#f0ac10']]} x2={1} y2={0} /><LG id="c2" s={[[0, '#b9c7e6'], [0.5, '#ffffff'], [1, '#d5deef']]} x2={1} y2={0} /></defs>
      {arr(rows, (r) => { const y = 120 + r * 172; return <g key={r}>
        <rect x={0} y={y + 66} width={W} height={130} fill={r % 2 ? '#0f3390' : '#153fa8'} /><rect x={0} y={y + 66} width={W} height={10} fill="#0a2468" />
        {arr(cols, (i) => { const x = i * 138 + (r % 2) * 69 - 20, ph = i / cols - r / 9, k = wave(t, 2, -ph), up = 26 * Math.max(0, wave(t, 1, -ph * 1)), a = 7 + 20 * (0.5 - 0.5 * k), c = (i + r * 2) % 3; return (
          <g key={i} transform={`translate(${x} ${y + 60 - up})`}>
            <path d="M-50 40H50L42 150H-42Z" fill={CO[3]} transform={`translate(0 ${up})`} /><rect x={-54} y={22} width={108} height={40} rx={16} fill="#1b49c0" transform={`translate(0 ${up})`} />
            {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 14} 40) rotate(${d * a})`}><rect x={-15} y={-176} width={30} height={176} rx={15} fill={`url(#c${c})`} /><path d="M-15 -120H15M-15 -104H15" stroke={c === 1 ? '#1f4fd8' : '#ffc928'} strokeWidth={7} /><rect x={-9} y={-166} width={5} height={140} rx={2.5} fill="#fff" opacity={0.45} /></g>)}
            {k > 0.9 && arr(3, (j) => <path key={j} d={`M${(j - 1) * 26} -150L${(j - 1) * 44} -184`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={(k - 0.9) * 10} />)}
          </g>); })}</g>; })}
    </Svg></AbsoluteFill>
  );
};
