import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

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
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

export const P0297BucketToss = () => {
  const t = useT(), n = 6, BX = 1360, BY = 640, k = fr(t * n), sk = gs(k < 0.5 ? k : k - 1, 0.1);
  const throwB = arr(3, (j: number) => { const u = (k + j) / 2.4; if (u > 1) return null; const x = lerp(-80, BX, u), y = lerp(700, BY - 20, u) - 4 * 470 * u * (1 - u); return {x, y, u, j}; }).filter(Boolean) as A;
  const wire = `M${BX - 190} ${BY - 60}L${BX - 150} 950H${BX + 150}L${BX + 190} ${BY - 60}`;
  return <S bg="#cfe0cf"><defs><LG id="bg" s={['#dfeadb', '#bcd4bf']} /></defs><R f="url(#bg)" /><circle cx={360} cy={260} r={130} fill="#f7ead0" /><path d="M0 560Q300 420 640 520T1260 480T1920 540V760H0Z" fill="#a3c2a5" /><path d="M0 640Q420 540 840 620T1920 600V800H0Z" fill="#8bb090" /><path d={arr(60, (i: number) => { const r = mulberry32(i); return `M${r() * W} ${600 + r() * 110}q20 ${-16 + r() * 8} ${44 + r() * 30} 0`; }).join('')} stroke="#b9d3b6" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M0 730H1920V1080H0Z" fill="#5f9a85" /><path d="M0 800L1920 760V1080H0Z" fill="#3f7f86" /><path d="M0 800L1920 760V778L0 820Z" fill="#fbf7ea" /><path d="M500 790L320 1080H350L524 789Z" fill="#fbf7ea" /><path d={arr(50, (i: number) => { const r = mulberry32(i + 90), y = 830 + r() * 240; return `M${r() * W} ${y}h${60 + r() * 120}`; }).join('')} stroke="#4f9197" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
    <Sh x={BX + 20} y={965} rx={270} ry={34} o={0.4} c="#143a40" />
    {[[1000, 940, '#f4d23e'], [860, 1000, '#f4d23e'], [1700, 980, '#f59a5c'], [240, 930, '#f4d23e']].map(([x, y, c]: A, i) => <g key={i}><ellipse cx={x + 8} cy={y + 36} rx={40} ry={9} fill="#1d4a50" opacity={0.4} /><Ball x={x} y={y} r={38} flat c={c} hole="#7a5a14" a={i + 1} b={0.5} /><path d={`M${x - 24} ${y - 14}a28 28 0 0 1 20 -16`} stroke="#fff6c0" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
    <g transform={`translate(0 ${sk * 5})`}><path d={`M${BX - 190} ${BY - 60}A190 34 0 0 1 ${BX + 190} ${BY - 60}`} stroke="#3a4a50" strokeWidth={10} fill="none" /><path d={`M${BX - 176} ${BY - 50}L${BX - 146} 945H${BX + 146}L${BX + 176} ${BY - 50}Z`} fill="#2d4a4e" opacity={0.25} />
      {arr(30, (i: number) => { const row = Math.floor(i / 5), x = BX - 128 + (i % 5) * 62 + (row % 2) * 14 - (row % 2 ? 0 : 0), y = 910 - row * 49, c = i % 4 === 1 ? '#f59a5c' : '#f4d23e'; return <g key={i}><circle cx={x} cy={y + sk * 3 * ((i % 3) - 1)} r={35} fill={c} /><path d={holesD(x, y + sk * 3 * ((i % 3) - 1), 34, i * 1.7, 0.5, 26, 0.13)} fill="#7a5a14" /><path d={`M${x - 20} ${y - 14}a26 26 0 0 1 16 -12`} stroke="#fff6c0" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
      {throwB.filter((b: A) => b.u > 0.86).map((b: A) => <Ball key={b.j} x={b.x} y={b.y} r={36} flat c="#f4d23e" hole="#7a5a14" a={b.u * 20} b={0.5} />)}
      <path d={wire} stroke="#3a4a50" strokeWidth={10} fill="none" strokeLinejoin="round" /><path d={arr(9, (i: number) => { const q = -1 + i * 0.25; return `M${BX + q * 188} ${BY - 60 + 32 * Math.sqrt(1 - q * q)}L${BX + q * 150} 950`; }).join('') + arr(5, (i: number) => { const y = BY + 20 + i * 62, w = lerp(184, 154, i / 4); return `M${BX - w} ${y}Q${BX} ${y + 34} ${BX + w} ${y}`; }).join('')} stroke="#4f646a" strokeWidth={5} fill="none" /><path d={`M${BX - 190} ${BY - 60}A190 34 0 0 0 ${BX + 190} ${BY - 60}`} stroke="#56707a" strokeWidth={12} fill="none" /><path d={`M${BX - 150} ${BY - 70}Q${BX} ${BY - 330} ${BX + 150} ${BY - 70}`} stroke="#3a4a50" strokeWidth={11} fill="none" /><path d={`M${BX - 54} ${BY - 196}Q${BX} ${BY - 210} ${BX + 54} ${BY - 196}`} stroke="#e2705a" strokeWidth={26} strokeLinecap="round" fill="none" /></g>
    {throwB.filter((b: A) => b.u <= 0.86).map((b: A) => <g key={b.j}>{[1, 2, 3, 4].map((m) => { const v = b.u - m * 0.03; return v > 0 ? <circle key={m} cx={lerp(-80, BX, v)} cy={lerp(700, BY - 20, v) - 1880 * v * (1 - v)} r={9 - m * 1.4} fill="#fbf7ea" opacity={0.8} /> : null; })}<Ball x={b.x} y={b.y} r={38} flat c="#f4d23e" hole="#7a5a14" a={b.u * 20} b={0.5} /><path d={`M${b.x - 24} ${b.y - 14}a28 28 0 0 1 20 -16`} stroke="#fff6c0" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}</S>;
};
