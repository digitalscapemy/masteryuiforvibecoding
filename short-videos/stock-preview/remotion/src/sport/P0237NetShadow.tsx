import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };

const TX = [speckD(11, 6000, 1, 3.4), speckD(12, 6000, 1, 3.2), speckD(13, 2600, 1, 2.4)];
export const P0237NetShadow = () => {
  const t = useT(), x = -260 + fr(t + 0.3) * 2500, y = 690 - (x - 960) * 0.16, r = 118, sl = wave(t, 1) * 46, ang = (x / r);
  const M = (k: number) => arr(34, (i: number) => `M${i * 74 - 300 + sl} ${-60}L${i * 74 - 700 + sl * 1.3} 520`).join('') + arr(9, (j: number) => `M${-700 + sl} ${-60 + j * 66 + wave(t, 1, j * 0.05) * 5}L2400 ${-150 + j * 66 + wave(t, 1, j * 0.05 + 0.2) * 5}`).join('');
  return <S bg="#1f63c9"><defs><LG id="bg" s={['#2f7be0', '#1d5dbf', '#1a50a8']} x={0.6} /></defs><R f="url(#bg)" /><path d={TX[0]} fill="#5b9bf0" opacity={0.5} /><path d={TX[1]} fill="#123f8c" opacity={0.5} /><path d="M-40 905L1960 585V668L-40 992Z" fill="#fbfdff" /><path d={speckD(21, 900, 1, 3, [0, 580, W, 420])} fill="#1d5dbf" opacity={0.35} />
    <g stroke="#0a2a66" fill="none" opacity={0.5}><path d={M(0)} strokeWidth={7} /></g><path d={`M-40 ${462 + sl * 0.4}L1960 ${372 + sl * 0.4}V${438 + sl * 0.4}L-40 ${530 + sl * 0.4}Z`} fill="#0a2a66" opacity={0.5} />
    <ellipse cx={x + 96} cy={y + 86} rx={178} ry={92} fill="#08225a" opacity={0.28} transform={`rotate(32 ${x + 96} ${y + 86})`} /><ellipse cx={x + 84} cy={y + 74} rx={158} ry={82} fill="#08225a" opacity={0.42} transform={`rotate(32 ${x + 84} ${y + 74})`} />
    <g transform={`rotate(-9 ${x} ${y})`}><RG id="bb" s={['#fffbd0', '#ffe93b', '#f2c414', '#a3770a']} c={[0.34, 0.28, 0.8]} /><circle cx={x} cy={y} r={r} fill="url(#bb)" />{(() => { const pts = arr(40, (i: number) => { const v = 1 - (2 * (i + 0.5)) / 40, q = Math.sqrt(1 - v * v), th = i * 2.399963, X0 = q * Math.cos(th), Z0 = q * Math.sin(th), c = Math.cos(ang), s = Math.sin(ang), X = X0 * c + Z0 * s, Z = -X0 * s + Z0 * c; return Z < 0.06 ? '' : ell(x + X * r * 0.985, y + v * r * 0.985, Math.max(0.5, 13.5 * Z), 13.5, Math.atan2(v, X)); }).join(''); return <><path d={pts} fill="#fff3a0" transform="translate(2.5 3)" /><path d={pts} fill="#6b4d08" /></>; })()}</g>
    <path d={TX[2]} fill="#ffffff" opacity={0.1} /></S>;
};
