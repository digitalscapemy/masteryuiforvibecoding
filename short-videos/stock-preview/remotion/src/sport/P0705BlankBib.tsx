import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, G, mix, pl, seq, Sv} from './P0601StartCorral';

const NX = 66, NY = 24, BX = 420, BY = 230, BW = 1080, BH = 620;
/** Bib kertas kosong disemat empat pin, beralun di atas kain jersi. */
export const P0705BlankBib: React.FC = () => {
  const t = useT();
  const D = (u: number, v: number) => { const pin = [[0.045, 0.07], [0.955, 0.07], [0.045, 0.93], [0.955, 0.93]].reduce((m, [a, b]) => Math.min(m, Math.hypot((u - a) * 1.7, v - b)), 9), k = clamp(pin * 1.9); return k * (Math.sin(TAU * (u * 1.5 + v * 0.35 - 2 * t)) * 0.6 + Math.sin(TAU * (u * 0.8 - v * 0.9 - 3 * t + 0.2)) * 0.4); };
  const P = (u: number, v: number) => { const d = D(u, v); return [BX + u * BW + 7 * d, BY + v * BH - 13 * d]; };
  const edge = [...seq(NX + 1, (i) => P(i / NX, 0)), ...seq(NY + 1, (j) => P(1, j / NY)), ...seq(NX + 1, (i) => P(1 - i / NX, 1)), ...seq(NY + 1, (j) => P(0, 1 - j / NY))];
  const kn = (y: number) => `M-20 ${y}${seq(50, () => 'q10 -7 20 0t20 0').join('')}`;
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#3f8be0'], [0.5, '#2468bd'], [1, '#153f80']]} /><G id="v" r a={[0.45, 0.4, 0.8]} s={[[0.3, '#0a1f44', 0], [1, '#0a1f44', 0.55]]} /><G id="mt" a={[0, 0, 1, 1]} s={[[0, '#ffffff'], [0.5, '#aab6c4'], [1, '#5f6c7b']]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(7, (i) => <path key={i} d={`M${i * 330 - 120} -20C${i * 330 + 60 + 24 * wave(t, 1, i * 0.15)} 340 ${i * 330 - 160} 700 ${i * 330 + 40 + 24 * wave(t, 1, i * 0.2)} 1100`} stroke={i % 2 ? '#0e3268' : '#7db4f2'} strokeWidth={110} fill="none" opacity={0.15} />)}
      {seq(68, (i) => <path key={i} d={kn(i * 16 + 8)} stroke={i % 2 ? '#0f366f' : '#6fa9ec'} strokeWidth={3} fill="none" opacity={0.3} />)}
      <path d="M-20 90H1940M-20 1000H1940" stroke="#fff" strokeWidth={34} opacity={0.85} /><path d="M-20 130H1940M-20 960H1940" stroke="#ffb52e" strokeWidth={13} />
      <path d={pl(edge.map(([x, y]) => [x + 22, y + 34]))} fill="#071a3a" opacity={0.3} /><path d={pl(edge.map(([x, y]) => [x + 9, y + 14]))} fill="#071a3a" opacity={0.3} />
      {seq(NY, (j) => seq(NX, (i) => { const u = i / NX, v = j / NY, a = P(u, v), b = P(u + 1.04 / NX, v), c = P(u + 1.04 / NX, v + 1.06 / NY), d = P(u, v + 1.06 / NY), sl = (D(u + 0.03, v) - D(u - 0.03, v)) * 2.2 + (D(u, v + 0.05) - D(u, v - 0.05)) * 1.2, band = v < 0.16 || v > 0.9 ? (v < 0.16 ? '#ff6a3c' : '#ffb52e') : '#fbfcfe'; return <path key={`${i}${j}`} d={pl([a, b, c, d])} fill={sl > 0 ? mix(band, '#2c4f86', clamp(sl * 0.42, 0, 0.55)) : mix(band, '#ffffff', clamp(-sl * 0.9))} />; }))}
      {/* corak jalur lembut + cip petak */}
      <path d={pl(seq(31, (i) => P(i / 30, 0.19)), false)} stroke="#d5deea" strokeWidth={5} fill="none" strokeDasharray="16 10" /><path d={pl(seq(31, (i) => P(i / 30, 0.87)), false)} stroke="#d5deea" strokeWidth={5} fill="none" strokeDasharray="16 10" />
      {seq(7, (i) => { const c = P(0.14 + i * 0.12, 0.08); return <circle key={i} cx={c[0]} cy={c[1]} r={13} fill="#fff" opacity={0.9} />; })}
      {/* pin keselamatan */}
      {[[0.045, 0.07, 1], [0.955, 0.07, -1], [0.045, 0.93, 1], [0.955, 0.93, -1]].map(([u, v, d], i) => { const c = P(u, v), g = Math.max(0, wave(t, 2, i * 0.25)) ** 8; return <g key={i} transform={`translate(${c[0]} ${c[1]}) rotate(${d * (v < 0.5 ? 38 : -38)}) scale(1.25)`}><ellipse cx={4} cy={8} rx={66} ry={15} fill="#071a3a" opacity={0.25} /><circle cx={-22} r={8} fill="#8a97a8" /><circle cx={28} r={8} fill="#8a97a8" /><path d="M-62 -11A13 13 0 1 0 -62 11L52 9" stroke="url(#mt)" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-62 -11H-26M30 -11H52" stroke="url(#mt)" strokeWidth={6} strokeLinecap="round" /><circle cx={-64} r={9} fill="none" stroke="#dfe6ee" strokeWidth={4} /><path d="M44 -17H62Q76 -17 76 0T62 17H44Z" fill="url(#mt)" stroke="#5f6c7b" strokeWidth={2} /><path d={`M58 ${-34 * g}L${58 + 5 * g} ${-5 * g}L${58 + 34 * g} 0L${58 + 5 * g} ${5 * g}L58 ${34 * g}L${58 - 5 * g} ${5 * g}L${58 - 34 * g} 0L${58 - 5 * g} ${-5 * g}Z`} fill="#fff" /></g>; })}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
