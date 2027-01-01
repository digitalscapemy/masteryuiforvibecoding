import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, W, wave} from '../lib';
import {Svg, hold, mix, mod, sm} from './kit0104';
/** Sampul surat di meja malam terbuka, bintang kuning naik berpusar ke langit nila, kemudian tertutup semula. */
const r0 = mulberry32(183), ST = Array.from({length: 46}, () => ({a: r0(), b: r0(), s: 0.5 + r0() * 0.9, k: r0()})), BG = Array.from({length: 130}, () => [r0() * W, r0() * 760, 1 + r0() * 2.6, r0()]);
const S5 = 'M0 -30L9 -10L31 -8L14 7L20 29L0 17L-20 29L-14 7L-31 -8L-9 -10Z';
export const N0183LetterFuture: React.FC = () => {
  const t = mod(useT() + 0.42), o = hold(t, 0.04, 0.2, 0.74, 0.92), fy = mix(250, -270, o), top = o > 0.48;
  const flap = <g transform="translate(960 560)"><path d={`M-430 0L0 ${fy}L430 0Z`} fill={top ? '#f5b93a' : '#e9eefc'} stroke="#26306e" strokeWidth={8} strokeLinejoin="round" />{!top && <g transform={`translate(0 ${fy * 0.78}) scale(1 ${Math.max(0.15, 1 - o * 1.8)})`}><circle r={52} fill="#d9495f" /><circle r={38} fill="none" stroke="#f08a98" strokeWidth={6} /><path d={S5} fill="#ffd1d6" transform="scale(.8)" /></g>}</g>;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#131842,#2b2f78 58%,#55489b)'}}>
      <Svg>
        <defs><radialGradient id="g183"><stop offset="0" stopColor="#ffdf7a" stopOpacity=".75" /><stop offset="1" stopColor="#ffdf7a" stopOpacity="0" /></radialGradient></defs>
        {BG.map(([x, y, r, k], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.3 + 0.45 * (0.5 + 0.5 * wave(t, 1 + (i % 3), k))} />)}
        <g transform="translate(1610 210)"><circle r={200} fill="#8f87e0" opacity={0.16} /><path d="M40 -108A112 112 0 1 0 104 66A92 92 0 1 1 40 -108Z" fill="#ffe9a8" /></g>
        <path d="M0 720Q300 610 620 700T1240 680T1920 700V900H0Z" fill="#232668" /><path d="M0 790Q400 700 800 780T1500 760T1920 790V900H0Z" fill="#1b1d54" />
        <rect y={860} width={W} height={220} fill="#3b2450" /><rect y={860} width={W} height={12} fill="#6b4583" />{Array.from({length: 5}, (_, i) => <path key={i} d={`M${i * 430} ${912 + i * 24}h${380}`} stroke="#4d3166" strokeWidth={6} strokeLinecap="round" />)}
        <ellipse cx={960} cy={480} rx={760} ry={600} fill="url(#g183)" opacity={0.9 * o} />
        <ellipse cx={960} cy={950} rx={500} ry={34} fill="#1e1030" opacity={0.6} />
        <rect x={530} y={560} width={860} height={380} rx={18} fill="#c98f1e" stroke="#26306e" strokeWidth={8} />{top && flap}
        {ST.map((s, i) => { const u = mod(t * 2 + s.a), g = o * sm(0, 0.12, u) * (1 - sm(0.78, 1, u)), y = 660 - u * 760, sp = 40 + u * 620, x = 960 + Math.sin(s.b * TAU + u * 3.2) * sp * (0.3 + 0.7 * s.k); return g < 0.01 ? null : <path key={i} d={S5} transform={`translate(${x} ${y}) rotate(${s.b * 360 + u * 180}) scale(${s.s * (0.5 + u * 0.8) * (0.4 + 0.6 * g)})`} fill={['#ffd54a', '#fff0b3', '#ffb13d', '#ff8f9c'][i % 4]} opacity={g} />; })}
        <path d="M534 568L960 800L1386 568V920Q1386 936 1370 936H550Q534 936 534 920Z" fill="#dfe6fb" stroke="#26306e" strokeWidth={8} strokeLinejoin="round" /><path d="M540 930L890 744Q960 712 1030 744L1380 930Z" fill="#f4f7ff" stroke="#26306e" strokeWidth={8} strokeLinejoin="round" />{!top && flap}
        <g transform="translate(290 860)"><path d="M-62 0L-50 -110H50L62 0Z" fill="#d9495f" /><path d="M-54 -74H54" stroke="#f08a98" strokeWidth={9} />{[-24, 0, 26].map((a, i) => <g key={i} transform={`translate(0 -100) rotate(${a + 2.4 * wave(t, 1, i * 0.2)})`}><path d="M0 0V-190" stroke="#26306e" strokeWidth={15} strokeLinecap="round" /><path d="M0 0V-190" stroke={['#ffd54a', '#7fd0e8', '#f5f0ff'][i]} strokeWidth={9} /><path d="M-8 -190L0 -214L8 -190Z" fill="#ffe2bd" /></g>)}</g>
      </Svg>
    </AbsoluteFill>
  );
};
