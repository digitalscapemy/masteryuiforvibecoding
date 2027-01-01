import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, ez, fr, LG, lerp, mix, RG, row, Svg} from './N0401Kit';

/** Tiga gelang kemajuan mengisi serentak pada kadar berbeza, bertaut, memecut keluar menjadi cip warna; 2028 muncul di pusat. Gaya UI minimal tanpa jenama. */
const RI = [{r: 330, c: ['#ff8a7a', '#f2555a'], b: '#fbdcd8'}, {r: 262, c: ['#a98cf5', '#7a5be0'], b: '#e6dffb'}, {r: 194, c: ['#5fd0c4', '#2fa89c'], b: '#d3f1ed'}];
export const N0496ClosingRings: React.FC = () => {
  const t = fr(useT() + 0.68), CX = 1180, CY = 540, done = ez(t, 0.46, 0.5), out = ez(t, 0.9, 0.98), pop = done * (1 - out), bo = 1 + 0.18 * Math.exp(-Math.max(0, t - 0.47) * 26) * Math.sin((t - 0.47) * 110) * (t > 0.47 ? 1 : 0);
  return (
    <Svg bg="#f3f0fa">
      <defs><LG i="bg" s={['#fbf9ff', '#ece7f7@0.6', '#dcd4ee']} v={[0, 0, 1, 1]} />{RI.map((q, i) => <LG key={i} i={`r${i}`} s={q.c} v={[0, 0, 1, 1]} />)}<RG i="sh" s={['#4a3a7a/0.22', '#4a3a7a/0.1@0.7', '#4a3a7a/0']} /><LG i="cd" s={['#ffffff', '#f6f3fd']} v={[0, 0, 1, 1]} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />{[[260, 240, 150, 0], [480, 880, 90, 0.3], [1790, 180, 110, 0.6], [1760, 960, 160, 0.8]].map(([x, y, r, p], i) => <circle key={i} cx={x} cy={y + 16 * wave(t, 1, p)} r={r} fill="#fff" opacity={0.5} />)}
      <ellipse cx={CX} cy={CY + 70} rx={500} ry={480} fill="url(#sh)" /><circle cx={CX} cy={CY} r={420} fill="url(#cd)" />
      {RI.map((q, i) => { const s = 0.02 + i * 0.05, u = ez(t, s, 0.44 - (2 - i) * 0.02) * (1 - out), w = 42 * (1 + 0.16 * Math.exp(-(((t - 0.47 - i * 0.015) / 0.02) ** 2))); const ns = 36 - i * 6; return <g key={i}>{Array.from({length: ns}, (_, k) => { const d = cl(u * ns - k), q0 = ((k + 0.1) / ns) * TAU - Math.PI / 2, q1 = ((k + 0.9) / ns) * TAU - Math.PI / 2, bump = Math.exp(-(((u * ns - k - 1) / 1.6) ** 2)) * (u < 0.999 ? 1 : 0), ro = q.r + w / 2 + 8 * bump, ri = q.r - w / 2, p = (r: number, z: number) => `${(CX + r * Math.cos(z)).toFixed(1)} ${(CY + r * Math.sin(z)).toFixed(1)}`; return <path key={k} d={`M${p(ro, q0)}A${ro} ${ro} 0 0 1 ${p(ro, q1)}L${p(ri, q1)}A${ri} ${ri} 0 0 0 ${p(ri, q0)}Z`} fill={d > 0.02 ? mix(q.b, q.c[k % 2], d) : q.b} stroke={d > 0.02 ? mix(q.b, q.c[k % 2], d) : q.b} strokeWidth={7} strokeLinejoin="round" />; })}</g>; })}
      {[0, 1].map((k) => { const u = cl((t - 0.47 - k * 0.03) / 0.2); return u > 0 && u < 1 && <circle key={k} cx={CX} cy={CY} r={lerp(360, 620, 1 - (1 - u) ** 2)} fill="none" stroke={k ? '#a98cf5' : '#ff8a7a'} strokeWidth={14 * (1 - u)} opacity={0.6 * (1 - u)} />; })}
      {t > 0.47 && Array.from({length: 33}, (_, i) => { const u = cl((t - 0.47) / 0.3), a = (i * TAU) / 33 + 0.1, r = lerp(340, 470 + ((i * 53) % 130), 1 - (1 - u) ** 3); return u < 1 && <g key={i} transform={`translate(${CX + r * Math.cos(a)} ${CY + r * Math.sin(a) + 60 * u * u}) rotate(${i * 50 + 300 * u}) scale(${1 - u * u})`}>{i % 3 === 0 ? <circle r={13} fill={RI[i % 9 / 3].c[0]} /> : i % 3 === 1 ? <rect x={-11} y={-11} width={22} height={22} rx={6} fill={RI[(i + 1) % 3].c[0]} /> : <path d="M0 -15L14 11H-14Z" fill={RI[i % 3].c[1]} />}</g>; })}
      <g transform={`translate(${CX} ${CY}) scale(${Math.max(0.001, pop * bo)})`}>{row('R', '2028', 0, -56, 50, 104, 22).map((g) => <path key={g.i} d={g.d} fill="none" stroke={['#f2555a', '#7a5be0', '#2fa89c', '#f2555a'][g.i]} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${5 * wave(t, 4, g.i * 0.16)})`} />)}</g>
      {pop < 0.99 && <g transform={`translate(${CX} ${CY}) scale(${1 - pop})`} opacity={1 - pop}>{[0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * 46} cy={-14 * Math.max(0, wave(t, 10, -i * 0.15))} r={14} fill={RI[i].c[1]} />)}</g>}
      {RI.map((q, i) => { const s = 0.02 + i * 0.05, u = ez(t, s, 0.44 - (2 - i) * 0.02) * (1 - out); return <g key={i} transform={`translate(190 ${390 + i * 130})`}><circle r={30} fill={q.b} /><path d={u > 0.99 ? 'M-13 0L-3 11L15 -11' : 'M-12 0H12'} stroke={q.c[1]} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" /><rect x={56} y={-12} width={360} height={24} rx={12} fill={q.b} /><rect x={56} y={-12} width={Math.max(24, 360 * u)} height={24} rx={12} fill={`url(#r${i})`} /></g>; })}
    </Svg>
  );
};
