import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Sh = ({x, y, rx, ry = rx * 0.25, o = 0.5, c = '#000'}: A) => <><RG id={`sh${c.slice(1)}`} s={[[0.1, c, 1], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#sh${c.slice(1)})`} opacity={o} /></>;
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const HX = (() => { let d = ''; const s = 9; for (let j = -9; j < 10; j++) for (let i = -7; i < 8; i++) { const x = i * s * 1.732 + (j % 2 ? s * 0.866 : 0), y = j * s * 1.5; if (Math.abs(x) < 72 && Math.abs(y) < 108 - Math.max(0, Math.abs(x) - 50) * 0.9) d += pl(arr(6, (k: number) => [x + s * 0.86 * Math.cos(Math.PI / 6 + (k * Math.PI) / 3), y + s * 0.86 * Math.sin(Math.PI / 6 + (k * Math.PI) / 3)]), true); } return d; })();
export const P0303PaddleAnatomy = () => {
  const t = useT(), k = 0.5 + 0.5 * Math.cos(TAU * t), e = ease(k), sp = lerp(13, 205, e), SK = 'matrix(.72 -.3 0 1.0 0 0)', at = (i: number) => `translate(${700 + (i - 2) * sp} ${462 + (i - 2) * sp * 0.2}) scale(2.3) ${SK}`;
  const sl = (i: number, f: A, ed: string, th: number, ch?: A) => <g key={i} transform={at(i)}><path d={PADS[0]} fill={ed} transform={`translate(${th} ${th * 0.55})`} /><path d={PADS[0]} fill={ed} transform={`translate(${th * 0.5} ${th * 0.28})`} /><path d={PADS[0]} fill={f} stroke={ed} strokeWidth={1.5} />{ch}</g>;
  return <S bg="#dfe5ea"><defs><LG id="bg" s={['#f4f7f9', '#cfd8e0']} /><pattern id="tw" width={10} height={10} patternUnits="userSpaceOnUse"><rect width={10} height={10} fill="#22262e" /><path d="M0 0h5v5H0ZM5 5h5v5H5Z" fill="#343b47" /><path d="M0 1.5h5M0 3.5h5M5 6.5h5M5 8.5h5" stroke="#49525f" strokeWidth={0.6} /></pattern></defs><R f="url(#bg)" /><Sh x={740} y={990} rx={720} ry={56} o={0.3} c="#22303c" />
    {sl(4, 'url(#tw)', '#0f1217', 4)}{sl(3, '#f2f5f0', '#b9c2bb', 13, <path d={HX} fill="#c3d0c6" stroke="#9fb0a4" strokeWidth={0.8} />)}{sl(2, 'url(#tw)', '#0f1217', 4)}
    <g transform={at(1)}><path d={PADS[0]} fill="none" stroke="#8fb51c" strokeWidth={15} transform="translate(4 2)" /><path d={PADS[0]} fill="none" stroke="#c6f03a" strokeWidth={11} /></g>
    <g transform={at(0)}><path d={PADS[0]} fill="#ffffff" opacity={0.18 + 0.25 * (1 - e)} /><path d="M-60 40L0 -40L60 40V66L0 -14L-60 66Z" fill="#c6f03a" /><path d="M-60 76L0 -4L60 76V88L0 8L-60 88Z" fill="#8fb51c" /><path d={PADS[0]} fill="none" stroke="#9fb0c0" strokeWidth={1.5} strokeDasharray="5 4" /></g>
    <g transform={`translate(0 ${44 * e}) ${at(2)}`}><path d="M-17 116H17V214Q17 222 8 222H-8Q-17 222 -17 214Z" fill="#0f1217" transform="translate(5 3)" /><path d="M-17 116H17V214Q17 222 8 222H-8Q-17 222 -17 214Z" fill="#2b313c" /><path d={arr(8, (i: number) => `M-17 ${130 + i * 11}L17 ${121 + i * 11}`).join('')} stroke="#c6f03a" strokeWidth={2.2} /></g>
    {[0, 1, 2, 3, 4].map((i) => { const x = 700 + (i - 2) * sp + 90, y = 462 + (i - 2) * sp * 0.2 - 292 - 6; return <g key={i} opacity={win(k, 0.5, 0.85)}><path d={`M${x} ${y}V${150 - (i % 2) * 40}`} stroke="#5b6b79" strokeWidth={3} strokeDasharray="4 9" strokeLinecap="round" /><circle cx={x} cy={138 - (i % 2) * 40} r={13} fill={['#c6f03a', '#8fb51c', '#22262e', '#b9c2bb', '#22262e'][i]} stroke="#fff" strokeWidth={5} /></g>; })}
    {(() => { const y = 700 - Math.abs(wave(t, 2)) * 190; return <><Sh x={1590} y={890} rx={130} ry={18} o={0.35} c="#22303c" /><Ball x={1590} y={y + 90} r={92} c="#dff03a" a={t * TAU} b={0.4} /></>; })()}</S>;
};
