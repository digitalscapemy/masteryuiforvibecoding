import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, ez, fr, mix, pg, Svg} from './N0401Kit';

/** Lima trompet gulung di kiri & kanan; lidah kertas (spiral Archimedes) membuka lurus lalu menggulung semula bergilir; kesan bunyi grafik tanpa huruf. */
const C: [string, string][] = [['#ff4f6a', '#fff3da'], ['#ffb02e', '#ff5fa2'], ['#2fc48f', '#fff3da'], ['#3a8dff', '#ffd83a'], ['#9a5cff', '#7ff0e0']], L = 760, K = '#241a3a';
const roll = (o: number) => { const len = L * (1 - o), x0 = L * o, pts: number[][] = [], g = 15, R0 = 20 + g * (len / L) * 2.9; let th = 0, s = 0; pts.push([0, 0]); for (let i = 1; i <= 24; i++) pts.push([(x0 * i) / 24, -16 * Math.sin((Math.PI * i) / 24) * 0.5]); let r = R0; for (let i = 0; i < 90 && s < len; i++) { const d = 0.28; th += d; r = Math.max(7, r - (g * d) / TAU); s += r * d; pts.push([x0 + R0 * 0 + r * Math.sin(th) + 0, -R0 + r * Math.cos(th) + 0]); } return pts; };
export const N0560PartyBlowers: React.FC = () => {
  const t = fr(useT() + 0.04);
  return (
    <Svg bg="#fff3da">
      <rect width={1920} height={1080} fill="#fff8ea" />{Array.from({length: 18}, (_, i) => <polygon key={i} points={pg([[i * 220 - 500 + 220 * t, 0], [i * 220 - 390 + 220 * t, 0], [i * 220 - 790 + 220 * t, 1080], [i * 220 - 900 + 220 * t, 1080]])} fill={['#ffe2e6', '#fff0c9', '#dff6ea', '#dfeaff', '#efe2ff'][i % 1]} opacity={0.9} />)}
      {[0, 1, 2, 3, 4].map((i) => { const u = fr(t * 2 - i * 0.2), o = ez(u, 0.04, 0.2) * (1 - ez(u, 0.42, 0.66)), fl = o > 0.6 ? 5 * Math.sin(TAU * 20 * t) * o : 0, left = i % 2 === 0, y = 150 + i * 196, p = roll(o * 0.97), [c, d] = C[i], W = 50, top = p.map(([x, z], k) => [x, z + (fl * k) / p.length]); let D = ''; top.forEach((q, k) => (D += `${k ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`)); return <g key={i} transform={`translate(${left ? 420 : 1500} ${y}) scale(${left ? 1 : -1} 1) rotate(${-3 * o + 1.5 * wave(t, 2, i * 0.2)})`}>
        <path d={D} stroke={K} strokeOpacity={0.14} strokeWidth={W + 10} fill="none" transform="translate(8 22)" strokeLinejoin="round" /><path d={D} stroke={K} strokeWidth={W + 12} fill="none" strokeLinejoin="round" /><path d={D} stroke={c} strokeWidth={W} fill="none" strokeLinejoin="round" /><path d={D} stroke={d} strokeWidth={W} fill="none" strokeDasharray="26 38" strokeLinejoin="round" /><path d={D} stroke="#fff" strokeWidth={6} fill="none" opacity={0.45} transform="translate(0 -14)" />
        <polygon points={pg([[14, -36], [14, 36], [-230, 18], [-230, -18]])} fill={c} stroke={K} strokeWidth={9} strokeLinejoin="round" />{[0, 1, 2, 3].map((k) => <polygon key={k} points={pg([[-20 - k * 54, -33 + k * 4], [-44 - k * 54, -31 + k * 4], [-60 - k * 54, 30 - k * 4], [-36 - k * 54, 32 - k * 4]])} fill={d} />)}<rect x={-312} y={-15} width={86} height={30} rx={9} fill="#fff" stroke={K} strokeWidth={8} /><rect x={-6} y={-42} width={24} height={84} rx={9} fill={d} stroke={K} strokeWidth={8} />
        {o > 0.5 && [-1, 0, 1].map((k) => { const e = cl((o - 0.5) * 2); return <path key={k} d={`M${L + 46} ${k * 42}l${46 * e} ${k * 24}`} stroke={K} strokeWidth={11} strokeLinecap="round" />; })}{o > 0.5 && [0, 1].map((k) => <g key={k} transform={`translate(${L + 110 + k * 54} ${-70 + k * 130}) scale(${cl((o - 0.5) * 2) * (k ? 0.8 : 1)}) rotate(${30 * k + 20 * wave(t, 6)})`}><path d="M0 -34L9 -10L34 -8L15 8L21 33L0 19L-21 33L-15 8L-34 -8L-9 -10Z" fill={k ? d : c} stroke={K} strokeWidth={7} strokeLinejoin="round" /></g>)}</g>; })}
      {Array.from({length: 46}, (_, i) => { const u = fr(t * (1 + (i % 2)) + i * 0.1371), x = (i * i * 43 + i * 157) % 1920, q = C[i % 5][0]; return <g key={i} transform={`translate(${x + 24 * wave(t, 2, i * 0.2)} ${-30 + 1140 * u}) rotate(${i * 50 + 360 * u})`}>{i % 3 ? <rect x={-11} y={-6} width={22} height={12} fill={q} stroke={K} strokeWidth={3.5} /> : <circle r={8} fill={mix(q, '#ffffff', 0.2)} stroke={K} strokeWidth={3.5} />}</g>; })}
    </Svg>
  );
};
