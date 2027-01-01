import React from 'react';
import {TAU, useT, wave} from '../lib';
import {fr, LG, mix, RG, row, Svg} from './N0401Kit';

/** Tingkap roset kaca warna dalam tembok batu: jejari bunga api, pusat medalion 2028 kaca emas; cahaya belakang berkisar; sorotan warna pada lantai. */
const R1 = ['#c8203a', '#e8702a', '#1f4fc0', '#2a9ad0', '#8a2aa0', '#f0b82a'], X = 1240, Y = 510;
const sec = (a0: number, a1: number, r0: number, r1: number) => { const p = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; return `M${p(r0, a0)}L${p(r1, a0)}A${r1} ${r1} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z`; };
const pet = (r0: number, r1: number, w: number) => `M${r0} 0Q${(r0 + r1) / 2} ${-w} ${r1} 0Q${(r0 + r1) / 2} ${w} ${r0} 0Z`;
export const N0519StainedRosette: React.FC = () => {
  const t = fr(useT());
  const br = (a: number, r: number) => 0.5 + 0.5 * Math.cos(a - TAU * t) * (r / 420) + 0.12 * wave(t, 3, r * 0.004), gl = (c: string, a: number, r: number) => { const b = br(a, r); return b > 0.5 ? mix(c, '#fff2c8', Math.min(0.62, (b - 0.5) * 1.05)) : mix(c, '#120a24', Math.min(0.55, (0.5 - b) * 0.95)); };
  const bricks = Array.from({length: 12}, (_, r) => Array.from({length: 11}, (_, i) => [i * 190 - 60 - (r % 2) * 95, r * 92 - 10, (r * 7 + i * 5) % 5]));
  return (
    <Svg bg="#2f2a33">
      <defs><RG i="sh" s={['#000000/0', '#000000/0@0.6', '#08060c/0.75']} c={[0.62, 0.45, 0.8]} /><LG i="rm" s={['#8f8494', '#4a4252']} /></defs>
      {bricks.flat().map(([x, y, k], i) => <rect key={i} x={x + 3} y={y + 3} width={184} height={86} rx={7} fill={['#4c4552', '#453e4b', '#544c5a', '#3f3946', '#4a4350'][k]} />)}<rect width={1920} height={1080} fill="url(#sh)" />
      {/* sorotan warna pada dinding kiri */}{Array.from({length: 24}, (_, i) => { const a = (i * TAU) / 24, r = 90 + (i % 3) * 80, x = 380 + 0.9 * r * Math.cos(a) + 20 * wave(t, 1), y = 560 + 1.1 * r * Math.sin(a) + 12 * wave(t, 1, 0.25); return <ellipse key={i} cx={x} cy={y} rx={46} ry={56} fill={R1[i % 6]} opacity={0.1 + 0.1 * br(a, 300)} transform={`rotate(-14 380 560)`} />; })}
      <g transform={`translate(${X} ${Y})`}><circle r={478} fill="url(#rm)" /><circle r={478} fill="none" stroke="#2a2430" strokeWidth={6} />{Array.from({length: 28}, (_, i) => <path key={i} d={`M${446 * Math.cos((i * TAU) / 28)} ${446 * Math.sin((i * TAU) / 28)}L${476 * Math.cos((i * TAU) / 28)} ${476 * Math.sin((i * TAU) / 28)}`} stroke="#2a2430" strokeWidth={4} />)}<circle r={446} fill="#0c0910" />
        <g stroke="#0c0910" strokeWidth={9} strokeLinejoin="round">
          {Array.from({length: 24}, (_, i) => { const a = (i * TAU) / 24; return <path key={`o${i}`} d={sec(a, a + TAU / 24, 372, 438)} fill={gl(R1[(i * 5) % 6], a + 0.13, 405)} />; })}{Array.from({length: 24}, (_, i) => { const a = ((i + 0.5) * TAU) / 24; return <circle key={`oc${i}`} cx={405 * Math.cos(a)} cy={405 * Math.sin(a)} r={17} fill={gl('#ffe08a', a, 405)} strokeWidth={6} />; })}
          {Array.from({length: 24}, (_, i) => { const a = (i * TAU) / 24; return <path key={`b${i}`} d={sec(a, a + TAU / 24, 178, 372)} fill={gl(i % 2 ? '#14307a' : '#1b3f9a', a + 0.13, 290)} />; })}
          {Array.from({length: 24}, (_, i) => { const a = (i * 15 + 7.5) * (Math.PI / 180); return <path key={`p${i}`} d={pet(182, i % 2 ? 300 : 366, i % 2 ? 20 : 27)} transform={`rotate(${i * 15 + 7.5})`} fill={gl(i % 2 ? '#f0b82a' : ['#c8203a', '#e8702a', '#8a2aa0'][(i / 2) % 3], a, 290)} strokeWidth={7} />; })}
          {Array.from({length: 12}, (_, i) => { const a = (i * 30 + 22.5) * (Math.PI / 180); return <path key={`s${i}`} d="M0 -19L5 -5L19 0L5 5L0 19L-5 5L-19 0L-5 -5Z" transform={`translate(${336 * Math.cos(a)} ${336 * Math.sin(a)})`} fill={gl('#fff0b8', a, 336)} strokeWidth={5} />; })}
          <circle r={178} fill={gl('#7a1030', 0, 0)} />{Array.from({length: 12}, (_, i) => <path key={`m${i}`} d={sec((i * TAU) / 12, ((i + 1) * TAU) / 12, 148, 178)} fill={gl(i % 2 ? '#2a9ad0' : '#f0b82a', (i * TAU) / 12 + 0.26, 165)} strokeWidth={7} />)}</g>
        {row('R', '2028', 0, -44, 50, 88, 20).map((g) => <g key={g.i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={g.d} stroke="#0c0910" strokeWidth={31} /><path d={g.d} stroke={gl('#ffd24a', g.i, 120)} strokeWidth={17} /><path d={g.d} stroke="#fff6d8" strokeWidth={5} opacity={0.6 + 0.3 * wave(t, 2, g.i * 0.2)} transform="translate(-3 -3)" /></g>)}</g>
      {Array.from({length: 34}, (_, i) => <circle key={i} cx={260 + ((i * 97) % 900) + 20 * wave(t, 1, i * 0.1)} cy={fr(i * 0.137 - t) * 1080} r={1.6 + (i % 3)} fill="#ffe9c0" opacity={0.25 + 0.25 * wave(t, 2, i * 0.23)} />)}
    </Svg>
  );
};
