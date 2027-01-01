import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mix, arr, F, Shuttle, headPath, stringsD, Grain, Svg, LG} from './bm';

export const P0550PeacockRacketTail: React.FC = () => {
  const t = useT(), o = 0.34 + 0.66 * (0.5 + 0.5 * Math.cos(TAU * t)), K = '#0f2a3a', G = '#d9a441', X = 960, Y = 900;
  const row = (n: number, R: number, s: number, k: number, cs: string[]) => arr(n, (i) => { const u = n === 1 ? 0 : (i / (n - 1) - 0.5) * 2, a = u * 96 * o, sh = 0.5 + 0.5 * wave(t, 2, i / n + k * 0.2); return <g key={`${k}${i}`} transform={`translate(${X} ${Y}) rotate(${F(a)})`}><path d={`M0 0V${-R + 120 * s}`} stroke={mix(cs[i % cs.length], K, 0.35)} strokeWidth={9 * s} /><g transform={`translate(0 ${-R}) scale(${s})`}><path d={headPath(1.06)} fill={K} /><path d={headPath()} fill={cs[i % cs.length]} /><path d={headPath(0.99)} fill="none" stroke={G} strokeWidth={11} /><path d={stringsD(9)} stroke={K} strokeWidth={2.6} opacity={0.5} /><ellipse cy={-6} rx={54} ry={68} fill={G} /><ellipse cy={2} rx={40} ry={52} fill="#1f8a8a" /><path d="M0 -36C26 -50 46 -20 30 8C20 30 6 40 0 50C-6 40 -20 30 -30 8C-46 -20 -26 -50 0 -36Z" fill="#123a8a" /><ellipse cx={-10} cy={-14} rx={9} ry={13} fill="#8fe6ff" opacity={0.3 + 0.7 * sh} /></g></g>; });
  return (
    <AbsoluteFill><Svg bg="#f2e6c9">
      <defs><LG id="bg" s={[[0, '#f7edd2'], [1, '#dfc894']]} /><LG id="n" s={[[0, '#2f6fd0'], [0.6, '#1f4fa8'], [1, '#123a7a']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={X} cy={Y} r={860} fill="#e9d3a0" opacity={0.6} /><circle cx={X} cy={Y} r={860} fill="none" stroke={G} strokeWidth={7} />{arr(37, (i) => <path key={i} d="M0 -820V-850" stroke={G} strokeWidth={5} transform={`translate(${X} ${Y}) rotate(${(i - 18) * 5.4})`} />)}
      {row(15, 730, 0.66, 0, ['#2fa58f', '#1f8ab0'])}{row(13, 560, 0.6, 1, ['#3fb5a0', '#2f78c9'])}{row(9, 410, 0.5, 2, ['#57c4a5', '#3f8fd9'])}
      <path d="M0 1000C300 960 620 980 960 960C1300 980 1620 960 1920 1000V1080H0Z" fill="#4f7a4a" /><path d="M0 1030C420 1000 1500 1000 1920 1034V1080H0Z" fill="#35583a" />
      <g stroke={K} strokeWidth={6} strokeLinejoin="round"><path d="M920 960V1010M1000 960V1010M896 1014H940M978 1014H1022" stroke={G} strokeWidth={13} strokeLinecap="round" /><path d={`M860 870C840 780 900 720 ${930 + 5 * wave(t, 1)} 640C${920 + 6 * wave(t, 1)} 560 ${900 + 8 * wave(t, 1)} 500 ${934 + 8 * wave(t, 1)} 462C${970 + 8 * wave(t, 1)} 430 ${1020 + 8 * wave(t, 1)} 462 ${1006 + 8 * wave(t, 1)} 520C${1000 + 5 * wave(t, 1)} 600 1010 640 1030 720C1070 780 1080 840 1050 890C1010 980 900 980 860 870Z`} fill="url(#n)" /></g>
      <g transform={`translate(${8 * wave(t, 1)} 0)`}><path d="M934 494L884 514L938 522Z" fill={G} stroke={K} strokeWidth={5} strokeLinejoin="round" /><circle cx={962} cy={488} r={17} fill="#fff" /><circle cx={959} cy={488} r={9} fill={K} /><path d="M940 466Q964 452 988 470" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />{arr(5, (i) => <g key={i} transform={`translate(980 448) rotate(${(i - 2) * 19 + 8})`}><path d="M0 0V-56" stroke={K} strokeWidth={5} /><g transform="translate(0 -74)"><Shuttle x={0} y={8} s={0.42} rot={90} tilt={0.3} spin={0.1} pal={{v: '#8fe6ff', v2: '#3f8fd9', ln: K, cork: G, band: K, th: K}} /></g></g>)}</g>
      <path d="M900 760C930 720 980 720 1010 760M890 810C930 770 990 770 1030 810M890 860C930 824 1000 824 1040 860" stroke="#8fd0ff" strokeWidth={6} fill="none" opacity={0.7} />
      {[0, 1].map((k) => <g key={k} transform={k ? 'translate(1920 0) scale(-1 1)' : undefined}><path d="M50 50V330M50 50H330M50 130C130 130 130 50 130 50M50 210C190 200 200 190 210 50" stroke={G} strokeWidth={7} fill="none" /><circle cx={50} cy={50} r={15} fill={G} /><path d="M50 330C50 380 90 390 96 356C100 336 76 330 74 348M330 50C380 50 390 90 356 96C336 100 330 76 348 74" stroke={G} strokeWidth={7} fill="none" /></g>)}
    </Svg><Grain a={0.09} k={0.5} fib={300} /></AbsoluteFill>
  );
};
