import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

export const P0275MetronomePaddle = () => {
  const t = useT(), k = 5, a = 34 * Math.sin(TAU * k * t), G = '#d9b25a', bx = 960 + 560 * Math.sin(TAU * k * t), hop = Math.abs(Math.cos(TAU * k * t));
  return <S bg="#0d1512"><defs><LG id="bg" s={['#0f3b30', '#0b201b', '#070d0b']} /><LG id="gd" s={['#f8e3a4', '#d9b25a', '#8f6a24']} /><LG id="bk" s={['#1c2420', '#0a0f0d']} /></defs><R f="url(#bg)" />{arr(25, (i: number) => { const q = Math.PI + (i / 24) * Math.PI; return <path key={i} d={`M960 900L${960 + Math.cos(q) * 1300} ${900 + Math.sin(q) * 1300}L${960 + Math.cos(q + 0.065) * 1300} ${900 + Math.sin(q + 0.065) * 1300}Z`} fill={i % 2 ? '#14503f' : '#103f33'} opacity={0.55} />; })}{[520, 640, 760].map((r, i) => <path key={i} d={`M${960 - r} 900A${r} ${r} 0 0 1 ${960 + r} 900`} stroke={G} strokeWidth={i === 1 ? 7 : 2.5} fill="none" opacity={0.75} />)}{arr(21, (i: number) => { const q = Math.PI + (i / 20) * Math.PI, L = pulse(t * k * 2, 0.5 - Math.sin(0) * 0, 0.2); return <circle key={i} cx={960 + Math.cos(q) * 700} cy={900 + Math.sin(q) * 700} r={9} fill={G} opacity={0.35 + 0.65 * gs((q - Math.PI * 1.5) * 57.3 - a * 2.2, 14)} />; })}
    <rect y={900} width={W} height={180} fill="#070d0b" /><path d="M0 900H1920V910H0Z" fill="url(#gd)" /><path d="M0 926H1920" stroke={G} strokeWidth={2.5} opacity={0.6} /><path d={arr(41, (i: number) => `M${i * 48} 1080V${980 - (i % 2) * 26}l24 -24l24 24V1080`).join('')} stroke={G} strokeWidth={2} fill="none" opacity={0.35} />
    <path d="M700 900L800 330Q812 280 860 280H1060Q1108 280 1120 330L1220 900Z" fill="url(#bk)" stroke="url(#gd)" strokeWidth={9} /><path d="M790 860L862 380H1058L1130 860Z" fill="#12352b" stroke={G} strokeWidth={4} />{arr(11, (i: number) => <path key={i} d={`M960 820L${960 + Math.sin((-34 + i * 6.8) * 0.01745) * 400} ${820 - Math.cos((-34 + i * 6.8) * 0.01745) * 400}`} stroke={G} strokeWidth={2} opacity={0.4} />)}<path d={arr(9, (i: number) => `M${944 - (i % 3 ? 0 : 12)} ${420 + i * 42}h${32 + (i % 3 ? 0 : 24)}`).join('')} stroke={G} strokeWidth={4} opacity={0.7} /><path d="M670 900L690 850H1230L1250 900Z" fill="url(#gd)" /><path d="M896 280L916 236H1004L1024 280Z" fill="url(#gd)" />
    <g transform={`rotate(${a} 960 820)`}><rect x={954} y={340} width={12} height={480} fill="url(#gd)" /><g transform="translate(960 300) scale(.95)"><path d={PADS[0]} fill="#0f3b30" stroke="url(#gd)" strokeWidth={10} /><path d="M0 -96L44 -20L0 84L-44 -20Z" fill="none" stroke={G} strokeWidth={6} /><path d="M0 -60L24 -16L0 42L-24 -16Z" fill={G} /></g><g transform="translate(960 560)"><path d="M-36 -24H36L26 30H-26Z" fill="url(#gd)" /></g></g><circle cx={960} cy={820} r={30} fill="url(#gd)" /><circle cx={960} cy={820} r={12} fill="#0a0f0d" />
    <ellipse cx={bx} cy={903} rx={34 - 12 * hop} ry={6} fill="#000" opacity={0.6} /><Ball x={bx} y={864 - 210 * hop ** 1.4} r={36} c="#f2d35a" a={Math.sin(TAU * k * t) * 7} b={0.4} /></S>;
};
