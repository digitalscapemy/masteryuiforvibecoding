import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const Paddle = ({x = 0, y = 0, s = 1, r = 0, sx = 1, c = '#2456d8', c2 = '#ffffff', edge = '#15181f', grip = '#22262e', v = 0, art = 'band', flat, line, children}: A) => { const id = `pd${c.slice(1)}`, k = `pc${v}`; return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`}>{!flat && <LG id={id} s={[mix(c, '#ffffff', 0.28), c, mix(c, '#000000', 0.25)]} x={1} />}<clipPath id={k}><path d={PADS[v]} /></clipPath>
    <rect x={-15} y={104} width={30} height={118} rx={7} fill={grip} stroke={line} strokeWidth={line ? 5 : 0} /><path d={arr(7, (i: number) => `M-15 ${138 + i * 12}L15 ${128 + i * 12}`).join('')} stroke={mix(grip, '#ffffff', 0.22)} strokeWidth={2.5} /><rect x={-18} y={214} width={36} height={11} rx={5} fill={edge} /><rect x={-15} y={118} width={30} height={8} fill={c2} />
    <path d={PADS[v]} fill={flat ? c : `url(#${id})`} />
    <g clipPath={`url(#${k})`}>{art === 'band' ? <path d="M-90 30L90 -40V-10L-90 60ZM-90 74L90 4V14L-90 84Z" fill={c2} /> : art === 'ring' ? <><circle r={46} fill="none" stroke={c2} strokeWidth={14} /><circle r={16} fill={c2} /></> : art === 'split' ? <path d="M-90 -130H10L-30 130H-90Z" fill={c2} /> : art === 'chev' ? <path d="M-90 20L0 -50L90 20V50L0 -20L-90 50ZM-90 80L0 10L90 80V96L0 26L-90 96Z" fill={c2} /> : art === 'dots' ? <path d={arr(35, (i: number) => ell(-60 + (i % 5) * 30, -90 + Math.floor(i / 5) * 30, 7 - Math.floor(i / 5) * 0.8, 7 - Math.floor(i / 5) * 0.8)).join('')} fill={c2} /> : art === 'sun' ? <><circle cy={60} r={44} fill={c2} /><path d={arr(9, (i: number) => { const q = Math.PI * (1 + i / 8); return `M${Math.cos(q) * 56} ${60 + Math.sin(q) * 56}L${Math.cos(q) * 200} ${60 + Math.sin(q) * 200}`; }).join('')} stroke={c2} strokeWidth={9} /></> : null}{children}</g>
    <path d={PADS[v]} fill="none" stroke={edge} strokeWidth={7} /></g>); };

export const P0251DinkArc = () => {
  const t = useT(), NX = 960, GY = 860, k = 4, q = t * k, i = Math.floor(q) % 2, u = q % 1, X = (v: number, g: number) => NX + (g ? -1 : 1) * lerp(-470, 470, v), Hh = (v: number) => v < 0.78 ? 150 * (1 - v / 0.78) + 4 * 330 * (v / 0.78) * (1 - v / 0.78) : 150 * ((v - 0.78) / 0.22) + 4 * 46 * ((v - 0.78) / 0.22) * (1 - (v - 0.78) / 0.22), bx = X(u, i), by = GY - 26 - Hh(u);
  const pd = (g: number) => { const near = Math.exp(-(((i === (g < 0 ? 0 : 1) ? u : 1 - u) / 0.16) ** 2)); return <g key={g} transform={`translate(${NX + g * (555 - near * 34)} ${GY - 156 - near * 10}) rotate(${g * (62 - near * 30)})`}><Paddle s={0.78} c={g < 0 ? '#ff7a4d' : '#2fc4b2'} flat edge={g < 0 ? '#c94e27' : '#14877a'} art="chev" c2="#f4ffe0" grip="#123c31" /></g>; };
  return <S bg="#0f4a3c"><defs><LG id="bg" s={['#0c3f34', '#146350']} /></defs><R f="url(#bg)" /><circle cx={NX} cy={GY} r={720} fill="#186f59" opacity={0.55} /><circle cx={NX} cy={GY} r={540} fill="#1d8067" opacity={0.5} /><circle cx={NX} cy={GY} r={360} fill="#249479" opacity={0.45} />
    <rect y={GY} width={W} height={220} fill="#0a352b" /><rect x={130} y={GY} width={1660} height={26} fill="#c6f24a" /><rect x={NX - 440} y={GY} width={880} height={26} fill="#f4ffe0" /><rect x={NX - 440} y={GY + 26} width={880} height={12} fill="#9fb98f" /><rect x={130} y={GY + 26} width={1660} height={12} fill="#8fb52f" />
    {[0, 1].map((g) => <path key={g} d={arr(33, (j: number) => { const v = j / 32; return ell(X(v, g), GY - 26 - Hh(v), 4.5, 4.5); }).join('')} fill="#f4ffe0" opacity={0.2} />)}
    {arr(18, (j: number) => { const v = u - (j + 1) * 0.02; return v > 0 ? <circle key={j} cx={X(v, i)} cy={GY - 26 - Hh(v)} r={17 * (1 - j / 18)} fill="#e9ff6a" opacity={0.5 * (1 - j / 18)} /> : null; })}
    <rect x={NX - 9} y={GY - 232} width={18} height={232} fill="#082a22" /><rect x={NX - 15} y={GY - 244} width={30} height={26} rx={6} fill="#f4ffe0" /><ellipse cx={NX} cy={GY + 2} rx={44} ry={7} fill="#082a22" />
    {pd(-1)}{pd(1)}<ellipse cx={bx} cy={GY + 8} rx={30 - Hh(u) * 0.03} ry={6} fill="#082a22" opacity={0.5} /><Ball x={bx} y={by} r={29} c="#e9ff4a" a={t * TAU * 3} b={t * TAU * 2} />
    {(() => { const r = cl((u - 0.78) * 6), x = X(0.78, i); return u > 0.78 && r < 1 ? <path d={`M${x - 40 - 60 * r} ${GY - 6}l-16 -14M${x + 40 + 60 * r} ${GY - 6}l16 -14M${x - 22 - 30 * r} ${GY - 22 - 20 * r}l-8 -18M${x + 22 + 30 * r} ${GY - 22 - 20 * r}l8 -18`} stroke="#f4ffe0" strokeWidth={7} strokeLinecap="round" opacity={1 - r} /> : null; })()}</S>;
};
