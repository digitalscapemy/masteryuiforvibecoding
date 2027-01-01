import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0337RosetteRibbon = () => {
  const t = useT(), CX = 960, CY = 450, br = (p: number) => 0.5 + 0.5 * Math.sin(TAU * (t * 1 + p));
  const ring = (R0: number, R1: number, n: number, rot: number, c: A, k: number) => <g key={k} transform={`translate(${CX} ${CY}) rotate(${rot})`}><path d={pl(arr(n * 2, (i: number) => { const a = (i / (n * 2)) * TAU, r = i % 2 ? R1 : R1 * 0.945; return [Math.cos(a) * r, Math.sin(a) * r]; }), true)} fill="#0c1f46" opacity={0.28} transform={`rotate(${-rot}) translate(9 14) rotate(${rot})`} />{arr(n * 2, (i: number) => { const a = (i / (n * 2)) * TAU, b = ((i + 1) / (n * 2)) * TAU, r1 = i % 2 ? R1 : R1 * 0.945, r2 = i % 2 ? R1 * 0.945 : R1; return <path key={i} d={pl([[Math.cos(a) * R0, Math.sin(a) * R0], [Math.cos(a) * r1, Math.sin(a) * r1], [Math.cos(b) * r2, Math.sin(b) * r2], [Math.cos(b) * R0, Math.sin(b) * R0]], true)} fill={c[i % 2]} stroke={c[i % 2]} strokeWidth={0.6} />; })}</g>;
  const tail = (g: number, c: A, a: number, L: number, k: A) => <g key={k} transform={`translate(${CX} ${CY}) rotate(${g * a + 2.5 * wave(t, 2, g * 0.2)})`}><path d={`M-70 0V${L}L0 ${L - 66}L70 ${L}V0Z`} fill="#0c1f46" opacity={0.25} transform="translate(8 12)" /><path d={`M-70 0V${L}L0 ${L - 66}L70 ${L}V0Z`} fill={c[0]} /><path d={`M0 0V${L - 66}L70 ${L}V0Z`} fill={c[1]} /><path d={`M-46 0V${L - 22}M46 0V${L - 22}`} stroke="#ffffff" strokeWidth={9} opacity={0.85} /></g>;
  return <S bg="#dfe9f7"><defs><RG id="bg" s={['#ffffff', '#e3edfa', '#b9cde9']} /></defs><R f="url(#bg)" />{arr(28, (i: number) => <path key={i} d={`M${CX} ${CY}L${CX + Math.cos((i / 28) * TAU) * 1500} ${CY + Math.sin((i / 28) * TAU) * 1500}L${CX + Math.cos(((i + 0.5) / 28) * TAU) * 1500} ${CY + Math.sin(((i + 0.5) / 28) * TAU) * 1500}Z`} fill="#ffffff" opacity={0.55} transform={`rotate(${-t * (360 / 28) * 2} ${CX} ${CY})`} />)}
    {tail(1, ['#1f5fc8', '#184c a3'.replace(' ', '')], -24, 560, 'a')}{tail(-1, ['#1f5fc8', '#184ca3'], -24, 560, 'b')}{tail(1, ['#f2b93a', '#d1952a'], 0, 600, 'c')}
    {ring(210, 356 + 22 * br(0), 30, t * 24, ['#2f74dc', '#1f58b4'], 1)}{ring(180, 290 + 20 * br(0.2), 26, -t * (360 / 26) * 2, ['#ffffff', '#d3dff0'], 2)}{ring(140, 226 + 16 * br(0.4), 22, t * (360 / 22) * 2, ['#f8ca52', '#dd9f2a'], 3)}
    <circle cx={CX + 6} cy={CY + 10} r={158} fill="#0c1f46" opacity={0.3} /><circle cx={CX} cy={CY} r={156} fill="#1f58b4" /><circle cx={CX} cy={CY} r={140} fill="none" stroke="#f8ca52" strokeWidth={5} strokeDasharray="14 9" transform={`rotate(${t * 46} ${CX} ${CY})`} /><circle cx={CX + 4} cy={CY + 7} r={110} fill="#0c1f46" opacity={0.35} /><circle cx={CX} cy={CY} r={110} fill="#f6ea5a" /><path d={`M${CX - 110} ${CY}A110 110 0 0 0 ${CX + 110} ${CY}A130 104 0 0 1 ${CX - 110} ${CY}Z`} fill="#dcc02c" /><path d={holesD(CX, CY, 107, t * TAU, 0.4, 34, 0.115)} fill="#1f3f7a" />
    {arr(22, (i: number) => { const r = mulberry32(i + 9), a = r() * TAU, d = 460 + r() * 440, x = CX + Math.cos(a) * d * 1.15, y = CY + 60 + Math.sin(a) * d * 0.62, s = 12 + r() * 16; return <g key={i} transform={`translate(${x} ${y + 14 * wave(t, 1, r())}) rotate(${t * 360 * (i % 2 ? 1 : -1) + r() * 360})`}><path d={`M0 ${-s}L${s * 0.3} ${-s * 0.3}L${s} 0L${s * 0.3} ${s * 0.3}L0 ${s}L${-s * 0.3} ${s * 0.3}L${-s} 0L${-s * 0.3} ${-s * 0.3}Z`} fill={['#f2b93a', '#2f74dc', '#ffffff'][i % 3]} /></g>; })}</S>;
};
