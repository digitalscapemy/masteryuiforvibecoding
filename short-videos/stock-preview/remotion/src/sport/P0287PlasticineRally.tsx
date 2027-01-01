import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

export const P0287PlasticineRally = () => {
  const q0 = useT(), N = 80, st = Math.floor(q0 * N), t = st / N, jg = (k: number) => { const r = mulberry32(k * 13 + (st % 4) * 7 + 1); return [(r() - 0.5) * 5, (r() - 0.5) * 5, (r() - 0.5) * 2.5]; };
  const blob = (x: number, y: number, rx: number, ry: number, sd: number, n = 22, e = 1) => { const r = mulberry32(sd + (st % 4) * 31); const p = arr(n, (i: number) => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * 0.05; return [x + Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e * rx * k, y + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e * ry * k]; }); return 'M' + p.map((v: A, i: number) => { const w = p[(i + 1) % n]; return `${i ? '' : `${(v[0] + p[n - 1][0]) / 2} ${(v[1] + p[n - 1][1]) / 2}`}Q${v[0]} ${v[1]} ${(v[0] + w[0]) / 2} ${(v[1] + w[1]) / 2}`; }).join('') + 'Z'; };
  const roll = (a: A, b: A, w: number, c: string, sd: number) => { const r = mulberry32(sd + (st % 4) * 17), n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 46), p = arr(n + 1, (i: number) => [lerp(a[0], b[0], i / n) + (r() - 0.5) * 5, lerp(a[1], b[1], i / n) + (r() - 0.5) * 5]); return <g key={sd} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={pl(p)} stroke="#2a3a2c" strokeWidth={w} opacity={0.22} transform="translate(5 8)" /><path d={pl(p)} stroke={mix(c, '#40304a', 0.22)} strokeWidth={w} /><path d={pl(p)} stroke={c} strokeWidth={w * 0.72} transform="translate(-2 -3)" /><path d={pl(p)} stroke={mix(c, '#ffffff', 0.5)} strokeWidth={w * 0.16} transform={`translate(-3 ${-w * 0.26})`} opacity={0.7} /></g>; };
  const [s, u, d] = rally(t, 4), bx = 960 + s * 470, by = 640 - flight(u, 2.6, 5.4) * 62 - s * 8, gy = 690;
  const pd = (g: number, c: string) => { const ph = d === -g ? u : u - 1, a = g * (18 - 34 * gs(ph, 0.2) + 16 * gs(ph + 0.3, 0.16)), [jx, jy, jr] = jg(g + 5), x = 960 + g * 600 - g * 60 * gs(ph, 0.16); return <g transform={`translate(${x + jx} ${560 + jy}) rotate(${a + jr})`}><path d={blob(8, 10, 106, 148, 40 + g, 30, 0.55)} fill="#2a3a2c" opacity={0.25} /><path d="M-24 130L-20 268Q0 290 20 268L24 130Z" fill="#6b4a3a" /><path d="M-22 168Q0 180 22 166M-21 202Q0 214 21 200M-20 236Q0 248 20 234" stroke="#8f6a54" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={blob(0, 0, 104, 146, 50 + g, 30, 0.55)} fill={mix(c, '#40304a', 0.25)} /><path d={blob(-5, -7, 93, 134, 60 + g, 30, 0.55)} fill={c} /><path d={blob(-34, -64, 44, 30, 70 + g, 10)} fill={mix(c, '#ffffff', 0.35)} opacity={0.6} /><path d="M-60 40q20 -12 44 0M10 74q20 -12 40 2M20 -20q18 -10 34 2" stroke={mix(c, '#40304a', 0.35)} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} /></g>; };
  return <S bg="#f4d9a8"><defs><LG id="bg" s={['#f9e6c0', '#eec98c']} /></defs><R f="url(#bg)" /><path d="M0 470H1920V1080H0Z" fill="#c98d5a" /><path d={arr(9, (i: number) => `M0 ${500 + i * 66}q480 ${(i % 2) * 18 - 9} 960 0t960 0`).join('')} stroke="#a86f40" strokeWidth={5} fill="none" opacity={0.5} />
    <path d="M396 566Q380 556 420 552H1500Q1540 556 1524 566L1836 980Q1850 1010 1800 1014H120Q70 1010 84 980Z" fill="#2a3a2c" opacity={0.3} transform="translate(8 20)" /><path d="M396 552Q380 542 420 538H1500Q1540 542 1524 552L1836 966Q1850 1004 1800 1006H120Q70 1004 84 966Z" fill="#3f9d78" /><path d={arr(26, (i: number) => { const r0 = mulberry32(i + 200), x = 300 + r0() * 1320, y = 590 + r0() * 380; return `M${x} ${y}q${20 + r0() * 30} ${-16 + r0() * 12} ${50 + r0() * 50} 0`; }).join('')} stroke="#2f8262" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} /><path d="M700 560H1220L1330 980H590Z" fill="#f08a5c" />
    {roll([470, 566], [1450, 566], 17, '#fff3dc', 1)}{roll([240, 966], [1680, 966], 24, '#fff3dc', 2)}{roll([470, 566], [240, 966], 20, '#fff3dc', 3)}{roll([1450, 566], [1680, 966], 20, '#fff3dc', 4)}{roll([712, 566], [608, 966], 18, '#fff3dc', 5)}{roll([1208, 566], [1312, 966], 18, '#fff3dc', 6)}{roll([356, 750], [660, 750], 18, '#fff3dc', 7)}{roll([1260, 750], [1566, 750], 18, '#fff3dc', 8)}
    {arr(8, (i: number) => roll([960, 640 - 150 + i * 0 + 20], [960, 980], 0.1, '#ffffff', 90 + i)).slice(0, 0)}{roll([960, 500], [960, 1000], 34, '#5b6fc8', 9)}<path d={blob(960, 490, 36, 28, 11, 12)} fill="#ffd35c" /><path d={blob(950, 482, 15, 9, 12, 8)} fill="#fff0b8" />
    <ellipse cx={bx} cy={gy + 40} rx={56} ry={15} fill="#1f4a38" opacity={0.4} />{pd(-1, '#e8574a')}{pd(1, '#4a9fe0')}<path d={blob(bx, by, 54, 54, 20, 16)} fill="#c9a51c" /><path d={blob(bx - 3, by - 4, 49, 49, 21, 16)} fill="#f8dd3a" /><path d={holesD(bx, by, 46, t * TAU * 2, 0.4, 20, 0.16)} fill="#a8820f" /><path d={blob(bx - 17, by - 20, 13, 9, 22, 8)} fill="#fff6b8" opacity={0.8} /></S>;
};
