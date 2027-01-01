import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {rnd, arr, F, Shuttle, Grain, Svg, LG, RG} from './bm';

export const P0591FeatherWreathFrame: React.FC = () => {
  const t = useT(), fe = (s: number) => `M0 0C${-20 * s} -24 ${-34 * s} -86 ${-20 * s} -150C${-12 * s} -182 ${-2 * s} -196 4 -204C${14 * s} -186 ${26 * s} -160 ${27 * s} -126C${28 * s} -78 ${16 * s} -28 0 0Z`, q = rnd(91);
  const L = arr(3, (l) => arr([30, 26, 22][l], (i) => ({l, a: (i + l * 0.33) / [30, 26, 22][l], j: q() - 0.5, s: 0.86 + q() * 0.3, c: q()})));
  return (
    <AbsoluteFill><Svg bg="#f7f0e0">
      <defs><RG id="g" r={0.75} s={[[0, '#fffaf0'], [0.7, '#f5ecd8'], [1, '#e6d9bd']]} /><LG id="f" y1={1} y2={0} s={[[0, '#dfe3d6'], [0.35, '#ffffff'], [1, '#f6f3ea']]} /></defs><rect width={W} height={H} fill="url(#g)" /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke="#a9b795" strokeWidth={4} /><rect x={58} y={58} width={W - 116} height={H - 116} fill="none" stroke="#a9b795" strokeWidth={1.6} />
      {arr(26, (i) => { const a = (i / 26) * 360 + 4, w = 4 * wave(t, 1, -i / 26); return <g key={i} transform={`translate(960 540) rotate(${a}) translate(0 -352) rotate(${F(62 + w)})`}><path d="M0 0C6 -60 2 -120 -8 -178" stroke="#7f9268" strokeWidth={4.5} fill="none" />{arr(6, (k) => <path key={k} d="M0 0C-20 -16 -24 -42 -14 -62C4 -50 10 -24 0 0Z" fill={k % 2 ? '#a3b68a' : '#8aa070'} stroke="#6f8459" strokeWidth={1.6} transform={`translate(${2 - k * 1.3} ${-44 - k * 25}) rotate(${k % 2 ? 44 : -34}) scale(${1 - k * 0.07})`} />)}</g>; })}
      {L.map((r, l) => r.map((f, i) => { const w = wave(t, 2, -f.a * 1), R = [392, 356, 324][l]; return <g key={`${l}${i}`} transform={`translate(960 540) rotate(${F(f.a * 360)}) translate(0 ${-R + f.j * 16}) rotate(${F([74, 88, 104][l] + f.j * 20 + 7 * w)}) scale(${(f.s * [0.98, 0.86, 0.74][l]).toFixed(3)})`}><path d={fe(1)} fill="#6f6a48" opacity={0.16} transform="translate(7 9)" /><path d={fe(1)} fill="url(#f)" stroke="#b9b79f" strokeWidth={2.4} strokeLinejoin="round" /><path d="M0 26C0 -40 -2 -120 3 -192" stroke="#c9b98f" strokeWidth={4} fill="none" strokeLinecap="round" /><path d={arr(9, (k) => `M0 ${-26 - k * 17}q-10 -14 ${-19 + k * 0.5} -19M0 ${-26 - k * 17}q10 -14 ${19 - k * 0.4} -18`).join('')} stroke="#cfcdb8" strokeWidth={1.8} fill="none" />{f.c > 0.6 && <path d="M-14 -128l12 12M22 -100l-12 10" stroke="#a7a58c" strokeWidth={2.6} />}</g>; }))}
      {arr(14, (i) => { const a = (i / 14) * TAU + 0.2, r = 372 + 46 * Math.sin(i * 2.4); return <circle key={i} cx={960 + Math.cos(a) * r} cy={540 + Math.sin(a) * r} r={9 + 3 * Math.sin(i * 4)} fill="#d9a441" stroke="#a8782a" strokeWidth={2} />; })}
      <g transform={`translate(960 ${F(902 + 4 * wave(t, 1))})`}><circle r={86} fill="#fffaf0" stroke="#a9b795" strokeWidth={4} /><Shuttle x={0} y={18} s={1.45} rot={90} tilt={0.3} spin={0.2} line={1.5} pal={{v2: '#e2e2d2', ln: '#8f8d72', th: '#8aa070', cork: '#e8cf9a', cork2: '#c29a52', band: '#8aa070'}} /></g>
    </Svg><Grain a={0.1} fib={350} dark="#8a7a50" /></AbsoluteFill>
  );
};
