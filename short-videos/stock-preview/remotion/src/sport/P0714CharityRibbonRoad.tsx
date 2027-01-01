import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

/** Garis tengah reben kesedaran bergelung: dari kaki kiri, gelung atas, ke kaki kanan. */
const KP = [[300, 1180], [420, 900], [560, 640], [650, 420], [620, 230], [500, 150], [380, 230], [350, 420], [440, 640], [590, 860], [760, 1180]];
const cr = (u: number) => { const q = clamp(u) * (KP.length - 1), k = Math.min(KP.length - 2, Math.floor(q)), f = q - k, g = (i: number) => KP[clamp(i, 0, KP.length - 1)], a = g(k - 1), b = g(k), c = g(k + 1), d = g(k + 2); return [0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f * f * f)); };
const SX = 1.36, OX = 250, at = (u: number, o = 0) => { const p = cr(u), q = cr(Math.min(1, u + 0.004)), p0 = cr(Math.max(0, u - 0.004)), dx = (q[0] - p0[0]) * SX, dy = q[1] - p0[1], l = Math.hypot(dx, dy) || 1, pz = lerp(1, 0.62, clamp((1150 - p[1]) / 1000)); return [OX + p[0] * SX + (-dy / l) * o * pz, p[1] + (dx / l) * o * pz, pz]; };
const r = mulberry32(681), TR = seq(30, () => [r() * W, 690 + r() * 380, 0.6 + r() * 0.8, r()]).sort((a, b) => a[1] - b[1]);
const strip = (a: number, b: number, o0: number, o1: number) => { const n = Math.max(4, Math.round((b - a) * 110)); return pl([...seq(n + 1, (i) => at(lerp(a, b, i / n), o0)), ...seq(n + 1, (i) => at(lerp(b, a, i / n), o1))]); };
/** Reben amal kertas berlapis menjadi jalan; hati bergerak di atasnya. */
export const P0714CharityRibbonRoad: React.FC = () => {
  const t = useT(), heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.2} ${-s * 0.3} ${-s * 0.9}C${-s * 0.1} ${-s * 0.8} 0 ${-s * 0.6} 0 ${-s * 0.45}C0 ${-s * 0.6} ${s * 0.1} ${-s * 0.8} ${s * 0.3} ${-s * 0.9}C${s * 0.9} ${-s * 1.2} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
  const seg = (a: number, b: number, k: string) => <g key={k}><path d={strip(a, b, -74, 74)} fill="#8a2c56" opacity={0.28} transform="translate(12 18)" /><path d={strip(a, b, -74, 74)} fill="#fff" /><path d={strip(a, b, -66, 66)} fill="#f2729f" /><path d={strip(a, b, 20, 66)} fill="#c94a7d" opacity={0.35} /><path d={strip(a, b, -66, -56)} fill="#ffc3d8" />
    {seq(44, (i) => { const u = fr(i / 44 + t * (4 / 44)); return u > a + 0.006 && u < b - 0.006 ? <path key={i} d={strip(u - 0.005, u + 0.005, -4, 4)} fill="#fff" /> : null; })}
    {seq(9, (i) => { const u = fr(i / 9 + t), p = at(u, i % 2 ? 30 : -30); return u > a && u < b ? <g key={`h${i}`} transform={`translate(${p[0]} ${p[1]}) scale(${p[2] * (1 + 0.12 * wave(t, 8, i * 0.3))})`}><path d={heart(25)} fill="#7d2148" opacity={0.3} transform="translate(5 8)" /><path d={heart(25)} fill={i % 3 ? '#fff' : '#ffe17a'} /></g> : null; })}</g>;
  const L = (d: string, c: string, e = 8) => <g><path d={d} fill="#8a5a6a" opacity={0.16} transform={`translate(${e} ${e * 1.2})`} /><path d={d} fill={c} /></g>;
  const hill = (y: number, a: number, f: number, p: number) => 'M-20 1100' + seq(50, (i) => `L${i * 40 - 20} ${(y - a * Math.sin(i * f + p)).toFixed(1)}`).join('') + 'V1100Z';
  return (
    <Sv bg="#ffe9e2">
      <circle cx={1500} cy={330} r={170} fill="#ffd2c4" /><circle cx={1500} cy={330} r={120} fill="#ffb9a8" />
      {[[1180, 190, 1, 0], [1700, 160, 0.8, 0.4], [170, 210, 0.9, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 36 * wave(t, 1, p)} ${y}) scale(${s})`}>{L('M-130 30q-34 -6 -24 -36q10 -26 42 -18q12 -46 62 -38q34 -34 74 -4q50 -4 48 38q34 8 22 36q-6 22 -36 22Z', '#fff')}</g>)}
      {L(hill(620, 50, 0.16, 0.4), '#ffd3c9')}{L(hill(730, 46, 0.13, 2), '#f9b9bd')}
      {seg(0, 0.52, 'a')}
      {L(hill(900, 34, 0.15, 4), '#f6cfa8', 0)}
      {TR.filter(([x]) => x > 1180).map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2.5 * wave(t, 2, p)})`}><path d="M-6 0V-60H6V0Z" fill="#a8695a" /><path d="M0 -190C40 -190 56 -130 46 -94C38 -60 -38 -60 -46 -94C-56 -130 -40 -190 0 -190Z" fill="#8a5a6a" opacity={0.16} transform="translate(7 9)" /><path d="M0 -190C40 -190 56 -130 46 -94C38 -60 -38 -60 -46 -94C-56 -130 -40 -190 0 -190Z" fill={['#e98aa6', '#f4a7a0', '#d8739b'][i % 3]} /><path d="M0 -176V-60M0 -120l18 -18M0 -98l-18 -18" stroke="#fff" strokeWidth={4} opacity={0.5} /></g>)}
      {seg(0, 0.18, 'c')}{seg(0.5, 1, 'b')}
      {seq(10, (i) => { const u = fr(t + i / 10), x = 980 + ((i * 197) % 880) + 40 * Math.sin(TAU * (u + i * 0.2)), y = 1120 - u * 1200, s = 16 + (i % 3) * 9; return <g key={i} transform={`translate(${x} ${y}) rotate(${16 * wave(t, 2, i * 0.2)})`} opacity={Math.min(1, u * 6, (1 - u) * 6)}><path d={heart(s)} fill="#8a5a6a" opacity={0.18} transform="translate(5 7)" /><path d={heart(s)} fill={mix('#f2729f', '#ffffff', (i % 4) * 0.2)} /></g>; })}
      <path d={`M0 ${H}`} opacity={TAU * 0} />
    </Sv>
  );
};
