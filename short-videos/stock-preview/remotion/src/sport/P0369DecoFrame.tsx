import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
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
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];

export const P0369DecoFrame = () => {
  const t = useT(), G = '#e0b85a', br = (p: number) => 0.55 + 0.45 * Math.sin(TAU * (t * 2 + p)), q4 = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  return <S bg="#0a0f0d"><defs><RG id="bg" s={['#16392f', '#0c1d18', '#060a08']} /><LG id="gd" u={[fr(t * 2) * 3840 - 960, 0, fr(t * 2) * 3840 + 0, 300]} s={['#b98a30', '#e0b85a', '#fff3c4', '#e0b85a', '#b98a30']} /></defs><R f="url(#bg)" /><path d={arr(10, (j: number) => arr(18, (i: number) => `M${i * 120 - 60 + (j % 2) * 60} ${j * 120 + 60}a60 60 0 0 1 120 0M${i * 120 - 40 + (j % 2) * 60} ${j * 120 + 60}a40 40 0 0 1 80 0M${i * 120 - 20 + (j % 2) * 60} ${j * 120 + 60}a20 20 0 0 1 40 0`).join('')).join('')} stroke={G} strokeWidth={1.8} fill="none" opacity={0.14} />
    {q4.map(([a, b], k) => <g key={k} transform={`translate(${a > 0 ? 0 : W} ${b > 0 ? 0 : H}) scale(${a} ${b})`}>{arr(13, (i: number) => { const r0 = (i / 12) * (Math.PI / 2), L = i % 2 ? 330 : 400; return <path key={i} d={`M0 0L${Math.cos(r0 - 0.03) * L} ${Math.sin(r0 - 0.03) * L}L${Math.cos(r0) * (L + 26)} ${Math.sin(r0) * (L + 26)}L${Math.cos(r0 + 0.03) * L} ${Math.sin(r0 + 0.03) * L}Z`} fill={mix('#7a5a1c', '#ffeeb4', br(i * 0.08 + k * 0.1))} />; })}<path d="M0 0H130A130 130 0 0 1 0 130Z" fill="#0c1d18" stroke="url(#gd)" strokeWidth={6} /><path d="M0 0H92A92 92 0 0 1 0 92Z" fill={G} /><path d="M0 0H64A64 64 0 0 1 0 64Z" fill="#0c1d18" /></g>)}
    <g fill="none" stroke="url(#gd)"><path d="M470 60H1450V120H1560V180H1740V330H1800V750H1740V900H1560V960H1450V1020H470V960H360V900H180V750H120V330H180V180H360V120H470Z" strokeWidth={9} /><path d="M490 84H1430V144H1540V204H1716V350H1776V730H1716V876H1540V936H1430V996H490V936H380V876H204V730H144V350H204V204H380V144H490Z" strokeWidth={3} /></g>
    <g transform="translate(960 150)"><path d="M-240 -66H240L190 60H-190Z" fill="#0c1d18" stroke="url(#gd)" strokeWidth={6} />{arr(15, (i: number) => { const a = Math.PI + (i / 14) * Math.PI; return <path key={i} d={`M0 60L${Math.cos(a) * 190} ${60 + Math.sin(a) * 120}`} stroke={G} strokeWidth={3} opacity={0.25 + 0.6 * br(i * 0.07)} />; })}</g>
    <g transform={`translate(960 196) scale(.86)`}>{[-1, 1].map((g) => <g key={g} transform={`rotate(${g * (36 + 3 * wave(t, 1))})`}><g transform="translate(0 -40)"><path d={PADS[0]} fill="#14503f" stroke="url(#gd)" strokeWidth={8} /><path d="M0 -92L50 -12L0 80L-50 -12Z" fill="none" stroke={G} strokeWidth={5} /><path d="M0 -52L26 -10L0 40L-26 -10Z" fill={G} /><path d="M-13 112H13V216H-13Z" fill="#0c1d18" stroke="url(#gd)" strokeWidth={6} /></g></g>)}<circle cy={-30} r={56} fill="#0c1d18" /><Ball y={-30} r={50} c="#eec85a" a={t * TAU * 2} b={0.4} /></g>
    {[-1, 1].map((g) => <g key={g} transform={`translate(${960 + g * 800} 540)`}>{[0, 1, 2].map((i) => <path key={i} d={`M0 ${-70 + i * 18}L${g * (36 - i * 9)} 0L0 ${70 - i * 18}L${-g * (36 - i * 9)} 0Z`} fill={i % 2 ? '#0c1d18' : G} opacity={0.5 + 0.5 * br(i * 0.2)} />)}</g>)}<g transform="translate(960 1008)">{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 74} -26L${i * 74 + 24} 0L${i * 74} 26L${i * 74 - 24} 0Z`} fill={i % 2 ? '#14503f' : G} stroke={G} strokeWidth={3} opacity={0.5 + 0.5 * br(i * 0.15)} />)}</g>
    {arr(20, (i: number) => { const r = mulberry32(i + 3), k = Math.max(0, wave(t, 2, r())) ** 2; return <path key={i} d="M0 -18Q2 -2 18 0Q2 2 0 18Q-2 2 -18 0Q-2 -2 0 -18Z" fill="#fff3c4" transform={`translate(${180 + r() * 1560} ${120 + r() * 840}) scale(${k * 1.2})`} />; })}</S>;
};
