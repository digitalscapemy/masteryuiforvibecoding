import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, useT, W, wave} from '../lib';
import {Svg, clamp, hold} from './kit0104';
/** Buku akordion kertas di meja: panel mengembang menjadi deretan bangunan malam, tingkap menyala satu demi satu. */
const r0 = mulberry32(187), N = 9, PAN = Array.from({length: N}, (_, i) => ({h: [330, 470, 390, 560, 420, 520, 360, 480, 400][i], r: i % 4, w: Array.from({length: 24}, () => r0()), c: ['#26408f', '#1b2d6b', '#33519f', '#22377c'][i % 4]}));
export const N0187LeporelloCity: React.FC = () => {
  const t = useT(), o = 1 - 0.8 * hold(t, 0.3, 0.5, 0.56, 0.82), pw = 196 * o, dep = Math.sqrt(Math.max(0, 196 ** 2 - pw ** 2)) * 0.34, x0 = 960 - (N * pw) / 2, B = 872, X = (i: number) => x0 + i * pw, Y = (i: number) => B + (i % 2 ? 40 : -4) + (i % 2 ? dep : -dep) * 0.3;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#171f4d,#2c3a80 62%,#4a559f)'}}>
      <Svg>
        {Array.from({length: 70}, (_, i) => <path key={i} d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" transform={`translate(${(i * 293) % 1920} ${30 + ((i * 167) % 560)}) scale(${0.5 + ((i * 7) % 10) / 9})`} fill="#ffe9ad" opacity={0.3 + 0.5 * (0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.13))} />)}
        <circle cx={1560} cy={210} r={106} fill="#f8e7b4" /><circle cx={1526} cy={184} r={20} fill="#e9d294" /><circle cx={1590} cy={240} r={28} fill="#e9d294" /><circle cx={1590} cy={168} r={12} fill="#e9d294" />
        <rect y={800} width={W} height={280} fill="#d98e4a" /><rect y={800} width={W} height={10} fill="#f0b070" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * 320 - 60} ${850 + (i % 4) * 54}h210`} stroke="#b87034" strokeWidth={7} strokeLinecap="round" />)}
        {PAN.map((p, i) => { const a = X(i), b = X(i + 1); return <path key={i} d={`M${a} ${Y(i)}L${b} ${Y(i + 1)}L${b + 46} ${Y(i + 1) + 84}L${a + 46} ${Y(i) + 84}Z`} fill="#8a4a1a" opacity={0.28} />; })}
        {PAN.map((p, i) => { const a = X(i), b = X(i + 1), ya = Y(i), yb = Y(i + 1), sk = (yb - ya) / 196, sx = pw / 196, lit = i % 2; const R = p.h; return <g key={i} transform={`matrix(${sx} ${sk} 0 1 ${a} ${ya})`}>
          <path d={[`M0 0V${-R}H196V0Z`, `M0 0V${-R}L98 ${-R - 90}L196 ${-R}V0Z`, `M0 0V${-R}H50V${-R - 60}H146V${-R}H196V0Z`, `M0 0V${-R}Q98 ${-R - 130} 196 ${-R}V0Z`][p.r]} fill={p.c} stroke="#fff3d6" strokeWidth={7} strokeLinejoin="round" />
          {p.w.slice(0, Math.floor((R - 120) / 62) * 3).map((v, k) => { const on = clamp(0.5 + 3 * (wave(t, 1, v) + 0.25)) ; return <rect key={k} x={26 + (k % 3) * 54} y={-R + 26 + Math.floor(k / 3) * 62} width={36} height={42} rx={p.r === 3 ? 18 : 4} fill={on > 0.5 ? '#ffc94a' : '#101a45'} opacity={on > 0.5 ? 0.55 + 0.45 * on : 1} />; })}
          <path d="M70 0V-66Q98 -96 126 -66V0Z" fill={['#e4574c', '#58b7a5', '#f2a33c'][i % 3]} stroke="#fff3d6" strokeWidth={5} /><circle cx={114} cy={-32} r={4.5} fill="#fff3d6" />
          <path d={`M0 0V${-R - 130}H196V0Z`} fill={lit ? '#0a1238' : '#ffffff'} opacity={lit ? 0.24 * (0.4 + 0.6 * (1 - o)) + 0.06 : 0.06} style={{clipPath: 'none'}} display="none" />
          {lit ? <path d={`M0 0V${-R}H196V0Z`} fill="#070d2e" opacity={0.16 + 0.24 * (1 - o)} /> : null}<path d="M0 -14H196" stroke="#fff3d6" strokeWidth={5} strokeDasharray="12 9" />{i % 3 === 1 && <path d={`M98 ${-R - (p.r === 1 ? 90 : p.r === 2 ? 60 : p.r === 3 ? 64 : 0)}v-50`} stroke="#fff3d6" strokeWidth={6} />}
        </g>; })}
        {[[-1, 130], [1, 1790]].map(([s, x]) => <g key={x} transform={`translate(${x} 900)`}><ellipse rx={74} ry={16} cy={4} fill="#8a4a1a" opacity={0.4} /><path d="M-10 0V-60H10V0Z" fill="#7a4220" /><path d={`M0 -270L70 -150H34L84 -56H-84L-34 -150H-70Z`} fill="#3f8f7c" stroke="#fff3d6" strokeWidth={6} strokeLinejoin="round" transform={`rotate(${1.6 * s * wave(t, 1)})`} /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
