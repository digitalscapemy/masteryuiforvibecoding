import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const P = cam({eye: [0, 9, -44], at: [0, 9, 10], f: 1200, cy: 600});
const arc = (z: number, k: number) => { const a = Math.PI * k; return [Math.cos(a) * 30, 8 + Math.sin(a) * 20, z]; };
const PAN = (() => { const r = mulberry32(3), o: A = []; const ZZ = [-38, -28, -16, -2, 14, 32, 50]; for (let j = 0; j < 6; j++) { for (let i = 0; i < 12; i++) o.push([pg(P, [arc(ZZ[j], i / 12), arc(ZZ[j], (i + 1) / 12), arc(ZZ[j + 1], (i + 1) / 12), arc(ZZ[j + 1], i / 12)]), ['#9fe0c2', '#6fcaa8', '#d8f2c8', '#f6e7a6', '#4fb08f', '#bfe8e0'][Math.floor(r() * 6)], r()]); for (const g of [-30, 30]) for (let y = 0; y < 2; y++) o.push([pg(P, [[g, y * 4, ZZ[j]], [g, y * 4 + 4, ZZ[j]], [g, y * 4 + 4, ZZ[j + 1]], [g, y * 4, ZZ[j + 1]]]), ['#3f9a7c', '#59b593', '#2f8468'][Math.floor(r() * 3)], r()]); } return o; })();
const BACK = (() => { const o: A = [], r = mulberry32(8); for (let i = 0; i < 12; i++) for (let k = 0; k < 4; k++) { const a0 = (Math.PI * i) / 12, a1 = (Math.PI * (i + 1)) / 12, r0 = k * 7.5, r1 = r0 + 7.5, f = (a: number, q: number) => [Math.cos(a) * q, 8 + (Math.sin(a) * q * 20) / 30, 50]; o.push([pg(P, [f(a0, r0), f(a1, r0), f(a1, r1), f(a0, r1)]), ['#fff3b8', '#ffd98a', '#d8f2c8', '#9fe0c2'][k], r()]); } for (let i = 0; i < 10; i++) o.push([pg(P, [[-30 + i * 6, 0, 50], [-24 + i * 6, 0, 50], [-24 + i * 6, 8, 50], [-30 + i * 6, 8, 50]]), i % 2 ? '#8fd3b0' : '#f2e3a0', r()]); return o; })();
const Frond = ({x, y, s, c, t, ph, n = 9}: A) => <g transform={`translate(${x} ${y}) scale(${s})`}>{arr(n, (i: number) => { const a = -170 + (160 * i) / (n - 1) + wave(t, 1, ph + i * 0.11) * 4, L = 190 - Math.abs(i - (n - 1) / 2) * 8; return <g key={i} transform={`rotate(${a})`}><path d={`M0 0Q${L * 0.5} -46 ${L} 0Q${L * 0.5} 22 0 0Z`} fill={c[i % c.length]} stroke="#11352c" strokeWidth={6} strokeLinejoin="round" /><path d={`M0 0Q${L * 0.5} -12 ${L * 0.94} -2M${L * 0.3} -8l20 -18M${L * 0.3} -6l20 14M${L * 0.55} -9l20 -14M${L * 0.55} -7l20 12`} stroke="#11352c" strokeWidth={3} fill="none" /></g>; })}</g>;
export const P0241PalmConservatory = () => {
  const t = useT(), [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.6, 4), s * 18), gl = (ph: number) => 0.5 + 0.5 * Math.sin(TAU * (t - ph));
  return <S bg="#11352c">{BACK.map((q: A, i: number) => <path key={i} d={q[0]} fill={mix(q[1], '#ffffff', gl(q[2]) * 0.5)} stroke="#11352c" strokeWidth={5} />)}{PAN.map((q: A, i: number) => <path key={i} d={q[0]} fill={mix(q[1], '#ffffff', gl(q[2]) * 0.45)} stroke="#11352c" strokeWidth={7} />)}
    <path d={flr(P, -30, -43, 30, 50)} fill="#e7d3a4" stroke="#11352c" strokeWidth={6} />{arr(8, (j: number) => arr(3, (i: number) => [-1, 1].map((g) => <path key={`${i}${j}${g}`} d={flr(P, g * (17 + i * 4.4), -40 + j * 11, g * (21.4 + i * 4.4), -29 + j * 11)} fill={['#f3e3b8', '#d9bd84', '#e8cf9a'][(i + j) % 3]} stroke="#11352c" strokeWidth={4} />)))}
    <path d={flr(P, -17, -31, 17, 31)} fill="#1f7f6b" stroke="#11352c" strokeWidth={7} /><path d={flr(P, -10, -22, 0, -7) + flr(P, 0, 7, 10, 22)} fill="#3fae9a" /><path d={flr(P, 0, -22, 10, -7) + flr(P, -10, 7, 0, 22)} fill="#2f9684" /><path d={flr(P, -10, -7, 10, 7)} fill="#f0b650" /><path d={linesD(P, 0.3)} fill="#fff8e2" />
    {arr(5, (i: number) => <path key={i} d={flr(P, -15 + i * 6 + wave(t, 1) * 2, -30, -12 + i * 6 + wave(t, 1) * 2, 30)} fill="#fff3b0" opacity={0.13 + 0.05 * wave(t, 2, i * 0.2)} />)}
    {s > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.45} flat c="#ffef6a" hole="#11352c" line="#11352c" a={t * 18} />}<Net P={P} m="#11352c" tape="#fff8e2" post="#11352c" nx={44} ny={6} sw={2.2} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.45} flat c="#ffef6a" hole="#11352c" line="#11352c" a={t * 18} />}
    <Frond x={360} y={690} s={0.8} c={['#3fa06a', '#6fc07c', '#2b7d55']} t={t} ph={0} /><Frond x={1560} y={690} s={0.8} c={['#6fc07c', '#3fa06a', '#2b7d55']} t={t} ph={0.3} /><Frond x={150} y={880} s={1.5} c={['#2b7d55', '#58b06f', '#8fd083']} t={t} ph={0.6} /><Frond x={1790} y={880} s={1.5} c={['#58b06f', '#2b7d55', '#8fd083']} t={t} ph={0.1} />{[[150, 900], [1790, 900]].map(([x, y], i) => <path key={i} d={`M${x - 90} ${y - 26}H${x + 90}L${x + 66} ${y + 170}H${x - 66}Z`} fill="#d8703f" stroke="#11352c" strokeWidth={8} />)}{[[360, 696], [1560, 696]].map(([x, y], i) => <path key={i} d={`M${x - 46} ${y - 12}H${x + 46}L${x + 34} ${y + 76}H${x - 34}Z`} fill="#c95f38" stroke="#11352c" strokeWidth={6} />)}</S>;
};
