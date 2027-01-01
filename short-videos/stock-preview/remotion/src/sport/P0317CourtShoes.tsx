import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const Sh0 = ({x, y, g, r, sq, c, c2}: A) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${g * 1} ${1 - sq * 0.06})`}><path d="M-250 0V-190C-240 -236 -196 -250 -150 -236L-70 -206C-40 -120 60 -100 160 -84C236 -70 268 -40 268 0Z" fill={c} stroke="#1a1026" strokeWidth={13} strokeLinejoin="round" /><path d="M-250 -130C-180 -150 -120 -120 -104 -60C-96 -30 -100 0 -100 0H-250Z" fill={c2} stroke="#1a1026" strokeWidth={9} /><path d="M268 0C268 -40 236 -70 160 -84C130 -60 126 -26 134 0Z" fill={c2} stroke="#1a1026" strokeWidth={9} /><path d="M-60 -60L20 -96L44 -64L-30 -24Z" fill="#fff" stroke="#1a1026" strokeWidth={8} strokeLinejoin="round" /><path d="M-262 -6H276Q284 46 252 52H-236Q-268 48 -262 -6Z" fill="#fff" stroke="#1a1026" strokeWidth={13} strokeLinejoin="round" /><path d="M-240 26H262" stroke={c2} strokeWidth={13} /><path d={arr(13, (i: number) => `M${-220 + i * 38} 52v13`).join('')} stroke="#1a1026" strokeWidth={15} />{[[-82, -190], [-48, -162], [-8, -140], [36, -124]].map(([a, b], i) => <g key={i}><path d={`M${a - 24} ${b + 6}L${a + 34} ${b - 26}`} stroke="#1a1026" strokeWidth={22} strokeLinecap="round" /><path d={`M${a - 24} ${b + 6}L${a + 34} ${b - 26}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>)}<path d="M-238 -196C-226 -228 -190 -234 -154 -222" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /></g>;
export const P0317CourtShoes = () => {
  const t = useT(), n = 4, q = t * n, dir = Math.sin(TAU * t * 1) , cyc = fr(q * 1), bx = 960 + 300 * Math.sin(TAU * t), v = Math.cos(TAU * t), op = Math.sin(TAU * t * 4), lf = Math.max(0, op) * 60, rf = Math.max(0, -op) * 60, gap = 300 - 46 * Math.cos(TAU * t * 4), sk = Math.max(0, Math.abs(Math.sin(TAU * t)) - 0.86) / 0.14;
  return <S bg="#8a3ffc"><defs><LG id="bg" s={['#a05cff', '#7428e8']} /></defs><R f="url(#bg)" /><path d={arr(20, (j: number) => arr(36, (i: number) => { const r = Math.max(0, 10 - j * 0.72); return r > 1 ? ell(i * 56 + (j % 2) * 28, j * 34 + 10, r, r) : ''; }).join('')).join('')} fill="#6a1fd8" opacity={0.6} /><path d="M0 780H1920V1080H0Z" fill="#c6f432" /><path d="M0 780H1920" stroke="#1a1026" strokeWidth={13} /><path d={arr(12, (i: number) => `M${i * 190 - 40} 830h${80 + (i % 3) * 30}M${i * 190 + 30} 1030h${60 + (i % 2) * 50}`).join('')} stroke="#9fc91c" strokeWidth={11} strokeLinecap="round" /><path d="M0 940H1920V970H0Z" fill="#fff" /><path d="M0 940H1920M0 970H1920" stroke="#1a1026" strokeWidth={7} />
    <ellipse cx={bx - gap} cy={878} rx={260 - lf} ry={19} fill="#1a1026" opacity={0.35} /><ellipse cx={bx + gap} cy={878} rx={260 - rf} ry={19} fill="#1a1026" opacity={0.35} />
    {arr(4, (i: number) => <path key={i} d={`M${bx - Math.sign(v) * (640 + i * 20)} ${600 + i * 66}h${-Math.sign(v) * (170 - i * 24) * Math.abs(v)}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={Math.abs(v)} />)}
    <Sh0 x={bx - gap} y={806 - lf} g={-1} r={-4 * v - lf * 0.1} sq={lf < 2 ? 1 : 0} c="#ffffff" c2="#ff5fa2" /><Sh0 x={bx + gap} y={806 - rf} g={1} r={-4 * v + rf * 0.1} sq={rf < 2 ? 1 : 0} c="#ffffff" c2="#ff5fa2" />
    {sk > 0 && (() => { const g = Math.sign(Math.sin(TAU * t)), x = bx + g * (gap + 250); return <g opacity={cl(sk * 3)} stroke="#1a1026" strokeWidth={9} strokeLinejoin="round"><path d={pl(arr(18, (i: number) => { const a = (i / 18) * TAU, r = (i % 2 ? 54 : 104) * (0.7 + 0.5 * sk); return [x + g * 50 + Math.cos(a) * r * 1.2, 800 + Math.sin(a) * r]; }), true)} fill="#fff" /><path d={pl(arr(18, (i: number) => { const a = (i / 18) * TAU + 0.1, r = (i % 2 ? 30 : 62) * (0.7 + 0.5 * sk); return [x + g * 50 + Math.cos(a) * r * 1.2, 800 + Math.sin(a) * r]; }), true)} fill="#ffd23f" /></g>; })()}
    {(() => { const h = Math.abs(Math.cos(TAU * t * 2)); return <g><circle cx={1700 - 1480 * (0.5 + 0.5 * Math.sin(TAU * t))} cy={430 - 210 * h} r={62} fill="#1a1026" /><Ball x={1694 - 1480 * (0.5 + 0.5 * Math.sin(TAU * t))} y={424 - 210 * h} r={58} flat c="#c6f432" hole="#1a1026" line="#1a1026" a={t * 20} b={0.4} n={26} hr={0.14} /></g>; })()}</S>;
};
