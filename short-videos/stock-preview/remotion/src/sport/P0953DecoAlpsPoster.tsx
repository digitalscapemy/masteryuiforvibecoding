import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, mod, P2, rnd, S} from './kit1720';

/** Poster deco: faset gunung, sinar matahari berputar di belakang puncak, basikal di tebing tasik. */
const tri = (a: P2, b: P2, c: P2, f: string, k: React.Key) => <path key={k} d={`M${a}L${b}L${c}Z`} fill={f} stroke={f} strokeWidth={1} />;
export const P0953DecoAlpsPoster: React.FC = () => {
  const t = useT(), N = '#123a5c', P = '#ffc9a0', G2 = '#e3b04f';
  const pk = (x: number, y: number, w: number, h: number, k: number, c: string[]) => <g key={k}>{tri([x, y - h], [x - w, y], [x - w * 0.24, y], c[0], 'a')}{tri([x, y - h], [x - w * 0.24, y], [x + w * 0.2, y], c[1], 'b')}{tri([x, y - h], [x + w * 0.2, y], [x + w, y], c[2], 'c')}{tri([x, y - h], [x - w * 0.34, y - h * 0.66], [x - w * 0.1, y - h * 0.56], '#fff4e2', 'd')}{tri([x, y - h], [x - w * 0.1, y - h * 0.56], [x + w * 0.07, y - h * 0.63], '#ffe0c2', 'e')}{tri([x, y - h], [x + w * 0.07, y - h * 0.63], [x + w * 0.37, y - h * 0.63], '#c5dbe6', 'f')}</g>;
  return <S bg={P}>
    <defs><G id="s" s={[[0, '#f58f6c'], [0.6, '#ffc9a0'], [1, '#ffe9c9']]} /><G id="w" s={[[0, '#2f7f9a'], [1, '#123a5c']]} /></defs><rect width={1920} height={1080} fill="url(#s)" />
    <g transform={`translate(960 520) rotate(${t * 15})`}>{arr(24, (i) => <path key={i} d="M0 0L-74 -1300H74Z" fill="#fff0d4" opacity={0.5} transform={`rotate(${i * 15})`} />)}</g><circle cx={960} cy={360} r={210 + 4 * wave(t, 1)} fill={G2} /><circle cx={960} cy={360} r={176} fill="#fff4d6" />
    {arr(4, (i) => { const x = mod(i / 4 + t) * 2600 - 340, y = 170 + (i * 71) % 190; return <g key={i} fill="#fff6e6"><rect x={x - 150} y={y} width={320} height={17} rx={8} /><rect x={x - 80} y={y - 24} width={220} height={17} rx={8} /><rect x={x - 20} y={y + 24} width={240} height={17} rx={8} /></g>; })}
    {pk(330, 700, 460, 400, 1, ['#4f86a5', '#2f6688', '#1d4a6b'])}{pk(1620, 700, 500, 440, 2, ['#4f86a5', '#2f6688', '#1d4a6b'])}{pk(960, 720, 520, 470, 3, ['#6fa3b8', '#3a7595', '#1f5375'])}{pk(620, 720, 320, 250, 4, ['#3f7f7a', '#24605f', '#174848'])}{pk(1330, 720, 340, 270, 5, ['#3f7f7a', '#24605f', '#174848'])}
    <rect y={718} width={1920} height={150} fill="url(#w)" />{rnd(4, 38, (r, i) => <rect key={i} x={r() * 1900 + 40 * wave(t, 1, r())} y={726 + r() * 130} width={40 + r() * 150} height={4} rx={2} fill={i % 2 ? '#ffd9b0' : '#8fc4d1'} opacity={0.65} />)}{arr(9, (i) => <rect key={i} x={960 - 90 + i * 8 + 10 * wave(t, 2, i * 0.12)} y={726 + i * 15} width={180 - i * 16} height={6} rx={3} fill="#fff0c9" />)}
    <g transform={`translate(${1290 + 50 * wave(t, 1)} 790)`}><path d="M-60 0H64L44 20H-42Z" fill="#8c2f2a" /><path d="M0 -6V-120L62 -14Z" fill="#fff4e2" /><path d="M-8 -6V-96L-46 -14Z" fill="#f0c9a0" /></g>
    <path d="M-20 900L420 850L1100 874L1940 836V1100H-20Z" fill="#2c6a4f" /><path d="M-20 930L520 880L1180 904L1940 872V1100H-20Z" fill="#f2d3a0" /><path d="M-20 1010L760 984L1940 1000V1100H-20Z" fill="#1d4d3a" />
    {[[90, 900, 1.1], [210, 890, 0.8], [1800, 870, 1.2], [1680, 866, 0.85]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -340L64 0H-64Z" fill="#174a3a" /><path d="M0 -340L64 0H10Z" fill="#0f3429" /><path d="M0 -340L-64 0H-26Z" fill="#2f7a59" /></g>)}
    <path d="M590 966H1420L1380 984H640Z" fill="#b98a52" opacity={0.6} /><Bike x={980} y={966} s={1.42} kind="road" a={5 * wave(t, 1)} k={32} n={16} deep={10} c={{f: '#c8352c', f2: '#fff4e2', tire: N, rim: G2, sp: '#7a92a3', seat: '#7a3f22', bar: N, metal: '#7a92a3'}} /><path d="M965 880L925 966" stroke={N} strokeWidth={7} strokeLinecap="round" />
    {arr(9, (i) => { const x = 40 + i * 232, w = 5 * wave(t, 2, i * 0.13); return <g key={i}>{[-1, 0, 1].map((u) => <g key={u}><path d={`M${x + u * 16} 1090Q${x + u * 24} 1050 ${x + u * 34 + w} ${1016 + Math.abs(u) * 16}`} stroke="#8fc07a" strokeWidth={5} fill="none" /><path d="M0 -16L11 0L0 10L-11 0Z" fill={['#fff4e2', '#f58f6c', G2][(i + u + 3) % 3]} transform={`translate(${x + u * 34 + w} ${1012 + Math.abs(u) * 16})`} /></g>)}</g>; })}
    <rect x={14} y={14} width={1892} height={1052} fill="none" stroke="#fff4e2" strokeWidth={28} /><rect x={40} y={40} width={1840} height={1000} fill="none" stroke={N} strokeWidth={5} />
  </S>;
};
