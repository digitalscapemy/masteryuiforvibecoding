import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kuilt tampalan: petak kain terbalik berombak menunjukkan ayam, itik, angsa, puyuh, ayam belanda. */
const CO = ['#b5372f', '#2f5f8f', '#f3e6cb', '#d99a3a', '#4f7a5a'], SZ = 240;
const PT = (k: number, c: string, d: string) => <pattern id={'q' + k} width={40} height={40} patternUnits="userSpaceOnUse"><rect width={40} height={40} fill={c} />{k % 3 === 0 ? <circle cx={20} cy={20} r={7} fill={d} /> : k % 3 === 1 ? <path d="M0 10H40M0 30H40" stroke={d} strokeWidth={5} /> : <path d="M0 0L40 40M40 0L0 40" stroke={d} strokeWidth={4} />}</pattern>;
const BD = [
  [sm([-60, 40, -84, -30, -60, -60, -30, -20, 10, -20, 30, -70, 60, -84, 84, -60, 70, -20, 60, 30, 20, 60, -30, 60]), 'M84 -66L106 -56L82 -48Z', 'M44 -84L46 -104L60 -92L72 -104L78 -80Z'],
  [sm([-90, 10, -70, 40, 0, 56, 60, 40, 74, 0, 60, -30, 76, -60, 60, -84, 34, -80, 26, -50, 20, -16, -30, -20, -96, -20]), 'M72 -70L110 -58L72 -48Z', ''],
  [sm([-90, 0, -60, 46, 10, 56, 60, 30, 66, -10, 50, -40, 54, -80, 74, -96, 62, -112, 36, -104, 26, -70, 20, -20, -40, -24]), 'M70 -106L100 -94L70 -88Z', ''],
  [sm([-70, 30, -60, -10, -10, -36, 30, -60, 60, -50, 66, -20, 56, 20, 20, 50, -30, 52]), 'M66 -40L86 -32L66 -24Z', 'M44 -56Q50 -100 74 -90Q60 -80 54 -54Z'],
  [sm([-20, 50, -60, 20, -30, -20, 20, -20, 30, -60, 50, -84, 72, -74, 66, -50, 56, 0, 40, 46]), 'M72 -76L96 -68L72 -60Z', 'M68 -60q12 20 2 34q-10 -8 -8 -30Z']];
export const G0100FlockQuilt: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#8a2a24'}}><Svg>
      <defs>{PT(0, '#f3e6cb', '#b5372f')}{PT(1, '#2f5f8f', '#f3e6cb')}{PT(2, '#d99a3a', '#f3e6cb')}{PT(3, '#b5372f', '#f3e6cb')}{PT(4, '#f3e6cb', '#2f5f8f')}{PT(5, '#4f7a5a', '#f3e6cb')}{rg('pf', [[0, '#fff', 0.22], [0.7, '#fff', 0], [1, '#000', 0.26]])}</defs>
      {Array.from({length: 45}, (_, n) => { const i = n % 9, j = Math.floor(n / 9), x = i * SZ - 120 + 60, y = j * SZ - 60 + 60, ph = (i * 2 + j * 3) / 18, u = (t * 2 + ph) % 1, fa = u < 0.16 ? ease(u / 0.16) : 1, side = (Math.floor(t * 2 + ph) % 2 + (u < 0.16 ? (fa > 0.5 ? 0 : 1) : 0)) % 2, sx = Math.max(0.02, Math.abs(Math.cos(fa * Math.PI))), bird = ((i + j) % 2 === 0) === (side === 0), k = (i * 3 + j * 5) % 6, b = (i + j * 2) % 5, c = CO[(i * 2 + j) % 5], bc = CO[(i * 2 + j + 2) % 5];
        return <g key={n} transform={`translate(${x} ${y}) scale(${sx} 1)`}><rect x={-120} y={-120} width={240} height={240} fill={bird ? c : `url(#q${k})`} />{bird ? <g transform={`scale(${(i + j) % 4 < 2 ? 1 : -1} 1) rotate(${wave(t, 2, n * 0.1) * 3})`}>{b === 4 && Array.from({length: 7}, (_, q) => <path key={q} transform={`translate(-10 10) rotate(${-96 + q * 22})`} d="M0 0C-22 -40 -18 -80 0 -96C18 -80 22 -40 0 0Z" fill={q % 2 ? '#d99a3a' : '#7a3a24'} stroke="#2a1a14" strokeWidth={3} strokeDasharray="7 5" />)}{b === 1 || b === 2 ? null : <path d="M-10 56v26M16 56v26" stroke="#e0a03a" strokeWidth={9} strokeLinecap="round" />}<path d={BD[b][0]} fill={bc} stroke="#fff8e6" strokeWidth={4} strokeDasharray="9 6" /><path d={BD[b][1]} fill="#f0a22e" stroke="#2a1a14" strokeWidth={2} /><path d={BD[b][2]} fill={b === 0 || b === 4 ? '#c9302a' : '#2a1a14'} /><path d="M-40 0Q0 34 34 -4Q0 -14 -40 0Z" fill={`url(#q${(k + 2) % 6})`} stroke="#fff8e6" strokeWidth={3} strokeDasharray="7 5" /><circle cx={b === 4 ? 56 : 56} cy={b === 3 ? -38 : b === 2 ? -98 : -64} r={5} fill="#1a120e" /></g> : <g>{(i + j) % 3 === 0 ? <path d="M-120 -120L0 0L-120 120ZM120 -120L0 0L120 120Z" fill={c} /> : (i + j) % 3 === 1 ? <path d="M0 -90L90 0L0 90L-90 0Z" fill={bc} /> : <path d="M-120 -120H0V0H-120ZM0 0H120V120H0Z" fill={c} />}</g>}
          <rect x={-106} y={-106} width={212} height={212} fill="none" stroke="#fff8e6" strokeWidth={4} strokeDasharray="12 9" opacity={0.85} /><rect x={-120} y={-120} width={240} height={240} fill="url(#pf)" /><rect x={-120} y={-120} width={240} height={240} fill="none" stroke="#3a1a14" strokeWidth={4} opacity={0.5} /></g>; })}
    </Svg></AbsoluteFill>
  );
};
