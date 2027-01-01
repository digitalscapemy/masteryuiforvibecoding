import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const blb = (seed: number, n: number, R0: number, j: number) => { const r = mulberry32(seed), ph = arr(6, () => r() * TAU); return (t: number, k: number) => arr(n, (i: number) => { const a = (i / n) * TAU; let q = 1; for (let m = 0; m < 6; m++) q += (j / (m + 1.5)) * Math.sin(a * (m * 2 + 2) + ph[m] + 0.5 * Math.sin(TAU * (t + m / 6))); return [Math.cos(a) * R0 * q * k, Math.sin(a) * R0 * q * k]; }); };
const LY: A = (() => { const r = mulberry32(380), C = ['#2fb8c0', '#1f8fb8', '#b8dc2a', '#e8d83a', '#4fd0a8', '#2f6fc0']; return arr(14, (i: number) => ({ f: blb(i + 10, 120, 190 + r() * 150, 0.12 + r() * 0.1), x: (r() - 0.5) * 330, y: (r() - 0.5) * 240, c: C[i % 6], d: r() * 0.1 })); })();
export const P0380InkSplash = () => {
  const t = fr(useT() + 0.45), CX = 1260, CY = 540, k0 = (d: number) => hold(t, 0.02 + d, 0.34 + d, 0.74 + d * 0.5, 0.94 + d * 0.4), kb = hold(t, 0.22, 0.42, 0.7, 0.86);
  return <S bg="#fbf9f3"><path d={speckD(1, 2600, 1, 3)} fill="#d8d2c2" opacity={0.4} /><g transform={`translate(${CX} ${CY})`}>{LY.map((l: A, i: number) => { const k = k0(l.d); if (k < 0.004) return null; const p = l.f(t, 0.2 + 0.8 * Math.sqrt(k)), D = pl(p, true), o = Math.min(1, k * 2.4); return <g key={i} transform={`translate(${l.x * k} ${l.y * k})`} opacity={o}><path d={D} fill={l.c} opacity={0.13} /><path d={D} fill={l.c} opacity={0.1} transform="scale(.86)" /><path d={D} fill={l.c} opacity={0.08} transform="scale(.66) rotate(20)" /><path d={D} fill="none" stroke={l.c} strokeWidth={4} opacity={0.34} /></g>; })}
      {arr(46, (i: number) => { const r = mulberry32(i + 90), a = r() * TAU, d = 250 + r() * 420, k = k0(0.02 + r() * 0.1), s = 4 + r() ** 3 * 36; return <g key={i} transform={`translate(${Math.cos(a) * d * (0.55 + 0.45 * k)} ${Math.sin(a) * d * 0.78 * (0.55 + 0.45 * k)}) scale(${k})`}><circle r={s} fill={['#2fb8c0', '#b8dc2a', '#1f8fb8', '#e8d83a'][i % 4]} opacity={0.42} /><circle r={s} fill="none" stroke={['#1f8f98', '#8fb01a', '#166f94', '#b8a81a'][i % 4]} strokeWidth={2.5} opacity={0.6} /></g>; })}
      <g opacity={kb} transform={`rotate(${8 * wave(t, 1)}) scale(${0.9 + 0.1 * kb})`}><circle r={236} fill="#e4ee4a" opacity={0.62} /><path d="M-236 0A236 236 0 0 0 236 0A260 190 0 0 1 -236 0Z" fill="#6f9a14" opacity={0.34} /><path d="M-170 164A236 236 0 0 0 220 86A300 260 0 0 1 -170 164Z" fill="#2f8f9a" opacity={0.3} />{[0, 1].map((m) => <path key={m} d={holesD(0, 0, 226 - m * 3, 0.5 + 0.35 * wave(t, 1), 0.4, 28, 0.135 - m * 0.012)} fill={m ? '#1f5f74' : '#2f8f9a'} opacity={m ? 0.62 : 0.45} />)}<circle r={236} fill="none" stroke="#7a9a14" strokeWidth={6} opacity={0.6} /><path d="M-160 -110A194 194 0 0 1 -40 -190" stroke="#fffef6" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.75} /></g></g>
    {arr(4, (i: number) => { const r = mulberry32(i + 5), q = hold(t, 0.34 + i * 0.03, 0.62 + i * 0.02, 0.76, 0.92), x = 1080 + i * 120 + r() * 40, L = (150 + r() * 160) * q; return <g key={i} opacity={Math.min(1, q * 4)}><path d={`M${x} 760V${760 + L}`} stroke={i % 2 ? '#2fb8c0' : '#a8c82a'} strokeWidth={13} strokeLinecap="round" opacity={0.45} /><circle cx={x} cy={762 + L} r={12} fill={i % 2 ? '#1f8fa8' : '#8fb01a'} opacity={0.5} /></g>; })}<path d={speckD(2, 1500, 1, 2.4)} fill="#ffffff" opacity={0.5} /></S>;
};
