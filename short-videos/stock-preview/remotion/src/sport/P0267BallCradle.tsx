import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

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

export const P0267BallCradle = () => {
  const t = useT(), c = Math.cos(TAU * t * 5), aL = c > 0 ? 34 * c : 0, aR = c < 0 ? 34 * -c : 0, R0 = 78, L = 430, TY = 230, xs = arr(5, (i: number) => 960 + (i - 2) * R0 * 2), ang = (i: number) => (i === 0 ? aL : i === 4 ? -aR : 0);
  const C = ['#f2b52c', '#f6ead0', '#f2b52c', '#f6ead0', '#f2b52c'];
  const set = (rf: boolean) => xs.map((x, i) => <g key={`${i}${rf}`} transform={`translate(${x} ${TY}) rotate(${ang(i)})`}><path d={`M-26 0L0 ${L - R0 + 4}L26 0`} stroke="#c9ced6" strokeWidth={3} fill="none" /><rect x={-9} y={L - R0 - 8} width={18} height={14} rx={4} fill="#a8afba" /><Ball y={L} r={R0} c={C[i]} a={0.6 + i} b={0.4} /></g>);
  return <S bg="#efe7d8"><defs><LG id="bg" s={['#f8f2e6', '#e6dac4']} /><LG id="tb" s={['#5b3a26', '#2f1c12']} /><LG id="ch" s={['#ffffff', '#9aa3b0', '#eef1f5', '#6d7683', '#d9dee5']} x={1} y={0} /><LG id="ch2" s={['#ffffff', '#aab3bf', '#5d6673']} /><RG id="sp" s={['#ffffff', '#ffffff']} o={[0.9, 0]} /><clipPath id="tc"><rect y={790} width={W} height={290} /></clipPath><LG id="fd" s={['#3a2418', '#2f1c12']} o={[0.55, 1]} /></defs><R f="url(#bg)" /><ellipse cx={960} cy={430} rx={900} ry={460} fill="url(#sp)" />{arr(7, (i: number) => <rect key={i} x={i * 300 - 60} y={0} width={110} height={790} fill="#dccdb2" opacity={0.28} />)}
    <rect y={790} width={W} height={290} fill="url(#tb)" /><g clipPath="url(#tc)"><g transform="translate(0 1620) scale(1 -1)" opacity={0.5}>{set(true)}<path d="M500 222H1420V242H500ZM500 222H524V800H500ZM1396 222H1420V800H1396Z" fill="#8b94a1" /></g><rect y={790} width={W} height={290} fill="url(#fd)" /></g><path d="M0 790H1920" stroke="#a87448" strokeWidth={4} />
    <rect x={540} y={200} width={840} height={16} rx={8} fill="url(#ch2)" opacity={0.7} /><rect x={440} y={776} width={1040} height={40} rx={12} fill="#1d1a1c" /><rect x={452} y={780} width={1016} height={9} rx={4} fill="#6a6266" />
    {set(false)}<rect x={490} y={212} width={940} height={24} rx={12} fill="url(#ch2)" /><rect x={490} y={214} width={24} height={566} rx={12} fill="url(#ch)" /><rect x={1406} y={214} width={24} height={566} rx={12} fill="url(#ch)" /><circle cx={502} cy={224} r={19} fill="url(#ch2)" /><circle cx={1418} cy={224} r={19} fill="url(#ch2)" />
    {[1, -1].map((g) => { const k = Math.max(0, g * Math.cos(TAU * (t * 5 - 0.25)) ** 9); return null; })}</S>;
};
