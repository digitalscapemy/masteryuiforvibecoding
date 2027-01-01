import React from 'react';
import {useT} from '../lib';
import {arr, G, gear, S} from './kit1720';

/** Tessellation gear teal dan tembaga bertaut penuh bingkai, setiap jiran berputar berlawanan arah. */
const N = 16, RP = 120, OUT = gear(N, RP + 9, RP - 11, 0.5), D = RP * 2;
export const P0970CogTessellation: React.FC = () => {
  const t = useT(), turn = t * (360 / 8);
  return <S bg="#0d2e33">
    <defs><G id="a" r v={[0.5, 0.5, 0.5]} s={[[0, '#7fe0d4'], [0.55, '#2b9c97'], [0.86, '#1b7478'], [1, '#3fb5ae']]} /><G id="b" r v={[0.5, 0.5, 0.5]} s={[[0, '#ffd9ae'], [0.55, '#cf7f42'], [0.86, '#9a5526'], [1, '#e59a5c']]} /><G id="c" r s={[[0, '#0a2226'], [1, '#123c42']]} /></defs>
    {arr(6, (j) => arr(9, (i) => { const x = i * D, y = j * D - 60, o = (i + j) % 2, r = (o ? -1 : 1) * turn + (o ? 360 / N / 2 : 0); return <g key={i + '-' + j} transform={`translate(${x} ${y})`}><path d={OUT} fill="#051619" opacity={0.5} transform={`translate(8 12) rotate(${r})`} /><g transform={`rotate(${r})`}><path d={OUT} fill={o ? 'url(#b)' : 'url(#a)'} stroke={o ? '#5f3012' : '#0c4448'} strokeWidth={3} strokeLinejoin="round" /><circle r={92} fill="none" stroke={o ? '#ffe3c2' : '#b5f5ec'} strokeWidth={3} opacity={0.6} />{o ? arr(8, (k) => <path key={k} d="M-12 -38L-19 -80Q0 -90 19 -80L12 -38Q0 -44 -12 -38Z" fill="url(#c)" stroke="#5f3012" strokeWidth={3} transform={`rotate(${k * 45})`} />) : arr(8, (k) => <circle key={k} cx={64 * Math.cos((k * Math.PI) / 4)} cy={64 * Math.sin((k * Math.PI) / 4)} r={17} fill="url(#c)" stroke="#0c4448" strokeWidth={3} />)}<circle r={29} fill={o ? '#ffd9ae' : '#9fece0'} stroke={o ? '#5f3012' : '#0c4448'} strokeWidth={3} /><path d="M-12 0L-6 -10.4H6L12 0L6 10.4H-6Z" fill="#0d2e33" transform="scale(1.15)" /></g></g>; }))}
    {arr(7, (j) => arr(10, (i) => { const x = i * D - RP, y = j * D - 60 - RP, r = ((i + j) % 2 ? 1 : -1) * t * 90; return <g key={'s' + i + '-' + j} transform={`translate(${x} ${y}) rotate(${r})`}><path d={OUT} transform="scale(0.34)" fill={(i + j) % 2 ? '#e8c27a' : '#123c42'} stroke="#051619" strokeWidth={7} /><path d="M-7 -20H7V-7H20V7H7V20H-7V7H-20V-7H-7Z" fill={(i + j) % 2 ? '#7a4a1c' : '#3fb5ae'} /></g>; }))}
  </S>;
};
