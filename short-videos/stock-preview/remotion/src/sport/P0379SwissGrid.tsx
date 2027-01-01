import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');

export const P0379SwissGrid = () => {
  const t = fr(useT() + 0.4), RD = '#e5281f', BK = '#121212', WH = '#f6f4ef', X = 720, Y = 190, L = 1100, Hh = 500 * 1.4, kz = (L / 44) * 7, mv = (a: number, b: number) => ease(win(t, a, a + 0.12)) * (1 - ease(win(t, b, b + 0.12))), a = mv(0.02, 0.8), b = mv(0.1, 0.74), c = mv(0.18, 0.68), d = mv(0.24, 0.64), qw = L / 2 - kz, hh = Hh / 2, w = 10;
  const Re = (x: number, y: number, W0: number, H0: number, f: string, k?: A) => <rect key={k} x={x} y={y} width={Math.max(0, W0)} height={Math.max(0, H0)} fill={f} />, bt = fr(t * 2), sx = Math.sin(TAU * t * 3), ud = Math.abs(Math.cos(TAU * t * 3));
  return <S bg={WH}>{arr(13, (i: number) => <path key={i} d={`M${i * 160} 0V1080`} stroke={BK} strokeWidth={1.5} opacity={0.1} />)}{arr(7, (i: number) => <path key={i} d={`M0 ${i * 180}H1920`} stroke={BK} strokeWidth={1.5} opacity={0.1} />)}
    {Re(X, Y, L, Hh, '#e2dfd7')}{Re(lerp(X + 1400, X, a), Y, qw - w, hh - w, RD)}{Re(lerp(X - 1700, X + L - qw + w, a), Y, qw - w, hh - w, BK)}{Re(X, lerp(Y + 1100, Y + hh + w, b), qw - w, hh - w, BK)}{Re(X + L - qw + w, lerp(Y - 1000, Y + hh + w, b), qw - w, hh - w, RD)}
    {Re(X + qw + w, lerp(Y - 1000, Y, c), kz - w * 1.5, Hh, RD)}{Re(X + L / 2 + w / 2, lerp(Y + 1100, Y, c), kz - w * 1.5, Hh, '#ffffff')}<g opacity={0.9}>{arr(12, (i: number) => Re(X + L / 2 + w / 2, lerp(Y + 1100, Y, c) + 20 + i * 58, (kz - w * 1.5) * c, 8, RD, i))}</g>
    {Re(X + L / 2 - 9, Y + Hh / 2 - (Hh / 2 + 54) * d, 18, (Hh + 108) * d, BK)}
    {Re(0, 0, 160 + 320 * (1 - a), 90, RD)}{Re(80, 860, 20, 140 * b + 20, BK)}{Re(120, 860, 20, 100 * c + 20, BK)}{Re(160, 860, 20, 60 * d + 20, RD)}{Re(80, 1020, 420 * a + 60, 12, BK)}<circle cx={1820} cy={90} r={46} fill={BK} /><path d={`M1820 44A46 46 0 0 1 1820 136Z`} fill={RD} transform={`rotate(${t * 720} 1820 90)`} />
    <g opacity={1}><circle cx={X + L / 2 + sx * 400} cy={Y + Hh / 2 + 200 * Math.sin(TAU * t) } r={44 + 26 * ud} fill={BK} opacity={0.16} transform={`translate(${16 + 40 * ud} ${16 + 40 * ud})`} /><circle cx={X + L / 2 + sx * 400} cy={Y + Hh / 2 + 200 * Math.sin(TAU * t)} r={44 + 26 * ud} fill="#fff" stroke={BK} strokeWidth={10} /><path d={holesD(X + L / 2 + sx * 400, Y + Hh / 2 + 200 * Math.sin(TAU * t), 36 + 26 * ud, t * TAU * 2, 0.5, 20, 0.16)} fill={BK} /></g>{bt < 0 && null}</S>;
};
