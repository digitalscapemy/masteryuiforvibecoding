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
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const P = cam({eye: [-52, 74, -84], at: [4, 0, 4], f: 1120, cx: 1010, cy: 620});
const GD = (() => { const r = mulberry32(77), o: A = []; for (let i = -12; i < 12; i++) for (let j = -7; j < 14; j++) { const x = i * 16, z = j * 16, c = ['#7fc27a', '#8dcf84', '#74b672', '#99d68f']; o.push([pg(P, [[x, 0, z], [x + 16, 0, z], [x + 16, 0, z + 16]]), c[Math.floor(r() * 4)]], [pg(P, [[x, 0, z], [x, 0, z + 16], [x + 16, 0, z + 16]]), c[Math.floor(r() * 4)]]); } return o; })();
const TRS = (() => { const r = mulberry32(14), o: A = []; while (o.length < 90) { const x = r() * 340 - 160, z = r() * 250 - 50; if (Math.hypot(x / 50, z / 62) > 1.15) o.push([x, z, 0.8 + r() * 0.8]); } return o.sort((a: A, b: A) => b[1] - a[1]); })();
export const P0230AirshipView = () => {
  const t = useT(), [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 4), s * 17), q = fr(t + 0.42), ax = lerp(-210, 230, q), az = lerp(40, -30, q), fade = Math.min(1, q * 14) * Math.min(1, (1 - q) * 14);
  const ST = arr(20, (i: number) => { const a0 = (i / 20) * TAU, a1 = ((i + 1) / 20) * TAU; return {i, a: (a0 + a1) / 2, f: (r: number, y: number, a: number) => [Math.cos(a) * 24 * r, y, Math.sin(a) * 36 * r], a0, a1}; }).sort((p: A, v: A) => Math.sin(v.a) * 36 * 0.84 + Math.cos(v.a) * 24 * 0.52 - Math.sin(p.a) * 36 * 0.84 - Math.cos(p.a) * 24 * 0.52);
  const sh = arr(20, (i: number) => { const a = (i / 20) * TAU; return [ax - 6 + Math.cos(a) * 32, 0.1, az + 10 + Math.sin(a) * 9 - Math.cos(a) * 5]; }), c = P(ax, 42, az), k = c[2] / 14;
  return <S bg="#8fd08a">{GD.map((g: A, i: number) => <path key={i} d={g[0]} fill={g[1]} stroke={g[1]} strokeWidth={1} />)}<path d={pg(P, [[-190, 0.05, 90], [190, 0.05, 66], [190, 0.05, 76], [-190, 0.05, 100]]) + pg(P, [[62, 0.05, -60], [70, 0.05, -60], [90, 0.05, 130], [82, 0.05, 130]])} fill="#e9e2cf" />
    {TRS.map((q0: A, i: number) => { const p = P(q0[0], 0, q0[1]), z = p[2] * q0[2]; return <g key={i}><path d={`M${p[0]} ${p[1]}l${z * 5} ${-z * 0.6}l${-z * 2} ${z * 1.6}Z`} fill="#3f7a4e" opacity={0.4} /><path d={`M${p[0]} ${p[1] - z * 7}L${p[0] - z * 2.6} ${p[1] - z * 1.2}L${p[0] + z * 0.4} ${p[1]}Z`} fill={i % 3 ? '#4f9d63' : '#e0a948'} /><path d={`M${p[0]} ${p[1] - z * 7}L${p[0] + z * 2.6} ${p[1] - z * 1.4}L${p[0] + z * 0.4} ${p[1]}Z`} fill={i % 3 ? '#35784f' : '#b97f2c'} /></g>; })}
    <path d={pg(P, arr(20, (i: number) => { const a = (i / 20) * TAU; return [Math.cos(a) * 50, 0.1, Math.sin(a) * 62]; }))} fill="#d9cfb8" /><path d={pg(P, arr(20, (i: number) => { const a = (i / 20) * TAU; return [Math.cos(a) * 25, 0.1, Math.sin(a) * 37]; }))} fill="#e9dcc2" />
    {ST.map((g: A) => { const far = Math.sin(g.a) > -0.55, N = [0, 1, 2, 3]; return <g key={g.i}>{N.map((k0) => { const r0 = 1.02 + k0 * 0.17, r1 = r0 + 0.17, y = 1.5 + k0 * 2.6; return <g key={k0}><path d={pg(P, [g.f(r0, y - 2.6, g.a0), g.f(r0, y - 2.6, g.a1), g.f(r0, y, g.a1), g.f(r0, y, g.a0)])} fill="#4c6fa8" /><path d={pg(P, [g.f(r0, y, g.a0), g.f(r0, y, g.a1), g.f(r1, y, g.a1), g.f(r1, y, g.a0)])} fill={(g.i + k0) % 2 ? '#5f8fd6' : '#79a6e6'} /></g>; })}{!far && <path d={pg(P, [g.f(1.7, 0, g.a0), g.f(1.7, 0, g.a1), g.f(1.7, 9.5, g.a1), g.f(1.7, 9.5, g.a0)])} fill={g.i % 2 ? '#d8e2f0' : '#c3d1e6'} />}</g>; })}
    <Court P={P} ap="#e8674c" c="#2c5fb0" k="#f2b84b" ax={14.5} az={27} w={0.4} /><Net P={P} m="#1c2b44" nx={24} ny={4} /><Ball x={b[0]} y={b[1]} r={8} flat c="#f8ff6a" hole="#8f9730" a={t * 18} />
    <path d={pg(P, sh)} fill="#1f3a3a" opacity={0.32 * fade} />
    <g transform={`translate(${c[0]} ${c[1] + wave(t, 2) * 7}) scale(${k}) rotate(6)`} opacity={fade}>{(() => { const n = 12, top: A = arr(n + 1, (i: number) => { const x = -1 + (2 * i) / n; return [x * 260, 84 * Math.sqrt(Math.max(0, 1 - x * x)) * (x < 0 ? 0.94 : 1)]; }), bd = [-1, -0.62, -0.1, 0.45, 1], cs = ['#ffe680', '#ffd23f', '#f2b52c', '#c98a1f']; return <><path d="M-210 -20L-300 -96L-262 -92L-176 -46Z" fill="#e8674c" /><path d="M-210 20L-300 96L-262 92L-176 46Z" fill="#b8452f" />{arr(n, (i: number) => bd.slice(0, 4).map((v, j) => <path key={`${i}${j}`} d={pl([[top[i][0], top[i][1] * v], [top[i + 1][0], top[i + 1][1] * v], [top[i + 1][0], top[i + 1][1] * bd[j + 1]], [top[i][0], top[i][1] * bd[j + 1]]], true)} fill={mix(cs[j], i % 2 ? '#ffffff' : '#a86a10', 0.07)} />))}<path d="M-60 80H70L54 112H-44Z" fill="#35507c" /><path d="M-34 88h20v12h-20ZM-4 88h20v12h-20ZM26 88h20v12h-20Z" fill="#cfe6ff" /><path d="M-205 -6L-310 -4L-300 12L-205 10Z" fill="#e8674c" /><ellipse cx={-80} cy={98} rx={4} ry={22 * Math.abs(wave(t, 30)) + 3} fill="#fff" opacity={0.8} /></>; })()}</g></S>;
};
