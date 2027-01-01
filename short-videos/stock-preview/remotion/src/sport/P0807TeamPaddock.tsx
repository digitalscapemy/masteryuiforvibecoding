import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, G, mod, rnd, S, sh} from './kit1720';

/** Kampung khemah pasukan gaya tanah liat. */
const T: [number, number, number, string][] = [[330, 470, 0.72, '#4cb5ae'], [800, 430, 0.68, '#f4a259'], [1290, 440, 0.7, '#e56b6f'], [1720, 490, 0.74, '#8cb369'], [500, 760, 1.05, '#f4a259'], [1040, 740, 1.02, '#5b8e7d'], [1590, 770, 1.06, '#3d85c6']];
export const P0807TeamPaddock: React.FC = () => {
  const t = useT();
  return <S bg="#9ed8e6">
    <defs><G id="s" s={[[0, '#7ec8e3'], [1, '#d9f2ee']]} /><G id="g" s={[[0, '#a9d672'], [1, '#6fae46']]} />{T.map(([, , , c], i) => <React.Fragment key={i}><G id={'a' + i} s={[[0, sh(c, 0.38)], [0.5, c], [1, sh(c, -0.22)]]} v={[0.2, 0, 0.8, 1]} /><G id={'b' + i} s={[[0, sh(c, -0.1)], [1, sh(c, -0.4)]]} /></React.Fragment>)}<G id="sh" r s={[[0, '#2d5a24', 0.55], [0.7, '#2d5a24', 0.35], [1, '#2d5a24', 0]]} /><G id="w" s={[[0, '#ffffff'], [1, '#d5d2c8']]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    {[[300, 150, 1.1], [980, 100, 0.8], [1560, 170, 1.2]].map(([x, y, k], i) => <g key={i} transform={`translate(${x + 46 * wave(t, 1, i * 0.3)} ${y}) scale(${k})`} fill="url(#w)"><circle r={46} /><circle cx={54} cy={12} r={36} /><circle cx={-54} cy={14} r={34} /><circle cx={14} cy={22} r={40} /></g>)}
    <path d="M0 360C260 270 520 330 800 290S1400 250 1920 340V600H0Z" fill="#8cc46a" /><path d="M0 410C400 330 900 400 1300 350S1800 360 1920 390V1080H0Z" fill="url(#g)" />
    <path d="M-20 620C500 560 1400 560 1940 630V690C1400 620 500 620 -20 690Z" fill="#e8cfa0" /><path d="M-20 950C500 890 1400 890 1940 960V1050C1400 970 500 970 -20 1050Z" fill="#e8cfa0" />
    {rnd(5, 60, (r, i) => <ellipse key={i} cx={r() * 1920} cy={440 + r() * 620} rx={7 + r() * 8} ry={4} fill={r() > 0.5 ? '#c6ea94' : '#5b9638'} opacity={0.7} />)}
    {T.map(([x, y, s], i) => { const b = 1 + 0.025 * wave(t, 2, i * 0.19), c = T[i][3]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={10} cy={96} rx={250} ry={34} fill="url(#sh)" />
      <path d="M-178 -20H178V78Q178 92 164 92H-164Q-178 92 -178 78Z" fill={`url(#b${i})`} />
      {arr(5, (j) => <rect key={j} x={-160 + j * 66} y={-14} width={56} height={96} rx={10} fill={j % 2 ? '#fff' : '#000'} opacity={0.1} />)}
      <g transform={`translate(0 92)`}><Bike x={-64} y={4} s={0.42} c={{f: sh(c, 0.5), tire: '#2b2f38', rim: '#565c68'}} a={360 * t * (i % 2 ? 1 : 2)} k={360 * t} n={10} /><Bike x={74} y={4} s={0.42} flip c={{f: '#fff7e6', tire: '#2b2f38', rim: '#565c68'}} a={-360 * t * 2} k={0} n={10} /></g>
      {[-180, 180].map((q) => <rect key={q} x={q - 9} y={-30} width={18} height={130} rx={9} fill="url(#w)" />)}
      <g transform={`scale(1 ${b})`}><path d="M-214 -10Q-206 -32 -150 -62Q-60 -116 -16 -160Q0 -174 16 -160Q60 -116 150 -62Q206 -32 214 -10Q214 6 196 6Q178 22 160 6Q142 22 124 6Q106 22 88 6Q70 22 52 6Q34 22 16 6Q0 22 -18 6Q-36 22 -54 6Q-72 22 -90 6Q-108 22 -126 6Q-144 22 -162 6Q-180 22 -198 6Q-214 6 -214 -10Z" fill={`url(#a${i})`} /><path d="M-6 -158Q-50 -100 -84 2M6 -158Q50 -100 84 2" stroke="#fff" strokeWidth={22} opacity={0.5} fill="none" /><path d="M-40 -118Q-90 -76 -150 -44" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.45} fill="none" /><circle cy={-170} r={13} fill="url(#w)" /><path d={`M0 -180V-236`} stroke="#f3efe2" strokeWidth={9} strokeLinecap="round" /><path d={`M2 -236Q30 ${-246 + 12 * wave(t, 4, i * 0.2)} 58 ${-232 + 10 * wave(t, 4, i * 0.2 + 0.2)}Q72 -222 58 -208Q30 ${-212 + 12 * wave(t, 4, i * 0.2)} 2 -200Z`} fill={sh(T[(i + 2) % 7][3], 0.1)} /></g>
    </g>; })}
    {arr(3, (i) => { const q = mod(t + i / 3), x = -260 + q * 2440, y = 1012 - 62 * Math.sin(Math.PI * (x / 1920)) + 14; return <g key={'r' + i}><ellipse cx={x} cy={y + 4} rx={150} ry={12} fill="url(#sh)" /><Bike x={x} y={y} s={0.86} a={q * 360 * 4} k={q * 360 * 2 + i * 70} kind="gravel" n={10} deep={9} c={{f: ['#e56b6f', '#ffd166', '#5b6ee1'][i], tire: '#3a3f4b', rim: '#fff3e0', seat: '#7a4a2f', bar: '#7a4a2f', sp: '#fff'}} /></g>; })}
    {/* kon, roda ganti, kipas */}
    {[[190, 905], [770, 910], [1310, 906], [1840, 930]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cy={6} rx={48} ry={10} fill="url(#sh)" />{i % 2 ? <><path d="M-34 0Q-34 -12 -20 -12H20Q34 -12 34 0Q34 6 24 6H-24Q-34 6 -34 0Z" fill="#d9542b" /><path d="M-20 -10L-7 -74Q0 -84 7 -74L20 -10Z" fill="#f47b45" /><path d="M-14 -40H14L17 -24H-17Z" fill="#fff3e0" /></> : <g transform="translate(0 -46)"><g transform={`rotate(${360 * t * 2})`}><circle r={44} fill="none" stroke="#2f343e" strokeWidth={12} /><circle r={34} fill="none" stroke="#f4a259" strokeWidth={6} />{arr(8, (k) => <path key={k} d="M0 0V-32" stroke="#e8ecef" strokeWidth={3} transform={`rotate(${k * 45})`} />)}<circle r={7} fill="#ccc" /></g></g>}</g>)}
  </S>;
};
