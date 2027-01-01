import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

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
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const P = cam({eye: [0, 130, -10], at: [0, 0, 0], f: 1420, cy: 540});
export const P0223MallAtrium = () => {
  const t = useT(), [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 4), s * 17), h = P(d * s * 4, 0, s * 17), fl = [12, 24, 36];
  const ring = (y: number, a: number, e: number, o: number) => pg(P, [[-a, y, -e], [a, y, -e], [a, y, e], [-a, y, e]]) + pg(P, [[-a - o, y, -e - o], [-a - o, y, e + o], [a + o, y, e + o], [a + o, y, -e - o]]);
  const lift = (x: number, z: number, ph: number, k: number) => { const y = 15 + 15 * wave(t, 1, ph); return <g key={k}><path d={[[-3.4, -3.4], [3.4, -3.4], [3.4, 3.4], [-3.4, 3.4]].map(([a, c]) => pg(P, [[x + a, 0, z + c], [x + a, 39, z + c]], false)).join('')} stroke="#9fb7c9" strokeWidth={4} /><Box P={P} x={x} y={y} z={z} w={6} h={7} d={6} c="#bfe3f2" top="#f4fbff" l="#8cc4dc" r="#6ba9c6" st="#5b8eab" /><circle cx={P(x, y + 7, z)[0]} cy={P(x, y + 7, z)[1]} r={9} fill="#ff7a5c" /></g>; };
  return <S bg="#dfe8ee"><path d={flr(P, -60, -50, 60, 50)} fill="#f1f4f5" /><path d={arr(21, (i: number) => pg(P, [[-60 + i * 6, 0, -50], [-60 + i * 6, 0, 50]], false) + pg(P, [[-60, 0, -50 + i * 5], [60, 0, -50 + i * 5]], false)).join('')} stroke="#dbe2e7" strokeWidth={3} />
    <circle cx={960} cy={P(0, 0, 0)[1]} r={470} fill="#ffe0d2" /><circle cx={960} cy={P(0, 0, 0)[1]} r={470} fill="none" stroke="#ff8c6e" strokeWidth={10} strokeDasharray="40 30" strokeDashoffset={-t * 70 * 4} />
    <Court P={P} ap="#ff7a5c" c="#2b6fb8" k="#ffd166" ax={15.5} az={28} w={0.34} /><ellipse cx={h[0] + 4} cy={h[1]} rx={8} ry={8} fill="#0d2440" opacity={0.4} /><Net P={P} m="#1c2e44" nx={40} ny={5} sw={1.6} /><Ball x={b[0]} y={b[1]} r={b[2] * 0.75} c="#f4ff57" a={t * 18} />
    {[[-26, -22], [26, 22], [-26, 2], [26, -2]].map(([x, z], i) => <g key={i}><Box P={P} x={x} z={z} w={7} h={2} d={7} c="#ffffff" /><path d={arr(9, (k: number) => { const a = k * 0.698 + wave(t, 1, i * 0.2) * 0.06, p = P(x, 3, z), e = P(x + Math.cos(a) * 4.6, 4.5, z + Math.sin(a) * 4.6), m = P(x + Math.cos(a + 0.3) * 2.6, 6, z + Math.sin(a + 0.3) * 2.6), m2 = P(x + Math.cos(a - 0.3) * 2.6, 6, z + Math.sin(a - 0.3) * 2.6); return `M${p[0]} ${p[1]}Q${m[0]} ${m[1]} ${e[0]} ${e[1]}Q${m2[0]} ${m2[1]} ${p[0]} ${p[1]}Z`; }).join('')} fill={i % 2 ? '#2f9d72' : '#3fb384'} stroke="#1f7a57" strokeWidth={2} /></g>)}
    {[[-1, 17], [1, -17]].map(([sg, z], k) => { const A0 = [30 * sg, 0], B0 = [52 * sg, 12]; return <g key={k}><path d={pg(P, [[A0[0], 0, z - 3], [B0[0], 0, z - 1], [B0[0], 0, z + 6], [A0[0], 0, z + 4]])} fill="#0f2232" opacity={0.12} /><path d={pg(P, [[A0[0], 0, z - 3], [A0[0], 0, z + 3], [B0[0], 12, z + 3], [B0[0], 12, z - 3]])} fill="#54677a" /><path d={arr(16, (i: number) => { const q = fr(i / 16 + t * 2 * (k ? 1 : -1)); return pg(P, [[lerp(A0[0], B0[0], q), q * 12, z - 2.3], [lerp(A0[0], B0[0], q), q * 12, z + 2.3]], false); }).join('')} stroke="#c9d6df" strokeWidth={7} /><path d={[-3, 3].map((o) => pg(P, [[A0[0], 2, z + o], [B0[0], 14, z + o]], false)).join('')} stroke="#16283a" strokeWidth={9} strokeLinecap="round" /></g>; })}
    {lift(-44, -23, 0, 0)}{lift(44, 23, 0.4, 1)}
    {fl.map((y, i) => <g key={i}><path d={ring(y - 1.6, 52.4, 31.4, 90)} fillRule="evenodd" fill="#0f2232" opacity={0.16} /><path d={ring(y, 52, 31, 90)} fillRule="evenodd" fill={['#e7edf1', '#f3f6f8', '#ffffff'][i]} /><path d={pg(P, [[-52, y, -31], [52, y, -31], [52, y, 31], [-52, y, 31]])} fill="none" stroke={['#ff9a7e', '#ffb199', '#ff7a5c'][i]} strokeWidth={7 + i * 3} /><path d={pg(P, [[-52, y + 3, -31], [52, y + 3, -31], [52, y + 3, 31], [-52, y + 3, 31]])} fill="none" stroke="#6ba9c6" strokeWidth={5 + i * 2} opacity={0.8} /><path d={arr(27, (k: number) => [-31, 31].map((x) => pg(P, [[-52 + k * 4, y, x], [-52 + k * 4, y + 3, x]], false)).join('')).join('')} stroke="#9fc6da" strokeWidth={3} /></g>)}
    {arr(12, (i: number) => { const a = TAU * (t + i / 12), x = 60 * Math.cos(a), z = 35.5 * Math.sin(a), p = P(cl(x * 1.3, -60, 60), 37, cl(z * 1.35, -34.5, 34.5)); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}><circle cx={7} cy={8} r={20} fill="#0f2232" opacity={0.14} /><circle r={19} fill={['#ffd166', '#ff7a5c', '#4aa3c7'][i % 3]} /><circle cx={-6} cy={-7} r={5} fill="#fff" opacity={0.7} /></g>; })}</S>;
};
