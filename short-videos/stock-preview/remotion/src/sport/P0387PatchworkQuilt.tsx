import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];

export const P0387PatchworkQuilt = () => {
  const t = useT(), Q = 240, C = [['#d9695a', '#f6e2cf'], ['#4f7fa0', '#e4eef2'], ['#e0aa4a', '#fbf0d4'], ['#6f9a6a', '#e8f0dc'], ['#8f6a94', '#f0e4f0']];
  const sq = (i: number, j: number) => { const k = (i * 3 + j * 2 + ((i * j) % 3)) % 6, [c, l] = C[(i + j * 2) % 5], c2 = C[(i * 2 + j + 1) % 5][0], x = i * Q, y = j * Q - 60, d = 7 * wave(t, 1, (i + j * 0.7) / 9); return <g key={`${i}${j}`} transform={`translate(${x + 120} ${y + 120}) rotate(${0.9 * wave(t, 1, (i - j) / 7)}) scale(${1 + 0.018 * wave(t, 1, (i + j) / 8)}) translate(-120 -120)`}><rect x={-3} y={-3} width={Q + 6} height={Q + 6} fill={k === 0 || k === 2 ? l : c} />
    {k === 0 && <g transform={`translate(120 104) rotate(${24 + d}) scale(.72)`}><path d={PADS[0]} fill={c} stroke={mix(c, '#000000', 0.25)} strokeWidth={5} /><path d={PADS[0]} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="12 9" transform="scale(.88)" /><path d="M-15 104H15V196H-15Z" fill={c2} /></g>}
    {k === 1 && <g>{arr(5, (a: number) => arr(5, (b: number) => <circle key={`${a}${b}`} cx={24 + a * 48} cy={24 + b * 48} r={11} fill={l} />))}</g>}
    {k === 2 && <g transform={`translate(120 120) rotate(${d * 2})`}><circle r={84} fill={c} stroke={mix(c, '#000000', 0.25)} strokeWidth={5} /><path d={holesD(0, 0, 76, 0.5, 0.4, 22, 0.15)} fill={l} /><circle r={74} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="12 9" /></g>}
    {k === 3 && <g>{arr(5, (a: number) => <g key={a}><rect x={a * 48} y={0} width={24} height={Q} fill={l} opacity={0.45} /><rect x={0} y={a * 48} width={Q} height={24} fill={l} opacity={0.45} /></g>)}</g>}
    {k === 4 && <g><path d="M0 0H120V120ZM240 0V120H120ZM240 240H120V120ZM0 240V120H120Z" fill={l} /><path d="M120 0V120H240ZM240 120H120V240ZM120 240V120H0ZM0 120H120V0Z" fill={c2} opacity={0.35} /></g>}
    {k === 5 && <g>{arr(7, (a: number) => <path key={a} d={`M${-20 + a * 44} 0q24 30 0 60t0 60t0 60t0 60`} stroke={l} strokeWidth={9} fill="none" />)}</g>}
    <rect x={12} y={12} width={Q - 24} height={Q - 24} fill="none" stroke="#fffdf6" strokeWidth={4} strokeDasharray="14 10" opacity={0.85} /><path d={`M0 0H${Q}V12H12V${Q}H0Z`} fill="#fff" opacity={0.2} /><path d={`M${Q} ${Q}H0V${Q - 12}H${Q - 12}V0H${Q}Z`} fill="#3a2418" opacity={0.2} /></g>; };
  return <S bg="#8a5a44"><defs><LG id="w" u={[fr(t) * 960, 0, fr(t) * 960 + 820, 500]} s={['#2a160c', '#ffffff', '#2a160c']} o={[0.3, 0.26, 0.3]} /><pattern id="w2" width={960} height={585} patternUnits="userSpaceOnUse"><rect width={960} height={585} fill="none" /></pattern></defs>{arr(5, (j: number) => arr(8, (i: number) => sq(i, j)))}{arr(13, (i: number) => { const x = -900 + i * 240 + fr(t) * 480, s = i % 2 ? '#fff6e4' : '#2a160c'; return <path key={i} d={`M${x} -40C${x + 120} 300 ${x + 40} 640 ${x + 240} 1120h120C${x + 160} 640 ${x + 240} 300 ${x + 120} -40Z`} fill={s} opacity={i % 2 ? 0.11 : 0.13} />; })}<path d={speckD(387, 2400, 1, 2.6)} fill="#2a160c" opacity={0.16} /><path d={speckD(388, 1800, 1, 2.4)} fill="#fff" opacity={0.2} /><Vig c="#1d0e06" o={0.35} /></S>;
};
