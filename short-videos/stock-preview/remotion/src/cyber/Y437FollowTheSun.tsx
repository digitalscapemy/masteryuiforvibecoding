import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca berwarna: matahari dan bulan mengorbit glob; tiga stesen syif menyala bila siang tiba. */
const LEAD = '#17131c', CX = 960, CY = 540, r0 = mulberry32(6);
const arc = (r1: number, r2: number, a0: number, a1: number) => { const p = (r: number, a: number) => `${(CX + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)}`, l = a1 - a0 > Math.PI ? 1 : 0; return `M${p(r1, a0)}L${p(r2, a0)}A${r2} ${r2} 0 ${l} 1 ${p(r2, a1)}L${p(r1, a1)}A${r1} ${r1} 0 ${l} 0 ${p(r1, a0)}Z`; };
const RINGS = [{a: 262, b: 372, n: 18}, {a: 372, b: 520, n: 24}, {a: 520, b: 760, n: 30}, {a: 760, b: 1180, n: 30}].map((q, k) => ({...q, c: Array.from({length: q.n}, () => r0()), o: k * 0.09}));
const LAND = ['M-150 -96L-92 -150L-30 -140L-44 -92L-8 -62L-52 -30L-66 10L-104 -8L-140 -40Z', 'M-60 34L-14 26L22 62L8 116L-26 168L-52 120L-74 74Z', 'M46 -128L116 -142L168 -92L150 -40L186 -8L132 22L96 -12L52 -30L26 -76Z', 'M60 38L112 46L104 96L74 122L44 84Z', 'M140 76L184 66L196 104L152 122Z'];
export const Y437FollowTheSun: React.FC = () => {
  const t = useT(), S = TAU * t - Math.PI / 2, day = (a: number) => 0.5 + 0.5 * Math.cos(a - S);
  const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k))})`;
  const ORB = 446, sx = CX + ORB * Math.cos(S), sy = CY + ORB * Math.sin(S), mx = CX - ORB * Math.cos(S), my = CY - ORB * Math.sin(S);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: LEAD}}>
      <defs>
        <radialGradient id="tx" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.02" /><stop offset="1" stopColor="#000" stopOpacity="0.32" /></radialGradient>
        <radialGradient id="sg"><stop offset="0" stopColor="#fff3c0" stopOpacity="0.95" /><stop offset="0.4" stopColor="#ffb52e" stopOpacity="0.4" /><stop offset="1" stopColor="#ffb52e" stopOpacity="0" /></radialGradient>
        <linearGradient id="nt" gradientUnits="userSpaceOnUse" x1={CX + 240 * Math.cos(S)} y1={CY + 240 * Math.sin(S)} x2={CX - 240 * Math.cos(S)} y2={CY - 240 * Math.sin(S)}><stop offset="0.36" stopColor="#0a1238" stopOpacity="0" /><stop offset="0.62" stopColor="#0a1238" stopOpacity="0.74" /></linearGradient>
        <clipPath id="gc"><circle cx={CX} cy={CY} r={250} /></clipPath>
      </defs>
      {RINGS.map((q, k) => q.c.map((c, i) => { const a0 = (i / q.n) * TAU + q.o, a1 = ((i + 1) / q.n) * TAU + q.o, d = Math.max(0, Math.min(1, (day((a0 + a1) / 2) - 0.28) * 1.7)), cd = c > 0.66 ? [255, 176, 46] : c > 0.33 ? [246, 120, 48] : [255, 214, 104], cn = c > 0.66 ? [30, 58, 150] : c > 0.33 ? [20, 34, 100] : [58, 92, 190], gl = 0.93 + 0.07 * wave(t, 1 + (i % 3), c); return <path key={`${k}-${i}`} d={arc(q.a, q.b, a0, a1)} fill={d < 0.5 ? mix(cn.map((v) => v * gl), [168, 58, 112], d * 1.7) : mix([168, 58, 112], cd.map((v) => v * gl), 0.15 + (d - 0.5) * 1.7)} stroke={LEAD} strokeWidth={8} />; }))}
      {Array.from({length: 12}, (_, i) => { const a = (i / 12) * TAU + 0.13, p = (r: number, o: number) => `${CX + r * Math.cos(a + o)} ${CY + r * Math.sin(a + o)}`, d = day(a); return <path key={i} d={`M${p(560, 0)}L${p(640, 0.055)}L${p(730, 0)}L${p(640, -0.055)}Z`} fill={mix([140, 170, 240], [255, 244, 200], d)} stroke={LEAD} strokeWidth={7} strokeLinejoin="round" />; })}
      {/* glob */}
      <circle cx={CX} cy={CY} r={262} fill={LEAD} />
      <g clipPath="url(#gc)"><rect x={CX - 260} y={CY - 260} width={520} height={520} fill="#2f8fd0" />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${CX - 260} ${CY - 200 + i * 80}Q${CX} ${CY - 170 + i * 80 + 30 * wave(t, 1, i * 0.2)} ${CX + 260} ${CY - 200 + i * 80}V${CY - 120 + i * 80}Q${CX} ${CY - 90 + i * 80 + 30 * wave(t, 1, i * 0.2 + 0.17)} ${CX - 260} ${CY - 120 + i * 80}Z`} fill={i % 2 ? '#2a7cc0' : '#45a6dd'} stroke={LEAD} strokeWidth={5} />)}
        <g transform={`translate(${CX} ${CY})`}>{LAND.map((d, i) => <path key={i} d={d} fill={['#5fb765', '#8fcf5a', '#4da35e', '#a4d86a', '#6fc070'][i]} stroke={LEAD} strokeWidth={8} strokeLinejoin="round" />)}</g>
        <rect x={CX - 260} y={CY - 260} width={520} height={520} fill="url(#nt)" /></g>
      <circle cx={CX} cy={CY} r={250} fill="url(#tx)" />
      {/* stesen syif */}
      {[-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6].map((a, i) => { const d = Math.max(0, (day(a) - 0.35) / 0.65), x = CX + 176 * Math.cos(a), y = CY + 176 * Math.sin(a); return <g key={i} transform={`translate(${x} ${y})`}><circle r={74 + 26 * d} fill="url(#sg)" opacity={d} /><path d="M-38 34V-14L0 -44L38 -14V34Z" fill={mix([70, 80, 130], [255, 236, 170], d)} stroke={LEAD} strokeWidth={8} strokeLinejoin="round" /><path d="M-14 34V4H14V34Z" fill={mix([30, 36, 80], [240, 96, 40], d)} stroke={LEAD} strokeWidth={6} /><path d="M0 -44V-72" stroke={LEAD} strokeWidth={8} /><circle cy={-76} r={10} fill={mix([90, 100, 160], [255, 90, 60], d)} stroke={LEAD} strokeWidth={5} /></g>; })}
      {/* matahari */}
      <circle cx={sx} cy={sy} r={230} fill="url(#sg)" /><g transform={`translate(${sx} ${sy}) rotate(${360 * t})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-17 -60L0 -106L17 -60Z" fill={i % 2 ? '#ffd23f' : '#ff8a2a'} stroke={LEAD} strokeWidth={7} strokeLinejoin="round" transform={`rotate(${i * 30})`} />)}<circle r={62} fill="#ffe27a" stroke={LEAD} strokeWidth={8} /><path d="M0 -62A62 62 0 0 1 0 62A84 84 0 0 0 0 -62Z" fill="#ffb52e" stroke={LEAD} strokeWidth={5} /></g>
      {/* bulan */}
      <g transform={`translate(${mx} ${my})`}><circle r={78} fill="#3b56b8" stroke={LEAD} strokeWidth={8} /><path d="M26 -54A58 58 0 1 0 26 54A46 46 0 1 1 26 -54Z" fill="#e6ecff" stroke={LEAD} strokeWidth={7} strokeLinejoin="round" /></g>
      <rect width={W} height={H} fill="url(#tx)" opacity={0.7} />
    </svg>
  );
};
