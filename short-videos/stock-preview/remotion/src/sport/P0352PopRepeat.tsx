import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];

const SC = [['#ff3d7f', '#ffe14a', '#1fd0d8', '#2a1a5e'], ['#1fb8ff', '#ff6a2c', '#fff04a', '#3a0f4a'], ['#ffe14a', '#e0309a', '#3fe08a', '#1a2a6e'], ['#7a3ff2', '#a8ff3c', '#ff7ac0', '#1a0f3a'], ['#3fe08a', '#ff3d5f', '#fff6df', '#0f3a4a'], ['#ff8a2c', '#2f5fff', '#ffe98a', '#3a0f1a'], ['#ff9ad0', '#12b5a5', '#ff3d3d', '#2a1a5e'], ['#1f2fd0', '#ffb82c', '#ff5fb0', '#0a0f3a']];
const DT = (() => { let d = ''; for (let j = 0; j < 23; j++) for (let i = 0; i < 21; i++) { const r = Math.max(0, 9.5 - j * 0.42); if (r > 1) d += ell(i * 24 + (j % 2) * 12, j * 24, r, r); } return d; })();
export const P0352PopRepeat = () => {
  const t = useT();
  return <S bg="#000">{arr(8, (i: number) => { const cx = i % 4, cy = Math.floor(i / 4), x = cx * 480, y = cy * 540, q = t * 8 + i * 0.35 + cx * 0.3, a = Math.floor(q) , u = ease((q % 1) / 0.3), P0 = SC[(a + i * 3) % 8], P1 = SC[(a + 1 + i * 3) % 8], c = (k: number) => mix(P0[k], P1[k], u), tl = (cx + cy) % 2 ? 1 : -1, sw = tl * (22 + 7 * wave(t, 2, i * 0.13)); return <g key={i} transform={`translate(${x} ${y})`}><clipPath id={`q${i}`}><rect width={480} height={540} /></clipPath><g clipPath={`url(#q${i})`}><rect width={481} height={541} fill={c(0)} /><path d={DT} fill={c(3)} opacity={0.22} transform={cy ? 'translate(0 0)' : 'translate(0 540) scale(1 -1)'} />
      <g transform={`translate(${240 + 14} ${238 + 12}) rotate(${sw}) scale(1.55)`}><path d={PADS[0]} fill={c(2)} /><rect x={-15} y={104} width={30} height={118} fill={c(2)} /></g><g transform={`translate(240 238) rotate(${sw}) scale(1.55)`}><path d={PADS[0]} fill={c(1)} stroke={c(3)} strokeWidth={6} /><rect x={-15} y={110} width={30} height={112} rx={5} fill={c(3)} /><path d={arr(5, (k: number) => `M-15 ${142 + k * 16}l30 -10`).join('')} stroke={c(2)} strokeWidth={4} /><path d="M-60 -76Q-50 -98 -20 -101" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} /></g>
      {(() => { const bx = 240 + tl * 120, by = 400 - 46 * Math.abs(wave(t, 4, i * 0.1)); return <><circle cx={bx + 10} cy={by + 9} r={66} fill={c(3)} /><circle cx={bx} cy={by} r={66} fill={c(2)} stroke={c(3)} strokeWidth={8} /><path d={holesD(bx, by, 64, t * TAU * 2 * tl, 0.4, 24, 0.15)} fill={c(3)} /></>; })()}</g></g>; })}</S>;
};
