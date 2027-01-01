import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const P = cam({eye: [-4, 6, -40], at: [0, 8.5, 10], f: 1180, cy: 610});
const HT = (() => { let d = ''; for (let j = 0; j < 46; j++) for (let i = 0; i < 82; i++) { const x = i * 24 + (j % 2) * 12, y = j * 24, r = Math.max(0, 9 * (Math.hypot((x - 960) / 1100, (y - 560) / 640) - 0.35)); if (r > 0.8) d += ell(x, y, Math.min(r, 10), Math.min(r, 10)); } return d; })();
export const P0224UnderpassCourt = () => {
  const t = useT(), [s, u, d] = rally(t, 6), b = P(d * s * 4, flight(u, 2.5, 3.6), s * 18), h = P(d * s * 4, 0, s * 18), pil = [[-24, 34], [24, 34], [-24, 8], [24, 8], [-24, -14], [24, -14]];
  return <S bg="#141414"><defs><LG id="sk" s={['#0b2f3a', '#1aa0b8', '#9fe7ef']} /></defs><rect width={W} height={700} fill="url(#sk)" />{arr(15, (i: number) => <rect key={i} x={i * 136 - 30} y={500 - ((i * 73) % 190)} width={108} height={300} fill={i % 2 ? '#0d3d4a' : '#11505f'} />)}{arr(70, (i: number) => <rect key={i} x={(i * 97) % 1900} y={440 + ((i * 41) % 160)} width={11} height={15} fill="#ffe14a" opacity={wave(t, 1, i * 0.37) > -0.3 ? 0.9 : 0.15} />)}
    <path d={arr(110, (i: number) => { const x = (i * 173) % 2000, y = fr(i * 0.618 + t * (5 + (i % 3))) * 760 - 40; return `M${x} ${y}l-7 34`; }).join('')} stroke="#dffbff" strokeWidth={3} opacity={0.6} />
    <path d={flr(P, -80, -39, 80, 60)} fill="#3b3b3b" /><path d={pg(P, [[-44, 21, 60], [44, 21, 60], [44, 21, -39], [-44, 21, -39]])} fill="#232323" /><path d={arr(11, (i: number) => pg(P, [[-40 + i * 8, 20.8, 60], [-40 + i * 8, 20.8, -38]], false)).join('')} stroke="#3f3f3f" strokeWidth={12} />
    {arr(5, (i: number) => { const z = fr(i / 5 + t * 2) * 96 - 37, f = Math.sin(Math.PI * fr(i / 5 + t * 2)); return <path key={i} d={pg(P, [[-44, 20.7, z], [44, 20.7, z], [44, 20.7, z + 3.4], [-44, 20.7, z + 3.4]])} fill="#ffe14a" opacity={0.75 * f} />; })}
    <path d={pg(P, [[-44, 21, 60], [-44, 26, 60], [44, 26, 60], [44, 21, 60]])} fill="#4b4b4b" />
    {pil.map(([x, z], i) => <g key={i}><Box P={P} x={x} z={z} w={4.6} h={18} d={4.6} c="#8b8b86" l="#a5a59e" r="#5b5b57" /><Box P={P} x={x} y={18} z={z} w={10} h={3} d={5.4} c="#77776f" l="#92928a" r="#4e4e49" /><path d={pg(P, [[x - 2.3, 0.1, z - 2.32], [x + 2.3, 0.1, z - 2.32], [x + 2.3, 5, z - 2.32], [x - 2.3, 5, z - 2.32]])} fill="#ffe14a" /><path d={arr(4, (k: number) => pg(P, [[x - 2.3, 0.2 + k * 1.3, z - 2.34], [x - 2.3, 0.9 + k * 1.3, z - 2.34], [x + 2.3, 1.6 + k * 1.1, z - 2.34], [x + 2.3, 0.9 + k * 1.1, z - 2.34]])).join('')} fill="#161616" /></g>)}
    <Court P={P} ap="#1aa0b8" c="#161616" k="#ffe14a" l="#ffffff" ax={16} az={29} w={0.3} /><path d={HT} fill="#000" opacity={0.42} />
    <ellipse cx={h[0]} cy={h[1]} rx={h[2] * 0.5} ry={h[2] * 0.14} fill="#000" opacity={0.6} />{s > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.42} flat c="#ffffff" hole="#161616" line="#161616" a={t * 20} />}<Net P={P} m="#ffffff" mo={0.55} post="#ffffff" />{s <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.42} flat c="#ffffff" hole="#161616" line="#161616" a={t * 20} />}
    {[0.0].map((_, i) => { const k = pulse(u, 0.74, 0.07), p = P(d * (d > 0 ? -1 + 2 * 0.74 : 1 - 2 * 0.74) * 4, 0, (d > 0 ? -1 + 2 * 0.74 : 1 - 2 * 0.74) * 18); return <path key={i} d={pl(arr(16, (j: number) => { const a = (j / 16) * TAU, r = (j % 2 ? 0.7 : 1.5) * p[2] * 1.3 * k; return [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * 0.4]; }), true)} fill="#ffe14a" stroke="#161616" strokeWidth={4} opacity={k > 0.05 ? 1 : 0} />; })}</S>;
};
