import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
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
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0366PennantLawn = () => {
  const t = useT(), C = ['#ff9a8a', '#ffd98a', '#8fd0e0', '#c9a8e8', '#a8dca0'], [s, u] = rally(t, 4), bx = 960 + s * 330, by = 850 - flight(u, 2.5, 4.6) * 36 - s * 8;
  const strg = (x0: number, y0: number, x1: number, y1: number, sg: number, n: number, k: A) => { const pt = (q: number) => [lerp(x0, x1, q), lerp(y0, y1, q) + sg * 4 * q * (1 - q)]; return <g key={k}><path d={pl(arr(25, (i: number) => pt(i / 24)))} stroke="#8a7a6a" strokeWidth={4} fill="none" />{arr(n, (i: number) => { const a = pt((i + 0.12) / n), b = pt((i + 0.88) / n), w = 12 * wave(t, 3, i * 0.13 + (k as number) * 0.2), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = (b[0] - a[0]) * 1.15; return <g key={i}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}Q${(b[0] + mx) / 2 + w * 0.7} ${my + L * 0.5} ${mx + w} ${my + L}Q${(a[0] + mx) / 2 + w * 0.3} ${my + L * 0.5} ${a[0]} ${a[1]}Z`} fill={C[(i + (k as number)) % 5]} /><path d={`M${a[0]} ${a[1]}L${mx} ${my}L${mx + w} ${my + L}Q${(a[0] + mx) / 2 + w * 0.3} ${my + L * 0.5} ${a[0]} ${a[1]}Z`} fill="#fff" opacity={0.25} /></g>; })}</g>; };
  return <S bg="#cfe9f2"><defs><LG id="sk" s={['#a9dcee', '#e4f4f4', '#fdf3df']} /></defs><R f="url(#sk)" />{[[420, 150, 1.2], [1500, 220, 1]].map(([x, y, k], i) => <path key={i} d="M-150 20Q-166 -14 -110 -22Q-96 -74 -30 -56Q20 -96 72 -46Q140 -52 138 0Q150 24 120 26H-130Z" fill="#fff" opacity={0.9} transform={`translate(${x + 40 * wave(t, 1, i * 0.4)} ${y}) scale(${k})`} />)}
    <path d="M0 620Q260 500 560 590T1160 560T1920 590V800H0Z" fill="#b5dcb4" />{[[230, 620, 1.1], [1640, 620, 1.2], [1380, 600, 0.7]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k}) rotate(${1.3 * wave(t, 1, i * 0.3)})`}><path d="M-12 60V-70H12V60Z" fill="#a8846a" /><circle cy={-130} r={96} fill="#8fc890" /><circle cx={-60} cy={-90} r={66} fill="#9fd49c" /><circle cx={60} cy={-96} r={70} fill="#7fbc84" /><circle cx={-20} cy={-156} r={60} fill="#b8e0ac" /></g>)}
    {arr(20, (i: number) => <path key={i} d={`M${i * 100 + 6} 720V600L${i * 100 + 34} 570L${i * 100 + 62} 600V720Z`} fill="#fffdf6" stroke="#dfe6df" strokeWidth={4} />)}<path d="M0 622H1920V640H0ZM0 680H1920V698H0Z" fill="#fffdf6" /><path d="M0 704Q960 680 1920 704V1080H0Z" fill="#8fce86" />{arr(70, (i: number) => { const r = mulberry32(i + 5), x = r() * W, y = 740 + r() * 320, a = 4 * wave(t, 2, -x / 1600); return <path key={i} d={`M${x} ${y}q${-4 + a} -14 ${-8 + a} -24M${x + 6} ${y}q${2 + a} -16 ${2 + a} -30M${x + 12} ${y}q${6 + a} -12 ${12 + a} -22`} stroke={i % 2 ? '#6fb56e' : '#b5e4a4'} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
    <path d="M470 770H1450L1640 1000H280Z" fill="#7cc078" /><path d="M470 770H1450L1640 1000H280ZM760 770L690 1000M1160 770L1230 1000M384 872H728M1194 872H1538" stroke="#fffdf6" strokeWidth={13} fill="none" strokeLinejoin="round" /><path d="M948 1020V766H972V1020Z" fill="#b98a5a" /><path d="M940 752h40v24h-40Z" fill="#fffdf6" />{s * 0 === 0 && <><ellipse cx={bx} cy={884 - s * 6} rx={30} ry={8} fill="#4f9a5a" opacity={0.5} /><Ball x={bx} y={by} r={30} flat c="#ffe24a" hole="#a8820f" a={t * 24} b={0.4} n={28} /></>}
    <path d="M60 720V190" stroke="#c9a070" strokeWidth={17} strokeLinecap="round" /><path d="M1860 720V190" stroke="#c9a070" strokeWidth={17} strokeLinecap="round" /><circle cx={60} cy={186} r={19} fill="#ff9a8a" /><circle cx={1860} cy={186} r={19} fill="#ff9a8a" />{strg(60, 200, 1860, 200, 210, 17, 0)}{strg(60, 330, 1860, 330, 150, 20, 2)}
    {arr(22, (i: number) => { const r = mulberry32(i + 40), q = fr(r() + t * (1 + (i % 2))), x = r() * W + 60 * Math.sin(TAU * (q + r())), y = 1040 - q * 1120, s0 = 14 + r() * 34; return <g key={i} opacity={Math.min(1, q * 6, (1 - q) * 6) * 0.9}><circle cx={x} cy={y} r={s0} fill="#ffffff" opacity={0.22} /><circle cx={x} cy={y} r={s0} fill="none" stroke={C[i % 5]} strokeWidth={3} /><path d={`M${x - s0 * 0.55} ${y - s0 * 0.25}a${s0 * 0.6} ${s0 * 0.6} 0 0 1 ${s0 * 0.4} ${-s0 * 0.35}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" /></g>; })}<path d={speckD(366, 1500, 1, 2.8)} fill="#7a8a70" opacity={0.1} /></S>;
};
