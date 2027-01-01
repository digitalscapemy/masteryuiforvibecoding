import React from 'react';
import {TAU, useT, wave} from '../lib';
import {ez, fr, Svg} from './N0401Kit';

/** Kolaj botani kertas: pelepah paku, daun palma kipas dan kelopak dibuka jejari seperti letupan; tiga jambak bergilir; bayang kertas. */
const C = { em: '#0f5a46', lf: '#2f8a62', mi: '#8fc7a0', co: '#ff6f5c', pk: '#ffb3a0', cr: '#fbf3e2', ye: '#f4b942' };
const fern = (L: number, n: number, w: number) => { let d = ''; for (let i = 0; i < n; i++) { const v = (i + 0.6) / n, x = L * (0.14 + 0.84 * v), l = w * Math.sin(Math.PI * (0.22 + 0.78 * v)) ** 0.9 + 7; d += `M${x} 0q${l * 0.28} ${-l * 0.9} ${l * 0.66} ${-l}q${-l * 0.02} ${l * 0.66} ${-l * 0.4} ${l}ZM${x} 0q${l * 0.28} ${l * 0.9} ${l * 0.66} ${l}q${-l * 0.02} ${-l * 0.66} ${-l * 0.4} ${-l}Z`; } return d + `M0 -4L${L} -1.5V1.5L0 4Z`; };
const F1 = fern(330, 15, 52), F2 = fern(200, 11, 38), PM = 'M0 0Q120 -52 236 -30L214 -14L246 -4L214 0L246 4L214 14L236 30Q120 52 0 0Z', PE = 'M0 0Q56 -38 116 0Q56 38 0 0Z';
const B: [number, number, number, number, number][] = [[0, 1310, 520, 1.25, 0], [0.34, 560, 330, 0.72, 1], [0.66, 640, 850, 0.6, 2]];
export const N0542FernShellBurst: React.FC = () => {
  const t = fr(useT() + 0.34);
  const leaf = (d: string, a: number, s: number, c: string, k: string, sy = 1) => s > 0.01 && <g key={k}><path d={d} fill="#5a4630" opacity={0.2} transform={`translate(7 12) rotate(${a}) scale(${s} ${s * sy})`} /><path d={d} fill={c} transform={`rotate(${a}) scale(${s} ${s * sy})`} /></g>;
  return (
    <Svg bg={C.cr}>
      <defs><pattern id="pp" width={90} height={90} patternUnits="userSpaceOnUse">{Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * i * 13 + i * 37) % 90} cy={(i * i * 7 + i * 53) % 90} r={0.9 + (i % 3) * 0.4} fill="#cdbb96" opacity={0.6} />)}</pattern></defs><rect width={1920} height={1080} fill="url(#pp)" /><path d="M-20 1100V900Q260 820 420 940T760 1100ZM1940 -20V160Q1700 240 1560 120T1380 -20Z" fill="#f6dccb" />
      {B.map(([s, x, y, z, v], k) => { const u = fr(t - s), o = (a: number, b: number) => { const q = ez(u, a, b); return (q + 0.12 * Math.sin(Math.PI * q)) * (1 - ez(u, 0.78 - a * 0.5, 0.96 - a * 0.5)); }, r = 26 * ez(u, 0, 0.96); return <g key={k} transform={`translate(${x} ${y}) scale(${z}) rotate(${r})`}>
        {Array.from({length: 12}, (_, i) => leaf(PM, i * 30 + 15 + 2 * wave(t, 2, i * 0.1), 1.5 * o(0.02 + (i % 3) * 0.015, 0.22 + (i % 3) * 0.015), v === 1 ? C.pk : C.mi, `a${i}`))}{Array.from({length: 12}, (_, i) => leaf(F1, i * 30 + 2.5 * wave(t, 2, i * 0.13), o(0.05 + (i % 4) * 0.012, 0.27), v === 2 ? C.ye : i % 2 ? C.em : C.lf, `b${i}`, 0.4 + 0.6 * o(0.1, 0.34)))}{Array.from({length: 12}, (_, i) => leaf(F2, i * 30 + 15 + 2.5 * wave(t, 2, i * 0.17), o(0.09, 0.31), v ? C.lf : C.co, `c${i}`, 0.4 + 0.6 * o(0.12, 0.36)))}{Array.from({length: 10}, (_, i) => leaf(PE, i * 36, o(0.13, 0.34), i % 2 ? C.ye : v === 1 ? C.co : C.pk, `d${i}`))}{Array.from({length: 8}, (_, i) => leaf(PE, i * 45 + 20, 0.58 * o(0.16, 0.38), v ? C.em : C.cr, `e${i}`))}<circle r={25 * o(0, 0.14)} fill={C.ye} />{Array.from({length: 7}, (_, i) => <circle key={i} cx={13 * Math.cos(i * 0.9)} cy={13 * Math.sin(i * 0.9)} r={4 * o(0, 0.14)} fill={C.co} />)}
        {Array.from({length: 16}, (_, i) => { const q = o(0.16, 0.4), R = 392 + (i % 2) * 34, a = (i * TAU) / 16; return q > 0.02 && <g key={`f${i}`} transform={`translate(${R * q * Math.cos(a)} ${R * q * Math.sin(a)})`}><circle cx={4} cy={7} r={(13 - (i % 3) * 3) * q} fill="#5a4630" opacity={0.2} /><circle r={(13 - (i % 3) * 3) * q} fill={[C.co, C.ye, C.em][i % 3]} /></g>; })}</g>; })}
      {Array.from({length: 9}, (_, i) => { const u = fr(t + i * 0.111), x = 100 + ((i * 433) % 1750) + 50 * wave(t, 2, i * 0.3); return <g key={i} transform={`translate(${x} ${-60 + 1200 * u}) rotate(${360 * u * (i % 2 ? 1 : -1) + i * 40}) scale(0.42)`}><path d={PE} fill="#5a4630" opacity={0.18} transform="translate(8 14)" /><path d={PE} fill={[C.lf, C.co, C.ye][i % 3]} /></g>; })}
    </Svg>
  );
};
