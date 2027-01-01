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
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const P = cam({eye: [-50, 44, -50], at: [0, 0, 0], ortho: 14.6, cx: 1010, cy: 640});
const Trk = ({x, z, c, c2, t, ph}: A) => { const w = wave(t, 2, ph) * 0.15; return <g><path d={flr(P, x - 5.5, z - 10.5, x + 7, z + 12)} fill="#1f4a3a" opacity={0.25} />{[-6.5, 6.5].map((d) => { const p = P(x - 5.05, 1.1, z + d); return <g key={d}><ellipse cx={p[0]} cy={p[1]} rx={14} ry={19} fill="#23262e" transform={`rotate(-8 ${p[0]} ${p[1]})`} /><ellipse cx={p[0]} cy={p[1]} rx={6} ry={9} fill="#c9d2da" /></g>; })}<Box P={P} x={x} y={1} z={z + 1.5} w={10} h={10} d={17} c={c} /><Box P={P} x={x} y={1} z={z - 8.6} w={10} h={6.6} d={3.4} c={mix(c, '#ffffff', 0.15)} /><path d={pg(P, [[x - 4.2, 3.8, z - 10.32], [x + 4.2, 3.8, z - 10.32], [x + 4.2, 7, z - 10.32], [x - 4.2, 7, z - 10.32]])} fill="#8fd3e8" /><path d={pg(P, [[x - 5.02, 4.8, z - 4], [x - 5.02, 4.8, z + 7], [x - 5.02, 9, z + 7], [x - 5.02, 9, z - 4]])} fill="#5b3420" /><path d={pg(P, [[x - 5.02, 5.2, z - 3.6], [x - 5.02, 5.2, z + 6.6], [x - 5.02, 8.8, z + 6.6], [x - 5.02, 8.8, z - 3.6]])} fill="#ffe6a0" opacity={0.85 + 0.1 * wave(t, 3, ph)} />{arr(6, (i: number) => <path key={i} d={pg(P, [[x - 5.05, 9.3, z - 4.6 + i * 2.1], [x - 8.4, 7.8 + w, z - 4.6 + i * 2.1], [x - 8.4, 7.8 + w, z - 2.5 + i * 2.1], [x - 5.05, 9.3, z - 2.5 + i * 2.1]])} fill={i % 2 ? '#ffffff' : c2} />)}<path d={pg(P, [[x - 5.05, 4.8, z - 4.4], [x - 6.8, 4.8, z - 4.4], [x - 6.8, 4.8, z + 7.4], [x - 5.05, 4.8, z + 7.4]])} fill="#f4efe2" />{[0, 2.4, 5].map((d, i) => { const p = P(x - 5.9, 5.3, z - 2.6 + d * 1.5); return <circle key={i} cx={p[0]} cy={p[1]} r={9} fill={['#e5432f', '#f2c03a', '#6fb84a'][i]} />; })}<path d={pg(P, [[x - 5.03, 2, z - 6.6], [x - 5.03, 2, z + 9.8], [x - 5.03, 3, z + 9.8], [x - 5.03, 3, z - 6.6]])} fill={c2} /><Box P={P} x={x + 1} y={11} z={z + 5} w={2.4} h={1.6} d={2.4} c="#c9d2da" />{arr(4, (i: number) => { const q = fr(t * 2 + i / 4 + ph), p = P(x + 1, 13 + q * 9, z + 5); return <circle key={i} cx={p[0] + 14 * Math.sin(q * 6)} cy={p[1]} r={9 + q * 26} fill="#fff" opacity={0.6 * (1 - q)} />; })}</g>; };
export const P0365FoodTrucks = () => {
  const t = useT(), [s, u] = rally(t, 4), b = P(-16 + s * 4, flight(u, 2.5, 4), s * 17), Q: A = (x: number, y: number, z: number) => P(x - 16, y, z); Q.C = (x: number, y: number, z: number) => P.C(x - 16, y, z); Q.V = P.V; Q.o = P.o;
  return <S bg="#8fd6a4"><defs><LG id="bg" s={['#a8e0b0', '#74c492']} /></defs><R f="url(#bg)" />{arr(60, (i: number) => { const r = mulberry32(i + 2), x = r() * W, y = r() * H; return <path key={i} d={`M${x} ${y}l6 -16l6 16M${x + 12} ${y}l6 -12l6 12`} stroke="#5fae7c" strokeWidth={4} fill="none" opacity={0.6} />; })}<path d={flr(P, 3, -60, 48, 60)} fill="#efe0c2" /><path d={arr(9, (i: number) => pg(P, [[3 + i * 5.6, 0, -60], [3 + i * 5.6, 0, 60]], false)).join('') + arr(21, (i: number) => pg(P, [[3, 0, -60 + i * 6], [48, 0, -60 + i * 6]], false)).join('')} stroke="#dcc9a2" strokeWidth={3} />
    <Court P={Q} ap="#3f9fb0" c="#2b6fb8" k="#ff8a5c" ax={14.5} az={28} w={0.4} />
    <Trk x={33} z={31} c="#ff7a5c" c2="#e8432f" t={t} ph={0} />{[[16, 40, '#ffd34a'], [18, 22, '#ff7a5c']].map(([x, z, c]: A, i) => <g key={i}>{[[-2.8, 0], [2.8, 0], [0, -3]].map(([a, d], m) => <Box key={m} P={P} x={x + a} z={z + d} w={1.5} h={1.8} d={1.5} c="#8a5a34" />)}<Box P={P} x={x} z={z} w={0.5} h={3} d={0.5} c="#8a5a34" /><path d={ell(P(x, 3, z)[0], P(x, 3, z)[1], 54, 30)} fill="#fff6e4" /><path d={`M${P(x, 3, z)[0]} ${P(x, 3, z)[1]}V${P(x, 11, z)[1]}`} stroke="#fff" strokeWidth={6} />{arr(8, (k: number) => { const p0 = P(x, 11.6, z), a = (k / 8) * TAU + t * TAU / 8 * 2, e = P(x + Math.cos(a) * 5.4, 9.4, z + Math.sin(a) * 5.4), f = P(x + Math.cos(a + TAU / 8) * 5.4, 9.4, z + Math.sin(a + TAU / 8) * 5.4); return [Math.sin(a + 0.4) + Math.cos(a + 0.4), <path key={k} d={`M${p0[0]} ${p0[1]}L${e[0]} ${e[1]}L${f[0]} ${f[1]}Z`} fill={k % 2 ? '#ffffff' : c} />]; }).sort((p: A, q: A) => q[0] - p[0]).map((p: A) => p[1])}</g>)}
    <Trk x={33} z={2} c="#3fc0b0" c2="#178a80" t={t} ph={0.35} />{[[16, 6, '#3fc0b0']].map(([x, z, c]: A, i) => <g key={i}><Box P={P} x={x} z={z} w={0.5} h={3} d={0.5} c="#8a5a34" /><path d={ell(P(x, 3, z)[0], P(x, 3, z)[1], 54, 30)} fill="#fff6e4" /><Ball x={P(x, 3, z)[0]} y={P(x, 3, z)[1] - 20} r={18} c="#f4e53a" a={t * 6} /><Box P={P} x={x - 3.6} z={z} w={1.5} h={1.8} d={1.5} c={c} /></g>)}<Trk x={33} z={-27} c="#ffc93a" c2="#e88a1c" t={t} ph={0.7} />
    {s > 0 && <Ball x={b[0]} y={b[1]} r={11} c="#f8ff5a" a={t * 20} />}<Net P={Q} m="#1c2f44" nx={40} ny={6} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={11} c="#f8ff5a" a={t * 20} />}
    {[[4, 50], [4, 18], [4, -14], [4, -46]].map(([x, z], i, q) => { const f = P(x, 0, z), h = P(x, 15, z), nx = q[i + 1], B = nx ? arr(10, (k: number) => { const v = k / 9; return P(x, 15 - 4 * 2.6 * v * (1 - v), lerp(z, nx[1], v)); }) : []; return <g key={i}><path d={`M${f[0]} ${f[1]}V${h[1]}`} stroke="#5b4636" strokeWidth={7} />{nx && <path d={pl(B)} stroke="#5b4636" strokeWidth={3} fill="none" />}{B.map((p: A, k: number) => <g key={k}><circle cx={p[0]} cy={p[1] + 8} r={15} fill="#fff0a8" opacity={0.3 + 0.2 * wave(t, 3, k * 0.17)} /><circle cx={p[0]} cy={p[1] + 8} r={7} fill={['#ffd34a', '#ff7a5c', '#fff6df'][k % 3]} /></g>)}</g>; })}</S>;
};
