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

const P = cam({eye: [-17, 8, -34], at: [3, 7, 12], f: 1120, cx: 900, cy: 560});
const DU = (() => { const r = mulberry32(6); return arr(130, () => [r(), r(), r(), 1 + Math.floor(r() * 2), 1.2 + r() * 2.4]); })();
const BR = (() => { const r = mulberry32(61), g: A = ['', '', '']; for (let j = 0; j < 26; j++) for (let i = 0; i < 46; i++) { const k = Math.floor(r() * 7); if (k > 2) continue; const z = -34 + i * 2 + (j % 2), y = j * 0.9; g[k] += pg(P, [[24, y + 0.08, z + 0.08], [24, y + 0.82, z + 0.08], [24, y + 0.82, z + 1.9], [24, y + 0.08, z + 1.9]]); } for (let j = 0; j < 26; j++) for (let i = 0; i < 26; i++) { const k = Math.floor(r() * 7); if (k > 2) continue; const x = -26 + i * 2 + (j % 2), y = j * 0.9; g[k] += pg(P, [[x + 0.08, y + 0.08, 40], [x + 0.08, y + 0.82, 40], [x + 1.9, y + 0.82, 40], [x + 1.9, y + 0.08, 40]]); } return g; })();
const gear = (r: number, n: number) => pl(arr(n * 4, (i: number) => { const a = (i / (n * 4)) * TAU, q = i % 4 < 2 ? r : r * 0.86; return [Math.cos(a) * q, Math.sin(a) * q]; }), true);
export const P0222LoftSkylight = () => {
  const t = useT(), [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 4), s * 17), h = P(d * s * 4, 0, s * 17), beams = [-14, 0, 14, 28];
  return <S bg="#3a1f1a"><defs><LG id="bm" s={['#fff0c4', '#ffd98c']} o={[0.5, 0.05]} /><LG id="fl" s={['#8a6a52', '#4c3a34']} /></defs>
    <path d={pg(P, [[24, 0, -33], [24, 24, -33], [24, 24, 40], [24, 0, 40]])} fill="#8f4632" /><path d={pg(P, [[-26, 0, 40], [-26, 24, 40], [24, 24, 40], [24, 0, 40]])} fill="#a65239" /><path d={pg(P, [[-26, 0, -33], [-26, 24, -33], [-26, 24, 40], [-26, 0, 40]])} fill="#6e3527" />{BR.map((g: A, i: number) => <path key={i} d={g} fill={['#c06a49', '#7a3a2a', '#b25c40'][i]} opacity={0.55} />)}
    <path d={pg(P, [[-26, 24, -33], [24, 24, -33], [24, 24, 40], [-26, 24, 40]])} fill="#2b1a18" />{beams.map((z, i) => <path key={i} d={pg(P, [[-12, 23.9, z], [12, 23.9, z], [12, 23.9, z + 8], [-12, 23.9, z + 8]])} fill="#fff3cf" />)}<path d={beams.map((z) => pg(P, [[-4, 23.8, z], [-4, 23.8, z + 8]], false) + pg(P, [[4, 23.8, z], [4, 23.8, z + 8]], false) + pg(P, [[-12, 23.8, z + 4], [12, 23.8, z + 4]], false)).join('')} stroke="#2b1a18" strokeWidth={6} />
    {arr(6, (i: number) => <Box key={i} P={P} x={-1} y={21.4} z={37 - i * 12} w={50} h={1.1} d={1} c="#3d4a4e" />)}{[10, 26].map((z, i) => <g key={i}><path d={pg(P, [[23.9, 8, z - 4], [23.9, 18, z - 4], [23.9, 18, z + 4], [23.9, 8, z + 4]])} fill="#ffe2a0" /><path d={arr(5, (k: number) => pg(P, [[23.8, 8, z - 4 + k * 2], [23.8, 18, z - 4 + k * 2]], false) + pg(P, [[23.8, 8 + k * 2.5, z - 4], [23.8, 8 + k * 2.5, z + 4]], false)).join('')} stroke="#2f2a2a" strokeWidth={4} /></g>)}
    {(() => { const p = P(-15, 13, 40), k = p[2] * 0.95; return <g transform={`translate(${p[0]} ${p[1]})`}><g transform={`rotate(${t * 360 / 4 * 4 / 1})`}><path d={gear(5.4 * k, 20)} fill="#2f6f70" /><circle r={3.5 * k} fill="#a65239" /><path d={arr(3, (i: number) => { const a = (i * Math.PI) / 3; return `M${Math.cos(a) * 4 * k} ${Math.sin(a) * 4 * k}L${-Math.cos(a) * 4 * k} ${-Math.sin(a) * 4 * k}`; }).join('')} stroke="#2f6f70" strokeWidth={0.8 * k} /><circle r={1.1 * k} fill="#e0a24b" /></g><g transform={`translate(${7.9 * k} ${1.9 * k}) rotate(${9 - t * 720})`}><path d={gear(2.85 * k, 10)} fill="#d08c3c" /><circle r={1.4 * k} fill="#7c4a22" /></g></g>; })()}
    <path d={flr(P, -26, -33, 24, 40)} fill="url(#fl)" /><Court P={P} ap="#28595d" c="#2f8a8a" k="#d9713f" ax={16} az={29} w={0.24} />
    {beams.map((z, i) => <path key={i} d={flr(P, -14, z - 9, 8, z - 1)} fill="#ffe7ae" opacity={0.28} />)}<ellipse cx={h[0]} cy={h[1]} rx={h[2] * 0.45} ry={h[2] * 0.14} fill="#0b1a1c" opacity={0.5} />{s > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.38} c="#ffe95c" a={t * 18} />}<Net P={P} m="#101718" />{s <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.38} c="#ffe95c" a={t * 18} />}
    {beams.slice().reverse().map((z, i) => <path key={i} d={pg(P, [[-12, 23.9, z + 4], [12, 23.9, z + 4], [8, 0, z - 5], [-14, 0, z - 5]])} fill="url(#bm)" opacity={0.5 + 0.12 * wave(t, 1, i * 0.25)} />)}
    {DU.map((q: A, i: number) => { const bi = i % 4, y = 22 * fr(q[1] - t * q[3]), x = lerp(-13, 9, q[0]) + wave(t, q[3], q[2]) * 0.8, z = beams[bi] - 4 + q[2] * 6 - (22 - y) * 0.35; if (z < -30) return null; const p = P(x, y, z); return <circle key={i} cx={p[0]} cy={p[1]} r={Math.min(4.5, p[2] * 0.03 * q[4])} fill="#fff3cf" opacity={0.75 * Math.sin((Math.PI * y) / 22)} />; })}<Vig c="#120806" o={0.6} /></S>;
};
