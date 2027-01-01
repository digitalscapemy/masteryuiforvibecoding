import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ribbon, Dig, Svg, clamp, hold, mix, sm, word} from './kit0104';
/** Keratan tanah: akar pokok memanjang dan membentuk 2028 di bawah rumput. */
const G = word({y: 560, h: 340, font: 'script', gap: 62}), r0 = mulberry32(81);
const HR = G.flatMap((g) => g.pts(20).map((p, i) => ({i: g.i, u: p.u, x: p.x, y: p.y, a: p.a + (i % 2 ? 1 : -1) * (0.9 + r0() * 0.7), l: 22 + r0() * 40, k: (r0() - 0.5) * 1.2})));
const LINK = G.map((g) => { const p = g.pts(4)[0]; return [{x: 960 + (g.i - 1.5) * 24, y: 430}, {x: mix(960, p.x, 0.35), y: 505}, {x: p.x + (g.i < 2 ? 30 : -30), y: 500 + g.i * 6}, {x: p.x, y: p.y}]; });
const bez = (P: {x: number; y: number}[], n = 40) => Array.from({length: n + 1}, (_, i) => { const t = i / n, v = 1 - t, b = [v ** 3, 3 * v * v * t, 3 * v * t * t, t ** 3]; return {x: P.reduce((s, p, j) => s + p.x * b[j], 0), y: P.reduce((s, p, j) => s + p.y * b[j], 0)}; });
export const N0081RootYear: React.FC = () => {
  const t = useT(), sw = wave(t, 1) * 1.2;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#bfe6ee,#eef6dc 40%)'}}>
      <Svg>
        <circle cx={1560} cy={170} r={80} fill="#ffd978" />{[[300, 130, 1], [1240, 90, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`} fill="#fff"><ellipse rx={110} ry={30} /><circle cx={-30} cy={-20} r={40} /><circle cx={30} cy={-14} r={34} /></g>)}
        <path d="M0 400Q480 372 960 408T1920 396V1090H0Z" fill="#6b4329" /><path d="M0 520Q500 560 1000 520T1920 548V1090H0Z" fill="#5a3722" /><path d="M0 770Q420 730 900 780T1920 752V1090H0Z" fill="#482b1b" /><path d="M0 960Q600 990 1200 950T1920 975V1090H0Z" fill="#382014" />
        {Array.from({length: 130}, (_, i) => { const x = (i * 311) % 1920, y = 440 + ((i * 197) % 630); return <ellipse key={i} cx={x} cy={y} rx={4 + (i % 7) * 3} ry={3 + (i % 5) * 2} fill={['#8a6244', '#a68260', '#3a2316', '#c2a27e'][i % 4]} opacity={0.6} transform={`rotate(${i * 37} ${x} ${y})`} />; })}
        {G.map((g) => { const k = 1 - hold(t, 0.28 + g.i * 0.02, 0.44 + g.i * 0.02, 0.5, 0.84), f = clamp(k * 1.3 - 0.3), L = g.pts(4).length * 4, lk = clamp(k * 3), B = bez(LINK[g.i]).slice(0, Math.max(2, Math.ceil(lk * 41))); return <g key={g.i}>
          {HR.filter((h) => h.i === g.i && h.u < f).map((h, j) => { const q = sm(0, 0.12, f - h.u) * h.l, a = h.a + 0.1 * wave(t, 1, h.u), a2 = a + h.k; return <path key={j} d={`M${h.x} ${h.y}Q${h.x + Math.cos(a) * q * 0.6} ${h.y + Math.sin(a) * q * 0.6} ${h.x + Math.cos(a2) * q} ${h.y + Math.sin(a2) * q}`} stroke="#c99f6b" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
          <path d={ribbon(B, (u) => 21 - 9 * u)} fill="#8d5f38" /><path d={ribbon(B.map((p) => ({x: p.x - 3, y: p.y - 3})), (u) => 8 - 4 * u)} fill="#d2a66f" />
          {f > 0.004 && <><Dig g={[g]} w={35} c="#2a170d" dx={4} dy={7} opacity={0.5} strokeDasharray={`${L * f} 9999`} /><Dig g={[g]} w={31} c="#9a6a3f" strokeDasharray={`${L * f} 9999`} /><Dig g={[g]} w={17} c="#d8ad76" dx={-4} dy={-4} strokeDasharray={`${L * f} 9999`} /><Dig g={[g]} w={5} c="#f3d6a4" dx={-7} dy={-8} strokeDasharray={`${L * f} 9999`} /></>}</g>; })}
        <g transform={`translate(960 430) scale(0.9) rotate(${sw}) translate(-960 -430)`}><path d="M890 436C930 380 930 320 926 250L994 250C990 320 992 380 1034 436Q960 452 890 436Z" fill="#7b5032" /><path d="M940 420Q950 340 942 260M968 424Q966 340 972 262" stroke="#a87a4e" strokeWidth={6} fill="none" />{[[960, 110, 150], [820, 190, 105], [1100, 185, 110], [880, 80, 100], [1050, 80, 104], [960, 210, 110]].map(([x, y, r], i) => <circle key={i} cx={x + 5 * wave(t, 2, i * 0.13)} cy={y} r={r} fill={['#4f9a4a', '#3f8742', '#47903f', '#5fab55', '#57a24e', '#6cb85e'][i]} />)}{Array.from({length: 44}, (_, i) => { const a = i * 2.4, d = Math.sqrt(i / 44); return <ellipse key={i} cx={960 + Math.cos(a) * d * 225 + 5 * wave(t, 2, i * 0.07)} cy={140 + Math.sin(a) * d * 125} rx={17} ry={9} fill={i % 3 ? '#8fce70' : '#367a3a'} transform={`rotate(${i * 50} ${960 + Math.cos(a) * d * 225} ${140 + Math.sin(a) * d * 125})`} />; })}</g>
        {Array.from({length: 97}, (_, i) => { const x = i * 20, y = 400 + 12 * Math.sin(x / 300) + 6; return <path key={i} d={`M${x - 8} ${y + 8}Q${x} ${y - 20} ${x + 4 + 7 * wave(t, 2, -x / 900)} ${y - 32 - (i % 4) * 7}Q${x + 6} ${y - 14} ${x + 10} ${y + 8}Z`} fill={i % 2 ? '#5fae4e' : '#438f41'} />; })}
        <path d={Array.from({length: 22}, (_, i) => `${i ? 'L' : 'M'}${1640 + i * 8 + 10 * wave(t, 1)} ${700 + 9 * Math.sin(i * 0.5 - TAU * t * 2)}`).join('')} stroke="#e58a8a" strokeWidth={15} fill="none" strokeLinecap="round" />
      </Svg>
    </AbsoluteFill>
  );
};
