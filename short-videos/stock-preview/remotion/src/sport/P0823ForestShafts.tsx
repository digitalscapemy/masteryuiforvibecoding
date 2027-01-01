import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, mod, rnd, S} from './kit1720';

/** Papercut berlapis: koridor hutan dengan jalur cahaya, pokok parallax dan basikal. */
const TL = [0, 1, 2, 3].map((j) => rnd(20 + j, 10 - j * 2, (r, i) => ({x: (i + 0.2 + r() * 0.6) / (10 - j * 2), w: 24 + j * 24 + r() * 14, k: r(), l: (r() - 0.5) * 20})));
const COL = ['#a9cf9a', '#6ea876', '#2f6f52', '#143f33'];
export const P0823ForestShafts: React.FC = () => {
  const t = useT(), P = 2400;
  const trees = (j: number, sp: number) => <g transform={`translate(${-mod(t * sp) * P} 0)`}>{[0, 1].map((q) => TL[j].map((a, i) => { const x = a.x * P + q * P, c = COL[j]; return <g key={q + '-' + i}><path d={`M${x - a.w / 2 + 14} 1000L${x - a.w * 0.3 + a.l + 14} -20H${x + a.w * 0.3 + a.l + 14}L${x + a.w / 2 + 14} 1000Z`} fill="#0b2a20" opacity={0.18} /><path d={`M${x - a.w / 2 - a.w * 0.4} ${860 + j * 46}Q${x - a.w / 2} ${820 + j * 46} ${x - a.w * 0.42} 640L${x - a.w * 0.3 + a.l} -20H${x + a.w * 0.3 + a.l}L${x + a.w * 0.42} 640Q${x + a.w / 2} ${820 + j * 46} ${x + a.w} ${860 + j * 46}Z`} fill={c} />{arr(3, (k) => <path key={k} d={`M${x + a.l * 0.6} ${120 + k * 150 + a.k * 60}q${(k % 2 ? 1 : -1) * a.w * 1.1} -24 ${(k % 2 ? 1 : -1) * a.w * 2.1} -${70 + k * 6}l${(k % 2 ? 1 : -1) * 8} 12q${(k % 2 ? -1 : 1) * a.w} 60 ${(k % 2 ? -1 : 1) * a.w * 2.1} 84z`} fill={c} />)}</g>; }))}</g>;
  const ground = (y: number, c: string, sp: number, a: number) => <g transform={`translate(${-mod(t * sp) * P} 0)`}>{[0, 1].map((q) => <g key={q} transform={`translate(${q * P} 0)`}><path d={`M0 ${y}C${P * 0.2} ${y - a} ${P * 0.3} ${y + a} ${P * 0.5} ${y}S${P * 0.8} ${y - a} ${P} ${y}V1100H0Z`} fill={c} />{rnd(Math.round(y), 15, (r, i) => <path key={i} d={`M${(i + r()) * 160} ${y + 16}q-30 -50 -66 -56q34 10 44 50q-4 -60 -20 -84q34 30 36 78q10 -50 40 -72q-16 34 -18 76q16 -34 52 -44q-30 20 -40 56z`} fill={c} />)}</g>)}</g>;
  return <S bg="#eaf3cf">
    <defs><G id="s" r s={[[0, '#fffbe0'], [0.5, '#f0f2bd'], [1, '#bfdca0']]} v={[0.5, 0.3, 0.75]} /><G id="l" s={[[0, '#fff3b0', 0.8], [1, '#fff3b0', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    {trees(0, 1)}{ground(850, '#9cc58a', 1, 20)}
    {arr(6, (i) => { const x = 120 + i * 330 + 50 * wave(t, 1, i * 0.17); return <path key={i} d={`M${x + 260} -20H${x + 350 + (i % 2) * 40}L${x - 60 + (i % 2) * 60} 960H${x - 250}Z`} fill="url(#l)" opacity={0.42 + 0.22 * wave(t, 2, i * 0.21)} />; })}
    {trees(1, 2)}{ground(890, '#5f9a69', 2, 24)}{trees(2, 3)}
    <path d="M-20 930C500 915 1400 945 1940 925V1100H-20Z" fill="#c9a66b" /><path d="M-20 930C500 915 1400 945 1940 925V938C1400 958 500 928 -20 943Z" fill="#e6cb92" />
    {[[470, '#f4f1de'], [930, '#e76f51'], [1390, '#f2b134']].map(([x, c], i) => { const bx = (x as number) + 90 * wave(t, 1, i * 0.3), y = 962 + 3 * wave(t, 5, i * 0.3); return <g key={i}><ellipse cx={bx + 12} cy={y + 6} rx={200} ry={11} fill="#5b4420" opacity={0.45} /><g opacity={0.22} transform="translate(10 9)"><Bike x={bx} y={y} s={1} a={t * 360 * 10} k={t * 360 * 4 + i * 80} n={12} c={{f: '#0b2a20', tire: '#0b2a20', rim: '#0b2a20', sp: '#0b2a20', bar: '#0b2a20', seat: '#0b2a20', metal: '#0b2a20'}} /></g><Bike x={bx} y={y} s={1} a={t * 360 * 10} k={t * 360 * 4 + i * 80} n={12} deep={8} c={{f: c as string, tire: '#143f33', rim: '#fffbe0', sp: '#fffbe0', bar: '#143f33', seat: '#143f33', metal: '#fffbe0'}} /></g>; })}
    {ground(1010, '#1f5a45', 4, 16)}{trees(3, 6)}
    {rnd(5, 40, (r, i) => <circle key={i} cx={mod(r() - t * (1 + (i % 2))) * 2000 - 40} cy={120 + r() * 760 + 30 * wave(t, 2, r())} r={3 + r() * 5} fill="#fff7c2" opacity={0.5 + 0.4 * wave(t, 3, r())} />)}
  </S>;
};
