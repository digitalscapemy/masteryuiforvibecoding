import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pulse, useT} from '../lib';
import {mod, ss, arr, Svg, LG} from './bm';

export const P0577GlazedTilePattern: React.FC = () => {
  const t = useT(), g = 216, D = (i: number, j: number) => { const k = mod(i * 3 + j * 5, 8) / 8, u = mod(t - k); return ss(0.05, 0.17, u); };
  const Q = '#e88aa4', G = '#1f6f62', Cr = '#fff6e4';
  return (
    <AbsoluteFill><Svg bg="#e6dcc8">
      <defs><LG id="gz" x2={1} s={[[0, '#ffffff', 0.55], [0.45, '#ffffff', 0.05], [1, '#08302a', 0.2]]} />
        <g id="tl"><rect x={-101} y={-101} width={202} height={202} rx={9} fill="#8fd6bd" /><rect x={-90} y={-90} width={180} height={180} rx={5} fill="none" stroke={Cr} strokeWidth={5} />{arr(4, (i) => <g key={i} transform={`rotate(${i * 90})`}><path d="M101 101H52A49 49 0 0 1 101 52Z" fill={Q} /><path d="M101 101H78A23 23 0 0 1 101 78Z" fill={Cr} /><g transform="rotate(45)"><path d="M0 -22V-40" stroke={G} strokeWidth={6} /><ellipse cy={-62} rx={17} ry={23} fill={Cr} stroke={G} strokeWidth={6} /><path d="M-7 -80V-44M0 -84V-40M7 -80V-44M-15 -70H15M-16 -62H16M-15 -54H15" stroke={Q} strokeWidth={1.8} /></g><path d="M0 -94C15 -80 15 -66 0 -52C-15 -66 -15 -80 0 -94Z" fill={G} /><path d="M0 -88V-58" stroke="#8fd6bd" strokeWidth={3} /></g>)}<circle r={33} fill={G} />{arr(16, (i) => <path key={i} d="M0 -13L3.6 -28Q0 -33 -3.6 -28Z" fill={Cr} transform={`rotate(${i * 22.5})`} />)}<circle r={12} fill={Q} /><circle r={6.5} fill={Cr} /></g>
        <g id="tp"><rect x={-101} y={-101} width={202} height={202} rx={9} fill="#f7c9d3" /><rect x={-90} y={-90} width={180} height={180} rx={5} fill="none" stroke={G} strokeWidth={5} />{arr(4, (i) => <g key={i} transform={`rotate(${i * 90})`}><path d="M101 101H52A49 49 0 0 1 101 52Z" fill={G} /><path d="M101 101H78A23 23 0 0 1 101 78Z" fill={Cr} /><g transform="translate(0 -52) scale(.9)"><path d="M-7 14L-22 -32L-11 -38L0 -33L11 -38L22 -32L7 14Z" fill={Cr} stroke={G} strokeWidth={4} /><path d="M-3 12L-9 -34M3 12L9 -34M-13 -6H13" stroke={G} strokeWidth={3} /><path d="M-9 13H9V20A9 9 0 0 1 -9 20Z" fill={Q} stroke={G} strokeWidth={4} /></g><path d="M0 0L38 -38" stroke={Q} strokeWidth={9} /><circle cx={42} cy={-42} r={9} fill={Q} /></g>)}<circle r={13} fill={Q} stroke={Cr} strokeWidth={5} /></g></defs>
      {arr(6, (j) => arr(10, (i) => { const k = D(i, j), x = i * g - 12 + 0, y = j * g - 0, m = Math.sin(Math.PI * k), gl = pulse(mod(t - (i + j * 0.7) / 13), 0.5, 0.05); return <g key={`${i}-${j}`} transform={`translate(${x} ${y})`}><rect x={-101} y={-101} width={202} height={202} rx={9} fill="#6a5a40" opacity={0.3} transform={`translate(${5 + 12 * m} ${7 + 20 * m}) rotate(${k * 90})`} /><g transform={`rotate(${k * 90}) scale(${1 + 0.07 * m})`}><use href={(i + j) % 2 ? '#tp' : '#tl'} /></g><g transform={`scale(${1 + 0.07 * m})`} opacity={1 - m}><rect x={-101} y={-101} width={202} height={202} rx={9} fill="url(#gz)" /><path d="M-90 -90H30L-90 30Z" fill="#fff" opacity={0.13 + 0.5 * gl} /><rect x={-96} y={-96} width={192} height={192} rx={7} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} /></g></g>; }))}
    </Svg></AbsoluteFill>
  );
};
