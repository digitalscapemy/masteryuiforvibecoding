import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
const Ball = ({x = 0, y = 0, r = 40, c = '#d9f03a', a = 0, b = 0, n = 40, hole, flat, line, o}: A) => { const id = 'bl' + c.slice(1), d = holesD(x, y, r, a, b, n); return (
  <g opacity={o}>{!flat && <RG id={id} s={[mix(c, '#ffffff', 0.75), mix(c, '#ffffff', 0.15), c, mix(c, '#1a1408', 0.45)]} c={[0.36, 0.3, 0.75]} />}
    <circle cx={x} cy={y} r={r} fill={flat ? c : `url(#${id})`} stroke={line} strokeWidth={line ? r * 0.07 : 0} />
    {!flat && <path d={d} fill={mix(c, '#ffffff', 0.55)} transform={`translate(${r * 0.014} ${r * 0.02})`} />}
    <path d={d} fill={hole ?? mix(c, '#1c1a08', 0.72)} /></g>); };

export const P0264BallSquash = () => {
  const t = useT(), u = fr(t + 0.5), d = Math.abs(u - 0.5), c = Math.exp(-((d / 0.1) ** 2)), gap = Math.max(0, d - 0.06) * 1500, sq = 1 - 0.3 * c, r = 235, PX = 820, flex = 26 * c, x = PX + 20 - flex + r * sq + gap, sh = cl((u - 0.5) / 0.4);
  const face = (o: number) => `M${PX - o} -40Q${PX - o - flex * 2} 540 ${PX - o} 1120`;
  return <S bg="#0c0d12"><defs><RG id="bg" s={['#3a3f52', '#171922', '#0a0b0f']} c={[0.68, 0.45, 0.6]} /><LG id="ed" s={['#0e1016', '#3a3f4b', '#14161d']} x={1} y={0} /><pattern id="cb" width={44} height={44} patternUnits="userSpaceOnUse"><rect width={44} height={44} fill="#16181f" /><path d="M0 0h22v22H0ZM22 22h22v22H22Z" fill="#252932" /><path d="M0 5h22M0 11h22M0 17h22M22 27h22M22 33h22M22 39h22" stroke="#343a46" strokeWidth={2} /><path d="M27 0v22M33 0v22M39 0v22M5 22v22M11 22v22M17 22v22" stroke="#2b303b" strokeWidth={2} /></pattern></defs><R f="url(#bg)" />
    {arr(5, (i: number) => { const k = sh - i * 0.07; return k > 0 && k < 1 ? <ellipse key={i} cx={PX + 20} cy={540} rx={120 + k * 700} ry={240 + k * 700} fill="none" stroke="#ffe86a" strokeWidth={5 * (1 - k)} opacity={(1 - k) * 0.5} /> : null; })}
    <path d={`${face(0)}L${PX - 620} 1120L${PX - 470} -40Z`} fill="url(#cb)" /><path d={`${face(0)}L${PX - 620} 1120L${PX - 470} -40Z`} fill="url(#ed)" opacity={0.45} />
    {arr(5, (i: number) => { const k = fr(i / 5 + t * 3), a = c * (1 - k) + 0; return <ellipse key={i} cx={PX - 150 - k * 150} cy={540} rx={30 + k * 130} ry={110 + k * 420} fill="none" stroke="#ffe86a" strokeWidth={5} opacity={a * 0.6} />; })}<path d={`${face(0)}L${PX + 24} 1120Q${PX + 24 - flex * 2} 540 ${PX + 24} -40Z`} fill="#eef1f6" /><path d={`${face(-24)}`} stroke="#8b93a3" strokeWidth={6} fill="none" /><path d={`${face(0)}`} stroke="#c6cede" strokeWidth={4} fill="none" />
    <ellipse cx={PX + 30 - flex} cy={540} rx={10 + 6 * c} ry={190 * c} fill="#ffe86a" opacity={c * 0.7} />
    <g transform={`translate(${x} 540) scale(${sq} ${1 + 0.15 * c})`}><Ball r={r} c="#f2e22e" a={0.9} b={0.35 + (u - 0.5) * 1.2} /><path d="M-140 -130A190 190 0 0 1 20 -190" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.6} /></g>
    {arr(34, (i: number) => { const r0 = mulberry32(i + 9), a = (r0() - 0.5) * 2.6, v = 180 + r0() * 560, k = cl((u - 0.5) / 0.45), w = 3 + r0() * 6; return k > 0 ? <circle key={i} cx={PX + 40 + Math.cos(a) * v * k} cy={540 + Math.sign(a) * 200 + Math.sin(a) * v * k} r={w * (1 - k * 0.5)} fill={i % 3 ? '#fff6b0' : '#ffffff'} opacity={(1 - k) * 0.9} /> : null; })}<Vig c="#000" o={0.55} /></S>;
};
