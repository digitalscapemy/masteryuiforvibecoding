import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bintang origami modular 8 unit: menggelongsor dari bintang tertutup ke gelang terbuka dan kembali, sambil berputar. */
type V = [number, number];
const PALS = [['#ffb38a', '#ff8f6b', '#e06a4c'], ['#2f9c95', '#227a78', '#155457'], ['#fff3dc', '#f0dcb8', '#cfb489'], ['#f2c14e', '#d99c2b', '#a86f14'], ['#5b6fae', '#43548c', '#2c3866']];
const PAP = (() => { const r = mulberry32(6); return Array.from({length: 480}, () => ({x: r() * W, y: r() * H, l: 6 + r() * 26, a: r() * TAU, k: r(), o: 0.1 + r() * 0.24})); })();
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * u * (u * (u * 6 - 15) + 10); };
const pl = (p: V[]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const lerp = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

/** o = 0 bintang rapat, 1 gelang terbuka. Unit = jajaran genjang terlipat dua muka. */
const Star: React.FC<{x: number; y: number; R: number; o: number; rot: number; c: number[]; sh?: number}> = ({x, y, R, o, rot, c, sh = 1}) => {
  const lift = Math.sin(Math.PI * o);
  const unit = (i: number) => {
    const a = (i / 8) * TAU, ca = Math.cos(a), sa = Math.sin(a), P = PALS[c[i % c.length]];
    // titik dalam koordinat unit (u keluar, v tangen), berubah antara dua keadaan lipatan
    const tip = lerp([1.0, 0], [0.96, 0.4], o), inn = lerp([0, 0], [0.5, -0.21], o), l = lerp([0.541, -0.224], [0.96, -0.4], o), r = lerp([0.541, 0.224], [0.5, 0.21], o), m = lerp([0.56, 0], [0.74, 0], o);
    const G = ([u, v]: V): V => [(u * ca - v * sa) * R, (u * sa + v * ca) * R];
    const ln = (nx: number) => 0.5 + 0.5 * Math.cos(a + nx + (rot * Math.PI) / 180 + 2.2);
    return {P, i, f: [[inn, l, m], [l, tip, m], [tip, r, m], [r, inn, m]].map((q, k) => ({d: pl(q.map((p) => G(p as V))), s: ln([-1.9, -0.7, 0.7, 1.9][k])})), out: pl([inn, l, tip, r].map((p) => G(p as V)))};
  };
  const U = Array.from({length: 8}, (_, i) => unit(i));
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${R * (0.07 + 0.05 * lift)} ${R * (0.11 + 0.08 * lift)}) rotate(${rot})`} opacity={(0.3 - 0.06 * lift) * sh}>{U.map((u) => <path key={u.i} d={u.out} fill="#4a2a1c" stroke="#4a2a1c" strokeWidth={R * 0.06} strokeLinejoin="round" strokeOpacity={0.35} />)}</g>
      <g transform={`rotate(${rot})`}>{U.map((u) => <g key={u.i} strokeLinejoin="round">{u.f.map((f, k) => <path key={k} d={f.d} fill={u.P[f.s > 0.62 ? 0 : f.s > 0.3 ? 1 : 2]} stroke={u.P[f.s > 0.62 ? 0 : f.s > 0.3 ? 1 : 2]} strokeWidth={1} />)}{u.f.map((f, k) => <path key={k} d={f.d} fill={k % 2 ? '#fff' : '#2a1208'} opacity={Math.abs(f.s - 0.5) * 0.24} />)}<path d={u.out} fill="none" stroke="#fff" strokeWidth={R * 0.008} opacity={0.5} /></g>)}</g>
    </g>
  );
};
const FLD = [{x: 1290, y: 540, R: 390, p: 0, c: [0, 2], k: 1}, {x: 330, y: 860, R: 176, p: 0.3, c: [1, 3], k: -1}, {x: 770, y: 170, R: 132, p: 0.62, c: [2, 4], k: 1}, {x: 1800, y: 170, R: 150, p: 0.45, c: [3, 1], k: -1}, {x: 1770, y: 930, R: 116, p: 0.8, c: [4, 0], k: 1}, {x: 690, y: 960, R: 86, p: 0.15, c: [0, 1], k: 1}];

export const M045OrigamiStars: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#eec9ae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe5d2" /><stop offset="0.6" stopColor="#f0cbb0" /><stop offset="1" stopColor="#d9a58a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* helaian karton terlipat sebagai latar */}
        <path d="M0 0H760L300 1080H0Z" fill="#fff" opacity={0.2} /><path d="M1920 0V700L1240 0Z" fill="#fff" opacity={0.22} /><path d="M1920 1080V620L1100 1080Z" fill="#b97a60" opacity={0.18} /><path d="M760 0L300 1080" stroke="#b97a60" strokeWidth={3} opacity={0.3} />
        {PAP.map((p, i) => <path key={i} d={`M${p.x} ${p.y}l${Math.cos(p.a) * p.l} ${Math.sin(p.a) * p.l}`} stroke={p.k > 0.5 ? '#fff' : '#a8674c'} strokeWidth={1.6} opacity={p.o} strokeLinecap="round" />)}
        {/* serpihan kertas segi tiga melayang */}
        {Array.from({length: 16}, (_, i) => { const a = TAU * (t + i / 16), x = 120 + ((i * 337) % 1700), y = 90 + ((i * 211) % 900), c = PALS[i % 5], q = Math.cos(TAU * (t * 2 + i * 0.13)); return <g key={i} transform={`translate(${x + 24 * Math.cos(a)} ${y + 20 * Math.sin(a)}) rotate(${i * 40 + 360 * t * (i % 2 ? 1 : -1)}) scale(1 ${0.3 + 0.7 * Math.abs(q)})`}><path d="M-15 12L0 -16L15 12Z" fill="#4a2a1c" opacity={0.2} transform="translate(6 9)" /><path d="M-15 12L0 -16L15 12Z" fill={c[q > 0 ? 0 : 1]} /></g>; })}
        {FLD.map((f, i) => { const u = (t + f.p) % 1, o = ease(u / 0.32) * (1 - ease((u - 0.5) / 0.32)); return <Star key={i} x={f.x + (i ? 10 * wave(t, 1, f.p) : 0)} y={f.y + (i ? 12 * wave(t, 1, f.p + 0.25) : 8 * wave(t, 1, 0.2))} R={f.R * (1 - 0.04 * o)} o={o} rot={f.k * (90 * ease((u - 0.05) / 0.85)) + i * 7} c={f.c} />; })}
      </svg>
    </AbsoluteFill>
  );
};
