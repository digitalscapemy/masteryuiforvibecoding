import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, rnd, S} from './kit1720';

/** Dua basikal trek imbang pegun saling menunggu, cahaya tepi magenta dan sian. */
export const P0820TrackStandoff: React.FC = () => {
  const t = useT(), lights = (f: string, d: number, fl: boolean, x: number, ph: number) => { const e = 26 * wave(t, 1, ph) + 12 * wave(t, 3, ph), a = (e / 130) * 57.3, r = 1.5 * wave(t, 2, ph), mk = (c: string, dx: number, dy: number, o = 1, rim = c) => <g opacity={o}><Bike x={x + e + dx} y={846 + dy} s={1.3} kind="track" flip={fl} rot={r} a={a * (fl ? -1 : 1)} k={a * 0.4 + 8} n={18} deep={d} c={{f: c, f2: c, tire: c, rim, sp: c, seat: c, bar: c, metal: c}} /></g>; return <g>{mk(f, fl ? -5 : 5, -5)}{mk('#ffffff', fl ? -2 : 2, -3, 0.5)}{mk('#07060d', 0, 0, 1, '#07060d')}</g>; };
  const beam = (x: number, c: string, ph: number) => { const s = 190 * wave(t, 1, ph); return <path d={`M${x - 24} -20H${x + 24}L${x + 330 + s} 860H${x - 330 + s}Z`} fill={`url(#${c})`} />; };
  return <S bg="#07060d">
    <defs><G id="bg" r s={[[0, '#2a1846'], [0.55, '#120c24'], [1, '#07060d']]} v={[0.5, 0.55, 0.7]} /><G id="m" s={[[0, '#ff3fa4', 0.75], [1, '#ff3fa4', 0]]} /><G id="c" s={[[0, '#2fe6ff', 0.75], [1, '#2fe6ff', 0]]} /><G id="w" s={[[0, '#ffffff', 0.5], [1, '#ffffff', 0]]} /><G id="f" s={[[0, '#241a3c'], [1, '#07060d']]} /><G id="pm" r s={[[0, '#ff3fa4', 0.5], [1, '#ff3fa4', 0]]} /><G id="pc" r s={[[0, '#2fe6ff', 0.5], [1, '#2fe6ff', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#bg)" />
    {arr(7, (r) => arr(44, (i) => <rect key={r + '-' + i} x={i * 46 - 30 + (r % 2) * 22} y={330 + r * 46} width={34} height={26} rx={9} fill={['#1b1430', '#21183a'][(i + r) % 2]} opacity={0.5 + 0.5 * Math.max(0, wave(t, 1, i / 44 + r * 0.06))} />))}
    {beam(460, 'm', 0)}{beam(1460, 'c', 0.5)}{beam(960, 'w', 0.25)}
    <path d="M-20 700C500 740 1420 740 1940 700V1100H-20Z" fill="url(#f)" />{arr(9, (i) => <path key={i} d={`M-20 ${730 + i * i * 4.4}C500 ${766 + i * i * 4.6} 1420 ${766 + i * i * 4.6} 1940 ${730 + i * i * 4.4}`} stroke="#4d3a75" strokeWidth={2} fill="none" opacity={0.35} />)}
    <path d="M-20 880C500 912 1420 912 1940 880" stroke="#ff3fa4" strokeWidth={7} fill="none" opacity={0.75} /><path d="M-20 936C500 972 1420 972 1940 936" stroke="#2fe6ff" strokeWidth={7} fill="none" opacity={0.75} />
    <path d="M940 736H980L1000 1090H920Z" fill="#fff" opacity={0.14} />
    <ellipse cx={500} cy={856} rx={420} ry={54} fill="url(#pm)" /><ellipse cx={1420} cy={856} rx={420} ry={54} fill="url(#pc)" />
    <g transform="translate(0 1694) scale(1 -1)" opacity={0.14}>{lights('#ff3fa4', 8, false, 500, 0)}{lights('#2fe6ff', 8, true, 1420, 0.45)}</g>
    {lights('#ff3fa4', 8, false, 500, 0)}{lights('#2fe6ff', 8, true, 1420, 0.45)}
    {rnd(7, 46, (r, i) => <circle key={i} cx={r() * 1920 + 40 * wave(t, 1, r())} cy={r() * 860 + 30 * wave(t, 1, r())} r={1.5 + r() * 3.5} fill={i % 2 ? '#ff9ccf' : '#a5f4ff'} opacity={0.25 + 0.25 * wave(t, 2, r())} />)}
  </S>;
};
