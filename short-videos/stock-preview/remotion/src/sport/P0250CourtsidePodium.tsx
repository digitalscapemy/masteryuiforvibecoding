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

export const P0250CourtsidePodium = () => {
  const t = useT(), hp = (ph: number, k = 3) => { const u = fr(t * k + ph); return u < 0.72 ? Math.sin((Math.PI * u) / 0.72) : 0; }, sq = (h: number, ph: number) => { const u = fr(t * 3 + ph); return h > 0.02 ? 1 + 0.05 * h : 1 - 0.14 * Math.sin((Math.PI * (u - 0.72)) / 0.28); };
  const B0 = [[960, 560, '#ffd23f', 0, 210], [640, 660, '#dfe7f0', 0.33, 120], [1280, 710, '#f0945a', 0.66, 90]];
  return <S bg="#8ecdf2"><defs><LG id="bg" s={['#5fb4ea', '#a8dcf6', '#dff3fb']} /><LG id="fl" s={['#3f86d6', '#2a62b0']} />{[['y', '#ffe27a', '#f2b52c'], ['w', '#ffffff', '#cfdbe8'], ['o', '#ffb98a', '#e0783c']].map(([i, a, b]) => <LG key={i} id={`p${i}`} s={[a, b]} />)}</defs><R f="url(#bg)" />{[[260, 200, 1], [1600, 160, 1.2], [1180, 90, 0.7]].map(([x, y, k], i) => <g key={i} transform={`translate(${x + wave(t, 1, i / 3) * 24} ${y}) scale(${k})`}><path d="M-130 30Q-160 -20 -96 -28Q-84 -84 -20 -66Q30 -104 72 -52Q136 -56 134 0Q150 34 110 36H-110Z" fill="#fff" /><path d="M-110 36Q-140 20 -128 0Q-60 24 120 14Q140 30 110 36Z" fill="#d5ebf7" /></g>)}
    <rect y={820} width={W} height={260} fill="url(#fl)" /><path d="M0 838H1920V852H0Z" fill="#fff" /><path d="M-40 1080L230 820H262L40 1080Z" fill="#fff" />
    <g><rect x={60} y={560} width={26} height={290} rx={13} fill="#2a4a7a" /><rect x={1834} y={560} width={26} height={290} rx={13} fill="#2a4a7a" /><path d={arr(58, (i: number) => `M${86 + i * 30.7} 600V820`).join('') + arr(7, (j: number) => `M80 ${628 + j * 30}H1840`).join('')} stroke="#2a4a7a" strokeWidth={3.4} opacity={0.6} /><path d="M72 578Q960 612 1848 578V612Q960 646 72 612Z" fill="#ffffff" /></g>
    <Sh x={960} y={935} rx={660} ry={60} o={0.42} c="#0f2c5a" />
    {[[460, 740, 360, 190, 'w'], [1100, 790, 360, 140, 'o'], [770, 640, 380, 290, 'y']].map(([x, y, w, h, g]: A, i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={34} fill={`url(#p${g})`} /><rect x={x + 16} y={y + 12} width={w - 32} height={20} rx={10} fill="#fff" opacity={0.55} /><g transform={`translate(${x + w / 2} ${y + h / 2 + 14})`}>{arr(3 - [1, 2, 0][i], (k: number) => <circle key={k} cx={(k - (2 - [1, 2, 0][i]) / 2) * 44} r={15} fill={mix(['#9fb2c6', '#b3541f', '#c98a12'][i], '#ffffff', 0.1)} />)}</g></g>)}
    {B0.map(([x, y, c, ph, A0]: A, i) => { const h = hp(ph), k = sq(h, ph), by = y - h * A0; return <g key={i}><ellipse cx={x} cy={y + 82} rx={78 - h * 30} ry={12 - h * 4} fill="#3a2a10" opacity={0.35 - h * 0.2} /><g transform={`translate(${x} ${by + 82}) scale(${2 - k} ${k}) translate(0 -82)`}><Ball r={82} c={c} a={0.5 + i} b={0.4} n={36} /><ellipse cx={-22} cy={-8} rx={11} ry={h > 0.5 ? 4 : 14} fill="#2a2030" /><ellipse cx={26} cy={-8} rx={11} ry={h > 0.5 ? 4 : 14} fill="#2a2030" /><path d={`M-16 ${20}Q4 ${44 + h * 14} 24 20Z`} fill="#8a2a3a" /><circle cx={-42} cy={16} r={11} fill="#ff6f7f" opacity={0.45} /><circle cx={46} cy={16} r={11} fill="#ff6f7f" opacity={0.45} /></g></g>; })}
    {arr(16, (i: number) => { const r0 = mulberry32(i + 2), x = 420 + r0() * 1080, y = 120 + r0() * 430, k = Math.max(0, wave(t, 2, r0())); return <path key={i} d="M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z" fill={['#fff6c0', '#ffffff', '#ffd23f'][i % 3]} transform={`translate(${x} ${y}) scale(${k * (0.5 + r0() * 0.8)}) rotate(${t * 90 * 4})`} />; })}</S>;
};
