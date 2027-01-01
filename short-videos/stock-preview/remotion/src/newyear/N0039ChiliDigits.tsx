import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, W, wave} from '../lib';
import {ribbon, Svg, word} from './kit0104';
/** Cukilan warna: cili merah melengkung membentuk 2028 atas kain tenun. */
const G = word({y: 290, h: 450, font: 'geo', gap: 48}), PARTS: Record<string, [number, number, number][]> = {'2': [[0.0, 0.66, 1], [1, 0.655, 1]], '0': [[0.02, 0.5, 1], [0.52, 1, 1]], '8': [[0.02, 0.25, 0.8], [0.27, 0.5, 0.86], [0.52, 0.74, 0.86], [0.76, 0.98, 0.8]]};
const CH = G.flatMap((g) => { const p = g.pts(7), n = p.length - 1; return PARTS[g.ch].map(([a, b, k], j) => { const i0 = Math.round(a * n), i1 = Math.round(b * n), q = i0 < i1 ? p.slice(i0, i1 + 1) : p.slice(i1, i0 + 1).reverse(); return {p: q, k, c: (g.i + j) % 3, i: g.i, s: Math.atan2(q[0].y - q[3].y, q[0].x - q[3].x)}; }); });
const COL = [['#c81d25', '#ff5a4f'], ['#e85d04', '#ffa03c'], ['#a4161a', '#ef4136']], r0 = mulberry32(39), SE = Array.from({length: 46}, () => ({x: 80 + r0() * 1760, y: 200 + r0() * 690, ph: r0(), a: r0() * 180}));
export const N0039ChiliDigits: React.FC = () => {
  const t = useT(), I = '#2a0f14';
  return (
    <AbsoluteFill style={{background: '#f6dfae'}}>
      <Svg>
        {[0, 1].map((s) => <g key={s} transform={s ? 'translate(0 1080) scale(1 -1)' : ''}><rect width={W} height={150} fill="#1d5c63" /><rect y={22} width={W} height={14} fill="#f2b632" /><rect y={112} width={W} height={14} fill="#f2b632" />{Array.from({length: 25}, (_, i) => <g key={i} transform={`translate(${i * 80} 74)`}><path d="M0 -36L40 0L0 36L-40 0Z" fill={i % 2 ? '#c81d25' : '#f6dfae'} /><path d="M0 -18L20 0L0 18L-20 0Z" fill={i % 2 ? '#f2b632' : '#1d5c63'} /></g>)}{Array.from({length: 97}, (_, i) => <path key={i} d={`M${i * 20} 150v${22 + 6 * Math.sin(i * 0.6 + TAU * t)}`} stroke="#1d5c63" strokeWidth={6} />)}</g>)}
        {Array.from({length: 27}, (_, j) => <path key={j} d={`M0 ${190 + j * 27}H1920`} stroke="#e7c680" strokeWidth={5} strokeDasharray="22 9" strokeDashoffset={j % 2 ? 15 : 0} />)}
        {SE.map((s, i) => { const h = Math.max(0, wave(t, 2, s.ph)) ** 3 * 20; return <g key={i} transform={`translate(${s.x} ${s.y - h}) rotate(${s.a + h * 6})`}><ellipse rx={9} ry={7} fill="#f2b632" stroke={I} strokeWidth={3} /></g>; })}
        {CH.map((q, i) => { const w = (u: number) => q.k * 37 * Math.pow(Math.sin(Math.min(1, u * 2.4 + 0.25) * Math.PI / 2), 0.9) * Math.pow(Math.max(0, 1 - u), 0.55) + 2, P = q.p.map((p, j) => { const u = j / q.p.length, a = 7 * u * u * wave(t, 2, q.i * 0.13 + i * 0.07 - u * 0.3); return {x: p.x + a, y: p.y + a * 0.6}; }), H0 = P.map((p) => ({x: p.x - 9 * q.k, y: p.y - 9 * q.k})), a = (q.s * 180) / Math.PI; return (
          <g key={i}><path d={ribbon(P.map((p) => ({x: p.x + 10, y: p.y + 14})), w)} fill={I} opacity={0.3} /><path d={ribbon(P, (u) => w(u) + 5)} fill={I} /><path d={ribbon(P, w)} fill={COL[q.c][0]} /><path d={ribbon(H0.slice(3, Math.floor(P.length * 0.72)), (u) => w(u * 0.7) * 0.24 * Math.sin(u * Math.PI))} fill={COL[q.c][1]} />
            <g transform={`translate(${P[0].x} ${P[0].y}) rotate(${a}) scale(${q.k})`}><path d="M4 0Q34 -10 50 -30" stroke={I} strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M-14 -34Q16 -34 18 0Q16 34 -14 34Q-4 18 -18 10Q-4 0 -18 -10Q-4 -18 -14 -34Z" fill="#3c8d40" stroke={I} strokeWidth={6} /><path d="M4 0Q34 -10 50 -30" stroke="#64b054" strokeWidth={10} fill="none" strokeLinecap="round" /></g></g>); })}
      </Svg>
    </AbsoluteFill>
  );
};
