import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];

export const P0384MandalaPaddles = () => {
  const t = useT(), G = '#f2c65a', M = '#8ff0cc', V = '#c9a0ff', ring = (n: number, d: number, rot: number, el: A, k: A) => <g key={k} transform={`rotate(${rot})`}>{arr(n, (i: number) => <g key={i} transform={`rotate(${(i * 360) / n}) translate(0 ${-d})`}>{el(i)}</g>)}</g>, br = 1 + 0.02 * wave(t, 2);
  return <S bg="#2a1150"><defs><RG id="bg" s={['#5b2a94', '#341664', '#180a36']} /><RG id="gl" s={['#c9a0ff', '#c9a0ff']} o={[0.35, 0]} /></defs><R f="url(#bg)" /><g fill="none" stroke="#8a5cc9" strokeWidth={2} opacity={0.4}>{arr(7, (i: number) => <circle key={i} cx={960} cy={540} r={560 + i * 90 + fr(t) * 90} opacity={(0.9 - 0.12 * (i + fr(t))) * Math.min(1, i + fr(t))} />)}</g><circle cx={960} cy={540} r={560} fill="url(#gl)" />
    <g transform={`translate(960 540) scale(${br})`} fill="none" strokeLinejoin="round" strokeLinecap="round"><circle r={512} stroke={G} strokeWidth={4} /><circle r={496} stroke={G} strokeWidth={1.8} />
      {ring(48, 504, t * 30, () => <circle r={6} fill={G} />, 'a')}{ring(24, 452, -t * 30, (i: number) => <><path d="M0 40C-44 20 -44 -22 0 -40C44 -22 44 20 0 40Z" stroke={i % 2 ? V : M} strokeWidth={3.4} /><path d="M0 24C-20 12 -20 -12 0 -24C20 -12 20 12 0 24Z" fill={i % 2 ? V : M} opacity={0.45} /><path d="M-58 34Q0 76 58 34" stroke={G} strokeWidth={3} /></>, 'b')}
      {ring(12, 322, t * 30, (i: number) => <g transform={`scale(.66) rotate(0)`}><path d={PADS[0]} stroke={G} strokeWidth={6} fill="#3f1a74" /><path d="M-15 104H15V200H-15Z" stroke={G} strokeWidth={5} fill="#3f1a74" /><path d="M0 -90C-60 -50 -60 30 0 76C60 30 60 -50 0 -90ZM0 -62C-34 -34 -34 20 0 50C34 20 34 -34 0 -62Z" stroke={i % 2 ? M : V} strokeWidth={5} /><circle cy={-6} r={13} fill={i % 2 ? M : V} /><path d="M-15 124L15 138M-15 148L15 162M-15 172L15 186" stroke={G} strokeWidth={4} /></g>, 'c')}{ring(12, 378, t * 30 + 15, () => <g><circle r={27} stroke={M} strokeWidth={3.6} fill="#2a1150" /><path d={holesD(0, 0, 23, t * TAU, 0.3, 14, 0.17)} fill={M} /></g>, 'd')}
      <circle r={196} stroke={M} strokeWidth={3} /><circle r={206} stroke={G} strokeWidth={2} />{ring(16, 158, -t * 45, (i: number) => <><path d="M0 46C-36 14 -26 -22 0 -40C26 -22 36 14 0 46Z" stroke={V} strokeWidth={3.4} fill="#4f2490" /><path d="M0 26V-20" stroke={G} strokeWidth={3} /><circle cy={-48} r={5} fill={i % 2 ? G : M} /></>, 'e')}{ring(8, 92, t * 45, () => <path d="M0 34C-42 4 -24 -24 0 -34C24 -24 42 4 0 34Z" stroke={M} strokeWidth={3.4} fill="#2a1150" />, 'f')}
      <circle r={62} fill="#2a1150" stroke={G} strokeWidth={5} /><circle r={54} fill={G} /><path d={holesD(0, 0, 50, -t * TAU, 0.4, 20, 0.15)} fill="#341664" /></g>{arr(36, (i: number) => { const r = mulberry32(i + 4), s = i % 2 ? 1 : -1; return <circle key={i} cx={960 + s * (580 + r() * 360)} cy={r() * H} r={2 + r() * 4} fill={G} opacity={Math.max(0, wave(t, 2, r())) * 0.9} />; })}</S>;
};
