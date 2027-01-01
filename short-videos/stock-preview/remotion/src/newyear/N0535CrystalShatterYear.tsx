import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {cl, ez, fr, LG, lerp, mix, pg, RG, row, Svg} from './N0401Kit';

/** Gugusan kristal: 90 serpih faset memancar jejari (letupan) kemudian tersedut kembali; 2028 kristal dipahat di tengah. */
const r = mulberry32(23), SH = Array.from({length: 96}, (_, i) => ({a: (i * TAU) / 96 + (r() - 0.5) * 0.12, L: 90 + r() * 250, w: 15 + r() * 24, d: r(), h: r(), g: i % 3}));
const C = ['#5a2ad0', '#8a4af0', '#2a9ae0', '#b06aff', '#3ad0e8'];
export const N0535CrystalShatterYear: React.FC = () => {
  const t = fr(useT() + 0.35), out = ez(t, 0.02, 0.2) * (1 - ez(t, 0.72, 0.96)), CX = 960, CY = 530;
  const shard = (q: typeof SH[0], i: number) => { const k = out * (0.75 + 0.25 * q.d), sq = [300, 360, 420][q.g], R0 = lerp(70, sq * 1.15 + 60 * q.h, k) + 7 * wave(t, 1, q.d), L = q.L * lerp(0.7, 1, k), a = q.a + 0.05 * wave(t, 1, q.h), ex = 1.28, P = (d: number, n: number) => [CX + ex * (R0 + d * L) * Math.cos(a) - n * q.w * Math.sin(a), CY + (R0 + d * L) * 0.86 * Math.sin(a) + n * q.w * Math.cos(a)], lg = 0.5 + 0.5 * Math.cos(a * 2 - TAU * 2 * t + q.d * 3), c = C[i % 5], tip = P(1, 0), b = P(0, 0), m = P(0.68, 0.06), l1 = P(0.6, -1), l2 = P(0.6, 1), z1 = P(0.1, -0.55), z2 = P(0.1, 0.55); return <g key={i} opacity={0.55 + 0.45 * k}><polygon points={pg([tip, l1, m])} fill={mix(c, '#ffffff', 0.35 + 0.5 * lg)} /><polygon points={pg([tip, m, l2])} fill={mix(c, '#0c0828', 0.15 + 0.3 * (1 - lg))} /><polygon points={pg([l1, z1, b, m])} fill={mix(c, '#ffffff', 0.12 + 0.35 * lg)} /><polygon points={pg([m, b, z2, l2])} fill={mix(c, '#0c0828', 0.45)} /></g>; };
  const order = [...SH.keys()].sort((a, b) => SH[b].g - SH[a].g);
  return (
    <Svg bg="#0a0722">
      <defs><RG i="b" s={['#3a1f8a', '#160e44@0.55', '#070518']} c={[0.5, 0.49, 0.62]} /><RG i="g" s={['#8ae8ff/0.75', '#9a6aff/0.3@0.5', '#9a6aff/0']} /><LG i="f" s={['#ffffff', '#a8e4ff@0.35', '#8a6af0@0.62', '#d8f6ff']} v={[0, 0, 0.35, 1]} /></defs><rect width={1920} height={1080} fill="url(#b)" />
      {Array.from({length: 18}, (_, i) => { const a = (i * TAU) / 18 + 0.06 * wave(t, 1, i * 0.1); return <polygon key={i} points={pg([[CX, CY], [CX + 1300 * Math.cos(a), CY + 1300 * Math.sin(a)], [CX + 1300 * Math.cos(a + 0.13), CY + 1300 * Math.sin(a + 0.13)]])} fill="#8a6aff" opacity={0.05 + 0.06 * out} />; })}
      <circle cx={CX} cy={CY} r={560} fill="url(#g)" opacity={0.5 + 0.35 * Math.sin(Math.PI * cl((t - 0.02) / 0.2))} />{order.map((i) => shard(SH[i], i))}
      <polygon points={pg(Array.from({length: 12}, (_, i) => [CX + 500 * (i % 2 ? 0.94 : 1) * Math.cos((i * TAU) / 12), CY + 205 * (i % 2 ? 0.9 : 1) * Math.sin((i * TAU) / 12)]))} fill="#120a3a" opacity={0.86} stroke="#8a6af0" strokeWidth={4} />
      {row('O', '2028', CX, CY - 110, 150, 220, 64).map((g) => <g key={g.i} fill="none" strokeLinejoin="miter"><path d={g.d} stroke="#5adcff" strokeWidth={70} opacity={0.18 + 0.08 * wave(t, 2, g.i * 0.2)} />{[10, 6, 2].map((k) => <path key={k} d={g.d} stroke="#3a1f9a" strokeWidth={50} transform={`translate(${k} ${k})`} />)}<path d={g.d} stroke="url(#f)" strokeWidth={50} /><path d={g.d} stroke="#5a3ad0" strokeWidth={24} opacity={0.55} transform="translate(5 6)" /><path d={g.d} stroke="#fff" strokeWidth={20} opacity={0.85} transform="translate(-4 -5)" strokeDasharray="42 30 74 22" /><path d={g.d} stroke="#fff" strokeWidth={46} strokeDasharray="40 1400" strokeDashoffset={-1440 * fr(t + g.i * 0.1)} opacity={0.75} /></g>)}
      {Array.from({length: 44}, (_, i) => { const a = i * 2.4, R = 380 + ((i * 73) % 520), k = Math.max(0, wave(t, 2 + (i % 3), i * 0.17)) ** 4; return k > 0.02 && <path key={i} d="M0 -26L3 -3L26 0L3 3L0 26L-3 3L-26 0L-3 -3Z" fill="#fff" transform={`translate(${CX + 1.2 * R * Math.cos(a)} ${CY + 0.62 * R * Math.sin(a)}) scale(${k * (0.6 + (i % 4) * 0.25)})`} />; })}
    </Svg>
  );
};
