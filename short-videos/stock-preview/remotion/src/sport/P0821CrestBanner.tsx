import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, G, mod, P2, rnd, S} from './kit1720';

/** Siluet: basikal menyeberangi puncak bukit di bawah kain rentang kosong pada waktu senja. */
const hill = (x: number) => 760 - 190 * Math.exp(-(((x - 1020) / 560) ** 2)) + 0.03 * (x - 960);
const slope = (x: number) => (Math.atan2(hill(x + 20) - hill(x - 20), 40) * 180) / Math.PI;
export const P0821CrestBanner: React.FC = () => {
  const t = useT(), ban = (d: number): P2[] => arr(13, (i) => { const k = i / 12; return [600 + k * 840, 258 + 46 * Math.sin(Math.PI * k) + d + 9 * wave(t, 3, k * 0.9) * Math.sin(Math.PI * k)]; });
  return <S bg="#3a1f54">
    <defs><G id="s" s={[[0, '#2d1b4e'], [0.3, '#7b2d6b'], [0.58, '#e2574c'], [0.8, '#fba74f'], [1, '#ffe08a']]} /><G id="u" r s={[[0, '#fffbe6'], [0.28, '#ffeaa0'], [0.3, '#ffcf6b', 0.55], [1, '#ff9d4a', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    <circle cx={1020} cy={560} r={560 + 24 * wave(t, 1)} fill="url(#u)" />
    {arr(16, (i) => <path key={i} d={`M1020 560L${1020 + Math.cos(i * 0.393 + t * 0.393) * 1500} ${560 + Math.sin(i * 0.393 + t * 0.393) * 1500}L${1020 + Math.cos(i * 0.393 + 0.14 + t * 0.393) * 1500} ${560 + Math.sin(i * 0.393 + 0.14 + t * 0.393) * 1500}Z`} fill="#ffe08a" opacity={0.08} />)}
    {rnd(4, 11, (r, i) => { const x = mod(r() + t) * 2700 - 400, y = 90 + i * 42, w = 200 + r() * 320; return <path key={i} d={`M${x} ${y}q${w * 0.2} -${16 + r() * 16} ${w * 0.5} -6t${w * 0.5} 6q-${w * 0.4} 14 -${w} 0z`} fill={i % 2 ? '#ffb26b' : '#8e3a72'} opacity={0.5} />; })}
    <path d="M-20 720C200 640 380 700 560 660C760 610 900 690 1100 660S1560 600 1940 690V1100H-20Z" fill="#7a2a5e" opacity={0.75} />
    {/* rentang */}
    <g stroke="#1c0f2e" fill="#1c0f2e"><path d={`M596 ${hill(596) + 20}V212M1444 ${hill(1444) + 20}V212`} strokeWidth={16} strokeLinecap="round" /><path d={`M596 250L470 ${hill(470)}M1444 250L1570 ${hill(1570)}M604 246L${ban(0)[0]}M1436 246L${ban(0)[12]}`} strokeWidth={4} /></g>
    <path d={C(ban(0)) + 'L' + ban(122).reverse().map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'} fill="#1c0f2e" /><path d={C(ban(12))} stroke="#ffcf6b" strokeWidth={4} fill="none" opacity={0.7} /><path d={C(ban(110))} stroke="#ffcf6b" strokeWidth={4} fill="none" opacity={0.7} />
    {[596, 1444].map((x, i) => <path key={x} d={`M${x} 214C${x + 40} ${196 + 12 * wave(t, 4, i * 0.3)} ${x + 70} ${226 + 12 * wave(t, 4, i * 0.3 + 0.2)} ${x + 120} ${206 + 14 * wave(t, 4, i * 0.3 + 0.4)}L${x + 100} 244C${x + 60} ${258 + 10 * wave(t, 4, i * 0.3 + 0.2)} ${x + 40} 236 ${x} 252Z`} fill="#1c0f2e" />)}
    {/* basikal */}
    {arr(7, (i) => { const x = mod(i / 7 + t) * 2380 - 230; return <Bike key={i} x={x} y={hill(x) + 3} s={0.64} rot={slope(x)} a={((mod(i / 7 + t) * 2380) / 64) * 57.3} k={((mod(i / 7 + t) * 2380) / 64) * 22 + i * 50} n={12} c={{f: '#1c0f2e', f2: '#1c0f2e', tire: '#1c0f2e', rim: '#1c0f2e', sp: '#1c0f2e', seat: '#1c0f2e', bar: '#1c0f2e', metal: '#1c0f2e'}} />; })}
    <path d={C(arr(25, (i) => [i * 82 - 20, hill(i * 82 - 20)] as P2)) + 'V1100H-20Z'} fill="#1c0f2e" /><path d={C(arr(25, (i) => [i * 82 - 20, hill(i * 82 - 20) + 3] as P2))} stroke="#ffb565" strokeWidth={4} fill="none" opacity={0.8} />
    {rnd(12, 150, (r, i) => { const x = i * 13 - 10, h = 14 + r() * 44; return Math.abs(x - 1020) < 1200 ? <path key={i} d={`M${x} ${hill(x) + 60 + r() * 20}q${4 * wave(t, 3, x / 700)} ${-h} ${8 + 10 * wave(t, 3, x / 700)} ${-h - 20}`} stroke="#3b1c4f" strokeWidth={4} fill="none" strokeLinecap="round" /> : null; })}
    {rnd(5, 9, (r, i) => { const x = mod(r() + t) * 2200 - 140, y = 330 + r() * 190, f = 12 * wave(t, 6, r()); return <path key={i} d={`M${x - 22} ${y - f}Q${x - 8} ${y - 8} ${x} ${y}Q${x + 8} ${y - 8} ${x + 22} ${y - f}`} stroke="#1c0f2e" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
  </S>;
};
