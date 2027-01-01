// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** satu pokok dalam empat panel tema | pokok bergoyang, zarah musim jatuh | bingkai | depan | riso | empat warna | tepi */
export const U0495SeasonQuadrants: React.FC = () => {
  const t = useT();
  const T4 = [['#ffd3dc', '#f0628a', '#8fce9a', '#7a4a4a'], ['#bfe8ef', '#2f9e63', '#f6cf4a', '#6b4630'], ['#ffdca8', '#e2622a', '#c9912f', '#5c3524'], ['#cfdcf2', '#7f96d6', '#ffffff', '#3f4a74']];
  const BR = [[0, -210, 84], [-84, -170, 66], [84, -176, 68], [-46, -258, 66], [50, -262, 64], [-122, -226, 48], [122, -232, 48], [0, -316, 54]];
  return (
    <AbsoluteFill style={{background: '#f7f1e3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>{T4.map((c, i) => <pattern key={i} id={`h${i}`} width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="6.5" cy="6.5" r="2.9" fill={c[1]} /></pattern>)}<clipPath id="q"><rect x={0} y={0} width={900} height={480} /></clipPath><pattern id="gr" width="70" height="70" patternUnits="userSpaceOnUse">{A(26, (i) => <circle key={i} cx={(i * 31) % 70} cy={(i * 47) % 70} r="1.3" fill="#fff" opacity=".45" />)}</pattern></defs>
        <rect width={W} height={H} fill="#f7f1e3" />
        {T4.map((c, k) => <g key={k} transform={`translate(${k % 2 ? 980 : 40} ${k > 1 ? 560 : 40})`}><g clipPath="url(#q)"><rect width={900} height={480} fill={c[0]} /><circle cx={k % 2 ? 180 : 730} cy={120} r={k === 1 ? 62 : 50} fill={k === 3 ? '#fff' : '#fff6da'} /><path d={`M0 400Q220 340 460 384T900 360V480H0Z`} fill={c[2]} /><path d={`M0 400Q220 340 460 384T900 360V480H0Z`} fill={`url(#h${k})`} opacity={0.35} />
          <g transform={`translate(450 402) rotate(${1.4 * wave(t, 1, k / 4)})`}><path d="M-22 20Q-8 -60 -14 -150L-70 -200L-60 -210L-6 -168V-250H8V-164L64 -214L74 -204L16 -146Q10 -60 26 20Z" fill={c[3]} />{k < 3 ? <>{BR.map(([x, y, r], i) => <circle key={i} cx={x + 4 * wave(t, 2, i / 8)} cy={y} r={r} fill={c[1]} opacity={0.92} />)}{BR.map(([x, y, r], i) => <circle key={i} cx={x + 12 + 4 * wave(t, 2, i / 8)} cy={y - 10} r={r * 0.8} fill={`url(#h${k})`} opacity={0.9} />)}{BR.map(([x, y, r], i) => <circle key={i} cx={x - 12 + 4 * wave(t, 2, i / 8)} cy={y - 14} r={r * 0.34} fill="#fff" opacity={0.35} />)}</> : <><path d="M0 -240L-46 -310M4 -250L40 -330M-66 -204L-130 -250M-66 -204L-90 -280M70 -208L134 -262M70 -208L96 -290M0 -240V-350" stroke={c[3]} strokeWidth={11} strokeLinecap="round" /><path d="M-130 -254l-12 -8M-70 -212Q-100 -246 -130 -258M70 -216Q104 -250 134 -270" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /></>}</g>
          {A(k === 3 ? 30 : 16, (i) => { const r = mulberry32(k * 50 + i), u = fr(r() + t * (1 + (i % 2))), x = r() * 900 + 50 * Math.sin(TAU * (u + r())), y = -20 + u * 520; return k === 3 ? <circle key={i} cx={x} cy={y} r={4 + r() * 6} fill="#fff" /> : k === 1 ? <path key={i} d={`M${x} ${100 + r() * 260}q10 -12 20 0q10 -12 20 0`} stroke="#2f5f86" strokeWidth={4} fill="none" opacity={i < 5 ? 0.7 : 0} transform={`translate(${30 * wave(t, 1, i / 5)} ${10 * wave(t, 2, i / 5)})`} /> : <path key={i} d="M-12 0Q0 -11 13 0Q0 11 -12 0Z" fill={k ? ['#e2622a', '#c9912f', '#a8401c'][i % 3] : ['#f0628a', '#ffffff', '#f79ab4'][i % 3]} transform={`translate(${x} ${y}) rotate(${360 * u + i * 40})`} />; })}</g><rect width={900} height={480} fill="url(#gr)" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
