import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ez, fr, LG, lerp, RG, Svg} from './N0401Kit';

/** Cat air: salji surut ke tanah, krokus naik dan kelopak buka; kemudian salji baru menimbus semula. */
const C = [[780, 0.75, 0, 0.5], [980, 1.25, 0.06, 0.1], [1180, 1, 0.03, 0.8], [1370, 1.35, 0.1, 0.3], [1560, 0.9, 0.05, 0.6], [1730, 1.1, 0.12, 0.9], [1090, 0.7, 0.13, 0.2], [1470, 0.72, 0.15, 0.4]];
const BL = (() => { const r = mulberry32(44); return Array.from({length: 40}, () => [r() * 1920, r() * 1080, 60 + r() * 240, r()]); })();
const SN = (() => { const r = mulberry32(2); return Array.from({length: 70}, () => [r() * 1920, r(), 3 + r() * 7, 1 + Math.floor(r() * 2)]); })();
const rim = (y: number, a: number, s: number, m: number) => { const r = mulberry32(s), n = 16, p = Array.from({length: n + 1}, () => r()); let d = `M-20 1100V${y}`; for (let i = 0; i < n; i++) { const x = (i / n) * 1960 - 20, x2 = ((i + 1) / n) * 1960 - 20; d += `C${x + 40} ${y + (p[i] - 0.5) * a - m * 20} ${x2 - 40} ${y + (p[i + 1] - 0.5) * a + m * 14} ${x2} ${y + (p[i + 1] - 0.5) * a * 0.4}`; } return d + 'V1100Z'; };
export const N0423SnowmeltCrocus: React.FC = () => {
  const t = fr(useT() + 0.5), melt = ez(t, 0.04, 0.34) * (1 - ez(t, 0.8, 0.98)), fall = ez(t, 0.66, 0.78) * (1 - ez(t, 0.94, 1.02)) + (1 - ez(t, 0, 0.06));
  const cro = ([x, s, d, p]: number[], i: number) => { const g = ez(t, 0.14 + d, 0.34 + d) * (1 - ez(t, 0.8, 0.95)), o = ez(t, 0.3 + d, 0.46 + d) * (1 - ez(t, 0.74, 0.88)), h = 300 * s * g, sw = 2.4 * wave(t, 2, p), pet = (a: number, c: string, k: number, w = 1) => <g key={k} transform={`rotate(${a})`}><path d={`M0 10C${-52 * w} -40 ${-46 * w} -130 0 -176C${46 * w} -130 ${52 * w} -40 0 10Z`} fill={c} opacity={0.86} /><path d="M0 0C-8 -60 -6 -110 0 -160M-8 -6C-26 -60 -24 -100 -12 -136M8 -6C26 -60 24 -100 12 -136" stroke="#4b1f86" strokeWidth={2} fill="none" opacity={0.4} /></g>;
    return g > 0.01 && <g key={i} transform={`translate(${x} 930) rotate(${sw})`}>{[-34, -14, 16, 36].map((a, k) => <path key={k} d={`M0 20Q${a * 1.2} ${-h * 0.5} ${a * 3.2 * g} ${-h * (0.8 + (k % 2) * 0.24)}Q${a * 0.4} ${-h * 0.4} 9 20Z`} fill={k % 2 ? '#4f8a4a' : '#79ad5c'} opacity={0.9} />)}<path d={`M-7 20V${-h}H7V20Z`} fill="#dfe8c8" /><g transform={`translate(0 ${-h}) scale(${s * (0.35 + 0.65 * g)})`}>{pet(-46 * o, '#7a3fc4', 0)}{pet(46 * o, '#7a3fc4', 1)}{pet(-20 * o, '#9a63de', 2)}{pet(20 * o, '#9a63de', 3)}<path d="M0 0V-96" stroke="#f59a1c" strokeWidth={13} strokeLinecap="round" opacity={o} />{pet(-31 * o, '#b58bec', 4, 0.9)}{pet(31 * o, '#b58bec', 5, 0.9)}{pet(0, '#c9a6f4', 6, 0.82 - 0.1 * o)}</g></g>; };
  return (
    <Svg bg="#eef3f2">
      <defs><LG i="bg" s={['#dcebf2', '#f7f3ea@0.6', '#f3ead6']} /><RG i="su" s={['#ffe9a8/0.9', '#ffe9a8/0']} /><RG i="bl" s={['#8fb8d4/0.28', '#8fb8d4/0.16@0.75', '#8fb8d4/0.24@0.94', '#8fb8d4/0']} /><RG i="bw" s={['#c9b06a/0.25', '#c9b06a/0.14@0.8', '#c9b06a/0.22@0.94', '#c9b06a/0']} /><LG i="sl" s={['#7a5638', '#3e2a1a']} /><LG i="sn" s={['#ffffff', '#dbe9f2@0.5', '#b9d2e2']} /><LG i="sn2" s={['#f4fafd', '#c9deea']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" /><circle cx={1500} cy={200} r={560} fill="url(#su)" opacity={0.35 + 0.65 * melt} />
      {BL.slice(0, 22).map(([x, y, r, k], i) => <ellipse key={i} cx={x} cy={y * 0.6} rx={r} ry={r * 0.7} fill={k > 0.5 ? 'url(#bl)' : 'url(#bw)'} />)}
      {[150, 330, 1650, 1830, 560].map((x, i) => <path key={x} d={`M${x} 820C${x + 14} 560 ${x - 10} 260 ${x + 8} -20H${x + 50 + i * 5}C${x + 40} 260 ${x + 62} 560 ${x + 66} 820Z`} fill={i % 2 ? '#8b9aa3' : '#a3b0b5'} opacity={0.35} />)}
      <path d={rim(800, 60, 3, 0)} fill="url(#sl)" opacity={0.92} />{BL.slice(22).map(([x, y, r], i) => <ellipse key={i} cx={x} cy={880 + y * 0.18} rx={r * 0.5} ry={r * 0.09} fill={i % 3 ? '#2c1c10' : '#9c7248'} opacity={0.35} />)}
      <path d={rim(lerp(560, 905, melt), 90, 8, wave(t, 1))} fill="url(#sn2)" opacity={0.95} />
      {C.map(cro)}
      <path d={rim(lerp(640, 1030, melt), 110, 5, wave(t, 1, 0.3))} fill="url(#sn)" opacity={0.96} /><path d={rim(lerp(900, 1110, melt), 90, 12, 0)} fill="#fff" opacity={0.8} />
      {[820, 1060, 1260, 1620, 1780].map((x, i) => { const u = fr(t * 4 + i * 0.23), on = Math.sin(Math.PI * melt); return <path key={x} d={`M${x} ${860 + 120 * u}q-7 14 0 20q7 -6 0 -20Z`} fill="#6fa8cc" opacity={on * (1 - u)} />; })}
      {SN.map(([x, p, s, k], i) => { const u = fr(p + t * k); return <circle key={i} cx={x + 40 * Math.sin(TAU * (u + p))} cy={-20 + 1120 * u} r={s} fill="#fff" stroke="#b9d2e2" strokeWidth={1.5} opacity={0.9 * Math.min(1, fall)} />; })}
    </Svg>
  );
};
