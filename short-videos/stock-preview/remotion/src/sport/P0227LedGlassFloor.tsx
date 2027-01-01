import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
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

const P = cam({eye: [-26, 17, -36], at: [-1, 1, 2], f: 1230, cx: 940, cy: 620});
const GRD = arr(25, (i: number) => pg(P, [[-24 + i * 2, 0, -36], [-24 + i * 2, 0, 40]], false)).join('') + arr(39, (i: number) => pg(P, [[-24, 0, -36 + i * 2], [24, 0, -36 + i * 2]], false)).join('');
export const P0227LedGlassFloor = () => {
  const t = useT(), [s, u, d] = rally(t, 4), bx = d * s * 5, b = P(bx, flight(u, 2.6, 4.4), s * 18), rf = P(bx, -flight(u, 2.6, 4.4), s * 18), C = ['#b6ff3c', '#35e8ff', '#ff4fd0', '#b6ff3c'], q = t * 3, col = mix(C[Math.floor(q) % 3], C[(Math.floor(q) % 3) + 1], ease((q % 1) * 2 - 0.5));
  const hits = arr(4, (i: number) => { const d0 = i % 2 ? -1 : 1, s0 = d0 * (2 * 0.74 - 1), k = fr(t * 4 - i - 0.74) ; const age = fr(t - (i + 0.74) / 4) * 4; return {x: d0 * s0 * 5, z: s0 * 18, k: age, c: k}; });
  return <S bg="#05060a"><defs><RG id="ab" s={['#16324a', '#0a1420', '#05060a']} /></defs><R f="url(#ab)" /><path d={flr(P, -24, -36, 24, 40)} fill="#0b1119" /><path d={GRD} stroke="#1f3444" strokeWidth={2} />
    {(() => { const o: A = []; for (let i = 0; i < 24; i++) for (let j = 0; j < 38; j++) { const x = -23 + i * 2, z = -35 + j * 2; let v = 0; hits.forEach((h: A) => { const r = Math.hypot(x - h.x, z - h.z), R0 = h.k * 16; if (h.k < 2.4) v += Math.exp(-(((r - R0) / 2.6) ** 2)) * (1 - h.k / 2.4); }); v += 0.12 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + x * 0.03 + z * 0.021))); if (v > 0.07) o.push(<path key={`${i}-${j}`} d={flr(P, x - 0.93, z - 0.93, x + 0.93, z + 0.93)} fill={col} opacity={Math.min(0.75, v * 0.8)} />); } return o; })()}
    <path d={linesD(P, 0.9)} fill={col} opacity={0.16} /><path d={linesD(P, 0.5)} fill={col} opacity={0.35} /><path d={linesD(P, 0.24)} fill={mix(col, '#ffffff', 0.6)} />
    <g transform={`translate(0 0)`} opacity={0.3}><path d={pg(P, [[-11, 0, 0], [11, 0, 0], [11, -3, 0], [-11, -3, 0]])} fill={col} opacity={0.35} /><Ball x={rf[0]} y={rf[1]} r={b[2] * 0.42} c="#f3ff9a" a={t * 20} /></g>
    {s > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.42} c="#f3ff9a" a={t * 20} />}<Net P={P} m={col} mo={0.5} tape={mix(col, '#ffffff', 0.7)} post={col} nx={50} ny={7} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.42} c="#f3ff9a" a={t * 20} />}
    <path d={[[-24, -36, -24, 40], [-24, 40, 24, 40], [24, 40, 24, -36]].map((e) => pg(P, [[e[0], 0, e[1]], [e[2], 0, e[3]]], false)).join('')} stroke={col} strokeWidth={6} opacity={0.9} /><path d={[[-24, -36, -24, 40], [-24, 40, 24, 40], [24, 40, 24, -36]].map((e) => pg(P, [[e[0], 0, e[1]], [e[2], 0, e[3]]], false)).join('')} stroke={col} strokeWidth={26} opacity={0.14} /><Vig c="#020306" o={0.6} /></S>;
};
