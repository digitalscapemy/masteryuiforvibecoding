import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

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

export const P0255MatchPoint = () => {
  const t = useT(), a = 15 * wave(t, 2) + 5 * wave(t, 3, 0.2), r = 150, X = 960 + a * 3.4, sag = Math.abs(a) * 0.3, top = 640 + sag, y = top - r * Math.cos((a * Math.PI) / 300) + 4;
  const ty = (x: number) => 640 + ((x - 960) / 960) ** 2 * -26 + 16 * Math.exp(-(((x - X) / 200) ** 2)) + sag * 0.5, P0 = arr(41, (i: number) => i * 48);
  return <S bg="#07080c"><defs><RG id="bk" s={['#3a3f58', '#171a28', '#07080c']} c={[0.5, 0.4, 0.62]} /><LG id="bm" s={['#fff6d8', '#fff6d8']} o={[0.34, 0]} /><LG id="tp" s={['#ffffff', '#e9e6dc', '#a8a496']} /><LG id="nt" s={['#cfd4e0', '#4a5068', '#151824']} /></defs><R f="url(#bk)" />{arr(26, (i: number) => { const r0 = mulberry32(i + 4), x = r0() * W, y0 = 120 + r0() * 380; return <circle key={i} cx={x} cy={y0} r={16 + r0() * 38} fill={['#ffcf7a', '#8fb0ff', '#ffffff'][i % 3]} opacity={0.06 + 0.05 * (1 + wave(t, 1, r0()))} />; })}
    <path d="M820 -20L420 1080H1500L1100 -20Z" fill="url(#bm)" opacity={0.8 + 0.2 * pulse(fr(t * 4), 0.2, 0.12)} />
    <path d={P0.map((x: number) => `M${x - 8} ${ty(x) + 60}L${x - 8} 1090`).join('') + arr(40, (i: number) => `M${i * 48 + 16} ${ty(i * 48 + 16) + 60}V1090`).join('') + arr(12, (j: number) => pl(P0.map((x: number) => [x, ty(x) + 76 + j * 34]))).join('')} stroke="url(#nt)" strokeWidth={6} fill="none" opacity={0.85} />
    <path d={pl([...P0.map((x: number) => [x, ty(x)]), ...P0.slice().reverse().map((x: number) => [x, ty(x) + 74])], true)} fill="url(#tp)" /><path d={pl(P0.map((x: number) => [x, ty(x) + 9]))} stroke="#b9b4a4" strokeWidth={2.5} strokeDasharray="13 8" fill="none" /><path d={pl(P0.map((x: number) => [x, ty(x) + 64]))} stroke="#8f8a7a" strokeWidth={2.5} strokeDasharray="13 8" fill="none" /><ellipse cx={X + 8} cy={top + 14} rx={92} ry={13} fill="#3a3626" opacity={0.6} />
    <g transform={`rotate(${a} ${X} ${y})`}><Ball x={X} y={y} r={r} c="#f4e62c" a={1.1} b={0.5} /></g><path d={`M${X - 96} ${y - 66}A118 118 0 0 1 ${X - 10} ${y - 116}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.65} fill="none" />
    {arr(30, (i: number) => { const r0 = mulberry32(i + 70), x = 560 + r0() * 800 + wave(t, 1, r0()) * 30, y0 = fr(r0() - t) * 1000; return <circle key={i} cx={x} cy={y0} r={1.6 + r0() * 2.4} fill="#fff3cf" opacity={0.5 * Math.sin((Math.PI * y0) / 1000)} />; })}<Vig c="#000" o={0.75} /></S>;
};
