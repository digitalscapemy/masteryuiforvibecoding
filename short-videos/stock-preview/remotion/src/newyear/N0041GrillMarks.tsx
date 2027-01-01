import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, W, wave} from '../lib';
import {Dig, Svg, mod, word} from './kit0104';
/** Gaya komik: daging burger di atas gril, kesan panggang 2028, api menjilat. */
const G = word({y: 375, h: 330, font: 'block', gap: 42});
const flame = (x: number, w: number, h: number, t: number, ph: number) => { const a = wave(t, 3, ph) * w * 0.25, b = wave(t, 4, ph + 0.3) * w * 0.2; return `M${x - w} 1090C${x - w * 1.1} ${1090 - h * 0.45} ${x - w * 0.35 + b} ${1090 - h * 0.5} ${x - w * 0.3 + a} ${1090 - h * 0.78}C${x - w * 0.1} ${1090 - h * 0.66} ${x + a * 1.2} ${1090 - h * 0.9} ${x + a * 1.8} ${1090 - h}C${x + w * 0.5 + b} ${1090 - h * 0.7} ${x + w * 0.35} ${1090 - h * 0.55} ${x + w * 0.6 - a} ${1090 - h * 0.62}C${x + w * 1.1} ${1090 - h * 0.35} ${x + w} ${1090 - h * 0.1} ${x + w} 1090Z`; };
export const N0041GrillMarks: React.FC = () => {
  const t = useT(), O = '#1a0d0c';
  return (
    <AbsoluteFill style={{background: '#2a1512'}}>
      <Svg>
        <defs><radialGradient id="gw"><stop offset="0" stopColor="#ff8a1f" stopOpacity="0.9" /><stop offset="1" stopColor="#ff3c00" stopOpacity="0" /></radialGradient><pattern id="ht" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="4.4" fill="#5a2415" /></pattern></defs>
        {Array.from({length: 66}, (_, i) => { const x = (i * 211) % 1980 - 30, y = (i * 137) % 1120, g = 0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.31); return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47})`}><path d="M-86 -20L-40 -62L44 -54L88 -6L50 54L-38 60Z" fill="#3a2522" stroke={O} strokeWidth={7} /><path d="M-60 -14L-28 -42L30 -36L58 -2L30 30L-26 36Z" fill="#ff5a1a" opacity={g * 0.9} /><path d="M-30 -8L-10 -24L18 -18L30 0L14 14L-12 18Z" fill="#ffd34a" opacity={g} /></g>; })}
        <ellipse cx={960} cy={560} rx={1100} ry={620} fill="url(#gw)" opacity={0.3 + 0.12 * wave(t, 3)} />
        {Array.from({length: 13}, (_, i) => <g key={i}><rect y={i * 88 - 12} width={W} height={34} fill={O} /><rect y={i * 88 - 6} width={W} height={20} fill="#6c6f7a" /><rect y={i * 88 - 4} width={W} height={6} fill="#c3c7d2" /></g>)}
        <path d="M240 560C220 250 560 180 960 190C1380 180 1710 250 1690 560C1700 870 1360 930 950 920C550 930 250 860 240 560Z" fill={O} transform="translate(16 26)" opacity={0.6} /><path d="M240 560C220 250 560 180 960 190C1380 180 1710 250 1690 560C1700 870 1360 930 950 920C550 930 250 860 240 560Z" fill="#8f4526" stroke={O} strokeWidth={13} /><path d="M290 540C290 290 590 226 960 236C1340 226 1630 290 1640 530C1560 330 1280 300 950 306C620 300 370 340 290 540Z" fill="#c26a3c" /><path d="M262 620C300 830 580 890 950 882C1330 890 1620 830 1668 620C1690 850 1370 918 950 908C550 918 250 850 262 620Z" fill="#5d2714" /><path d="M240 560C220 250 560 180 960 190C1380 180 1710 250 1690 560C1700 870 1360 930 950 920C550 930 250 860 240 560Z" fill="url(#ht)" opacity={0.45} />
        {Array.from({length: 30}, (_, i) => { const x = 330 + ((i * 197) % 1270), y = 250 + ((i * 271) % 610); return <ellipse key={i} cx={x} cy={y} rx={10 + (i % 4) * 5} ry={7 + (i % 3) * 3} fill={i % 2 ? '#b25c33' : '#6d3018'} />; })}
        <Dig g={G} w={86} c="#d98a4e" dx={4} dy={7} strokeLinecap="square" strokeLinejoin="miter" /><Dig g={G} w={80} c="#2a0f08" strokeLinecap="square" strokeLinejoin="miter" /><Dig g={G} w={56} c="#4a1d0e" dx={-3} dy={-4} strokeLinecap="square" strokeLinejoin="miter" />
        {G.flatMap((g) => g.pts(46).map((p, i) => <circle key={`${g.i}-${i}`} cx={p.x + 12 * Math.sin(i * 2.3)} cy={p.y + 12 * Math.cos(i * 1.7)} r={7 * Math.max(0, wave(t, 3, i * 0.37 + g.i * 0.1))} fill="#ffb347" stroke="#fff0b8" strokeWidth={2} />))}
        {Array.from({length: 17}, (_, i) => { const x = i * 122 - 20, h = 190 + ((i * 83) % 130) + 30 * wave(t, 2, i * 0.27) - 70 * Math.sin((i / 16) * Math.PI); return <g key={i}><path d={flame(x, 92, h, t, i * 0.19)} fill="#f0431c" stroke={O} strokeWidth={9} strokeLinejoin="round" /><path d={flame(x + 4, 56, h * 0.64, t, i * 0.19 + 0.1)} fill="#ff9d1f" /><path d={flame(x + 4, 30, h * 0.36, t, i * 0.19 + 0.2)} fill="#ffe66b" /></g>; })}
        {Array.from({length: 26}, (_, i) => { const q = mod(t * 2 + i * 0.137); return <circle key={i} cx={(i * 283) % 1920 + 40 * Math.sin(TAU * q + i)} cy={1000 - q * 1000} r={6 * (1 - q)} fill="#ffc64a" />; })}
      </Svg>
    </AbsoluteFill>
  );
};
