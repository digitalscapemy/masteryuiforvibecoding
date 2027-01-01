import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
/** Kamera 3D ringkas. Unit dunia = kaki: x lebar gelanggang, y tinggi, z panjang. ortho = skala tetap (isometrik). */
const cam = ({eye, at = [0, 0, 0], f = 1400, cx = W / 2, cy = H / 2, ortho}: A) => {
  const d = [at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]], q = Math.atan2(d[0], d[2]), p = Math.atan2(-d[1], Math.hypot(d[0], d[2])), cq = Math.cos(q), sq = Math.sin(q), cp = Math.cos(p), sp = Math.sin(p);
  const C = (X: number, Y: number, Z: number) => { const a = X - eye[0], b = Y - eye[1], c = Z - eye[2], z1 = a * sq + c * cq; return [a * cq - c * sq, b * cp + z1 * sp, z1 * cp - b * sp]; };
  const V = (c: A) => { const s = ortho ?? f / Math.max(c[2], 0.05); return [cx + c[0] * s, cy - c[1] * s, s, c[2]]; };
  const P: A = (X: number, Y: number, Z: number) => V(C(X, Y, Z)); P.C = C; P.V = V; P.o = ortho; return P;
};
/** Poligon dunia → path, dipotong pada satah dekat. */
const pg = (P: A, pts: A, close = true) => {
  const c = pts.map((p: A) => P.C(p[0], p[1], p[2])), o: A = [], n = c.length, e = 0.3;
  c.forEach((a: A, i: number) => { const b = c[(i + 1) % n], A1 = P.o || a[2] > e, B1 = P.o || b[2] > e; if (A1) o.push(a); if (A1 !== B1 && (close || i < n - 1)) { const k = (e - a[2]) / (b[2] - a[2]); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, e]); } });
  return o.length > 1 ? 'M' + o.map((v: A) => { const s = P.V(v); return `${s[0].toFixed(1)} ${s[1].toFixed(1)}`; }).join('L') + (close ? 'Z' : '') : '';
};
/** Segi empat rata di lantai. */
const flr = (P: A, x0: number, z0: number, x1: number, z1: number, y = 0) => pg(P, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]]);
/** Garisan gelanggang pickleball sebenar: 20 × 44 kaki, dapur 7 kaki, garis tengah hanya di petak servis. */
const linesD = (P: A, w = 0.2, y = 0) => [[-10, -22, -10 + w, 22], [10 - w, -22, 10, 22], [-10, -22, 10, -22 + w], [-10, 22 - w, 10, 22], [-10, -7 - w, 10, -7], [-10, 7, 10, 7 + w], [-w / 2, -22, w / 2, -7], [-w / 2, 7, w / 2, 22]].map((q) => flr(P, q[0], q[1], q[2], q[3], y)).join('');
const Court = ({P, ap = '#2f7d5b', c = '#2563b8', k = '#1b4f99', l = '#ffffff', ax = 17, az = 31, w = 0.2}: A) => <g>{ap && <path d={flr(P, -ax, -az, ax, az)} fill={ap} />}<path d={flr(P, -10, -22, 10, 22)} fill={c} /><path d={flr(P, -10, -7, 10, 7)} fill={k} /><path d={linesD(P, w)} fill={l} /></g>;
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const dab = (seed: number, n: number, cols: A, x0: number, x1: number, y0: number, y1: number, w: number, h: number, an: number, o: number) => { const r = mulberry32(seed), g: A = cols.map(() => ''); arr(n, () => { const i = Math.floor(r() * cols.length), x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), a = an + (r() - 0.5) * 0.5, l = w * (0.5 + r()); g[i] += `M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a) * l).toFixed(0)} ${(Math.sin(a) * l).toFixed(0)}`; }); return g.map((d: A, i: number) => <path key={`${seed}${i}`} d={d} stroke={cols[i]} strokeWidth={h} strokeLinecap="round" opacity={o} />); };
const ROWS = arr(17, (i: number) => { const a = -1150 + i * 150; return `M${960 + a * 0.24} 610Q${960 + a * 0.5} 700 ${960 + a * 1.5} 1100`; });
export const P0220VineyardCourt = () => {
  const t = useT(), P = cam({eye: [-36, 24, -46], at: [0, 0, 0], f: 1050, cx: 1330, cy: 790}), [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 4), s * 17), q = t;
  return <S bg="#f7cf87"><defs><LG id="sk" s={['#7fa6b8', '#f2cf9a', '#ffb765']} /><LG id="h1" s={['#c98f4a', '#a9853d']} /><LG id="h2" s={['#b89a3e', '#7f8332']} /><LG id="h3" s={['#9c9b3c', '#5c6b2b']} /></defs><R f="url(#sk)" />{dab(1, 200, ['#ffe2ab', '#f9c987', '#a9c0bf', '#ffd59a'], -80, 1920, 20, 420, 130, 20, 0.05, 0.4)}
    <circle cx={520} cy={385} r={76} fill="#fff4cf" /><circle cx={520} cy={385} r={118} fill="#ffe6a3" opacity={0.45} />
    <path d="M0 470Q300 370 640 440T1260 400T1920 430V700H0Z" fill="url(#h1)" />{dab(2, 160, ['#dba65b', '#a97a3c', '#8d8a3c'], 0, 1920, 470, 560, 70, 12, 0.1, 0.5)}
    <path d="M0 560Q380 470 860 540T1920 500V800H0Z" fill="url(#h2)" /><path d={arr(26, (i: number) => `M${i * 78 - 30} 640Q${i * 78 + 20} 570 ${i * 74 + 60} 535`).join('')} stroke="#62702b" strokeWidth={9} fill="none" opacity={0.65} />
    <g transform="translate(300 512)"><path d="M-90 0V-58H40V0Z" fill="#f3d9a6" /><path d="M40 0V-40H110V0Z" fill="#dfbd83" /><path d="M-102 -56L-25 -96L52 -56Z" fill="#b6553a" /><path d="M34 -38L75 -62L118 -38Z" fill="#994530" /><path d="M-66 -38h16v24h-16ZM-30 -38h16v24h-16ZM6 -38h16v24h-16ZM66 -28h14v18h-14Z" fill="#6b4430" /><path d="M-70 -96h16v-20h-16Z" fill="#b6553a" /></g>{[180, 206, 440, 468, 496, 1560, 1596, 1640].map((x, i) => <path key={i} d={`M${x - 11} ${540 - (i > 4 ? 14 : 0)}Q${x - 15} ${480 - (i % 3) * 12} ${x + wave(t, 1, i * 0.1) * 2} ${418 - (i % 3) * 14}Q${x + 15} ${480 - (i % 3) * 12} ${x + 11} ${540 - (i > 4 ? 14 : 0)}Z`} fill={i % 2 ? '#3c4f28' : '#4a5e2f'} />)}
    <path d="M0 640Q500 560 1000 620T1920 600V1080H0Z" fill="url(#h3)" />{ROWS.map((r: A, i: number) => <g key={i}><path d={r} stroke="#b98a44" strokeWidth={60} fill="none" opacity={0.5} /><path d={r} stroke="#4d5f26" strokeWidth={30} fill="none" strokeDasharray="34 9" strokeLinecap="round" /><path d={r} stroke="#8fa13c" strokeWidth={13} fill="none" strokeDasharray="20 23" transform="translate(-7 -12)" /><path d={r} stroke="#5b2c55" strokeWidth={9} fill="none" strokeDasharray="3 61" strokeLinecap="round" transform="translate(6 4)" /></g>)}
    {arr(3, (i: number) => { const x = fr(q + i / 3) * 3000 - 540; return <path key={i} d={`M${x - 330} 790Q${x - 200} 650 ${x} 680T${x + 340} 720Q${x + 380} 860 ${x + 90} 880T${x - 330} 790Z`} fill="#28381b" opacity={0.27} />; })}
    <path d={flr(P, -20, -34, 20, 34)} fill="#a98545" /><Court P={P} ap="#b5573a" c="#3d7f78" k="#e0a04a" l="#fff6df" ax={16} az={30} w={0.3} /><path d={flr(P, -16, -30, 16, -10)} fill="#ffd27a" opacity={0.16} /><Net P={P} m="#3a2a1c" tape="#fff6df" post="#5a3a24" nx={40} ny={6} /><Ball x={b[0]} y={b[1]} r={11} c="#fff27a" a={t * 18} />
    {arr(14, (i: number) => { const k = fr(t + i * 0.071), x = lerp(-60, 1980, k), y = 760 + ((i * 71) % 260) + wave(t, 3, i * 0.2) * 24; return <path key={i} d="M0 0q9 -11 20 0q-9 11 -20 0Z" fill={i % 2 ? '#e0813a' : '#f2c14e'} transform={`translate(${x} ${y}) rotate(${t * 1080 + i * 50}) scale(1.3)`} />; })}<Vig c="#3a2410" o={0.35} /></S>;
};
