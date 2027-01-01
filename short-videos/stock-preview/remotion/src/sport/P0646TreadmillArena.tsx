import React from 'react';
import {TAU, useT, W, wave} from '../lib';
import {Box, fr, G, iso, mix, pl, seq, Sv} from './P0601StartCorral';

const p = iso(860, 440, 62), COL = ['#2fe0ff', '#ff5fb0', '#ffc94a', '#7dff9e', '#a98bff'];
/** Lumba maya: barisan treadmill kosong dengan skrin rupa bumi di arena. */
export const P0646TreadmillArena: React.FC = () => {
  const t = useT();
  const Mill = ({y, i}: {y: number; i: number}) => { const c = COL[i], hill = (u: number) => 0.55 + 0.28 * Math.sin(TAU * (u * 1 + 2 * t + i * 0.23)) + 0.12 * Math.sin(TAU * (u * 2 + 4 * t + i * 0.4)), sp = 6 + i; return (
    <g>
      <path d={pl([p(-0.3, y + 1.5), p(5, y + 1.5), p(5.6, y + 1.9), p(0.3, y + 1.9)])} fill="#0b0826" opacity={0.5} />
      <Box p={p} a={[0, y, 0]} s={[4.6, 1.4, 0.34]} c={['#3d3a68', '#221f47', '#2c2958']} />
      <path d={pl([p(0.15, y + 0.2, 0.35), p(4.45, y + 0.2, 0.35), p(4.45, y + 1.2, 0.35), p(0.15, y + 1.2, 0.35)])} fill="#15132f" />
      {seq(9, (k) => { const x = 0.15 + fr(k / 9 + (t * sp) / 1) * 4.3, x1 = Math.min(4.45, x + 0.14); return <path key={k} d={pl([p(x, y + 0.2, 0.36), p(x1, y + 0.2, 0.36), p(x1, y + 1.2, 0.36), p(x, y + 1.2, 0.36)])} fill={c} opacity={0.5} />; })}
      {[0.08, 1.22].map((d) => <path key={d} d={pl([p(0, y + d, 0.36), p(4.6, y + d, 0.36), p(4.6, y + d + 0.1, 0.36), p(0, y + d + 0.1, 0.36)])} fill={c} />)}
      {/* tiang + palang + skrin di hujung x kecil */}
      {[0.1, 1.3].map((d) => <g key={d}><path d={pl([p(0.35, y + d, 0.3), p(0.1, y + d, 2.0)], false)} stroke="#7f7bb8" strokeWidth={13} strokeLinecap="round" /><path d={pl([p(0.15, y + d, 1.72), p(1.5, y + d, 1.5), p(1.62, y + d, 0.34)], false)} stroke="#a7a3da" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>)}
      <Box p={p} a={[-0.12, y - 0.12, 1.95]} s={[0.16, 1.64, 1.15]} c={['#5b57a0', '#2c2958', '#0d0b22']} />
      {(() => { const Q = (u: number, v: number) => p(0.05, y - 0.02 + (1 - u) * 1.44, 2.03 + v); const top = seq(15, (k) => Q(k / 14, hill(k / 14))); return <g><path d={pl([Q(0, 0), Q(1, 0), Q(1, 1), Q(0, 1)])} fill={mix(c, '#0d0b22', 0.72)} /><path d={pl([...top, Q(1, 0), Q(0, 0)])} fill={c} opacity={0.75} /><path d={pl(top, false)} stroke="#fff" strokeWidth={4} fill="none" /><circle cx={Q(0.5, hill(0.5))[0]} cy={Q(0.5, hill(0.5))[1]} r={9} fill="#fff" />{seq(5, (k) => <path key={k} d={pl([Q(0.06 + k * 0.1, 0.9), Q(0.13 + k * 0.1, 0.9), Q(0.13 + k * 0.1, 0.95), Q(0.06 + k * 0.1, 0.95)])} fill="#fff" opacity={k < 1 + 4 * (0.5 + 0.5 * wave(t, 1, i * 0.2)) ? 0.9 : 0.25} />)}</g>; })()}
    </g>); };
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#1a1145'], [0.6, '#2f1a66'], [1, '#150d36']]} /><G id="gl" r s={[[0, '#8f6bff', 0.55], [1, '#8f6bff', 0]]} /></defs>
      <rect width={W} height={1080} fill="url(#b)" /><ellipse cx={900} cy={700} rx={1000} ry={430} fill="url(#gl)" />
      {seq(19, (i) => <g key={i}><path d={pl([p(-9 + i * 1.5, -9), p(-9 + i * 1.5, 18)], false)} stroke="#8a6bff" strokeWidth={2} opacity={0.22} /><path d={pl([p(-12, -9 + i * 1.5), p(18, -9 + i * 1.5)], false)} stroke="#8a6bff" strokeWidth={2} opacity={0.22} /></g>)}
      <Box p={p} a={[-1.3, -2, -0.5]} s={[7.6, 13.2, 0.45]} c={['#2a2260', '#1a1445', '#211a52']} />
      <path d={pl([p(-1.3, -2, -0.04), p(6.3, -2, -0.04), p(6.3, 11.2, -0.04), p(-1.3, 11.2, -0.04)])} fill="none" stroke="#2fe0ff" strokeWidth={6} strokeDasharray="60 30" strokeDashoffset={-90 * 4 * t} />
      {seq(5, (i) => <Mill key={i} y={-1.4 + i * 2.45} i={i} />)}
      {/* papan kedudukan bar terapung */}
      {(() => { const Q = (x: number, z: number) => p(x, -3.4, z); return <g><path d={pl([Q(1, 2.3), Q(7.6, 2.3), Q(7.6, 5), Q(1, 5)])} fill="#120c33" stroke="#8a6bff" strokeWidth={5} />{COL.map((c, i) => { const k = 0.45 + 0.4 * Math.sin(TAU * (t + i * 0.21)) * 0.8 + i * 0.03; return <g key={i}><path d={pl([Q(1.9, 4.6 - i * 0.46), Q(7.2, 4.6 - i * 0.46), Q(7.2, 4.36 - i * 0.46), Q(1.9, 4.36 - i * 0.46)])} fill="#2c2464" /><path d={pl([Q(1.9, 4.6 - i * 0.46), Q(1.9 + 5.3 * k, 4.6 - i * 0.46), Q(1.9 + 5.3 * k, 4.36 - i * 0.46), Q(1.9, 4.36 - i * 0.46)])} fill={c} /><circle cx={Q(1.5, 4.48 - i * 0.46)[0]} cy={Q(1.5, 4.48 - i * 0.46)[1]} r={10} fill={c} /></g>; })}</g>; })()}
    </Sv>
  );
};
