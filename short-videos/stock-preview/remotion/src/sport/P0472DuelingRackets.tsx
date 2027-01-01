import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {arr, Shuttle, Racket, rally, swing, swingHit, Svg} from './bm';

const N = 6, X0 = 470, X1 = 1450;
export const P0472DuelingRackets: React.FC = () => {
  const t = useT(), s = rally(t, N, X0, X1, 520, 330), a = swing(t, N, 0), b = swing(t, N, 1), h0 = swingHit(t, N, 0), h1 = swingHit(t, N, 1);
  const K = '#22202c';
  return (
    <AbsoluteFill>
      <Svg bg="#ffd66b">
        <rect x={0} width={W / 2} height={H} fill="#ff8f6b" /><rect x={W / 2} width={W / 2} height={H} fill="#6cc4ee" />
        {arr(13, (i) => <path key={i} d={`M${W / 2} 560L${W / 2 + Math.cos((i / 13) * TAU + t * TAU / 13) * 2200} ${560 + Math.sin((i / 13) * TAU + t * TAU / 13) * 2200}L${W / 2 + Math.cos(((i + 0.5) / 13) * TAU + t * TAU / 13) * 2200} ${560 + Math.sin(((i + 0.5) / 13) * TAU + t * TAU / 13) * 2200}Z`} fill="#fff" opacity={0.13} />)}
        <path d={`M0 905H${W}V${H}H0Z`} fill="#2f9e6b" stroke={K} strokeWidth={9} /><path d={`M0 965H${W}`} stroke="#fff" strokeWidth={14} />
        <g stroke={K}>
          <path d={arr(9, (i) => `M${W / 2 - 64 + i * 16} 640V800`).join('') + arr(9, (i) => `M${W / 2 - 64} ${640 + i * 20}h128`).join('')} strokeWidth={3} />
          <rect x={W / 2 - 74} y={612} width={148} height={30} fill="#fff" strokeWidth={8} /><rect x={W / 2 - 12} y={600} width={24} height={330} rx={8} fill="#f2b632" strokeWidth={8} />
        </g>
        {[[X0, a, h0, 1], [X1, b, h1, -1]].map(([x, w, h, d], i) => (
          <g key={i} transform={`translate(${x - d * 90} ${900 + 8 * wave(t, 6, i / 2)}) rotate(${d * (w * 46 - 6)}) translate(0 -455)`}>
            <Racket x={0} y={0} s={1.02} n={13} line={6} ln={K} sw={2.4} fw={16} pal={i ? {fr: '#2f6fd6', fr2: '#ffe066', gr: '#274b8f', gr2: '#16305f', sh: '#eef3ff'} : {fr: '#e23d3d', fr2: '#fff', gr: '#8c2430', gr2: '#5b1420', sh: '#ffe9d9'}} />
            <g opacity={h}>{arr(8, (k) => <path key={k} d={`M${Math.cos((k / 8) * TAU) * 130} ${Math.sin((k / 8) * TAU) * 130}L${Math.cos((k / 8) * TAU) * 205} ${Math.sin((k / 8) * TAU) * 205}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" />)}</g>
          </g>
        ))}
        <ellipse cx={s.x} cy={1000} rx={60} ry={12} fill={K} opacity={0.25} />
        <Shuttle x={s.x} y={s.y} s={1.75} rot={s.rot} tilt={0.25} spin={TAU * 2 * t} line={3.2} pal={{ln: K, th: K, v2: '#d5e2ee', band: '#e23d3d'}} />
      </Svg>
    </AbsoluteFill>
  );
};
