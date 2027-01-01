import React from 'react';
import {TAU, useT, wave} from '../lib';
import {fr, LG, RG, Svg} from './N0401Kit';

/** Kaleidoskop: satu baji 30° (bunga api kelopak, rantaian titik, berlian) dicermin 12 kali; kembang mengalir keluar tanpa henti. Penuh skrin. */
const C = ['#ff4f8a', '#ffb03a', '#f6f06a', '#4fe0a0', '#3ab8ff', '#a86aff'];
export const N0538KaleidoShells: React.FC = () => {
  const t = fr(useT());
  const ring = (k: number) => { const u = fr(t + k / 6), r = 1180 * u ** 1.35, s = 0.12 + 1.5 * u, o = Math.min(1, u * 7) * Math.min(1, (1 - u) * 7), c = C[k], d = C[(k + 2) % 6], e = C[(k + 4) % 6], rot = 50 * wave(t, 1, k * 0.17); return <g key={k} opacity={o}><g transform={`translate(${r} 0) scale(${s})`}>{Array.from({length: 12}, (_, i) => <path key={i} d={i % 2 ? 'M18 0Q62 -16 118 0Q62 16 18 0Z' : 'M18 0Q50 -22 84 0Q50 22 18 0Z'} fill={i % 2 ? c : '#fff3d0'} transform={`rotate(${i * 30 + rot})`} />)}<circle r={19} fill={d} /><circle r={9} fill="#fff" />{Array.from({length: 12}, (_, i) => <circle key={`d${i}`} cx={134 * Math.cos((i * TAU) / 12 + 0.26 + rot * 0.02)} cy={134 * Math.sin((i * TAU) / 12 + 0.26 + rot * 0.02)} r={6.5} fill={e} />)}</g><g transform={`rotate(15) translate(${r * 0.985} 0) scale(${s})`}><path d="M0 -40L74 0L0 40L-74 0Z" fill={d} /><path d="M0 -24L44 0L0 24L-44 0Z" fill="#0b0820" /><path d="M0 -13L24 0L0 13L-24 0Z" fill={c} />{[-1, 1].map((q) => <path key={q} d={`M-90 ${q * 52}Q0 ${q * 92} 90 ${q * 52}`} stroke={e} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>{[4, 7.5, 11].map((a, i) => <circle key={a} cx={r * (1 + 0.05 * i) * Math.cos((a * Math.PI) / 180)} cy={r * (1 + 0.05 * i) * Math.sin((a * Math.PI) / 180)} r={(5 + 3 * i) * s} fill={C[(k + i) % 6]} />)}</g>; };
  return (
    <Svg bg="#0b0820">
      <defs><RG i="b" s={['#4a1f6a', '#1c1044@0.5', '#080616']} c={[0.5, 0.5, 0.62]} /><RG i="c" s={['#fff6d8', '#ffc24a@0.35', '#ff4f8a/0']} /><LG i="l" s={['#ffffff/0', '#b48aff/0.34@0.5', '#ffffff/0']} /><clipPath id="w"><path d="M-2 0L1300 -2V351L-2 0.6Z" /></clipPath><g id="wd"><g clipPath="url(#w)">{[0, 1, 2, 3, 4, 5].sort((a, b) => fr(t + b / 6) - fr(t + a / 6)).map(ring)}</g></g></defs>
      <rect width={1920} height={1080} fill="url(#b)" /><g transform="translate(960 540)">{Array.from({length: 24}, (_, i) => <path key={i} d={`M0 0L1250 0`} stroke="url(#l)" strokeWidth={2} transform={`rotate(${i * 15})`} />)}{Array.from({length: 24}, (_, i) => <path key={`r${i}`} d="M60 0L1250 -24V24Z" fill={C[i % 6]} opacity={0.05 + 0.035 * wave(t, 2, i / 2)} transform={`rotate(${i * 15})`} />)}{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><use href="#wd" transform={i % 2 ? 'rotate(30) scale(1 -1)' : ''} /></g>)}<circle r={90 + 12 * wave(t, 6)} fill="url(#c)" />{Array.from({length: 12}, (_, i) => <path key={`s${i}`} d="M12 0Q34 -9 58 0Q34 9 12 0Z" fill="#fff8e4" transform={`rotate(${i * 30 + 15 * wave(t, 1)})`} />)}</g>
    </Svg>
  );
};
