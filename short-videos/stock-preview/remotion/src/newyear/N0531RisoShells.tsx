import React from 'react';
import {TAU, useT, wave} from '../lib';
import {fr, row, Svg} from './N0401Kit';

/** Risograf dua dakwat: biru + oren (tindih = biru tua, lut sinar), halftone; letupan geometri berputar; 2028 tersasar daftar. */
const BL = '#1f6fd6', OR = '#ff6a2a', DK = '#3b2a6a';
const burst = (n: number, r0: number, r1: number, w: number) => Array.from({length: n}, (_, i) => { const a = (i * TAU) / n, b = w / r1; return `M${(r0 * Math.cos(a)).toFixed(1)} ${(r0 * Math.sin(a)).toFixed(1)}L${(r1 * Math.cos(a - b)).toFixed(1)} ${(r1 * Math.sin(a - b)).toFixed(1)}A${w} ${w} 0 0 1 ${(r1 * Math.cos(a + b)).toFixed(1)} ${(r1 * Math.sin(a + b)).toFixed(1)}Z`; }).join('');
const E: [number, number, number, number, number, number][] = [[330, 330, 300, 20, 26, 1], [1730, 250, 250, 16, 28, -1], [960, 120, 210, 24, 16, 1], [150, 900, 230, 14, 30, -1], [1780, 880, 260, 22, 20, 1]];
export const N0531RisoShells: React.FC = () => {
  const t = fr(useT());
  const G = row('R', '2028', 960, 440, 230, 360, 120);
  const bursts = (c: string, o: number) => E.map(([x, y, R, n, w, d], i) => { const p = 0.86 + 0.14 * wave(t, 2, i * 0.21 + o), on = (i + (o ? 1 : 0)) % 2; return <g key={`${c}${i}`} transform={`translate(${x + (o ? 14 : 0)} ${y + (o ? 10 : 0)}) rotate(${d * 14 * wave(t, 1, i * 0.17) + (o ? 180 / n : 0)}) scale(${p})`}><path d={burst(n, R * (on ? 0.3 : 0.14), R * (on ? 1 : 0.68), w * (on ? 1 : 0.7))} fill={on ? c : `url(#h${o})`} /></g>; });
  return (
    <Svg bg="#f4eee0">
      <defs><pattern id="h0" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={7} cy={7} r={4.6} fill={BL} /></pattern><pattern id="h1" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(65)"><circle cx={7} cy={7} r={4.6} fill={OR} /></pattern><pattern id="gr" width={130} height={130} patternUnits="userSpaceOnUse">{Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * i * 31 + i * 47) % 130} cy={(i * i * 17 + i * 83) % 130} r={0.8 + (i % 3) * 0.5} fill="#f4eee0" />)}</pattern></defs>
      <rect width={1920} height={1080} fill="#f4eee0" /><circle cx={960} cy={620} r={470 + 10 * wave(t, 1)} fill="url(#h1)" opacity={0.42} /><g opacity={0.88}>{bursts(OR, 1)}</g><g opacity={0.8}>{bursts(BL, 0)}</g>
      {G.map((g) => <g key={g.i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={g.d} stroke="#f4eee0" strokeWidth={112} /><path d={g.d} stroke={OR} strokeWidth={78} transform={`translate(${13 + 4 * wave(t, 1, g.i * 0.2)} ${12 + 3 * wave(t, 1, 0.25 + g.i * 0.2)})`} /><path d={g.d} stroke={BL} strokeWidth={78} opacity={0.94} /><path d={g.d} stroke={DK} strokeWidth={56} transform="translate(8 8)" opacity={0.9} /></g>)}
      <rect width={1920} height={1080} fill="url(#gr)" opacity={0.75} />{[[60, 60], [1860, 60], [60, 1020], [1860, 1020]].map(([x, y], i) => <g key={i} stroke={i % 2 ? OR : BL} strokeWidth={3} fill="none"><circle cx={x} cy={y} r={14} /><path d={`M${x - 24} ${y}H${x + 24}M${x} ${y - 24}V${y + 24}`} /></g>)}
    </Svg>
  );
};
