import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, hold, arr, Shuttle, Svg, RG} from './bm';

const WALL = ['M420 180H1500V900H420Z', 'M420 180H1500V380H420ZM700 180V380M980 180V380M1240 180V380', 'M420 820H820M1000 820H1500M820 820V900M1000 820V900'];
export const P0431VenueFloorplan: React.FC = () => {
  const t = useT(), d = (a: number) => hold(mod(t + 0.55), a, a + 0.22, 0.8, 0.97), B = '#cfe8ff', len = 5000;
  const crt = (x: number, y: number, k: number) => <g key={k} transform={`translate(${x} ${y})`}><rect x={-62} y={-136} width={124} height={272} fill="#1f62b0" opacity={0.75 * d(0.2 + k * 0.04)} /><path d="M-61 -134H61V134H-61ZM-52 -134V134M52 -134V134M-61 -119H61M-61 119H61M-61 -40H61M-61 40H61M0 -134V-40M0 40V134" fill="none" stroke={B} strokeWidth={2.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - d(0.14 + k * 0.05)} /><path d="M-70 0H70" stroke="#ffd86b" strokeWidth={4} opacity={d(0.26 + k * 0.04)} /></g>;
  const route = 'M910 1040V850H560M910 850V640M910 850H1400V420', door = (x: number, y: number, r: number) => <path d={`M0 0V-58A58 58 0 0 1 58 0`} transform={`translate(${x} ${y}) rotate(${r})`} stroke={B} strokeWidth={3} fill="none" opacity={d(0.3)} />;
  return (
    <AbsoluteFill><Svg bg="#0d3f86">
      <defs><RG id="g" r={0.8} s={[[0, '#1a5cb0'], [1, '#082c63']]} /></defs><rect width={W} height={H} fill="url(#g)" />
      <path d={arr(65, (i) => `M${i * 30} 0V${H}`).join('') + arr(37, (i) => `M0 ${i * 30}H${W}`).join('')} stroke="#fff" strokeWidth={1} opacity={0.07} /><path d={arr(13, (i) => `M${i * 150} 0V${H}`).join('') + arr(8, (i) => `M0 ${i * 150}H${W}`).join('')} stroke="#fff" strokeWidth={1.6} opacity={0.12} />
      <g fill="none" stroke={B} strokeLinejoin="round">{WALL.map((w, i) => <path key={i} d={w} strokeWidth={i ? 6 : 12} strokeDasharray={len} strokeDashoffset={len * (1 - d(0.02 + i * 0.06))} />)}
        <path d="M420 120H1500M420 106V134M1500 106V134M360 180V900M346 180H374M346 900H374" strokeWidth={2.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - d(0.3)} /></g>
      <g opacity={d(0.3)} fill="none" stroke={B} strokeWidth={3}>{arr(5, (i) => <path key={i} d={`M${440 + i * 48} 205h36v46h-36Z`} />)}{arr(3, (i) => <g key={i}><circle cx={760 + i * 78} cy={280} r={24} />{arr(4, (k) => <circle key={k} cx={760 + i * 78 + 36 * Math.cos((k * TAU) / 4)} cy={280 + 36 * Math.sin((k * TAU) / 4)} r={8} />)}</g>)}{arr(6, (i) => <path key={i} d={`M${1005 + i * 36} 200v60h24v-60Z`} />)}<path d="M1270 210h90v60h-90ZM1390 210h80v60h-80ZM1270 300h200v40h-200Z" /></g>
      {[500, 690, 880, 1070, 1260, 1420].map((x, k) => crt(x, 595, k))}
      {door(560, 380, 180)}{door(840, 380, 180)}{door(1110, 380, 180)}{door(1370, 380, 180)}{door(850, 820, 0)}
      <path d={route} fill="none" stroke="#ffd86b" strokeWidth={7} strokeDasharray="4 22" strokeLinecap="round" strokeDashoffset={-t * 26 * 20} opacity={d(0.36)} />
      <g opacity={d(0.36)}><circle cx={910} cy={1040} r={22 + 6 * wave(t, 4)} fill="none" stroke="#ffd86b" strokeWidth={5} /><circle cx={910} cy={1040} r={10} fill="#ffd86b" /></g>
      <g transform="translate(1690 300)" opacity={0.9}><circle r={70} fill="none" stroke={B} strokeWidth={3} /><path d="M0 -96L18 0L0 96L-18 0Z" fill="none" stroke={B} strokeWidth={3} transform={`rotate(${6 * wave(t, 1)})`} /><path d="M0 -96L18 0H-18Z" fill={B} transform={`rotate(${6 * wave(t, 1)})`} /></g>
      <path d="M1590 950h240M1590 936v28M1650 942v16M1710 936v28M1770 942v16M1830 936v28" stroke={B} strokeWidth={4} />
      <g transform="translate(210 560)"><Shuttle x={0} y={-40} s={3} rot={90} tilt={0.3} spin={TAU * t / 4} line={1} pal={{v: '#124b98', v2: '#0f3f82', ln: B, th: B, cork: '#1a5cb0', cork2: '#124b98', band: B}} /><path d="M-130 90H130M-130 78V102M130 78V102M-150 -235V50M-162 -235h24M-162 50h24" stroke={B} strokeWidth={2.5} /></g>
    </Svg></AbsoluteFill>
  );
};
