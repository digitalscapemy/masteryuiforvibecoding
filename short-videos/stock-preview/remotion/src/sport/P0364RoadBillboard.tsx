import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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

export const P0364RoadBillboard = () => {
  const t = useT(), car = (q: number, y: number, k: number, g: number, c: string, key: A) => { const x = g > 0 ? lerp(-300, 2220, q) : lerp(2220, -300, q); return <g key={key} transform={`translate(${x} ${y}) scale(${g * k} ${k})`}><path d="M150 -40L620 -70V10L150 -20Z" fill="#fff0b0" opacity={0.1} /><ellipse cy={6} rx={170} ry={12} fill="#0d0820" opacity={0.5} /><path d="M-156 -12V-44Q-150 -60 -120 -62L-84 -64L-44 -104H54L104 -64L140 -56Q158 -50 156 -30V-12Z" fill={c} /><path d="M-72 -66L-38 -96H-2V-66ZM8 -96H48L82 -66H8Z" fill="#2b2350" /><circle cx={-94} cy={-8} r={24} fill="#15101f" /><circle cx={-94} cy={-8} r={11} fill="#9a90b8" /><circle cx={96} cy={-8} r={24} fill="#15101f" /><circle cx={96} cy={-8} r={11} fill="#9a90b8" /><path d="M142 -46h14v14h-14Z" fill="#fff6cf" /><path d="M-158 -46h10v14h-10Z" fill="#ff5a5a" /></g>; };
  return <S bg="#3a2466"><defs><LG id="sk" s={['#1d1244', '#5b2f86', '#c4568a', '#ffab6a']} /><LG id="bb" s={['#ffffff', '#efe9f4']} /><LG id="sl" s={['#fff6cf', '#fff6cf']} o={[0.75, 0]} y={-1} /><RG id="gl" s={['#ffe98a', '#ffe98a']} o={[0.35, 0]} /></defs><R f="url(#sk)" />{arr(70, (i: number) => <circle key={i} cx={(i * 337) % 1920} cy={(i * 113) % 380} r={1.4 + (i % 3) * 0.8} fill="#fff" opacity={0.5 + 0.4 * wave(t, 2, i * 0.19)} />)}
    <path d="M0 690L180 610H300L330 560H470L500 620L760 660L980 600H1120L1150 640L1500 650L1560 570H1700L1740 630L1920 650V860H0Z" fill="#6b2f6f" /><path d="M0 730Q480 690 960 724T1920 710V860H0Z" fill="#43205c" />
    {[[1480, 760, 1], [1830, 780, 1.3], [1330, 752, 0.6]].map(([x, y, k], i) => <path key={i} d="M-13 0V-150Q-13 -168 0 -168T13 -150V-90H34V-120Q34 -132 44 -132T54 -120V-78Q54 -62 38 -62H13V0ZM-13 -60H-34Q-50 -60 -50 -76V-108Q-50 -118 -42 -118T-34 -108V-84H-13Z" fill="#2a1444" transform={`translate(${x} ${y}) scale(${k})`} />)}
    <ellipse cx={1560} cy={440} rx={430} ry={340} fill="url(#gl)" /><path d="M1470 830L1520 640H1600L1650 830Z" fill="#2a1444" /><path d="M1500 660H1620V690H1500Z" fill="#8f6ab8" /><Ball x={1560} y={480} r={186} c="#f8e53a" a={t * TAU} b={0.3} /><path d="M1426 380A170 170 0 0 1 1520 318" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.6} />
    <path d="M330 860V600H366V860ZM984 860V600H1020V860Z" fill="#1d1030" /><path d={arr(6, (i: number) => `M330 ${610 + i * 42}L366 ${640 + i * 42}M984 ${610 + i * 42}L1020 ${640 + i * 42}`).join('')} stroke="#5b4680" strokeWidth={5} /><path d="M140 120H1210V600H140Z" fill="#1d1030" /><path d="M164 144H1186V576H164Z" fill="url(#bb)" /><path d="M164 144H1186V576H164Z" fill="#ffd0b0" opacity={0.12 + 0.05 * wave(t, 2)} />{[290, 520, 750, 980].map((x, i) => <g key={x}><path d={`M${x - 20} 620L${x - 130} 150H${x + 190}L${x + 60} 620Z`} fill="url(#sl)" opacity={0.28 + 0.06 * wave(t, 3, i * 0.2)} /><path d={`M${x + 20} 600V640`} stroke="#1d1030" strokeWidth={9} /><path d={`M${x - 24} 640L${x - 14} 614H${x + 54}L${x + 64} 640Z`} fill="#3a2a5a" /></g>)}<path d="M140 600H1210V618H140Z" fill="#3a2a5a" />
    <rect y={850} width={W} height={230} fill="#1d1733" /><path d="M0 850H1920V862H0Z" fill="#8f6ab8" opacity={0.7} /><path d="M0 1064H1920V1076H0Z" fill="#e9e0f4" /><path d={arr(13, (i: number) => `M${i * 160 + 20} 958h90v11h-90Z`).join('')} fill="#ffd35c" />
    {car(fr(t * 2 + 0.2), 938, 0.92, -1, '#4fb0c8', 'a')}{car(fr(t * 2 + 0.7), 938, 0.92, -1, '#e9a23a', 'b')}{car(fr(t * 2 + 0.05), 1046, 1.12, 1, '#e8506a', 'c')}{car(fr(t * 2 + 0.62), 1046, 1.12, 1, '#f4f0fa', 'd')}<Vig c="#0a0418" o={0.35} /></S>;
};
