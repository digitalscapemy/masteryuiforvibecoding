import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, mix, arr, F, pts, Shuttle, Grain, Svg, LG, RG} from './bm';

export const P0507TensionDial: React.FC = () => {
  const t = useT(), v = 0.5 + 0.38 * wave(t, 1) + 0.05 * wave(t, 3), A = -130 + v * 260, X = 1240, Y = 540;
  return (
    <AbsoluteFill><Svg bg="#15130f">
      <defs><RG id="bg" r={0.85} s={[[0, '#3a3226'], [1, '#0d0b08']]} /><LG id="br" x2={1} y2={1} s={[[0, '#fff0b8'], [0.3, '#d9a944'], [0.55, '#8a5f1c'], [0.8, '#e8c069'], [1, '#6b4612']]} /><RG id="f" cx={0.42} cy={0.36} r={0.75} s={[[0, '#2e2b27'], [1, '#0c0b0a']]} /><LG id="gl" x2={1} y2={1} s={[[0, '#fff', 0.28], [0.4, '#fff', 0.03], [1, '#fff', 0]]} /><RG id="h" s={[[0, '#ffcf6b', 0.35], [1, '#ffcf6b', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={X} cy={Y} r={760} fill="url(#h)" />
      {arr(7, (i) => { const y = 270 + i * 90, am = 15 * (1 - v) + 2; return <g key={i}><path d={pts(arr(41, (k) => [k * 24 - 40, y + am * Math.sin((k / 40) * Math.PI * (2 + (i % 3))) * wave(t, 20 + (i % 4) * 2, i * 0.17)]), false)} stroke="#000" strokeWidth={9} fill="none" opacity={0.5} transform="translate(0 9)" /><path d={pts(arr(41, (k) => [k * 24 - 40, y + am * Math.sin((k / 40) * Math.PI * (2 + (i % 3))) * wave(t, 20 + (i % 4) * 2, i * 0.17)]), false)} stroke={mix('#e8dcb8', '#fff6d8', v)} strokeWidth={7} fill="none" /><path d={`M${F(mod(t * 2 + i * 0.13) * 1100 - 150)} ${y}h120`} stroke="#fff" strokeWidth={5} opacity={0.7} strokeLinecap="round" /></g>; })}
      <circle cx={X + 16} cy={Y + 26} r={440} fill="#000" opacity={0.5} /><circle cx={X} cy={Y} r={436} fill="url(#br)" /><circle cx={X} cy={Y} r={396} fill="#4a300c" /><circle cx={X} cy={Y} r={388} fill="url(#br)" transform={`rotate(180 ${X} ${Y})`} /><circle cx={X} cy={Y} r={364} fill="url(#f)" />
      {arr(5, (i) => { const a0 = ((-130 + i * 52 - 90) * TAU) / 360, a1 = ((-130 + (i + 1) * 52 - 91.5) * TAU) / 360; return <path key={i} d={`M${F(X + Math.cos(a0) * 322)} ${F(Y + Math.sin(a0) * 322)}A322 322 0 0 1 ${F(X + Math.cos(a1) * 322)} ${F(Y + Math.sin(a1) * 322)}`} stroke={['#4fb58a', '#a9c75a', '#f0c84a', '#f0923a', '#e0452f'][i]} strokeWidth={22} fill="none" opacity={0.9} />; })}
      {arr(53, (i) => <path key={i} d={i % 5 ? 'M0 -296V-274' : 'M0 -296V-252'} stroke="#f4e9cf" strokeWidth={i % 5 ? 3 : 7} transform={`translate(${X} ${Y}) rotate(${-130 + i * 5})`} />)}
      <g transform={`translate(${X} ${Y + 150})`}><Shuttle x={0} y={-16} s={1.1} rot={90} tilt={0.3} spin={0.2} pal={{v: '#d9a944', v2: '#7a5216', ln: '#4a300c', cork: '#e8c069', cork2: '#8a5f1c', band: '#4a300c', th: '#4a300c'}} /></g>
      <g transform={`translate(${X + 8} ${Y + 14}) rotate(${A})`} opacity={0.45}><path d="M-12 60L-5 -290H5L12 60Z" fill="#000" /></g><g transform={`translate(${X} ${Y}) rotate(${A})`}><path d="M-13 80L-5 -296L0 -312L5 -296L13 80Z" fill="#e0452f" /><path d="M0 -312L5 -296L13 80H0Z" fill="#8f2013" /></g><circle cx={X} cy={Y} r={44} fill="url(#br)" /><circle cx={X} cy={Y} r={22} fill="#4a300c" />
      <path d={`M${X - 300} ${Y - 210}A366 366 0 0 1 ${X + 210} ${Y - 298}C${X + 40} ${Y - 230} ${X - 160} ${Y - 90} ${X - 300} ${Y - 210}Z`} fill="url(#gl)" />{[45, 135, 225, 315].map((a) => <g key={a} transform={`rotate(${a} ${X} ${Y})`}><circle cx={X} cy={Y - 416} r={12} fill="#6b4612" /><path d={`M${X - 8} ${Y - 416}h16`} stroke="#2e1c05" strokeWidth={4} /></g>)}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
