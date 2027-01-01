import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, G, mod, P2, rnd, S} from './kit1720';

/** Minimal: basikal tunggal jauh di depan kumpulan kecil pada jalan padang rumput yang luas. */
export const P0846LoneBreakaway: React.FC = () => {
  const t = useT(), gap = 0.5 + 0.5 * wave(t, 1), rd = (x: number) => 790 + 26 * Math.sin(x / 420 - t * 6.2832 * 2) + 12 * Math.sin(x / 210 - t * 6.2832 * 3), sl = (x: number) => Math.atan2(rd(x + 12) - rd(x - 12), 24) * 57.3, line = (d: number) => C(arr(33, (i) => [i * 62 - 30, rd(i * 62 - 30) + d] as P2)), RB = '#b4472f';
  return <S bg="#f3ead8">
    <defs><G id="s" s={[[0, '#f3ead8'], [1, '#f7dfc4']]} /><G id="g" s={[[0, '#e5c894'], [1, '#d7a76a']]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" /><circle cx={1500} cy={330} r={130} fill={RB} /><path d="M1330 372H1690M1360 404H1650M1410 436H1600" stroke="#f3ead8" strokeWidth={7} />
    {arr(3, (i) => <path key={i} d={`M${mod(i / 3 + t) * 2500 - 400} ${170 + i * 70}h${260 + i * 60}`} stroke="#e7d6b8" strokeWidth={12} strokeLinecap="round" />)}
    <path d={C(arr(20, (i) => [i * 108 - 30, 690 + 20 * Math.sin(i * 0.8 - t * 6.2832)] as P2)) + 'V1100H-30Z'} fill="#ecd7ae" />
    {line(0) && <path d={line(-4) + 'V1100H-30Z'} fill="url(#g)" />}<path d={line(0)} stroke="#4a3b35" strokeWidth={13} fill="none" /><path d={line(3)} stroke="#f3ead8" strokeWidth={2.5} strokeDasharray="36 30" strokeDashoffset={t * 66 * 40} fill="none" />
    {arr(6, (i) => { const x = 150 + i * 58 - 70 * gap + 8 * wave(t, 3, i * 0.17); return <Bike key={i} x={x} y={rd(x) - 5} s={0.25} rot={sl(x)} a={t * 360 * 16} k={t * 360 * 6 + i * 60} n={8} c={{f: '#8a7366', tire: '#4a3b35', rim: '#8a7366', sp: '#8a7366', seat: '#4a3b35', bar: '#4a3b35', metal: '#8a7366'}} />; })}
    {(() => { const x = 1180 + 190 * gap; return <Bike x={x} y={rd(x) - 5} s={0.52} rot={sl(x)} a={t * 360 * 12} k={t * 360 * 5} n={12} c={{f: RB, tire: '#2d221e', rim: '#6b4b40', sp: '#8a7366', seat: '#2d221e', bar: '#2d221e'}} />; })()}
    {rnd(5, 120, (r, i) => { const P = 2200, x = mod(i / 120 + r() * 0.004 - t * 3) * P - 120, h = 30 + r() * 60, y = 900 + r() * 190, w = 9 * wave(t, 3, x / 500); return <path key={i} d={`M${x} ${y}q${w * 0.3} ${-h * 0.6} ${w} ${-h}`} stroke={i % 3 ? '#b98548' : '#f0d9a8'} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  </S>;
};
