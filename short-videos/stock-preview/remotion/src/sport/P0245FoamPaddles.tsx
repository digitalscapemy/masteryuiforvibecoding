import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];

export const P0245FoamPaddles = () => {
  const t = useT(), C = ['#c6f432', '#ff5fa2', '#2f9bff', '#ffd23f', '#ffffff'], rows = [[560, 0.62, 13, 0], [720, 0.84, 10, 0.5], [920, 1.14, 8, 0.2], [1180, 1.5, 6, 0.7]];
  return <S bg="#3b1f8f"><defs><LG id="bg" s={['#2b1478', '#5a30c8']} /></defs><R f="url(#bg)" />{arr(18, (i: number) => <path key={i} d={`M960 1300L${960 + Math.cos((i / 18) * Math.PI + Math.PI + t * (Math.PI / 9)) * 1900} ${1300 + Math.sin((i / 18) * Math.PI + Math.PI + t * (Math.PI / 9)) * 1900}L${960 + Math.cos(((i + 0.5) / 18) * Math.PI + Math.PI + t * (Math.PI / 9)) * 1900} ${1300 + Math.sin(((i + 0.5) / 18) * Math.PI + Math.PI + t * (Math.PI / 9)) * 1900}Z`} fill="#6a3fe0" opacity={0.5} />)}
    {rows.map(([y, s, n, o]: A, r) => <g key={r}>{arr(n + 1, (i: number) => { const x = ((i + o) / n) * W - 20, q = TAU * (t * 2 - i / n * 1 - r * 0.12), a = Math.sin(q) * 24, up = Math.sin(q + 0.8) * 26 * s, c = C[(i * 2 + r) % 5], c2 = C[(i * 2 + r + 2) % 5]; return <g key={i} transform={`translate(${x} ${y + 120 * s - up}) rotate(${a}) scale(${s})`}><path d="M-34 60L-26 -70H26L34 60Z" fill={mix(c, '#1a0a50', 0.32)} /><g transform="translate(0 -170)"><path d={PADS[0]} transform="translate(11 9)" fill={mix(c, '#1a0a50', 0.45)} stroke={mix(c, '#1a0a50', 0.45)} strokeWidth={20} strokeLinejoin="round" /><path d={PADS[0]} fill={c} stroke={c} strokeWidth={20} strokeLinejoin="round" /><path d={PADS[0]} fill="none" stroke={mix(c, '#ffffff', 0.5)} strokeWidth={6} transform="scale(.9)" /><circle r={48} cy={-14} fill={c2} /><path d={holesD(0, -14, 48, 0.5 + i, 0.4, 26, 0.14)} fill={mix(c2, '#1a0a50', 0.6)} /></g></g>; })}<path d={`M0 ${y + 150 * s}H1920V${y + 260 * s}H0Z`} fill={['#2a1670', '#241260', '#1d0e50', '#160a40'][r]} /><path d={`M0 ${y + 150 * s}H1920v${9 * s}H0Z`} fill="#8a66ff" /></g>)}</S>;
};
