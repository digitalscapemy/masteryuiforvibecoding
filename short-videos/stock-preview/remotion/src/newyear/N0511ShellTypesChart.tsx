import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, ez, fr, lerp, Svg} from './N0401Kit';

/** Carta cetakan enam jenis letupan: peony, willow, palm, crossette, gelang, ekor berpusar; setiap petak mekar bergilir, kekal sebagai cetakan halus. */
const NV = '#1b2a4e', RD = '#c8402f', C: [number, number, string][] = [[420, 320, '#c8402f'], [960, 320, '#c98a1e'], [1500, 320, '#2f7a6a'], [420, 770, '#2f5f9e'], [960, 770, '#8a3a7a'], [1500, 770, '#d0662a']];
type P = [number, number];
const ray = (k: number, i: number, u: number): {p: P[]; w: number} => {
  const S = (n: number, f: (v: number) => P) => Array.from({length: n + 1}, (_, j) => f((u * j) / n));
  if (k === 0) { const a = (i * TAU) / 36, R = [165, 115, 66][i % 3]; return {p: [[R * (0.3 + 0.45 * u) * Math.cos(a) * u, R * (0.3 + 0.45 * u) * Math.sin(a) * u], [R * u * Math.cos(a), R * u * Math.sin(a)]], w: 4}; }
  if (k === 1) { const a = -Math.PI + (i + 0.5) * (Math.PI / 20), v = 130 * (0.6 + 0.4 * ((i * 7) % 5) / 4); return {p: S(12, (q) => [v * Math.cos(a) * (1 - (1 - q) ** 2), v * 0.8 * Math.sin(a) * (1 - (1 - q) ** 2) + 185 * q * q * q]), w: 3}; }
  if (k === 2) { const a = -Math.PI * 0.5 + (i - 4) * 0.68; return {p: S(10, (q) => [160 * q * Math.cos(a), 150 * q * Math.sin(a) + 70 * q * q]), w: 15}; }
  if (k === 3) { const a = (Math.floor(i / 5) * TAU) / 6 + 0.26, s = i % 5, b = a + ((s - 1) * Math.PI) / 2 + Math.PI / 4, m = cl(u / 0.55), n = cl((u - 0.55) / 0.45), c: P = [105 * Math.cos(a) * m, 105 * Math.sin(a) * m]; return s === 0 ? {p: [[0.25 * c[0], 0.25 * c[1]], c], w: 5} : {p: [[105 * Math.cos(a) + 10 * n * Math.cos(b), 105 * Math.sin(a) + 10 * n * Math.sin(b)], [105 * Math.cos(a) + 54 * n * Math.cos(b), 105 * Math.sin(a) + 54 * n * Math.sin(b)]], w: n > 0 ? 5 : 0}; }
  if (k === 4) { const o = i < 24, a = (i * TAU) / (o ? 24 : 12); return o ? {p: [[150 * u * Math.cos(a), 150 * u * Math.sin(a)], [165 * u * Math.cos(a), 165 * u * Math.sin(a)]], w: 11} : {p: [[10 * u * Math.cos(a), 10 * u * Math.sin(a)], [66 * u * Math.cos(a), 66 * u * Math.sin(a)]], w: 5}; }
  const a = (i * TAU) / 14; return {p: S(22, (q) => { const r = 155 * q; return [r * Math.cos(a) - 15 * Math.sin(a) * Math.sin(q * 15), r * Math.sin(a) + 15 * Math.cos(a) * Math.sin(q * 15)]; }), w: 4};
};
const N = [36, 20, 9, 30, 36, 14];
export const N0511ShellTypesChart: React.FC = () => {
  const t = fr(useT() + 0.06);
  return (
    <Svg bg="#efe3c8">
      <defs><pattern id="d" width={16} height={16} patternUnits="userSpaceOnUse"><circle cx={4} cy={4} r={1.3} fill="#b9a578" opacity={0.5} /></pattern><clipPath id="cc"><circle r={183} /></clipPath></defs><rect width={1920} height={1080} fill="url(#d)" /><rect x={40} y={40} width={1840} height={1000} fill="none" stroke={NV} strokeWidth={9} /><rect x={60} y={60} width={1800} height={960} fill="none" stroke={NV} strokeWidth={2.5} />
      {C.map(([x, y, c], k) => { const u = fr(t - k / 6), e = u < 0.34 ? 1 - (1 - u / 0.34) ** 3 : 1, f = 1 - ez(u, 0.86, 0.97), ps = Array.from({length: N[k]}, (_, i) => ray(k, i, e)), D = (q: {p: P[]}) => q.p.map((a, j) => `${j ? 'L' : 'M'}${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join(''); return <g key={k} transform={`translate(${x} ${y})`}>
        <rect x={-250} y={-208} width={500} height={416} rx={18} fill="#f8f0dc" stroke={NV} strokeWidth={4} /><circle r={188} fill={NV} /><circle r={188} fill="none" stroke={c} strokeWidth={10} /><circle r={200} fill="none" stroke={NV} strokeWidth={2} strokeDasharray="3 9" transform={`rotate(${360 * t / 10 * 0 + 20 * wave(t, 1, k * 0.17)})`} /><path d={`M0 -188V188M-188 0H188`} stroke="#ffffff" strokeOpacity={0.1} strokeWidth={2} />
        <g opacity={f} fill="none" strokeLinecap="round" clipPath="url(#cc)">{ps.map((q, i) => q.w > 0 && <path key={i} d={D(q)} stroke={k === 2 ? (i % 2 ? '#f6c65a' : '#7fc4a8') : i % 2 ? '#fff0c8' : ['#ff8a72', '#ffc65a', '#9ae0c4', '#8ac4ff', '#e6a0dc', '#ffae6a'][k]} strokeWidth={q.w * (1 - 0.15 * u)} />)}{ps.map((q, i) => { const a = q.p[q.p.length - 1]; return q.w > 0 && k !== 4 && <circle key={`c${i}`} cx={a[0]} cy={a[1]} r={4.6 + 1.6 * Math.sin(TAU * (6 * t + i * 0.37))} fill="#fff" stroke="none" />; })}<circle r={lerp(40, 8, e)} fill="#fff" opacity={lerp(1, 0.9, e)} stroke="none" /></g>
        {/* kunci kecil */}{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-226} cy={-176 + i * 20} r={6} fill={i <= k ? c : 'none'} stroke={NV} strokeWidth={2.5} />)}<g transform="translate(222 172)"><path d="M0 18V-8M-8 18H8" stroke={NV} strokeWidth={4} /><path d="M-7 -6V-22L0 -32L7 -22V-6Z" fill={RD} stroke={NV} strokeWidth={2.5} /></g></g>; })}
    </Svg>
  );
};
