import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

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

export const P0277PopupHoles = () => {
  const t = useT(), C = ['#c8f04a', '#ff8f6b', '#6fc8f0', '#ffd35c', '#c79bf0'], rw = [[500, 3, 0.78], [690, 3, 0.94], [910, 3, 1.14]];
  return <S bg="#ff9dbb"><defs><LG id="bg" s={['#ffb3ca', '#ff86ab']} /><LG id="bd" s={['#4f8ff0', '#2c63c4']} /><RG id="hl" s={['#0f2450', '#1b3a78']} />{C.map((c) => <RG key={c} id={`c${c.slice(1)}`} s={[mix(c, '#ffffff', 0.6), c, mix(c, '#5a2a4a', 0.35)]} c={[0.36, 0.28, 0.85]} />)}</defs><R f="url(#bg)" />{arr(9, (i: number) => <path key={i} d={`M${i * 260 - 120} 0L${i * 260 + 10} 0L${i * 260 - 150} 420H${i * 260 - 280}Z`} fill="#ffc8d8" opacity={0.5} />)}
    <path d="M400 380H1520L1800 1010H120Z" fill="#b83a68" opacity={0.35} transform="translate(0 46)" /><path d="M392 372Q396 350 420 350H1500Q1524 350 1528 372L1816 1000V1060H104V1000Z" fill="#ffe3c2" /><path d="M104 1000H1816V1080H104Z" fill="#f2b98c" /><path d="M446 394H1474L1716 968H204Z" fill="url(#bd)" /><path d="M446 394H1474L1716 968H204ZM360 598H1560M288 770H1632M960 394V598M960 770V968" stroke="#fff" strokeWidth={13} fill="none" strokeLinejoin="round" />
    {rw.map(([y, n, s], r) => arr(n, (i: number) => { const x = 960 + (i - 1) * (330 + r * 74), id = r * 3 + i, ph = fr(t * 3 - ((id * 4) % 9) / 9), up = ph < 0.42 ? Math.sin((Math.PI * ph) / 0.42) ** 0.7 : 0, c = C[(id * 2) % 5], h = 190 * up, st = 1 + 0.12 * Math.sin((Math.PI * ph) / 0.21) * (ph < 0.42 ? 1 : 0); return <g key={id} transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={108} ry={40} fill="#fff" opacity={0.9} /><ellipse rx={94} ry={32} fill="url(#hl)" /><clipPath id={`k${id}`}><path d="M-200 -420H200V0H94A94 32 0 0 1 -94 0H-200Z" /></clipPath><g clipPath={`url(#k${id})`}><g transform={`translate(0 ${90 - h}) scale(${1 / Math.sqrt(st)} ${st})`}><circle r={80} fill={`url(#c${c.slice(1)})`} /><path d={holesD(0, 0, 80, id + 0.5, 0.5, 34, 0.1)} fill={mix(c, '#4a2050', 0.5)} opacity={0.5} /><ellipse cx={-25} cy={-14} rx={13} ry={17} fill="#fff" /><ellipse cx={25} cy={-14} rx={13} ry={17} fill="#fff" /><circle cx={-22} cy={-13} r={8} fill="#33203a" /><circle cx={22} cy={-13} r={8} fill="#33203a" /><path d="M-20 18Q0 48 20 18Z" fill="#8a2a48" /><circle cx={-48} cy={12} r={10} fill="#ff5f86" opacity={0.45} /><circle cx={48} cy={12} r={10} fill="#ff5f86" opacity={0.45} /></g></g><path d="M-94 0A94 32 0 0 0 94 0" stroke="#dfeaff" strokeWidth={7} fill="none" />{up > 0.9 && [-1, 1].map((g) => <path key={g} d={`M${g * 104} -150l${g * 34} -20M${g * 112} -104l${g * 40} 0M${g * 88} -192l${g * 22} -34`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}</g>; }))}</S>;
};
