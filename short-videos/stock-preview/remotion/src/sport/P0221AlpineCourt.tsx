import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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

const peak = (x: number, w: number, h: number, y: number, seed: number, a: string, b: string, sn: string) => { const r = mulberry32(seed), n = 5, L: A = [], Q: A = [], C: A = []; for (let i = 0; i <= n; i++) { const q = i / n; L.push([x - w * q - (i && i < n ? r() * 30 : 0), y - h * (1 - q)]); Q.push([x + w * q + (i && i < n ? r() * 30 : 0), y - h * (1 - q)]); C.push([x + (i ? (r() - 0.35) * w * 0.35 * q : 0), y - h * (1 - q) + (i ? 20 : 0)]); } return <g key={seed}>{arr(n, (i: number) => <g key={i}><path d={pl([L[i], C[i], C[i + 1]], true)} fill={mix(i < 2 ? sn : a, b, r() * 0.3)} /><path d={pl([L[i], L[i + 1], C[i + 1]], true)} fill={mix(i < 2 ? sn : a, '#ffffff', r() * 0.25)} /><path d={pl([Q[i], C[i], C[i + 1]], true)} fill={mix(i < 2 ? mix(sn, b, 0.45) : b, a, r() * 0.3)} /><path d={pl([Q[i], Q[i + 1], C[i + 1]], true)} fill={mix(i < 2 ? mix(sn, b, 0.35) : b, a, r() * 0.35)} /></g>)}</g>; };
const PK = [peak(260, 420, 420, 760, 1, '#e7a7b8', '#9d8fc4', '#fff1f0'), peak(1640, 460, 500, 780, 2, '#e49db2', '#8f86bf', '#fff4f2'), peak(820, 360, 330, 740, 3, '#efb9c0', '#b2a4d2', '#fff6f2'), peak(1210, 330, 380, 760, 4, '#e9a9b9', '#a396ca', '#fff1f0')];
const cloud = (x: number, y: number, s: number, seed: number, c: A) => { const r = mulberry32(seed); return <g key={seed} transform={`translate(${x} ${y}) scale(${s})`}>{[[-210, 44], [-130, 66], [170, 62], [-30, 92], [90, 82], [240, 42], [-80, 50], [30, 56], [140, 46]].map(([q, h]: A, i) => { const n = 9, o = r(), V = arr(n, (k: number) => { const a = ((k + o) / n) * TAU; return [q + Math.cos(a) * h * 1.15, 20 - h * 0.35 + Math.sin(a) * h * 0.72]; }), m = [q - h * 0.2, 20 - h * 0.6]; return <g key={i}>{V.map((v: A, k: number) => { const w = V[(k + 1) % n], my = (v[1] + w[1]) / 2 - m[1], mx = (v[0] + w[0]) / 2 - m[0], e = my > h * 0.45 ? 2 : my < 0 && mx < 0 ? 1 : my < 0 ? 0 : 3; return <path key={k} d={pl([v, w, m], true)} fill={c[e]} stroke={c[e]} strokeWidth={1} />; })}</g>; })}</g>; };
export const P0221AlpineCourt = () => {
  const t = useT(), P = cam({eye: [-40, 32, -54], at: [0, -4, 0], f: 1180, cx: 1040, cy: 690}), [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 5), s * 17), h = P(d * s * 4, 0, s * 17), ring = [[-17, -31], [4, -34], [19, -28], [21, 2], [18, 31], [-3, 34], [-20, 28], [-22, -2]], low = ring.map(([x, z], i) => [x * (0.75 + (i % 3) * 0.08), -14 - (i % 3) * 5, z * 0.8]), eg = TAU * t;
  const row = (y: number, k: number, dr: number, n: number, sc: number, c: A) => arr(n, (i: number) => cloud(fr(i / n + dr * t) * 2700 - 390, y + (i % 3) * 16, sc * (0.9 + (i % 3) * 0.16), k * 10 + i, c));
  return <S bg="#f7c6b2"><defs><LG id="sk" s={['#7ba7d9', '#f2c3c6', '#ffe3c0']} /></defs><R f="url(#sk)" />{arr(18, (i: number) => <path key={i} d={pl([[i * 120 - 60, 0], [i * 120 + 90, 0], [i * 120 + 10, 180 + (i % 4) * 60]], true)} fill="#fff" opacity={0.05 + (i % 3) * 0.02} />)}
    <path d={pl(arr(10, (i: number) => [1020 + 74 * Math.cos(i * 0.628), 300 + 74 * Math.sin(i * 0.628)]), true)} fill="#fff6dc" />{PK}
    {row(730, 3, -1, 6, 0.95, ['#ffe9e4', '#ffffff', '#e9d9ee', '#f6e4ea'])}{row(810, 4, 1, 6, 1.1, ['#fff3ec', '#ffffff', '#dccfe8', '#f3e0ea'])}
    {low.map((q, i) => { const j = (i + 1) % 8, a = ring[i], c = ring[j]; return <g key={i}><path d={pg(P, [[a[0], 0, a[1]], [c[0], 0, c[1]], q])} fill={['#8d7a86', '#a08c95', '#756577'][i % 3]} /><path d={pg(P, [[c[0], 0, c[1]], q, low[j]])} fill={['#6b5c70', '#8a7784', '#7d6b7b'][i % 3]} /></g>; })}
    <path d={pg(P, ring.map(([x, z]) => [x, 0, z]))} fill="#7dbb94" />{ring.map(([x, z], i) => { const c = ring[(i + 1) % 8]; return <path key={i} d={pg(P, [[x, 0, z], [c[0], 0, c[1]], [(x + c[0]) * 0.4, 0, (z + c[1]) * 0.42]])} fill={i % 2 ? '#93cda5' : '#6aa985'} />; })}
    <Court P={P} ap="#f0806e" c="#3a6fb5" k="#ffd27f" ax={14} az={26} w={0.36} /><path d={flr(P, -10, -22, 10, -7)} fill="#ffffff" opacity={0.06} /><ellipse cx={h[0]} cy={h[1]} rx={11} ry={6} fill="#1d2b4a" opacity={0.4} />{s > 0 && <Ball x={b[0]} y={b[1]} r={12} c="#f6ff62" flat hole="#8b941f" a={t * 18} />}<Net P={P} m="#2b2b44" nx={36} ny={6} mo={0.65} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={12} c="#f6ff62" flat hole="#8b941f" a={t * 18} />}
    {[[-17, -24], [-18, -14], [17, 20], [16, 27], [-16, 24], [18, -20]].map(([x, z], i) => { const p = P(x, 0, z); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${0.62 + (i % 3) * 0.1})`}>{[0, 1, 2].map((k) => <g key={k}><path d={`M0 ${-170 + k * 40}L${-34 - k * 10} ${-90 + k * 42}L4 ${-80 + k * 42}Z`} fill="#4f9a80" /><path d={`M0 ${-170 + k * 40}L${34 + k * 10} ${-90 + k * 42}L4 ${-80 + k * 42}Z`} fill="#2f6e64" /></g>)}<path d="M-6 4h12v-16h-12Z" fill="#6b4c4a" /></g>; })}
    {row(1010, 5, -1, 5, 1.5, ['#fff3ec', '#ffffff', '#d9cdea', '#f7e6ee'])}
    <g transform={`translate(${470 + 210 * Math.cos(eg)} ${250 + 70 * Math.sin(eg)}) rotate(${Math.cos(eg) * 10}) scale(${Math.sin(eg) > 0 ? -1 : 1} 1)`}><path d={`M0 0L-64 ${-26 - 8 * wave(t, 5)}L-118 ${-8 - 20 * wave(t, 5)}L-52 8Z`} fill="#4a3d5c" /><path d={`M0 0L58 ${-34 - 8 * wave(t, 5)}L104 ${-22 - 20 * wave(t, 5)}L44 6Z`} fill="#6b5a7c" /><path d="M-26 6L36 -6L50 2L30 10L-20 16L-46 24Z" fill="#372c48" /><path d="M36 -6L50 2L34 6Z" fill="#fff" /></g></S>;
};
