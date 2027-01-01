import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, ez, fr, hold, row, Svg} from './N0401Kit';

/** Minimal: lengkung jejak halus naik dari satu titik, kepala titik mekar jadi kipas garis; lengkung tengah menulis 2028 nipis; banyak ruang kosong. */
const INK = '#22252e', AC = '#d9583a', A = Array.from({length: 11}, (_, i) => { const k = i - 5, x = 960 + k * 152 + (k ? Math.sign(k) * 30 : 0), y = 250 + Math.abs(k) ** 1.5 * 24; return {x, y, k, s: 0.03 * ((i * 4) % 11)}; }), G = row('R', '2028', 960, 690, 92, 168, 62);
export const N0546TrailArcs: React.FC = () => {
  const t = fr(useT() + 0.5), y2 = hold(t, 0.3, 0.46, 0.82, 0.94);
  return (
    <Svg bg="#fbfaf5">
      <path d="M240 980H1680" stroke={INK} strokeWidth={3} strokeLinecap="round" /><path d="M700 980H1220" stroke={AC} strokeWidth={6} strokeLinecap="round" strokeDasharray="520 900" strokeDashoffset={0} opacity={0.9} />
      {A.map(({x, y, k, s}, i) => { if (k === 0) return null; const u = fr(t - s), up = ez(u, 0, 0.17), tl = ez(u, 0.1, 0.42), b = ez(u, 0.16, 0.3), f = 1 - ez(u, 0.62, 0.86), P = `M960 980C${960 + k * 30} ${720 - Math.abs(k) * 12} ${x - k * 26} ${y + 190} ${x} ${y}`, n = 14, R = 74 + (i % 3) * 20; return <g key={i}><path d={P} stroke={INK} strokeWidth={2.6} fill="none" pathLength={1} strokeDasharray={`0 ${tl} ${Math.max(0.00001, up - tl)} 3`} strokeLinecap="round" />{up > 0.001 && u < 0.2 && <circle cx={x} cy={y} r={up > 0.98 ? 6 : 0} fill={AC} />}<g opacity={f}>{Array.from({length: n}, (_, j) => { const a = (j * TAU) / n + k, r1 = R * b * (j % 2 ? 1 : 0.68), r0 = R * 0.16 * b + r1 * 0.5 * ez(u, 0.3, 0.7), d = 20 * ez(u, 0.3, 0.86); return b > 0.01 && <g key={j}><path d={`M${x + r0 * Math.cos(a)} ${y + r0 * Math.sin(a) + d * 0.6}L${x + r1 * Math.cos(a)} ${y + r1 * Math.sin(a) + d}`} stroke={INK} strokeWidth={2.6} strokeLinecap="round" /><circle cx={x + (r1 + 11) * Math.cos(a)} cy={y + (r1 + 11) * Math.sin(a) + d} r={j % 2 ? 4.6 : 3.2} fill={(i + j) % 4 ? INK : AC} /></g>; })}</g></g>; })}
      {G.map((g) => <path key={g.i} d={g.d} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${cl(y2 * 1.3 - g.i * 0.1)} 2`} opacity={y2 > 0.01 ? 1 : 0} />)}{y2 > 0.9 && <circle cx={960 + 300 * wave(t, 2)} cy={912} r={6} fill={AC} opacity={cl((y2 - 0.9) * 10)} />}<circle cx={960} cy={980} r={11} fill={AC} /><circle cx={960} cy={980} r={11 + 32 * fr(t * 4)} fill="none" stroke={AC} strokeWidth={2.5} opacity={1 - fr(t * 4)} />
    </Svg>
  );
};
