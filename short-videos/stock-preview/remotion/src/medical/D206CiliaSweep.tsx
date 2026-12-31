import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Silia salur udara mendayung serentak (gelombang metakronal) dan menolak lapisan mukus bersama debu ke kanan. */
const r = mulberry32(21);
const DUST = Array.from({length: 26}, () => ({x: r(), y: r(), s: 14 + r() * 24, a: r() * 360, c: ['#6b5a86', '#a5824f', '#4f7d6d', '#b0596c'][Math.floor(r() * 4)], n: 7 + Math.floor(r() * 5), k: r()}));
const BUB = Array.from({length: 40}, () => ({x: r(), y: r(), s: 4 + r() * 15}));
const rowPath = (x: number, y: number, h: number, t: number, k: number) => {
  // pukulan: laju ke kanan, balik perlahan melengkung
  const ph = 4 * t - x / 640 + k, s = Math.sin(TAU * ph), c = Math.cos(TAU * ph), l = s * 66 + 14, bend = -c * 40;
  return `M${x} ${y}C${x + bend * 0.5} ${y - h * 0.4} ${x + l * 0.5 + bend} ${y - h * 0.75} ${x + l} ${y - h * (1 - Math.abs(l) / 520) + Math.max(0, -c) * 26}`;
};
const cell = Array.from({length: 15}, (_, i) => ({x: -60 + i * 146 + (r() - 0.5) * 16, c: i % 5 === 2, n: r()}));
const SURF = (t: number, off: number) => Array.from({length: 49}, (_, i) => {const x = i * 40; return `${i ? 'L' : 'M'}${x} ${(off + Math.sin(TAU * (x / 640 - 4 * t)) * 9 + Math.sin(TAU * (x / 960 - 1 * t)) * 15).toFixed(1)}`;}).join('');

export const D206CiliaSweep: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#2a1542'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3c2063" /><stop offset="0.55" stopColor="#8d4a8c" /><stop offset="1" stopColor="#e58b86" /></linearGradient>
          <linearGradient id="mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d7f3b4" stopOpacity="0.72" /><stop offset="0.5" stopColor="#a9d98c" stopOpacity="0.5" /><stop offset="1" stopColor="#7fc08b" stopOpacity="0.28" /></linearGradient>
          <linearGradient id="ci" gradientUnits="userSpaceOnUse" x1="0" y1="880" x2="0" y2="640"><stop offset="0" stopColor="#f58d86" /><stop offset="1" stopColor="#ffe3d3" /></linearGradient>
          <linearGradient id="cb" gradientUnits="userSpaceOnUse" x1="0" y1="860" x2="0" y2="620"><stop offset="0" stopColor="#8b3f75" /><stop offset="1" stopColor="#d98aa4" /></linearGradient>
          <linearGradient id="ce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb9a4" /><stop offset="1" stopColor="#d65f73" /></linearGradient>
          <linearGradient id="go" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d4ee9f" /><stop offset="1" stopColor="#64a874" /></linearGradient>
          <radialGradient id="nu" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#b97ac4" /><stop offset="1" stopColor="#5d2a78" /></radialGradient>
          <radialGradient id="li"><stop offset="0" stopColor="#ffd6c4" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd6c4" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={1360} cy={130} rx={900} ry={420} fill="url(#li)" />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={(i * 173) % W} cy={90 + ((i * 97) % 330)} r={3 + (i % 4)} fill="#fff" opacity={0.15 + 0.12 * wave(t, 1, i * 0.17)} />)}
        {/* silia belakang */}
        {Array.from({length: 74}, (_, i) => <path key={i} d={rowPath(-20 + i * 27, 850, 205, t, 0.16)} stroke="url(#cb)" strokeWidth={11} fill="none" strokeLinecap="round" />)}
        {/* mukus */}
        <path d={`${SURF(t, 470)}L1920 690L0 690Z`} fill="url(#mu)" />
        <path d={SURF(t, 470)} stroke="#f4ffdc" strokeWidth={8} fill="none" opacity={0.85} /><path d={SURF(t, 492)} stroke="#f4ffdc" strokeWidth={14} fill="none" opacity={0.18} />
        {BUB.map((b, i) => {const x = ((b.x + t) % 1) * 2100 - 90; return <g key={i} transform={`translate(${x} ${520 + b.y * 140 + wave(t, 2, b.x * 3) * 8})`}><circle r={b.s} fill="#f4ffdc" opacity={0.25} /><circle cx={-b.s * 0.3} cy={-b.s * 0.3} r={b.s * 0.28} fill="#fff" opacity={0.8} /></g>;})}
        {DUST.map((d, i) => {
          const x = ((d.x + t) % 1) * 2100 - 90, y = 520 + d.y * 130 + wave(t, 2, d.k) * 12;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${d.a + 360 * t * (d.k > 0.5 ? 1 : -1)})`}>
              <polygon points={Array.from({length: d.n}, (_, j) => {const a = (j / d.n) * TAU, q = d.s * (0.72 + 0.28 * Math.sin(j * 2.7 + d.k * 9)); return `${Math.cos(a) * q},${Math.sin(a) * q}`;}).join(' ')} fill={d.c} stroke="#2a1542" strokeOpacity={0.35} strokeWidth={3} />
              <circle cx={-d.s * 0.2} cy={-d.s * 0.25} r={d.s * 0.2} fill="#fff" opacity={0.35} />
            </g>
          );
        })}
        {/* sel */}
        {cell.map((c, i) => (
          <g key={i}>
            <path d={`M${c.x} 870C${c.x + 30} 846 ${c.x + 116} 846 ${c.x + 146} 870L${c.x + 140} 1090H${c.x + 6}Z`} fill={c.c ? 'url(#go)' : 'url(#ce)'} stroke="#a83b62" strokeWidth={5} />
            {c.c ? [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={c.x + 44 + (k % 2) * 56} cy={900 + k * 30} r={19} fill="#eaffc2" opacity={0.65} />)
              : <><ellipse cx={c.x + 73} cy={1000} rx={36} ry={48} fill="url(#nu)" /><circle cx={c.x + 62} cy={988} r={9} fill="#e0b3e8" opacity={0.8} /></>}
            <path d={`M${c.x + 18} 880C${c.x + 40} 864 ${c.x + 100} 864 ${c.x + 126} 878`} stroke="#fff" strokeWidth={7} opacity={0.5} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {cell.filter((c) => c.c).map((c, i) => {const u = (t * 2 + c.n) % 1; return <circle key={i} cx={c.x + 73 + u * 60} cy={870 - u * 250} r={26 * Math.sin(u * Math.PI)} fill="#d9f5ac" opacity={0.8} />;})}
        {/* silia hadapan */}
        {Array.from({length: 74}, (_, i) => {const x = -20 + i * 27; return cell.some((c) => c.c && x > c.x + 10 && x < c.x + 136) ? null : <path key={i} d={rowPath(x, 872, 225, t, 0)} stroke="url(#ci)" strokeWidth={12} fill="none" strokeLinecap="round" />;})}
      </svg>
    </AbsoluteFill>
  );
};
