import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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

export const P0212PortableNet = () => {
  const t = fr(useT() + 0.45), a = hold(t, 0.03, 0.16, 0.86, 0.98), b = hold(t, 0.14, 0.28, 0.76, 0.88), c = hold(t, 0.26, 0.5, 0.6, 0.78), L = 360, R1 = 1560, y0 = 900, yt = 560, K = '#1c1b19', go = (1 - a) * 420, n = 46;
  const post = (x: number, d: number) => <g transform={`translate(${d * go} 0)`}><path d={`M${x - 120} ${y0 + 46}L${x} ${y0}L${x + 120} ${y0 + 46}M${x} ${y0}L${x + d * 26} ${y0 - 60}`} /><path d={`M${x - 9} ${y0}V${y0 - (y0 - yt) * b}H${x + 9}V${y0}`} fill="#f7f1e3" /><circle cx={x} cy={y0 - (y0 - yt) * b - 9} r={13} fill="#ff7a45" /><circle cx={x - 120} cy={y0 + 48} r={9} fill={K} /><circle cx={x + 120} cy={y0 + 48} r={9} fill={K} /></g>;
  const top = (q: number) => yt + 8 + 26 * 4 * q * (1 - q), e = L + (R1 - L) * c;
  return <S bg="#f7f1e3"><path d={speckD(3, 900, 1, 2)} fill="#b9a988" opacity={0.3} /><ellipse cx={960} cy={960} rx={820} ry={38} fill="#e9dfc8" /><path d={arr(9, (i: number) => `M${150 + i * 210} ${1010 + (i % 2) * 14}h${80 + (i % 3) * 30}`).join('')} stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
    <g stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g transform={`translate(${-go} 0)`}><path d={`M${L} ${y0 - 7}H${L + 430}V${y0 + 7}H${L}Z`} fill="#fff" /></g><g transform={`translate(${go} 0)`}><path d={`M${R1} ${y0 - 7}H${R1 - 430}V${y0 + 7}H${R1}Z`} fill="#fff" /></g><path d={`M${770} ${y0 - 12 - (1 - a) * 300}H1150V${y0 + 12 - (1 - a) * 300}H770Z`} fill="#ffcf5c" opacity={cl(a * 2)} />
      {post(L, -1)}{post(R1, 1)}
      {c > 0.002 && <g><path d={arr(n + 1, (i: number) => { const q = i / n, x = L + (R1 - L) * q; return x <= e ? `M${x} ${top(q)}V${y0 - 30}` : ''; }).join('') + arr(9, (j: number) => pl(arr(25, (i: number) => { const q = (i / 24) * c, x = L + (R1 - L) * q; return [x, lerp(top(q), y0 - 30, j / 8)]; }))).join('')} strokeWidth={2.2} />
        <path d={pl([...arr(25, (i: number) => { const q = (i / 24) * c; return [L + (R1 - L) * q, top(q) - 14]; }), ...arr(25, (i: number) => { const q = ((24 - i) / 24) * c; return [L + (R1 - L) * q, top(q) + 14]; })], true)} fill="#fff" /><g transform={`translate(${e} ${(top(c) + y0) / 2 - 20})`} opacity={1 - win(c, 0.96, 1)}><rect x={-22 - 22 * (1 - c)} y={-(y0 - top(c)) / 2} width={44 + 44 * (1 - c)} height={y0 - top(c) - 6} rx={20} fill="#ff7a45" /><path d={`M-8 ${-(y0 - top(c)) / 2 + 20}V${(y0 - top(c)) / 2 - 30}`} strokeWidth={3} /></g></g>}
      <g transform={`translate(${960 + 300 * Math.sin(TAU * t)} ${330 - 90 * Math.abs(wave(t, 2))}) `} strokeWidth={5}><circle r={56} fill="#e8f16a" /><path d={holesD(0, 0, 56, t * TAU * 2, 0.5)} fill={K} stroke="none" /></g></g></S>;
};
