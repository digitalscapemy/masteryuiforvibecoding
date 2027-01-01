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
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const ST = (() => { const r = mulberry32(17); return arr(130, () => [60 + r() * 1250, r() * 360, 5 + r() * 16, 0.3 + r() * 0.6]); })();
export const P0247TensileCanopy = () => {
  const t = useT(), P = cam({eye: [-30, 7, -52], at: [0, 9.5, 2], f: 1120, cx: 980, cy: 620}), pk = [[-10, -8], [10, 9]], Y = (x: number, z: number) => { let y = 7.5 + 6 * ((x / 24) ** 2) * 0.35 - 4.5 * ((z / 36) ** 2) * 0.4; pk.forEach(([a, c]) => { const r = Math.hypot(x - a, (z - c) * 0.8); y += 15 * Math.exp(-r / 6.5); }); return y + 0.5 * Math.sin(TAU * (t * 2 - x * 0.03 - z * 0.025)); };
  const nx = 22, nz = 28, X = (i: number) => -24 + (48 * i) / nx, Z = (j: number) => -34 + (68 * j) / nz, [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 3.6), s * 17), g: A = ['', '', '', ''];
  for (let j = nz; j >= 0; j--) g[Math.min(3, Math.floor((j / nz) * 4))] += pg(P, arr(nx + 1, (i: number) => [X(i), Y(X(i), Z(j)), Z(j)]), false); const v = arr(nx + 1, (i: number) => pg(P, arr(nz + 1, (j: number) => [X(i), Y(X(i), Z(j)), Z(j)]), false)).join('');
  const an = [[-24, -34], [24, -34], [24, 34], [-24, 34], [-24, 0], [24, 0]];
  return <S bg="#060d22"><defs><LG id="bg" s={['#040917', '#0b1c42', '#1c3a6e']} /></defs><R f="url(#bg)" /><g transform={`rotate(${t * 360} 1180 190)`} />{ST.map((q: A, i: number) => { const a0 = ((q[1] + t * 360 / 1) * Math.PI) / 180, a1 = a0 + (q[2] * Math.PI) / 180, x0 = 1180 + Math.cos(a0) * q[0], y0 = 190 + Math.sin(a0) * q[0]; return y0 < 820 && y0 > -60 ? <path key={i} d={`M${x0} ${y0}A${q[0]} ${q[0]} 0 0 1 ${1180 + Math.cos(a1) * q[0]} ${190 + Math.sin(a1) * q[0]}`} stroke="#a9c6ff" strokeWidth={1.8} fill="none" opacity={q[3] * 0.55} strokeLinecap="round" /> : null; })}
    <path d={flr(P, -80, -50, 80, 90)} fill="#081530" /><path d={arr(33, (i: number) => pg(P, [[-80 + i * 5, 0, -50], [-80 + i * 5, 0, 90]], false)).join('') + arr(25, (i: number) => pg(P, [[-80, 0, -46 + i * 5.6], [80, 0, -46 + i * 5.6]], false)).join('')} stroke="#1d3a70" strokeWidth={1.6} opacity={0.7} />
    <path d={flr(P, -10, -22, 10, 22)} fill="#123a78" /><path d={flr(P, -10, -7, 10, 7)} fill="#5a3316" /><path d={linesD(P, 0.3)} fill="#ffe2bd" /><Net P={P} m="#ffb066" mo={0.6} tape="#ffe2bd" post="#ffb066" nx={44} ny={6} /><Ball x={b[0]} y={b[1]} r={b[2] * 0.45} c="#ffd24a" a={t * 18} />
    {pk.map(([a, c], i) => <path key={i} d={pg(P, [[a, 0, c], [a, Y(a, c) + 1, c]], false)} stroke="#9fc0ff" strokeWidth={8} />)}{an.map(([a, c], i) => <path key={i} d={pg(P, [[a, Y(a, c), c], [a * 1.35, 0, c * 1.2]], false)} stroke="#9fc0ff" strokeWidth={2.6} />)}
    {g.slice().reverse().map((q: string, i: number) => <g key={i}><path d={q} stroke="#ff9a45" strokeWidth={8} fill="none" opacity={0.1} /><path d={q} stroke={['#b8673a', '#d97f3e', '#ff9a45', '#ffc07a'][i]} strokeWidth={2 + i * 0.35} fill="none" /></g>)}<path d={v} stroke="#ffb878" strokeWidth={1.8} fill="none" opacity={0.75} />
    {pk.map(([a, c], i) => { const p = P(a, Y(a, c) + 1, c); return <g key={i}><circle cx={p[0]} cy={p[1]} r={22 + 6 * wave(t, 2, i * 0.5)} fill="#ffd9a8" opacity={0.22} /><circle cx={p[0]} cy={p[1]} r={7} fill="#fff3df" /></g>; })}<Vig c="#02040c" o={0.5} /></S>;
};
