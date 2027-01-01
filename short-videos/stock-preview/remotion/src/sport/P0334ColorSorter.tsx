import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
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
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

const P = cam({eye: [-50, 44, -50], at: [0, 0, 0], ortho: 25, cx: 960, cy: 560});
export const P0334ColorSorter = () => {
  const t = useT(), n = 8, cS = ['#ffd72e', '#ff8a2c', '#ffd72e', '#ffd72e', '#ff8a2c', '#f4f6f2', '#ff8a2c', '#f4f6f2'], ln: A = {'#ffd72e': -9, '#ff8a2c': 0, '#f4f6f2': 9}, sp = 7.2, q = t * n, B: A = [];
  for (let i = -1; i < 12; i++) { const k = i + Math.floor(q), id = ((k % n) + n) % n, p = (q - Math.floor(q)) - i * 1, x = -4 - (i - (q % 1)) * 0; void p; void x; const pos = 34 - (i + 1 - (q % 1)) * sp; B.push({x: -pos * -1 - 0, c: cS[((n * 4 - i - Math.floor(-q)) % n + n) % n], id}); }
  const balls = arr(13, (j: number) => { const s = j + (q % 1), idx = (((Math.floor(q) - j) % n) + n) % n, c = cS[idx], d = -36 + s * sp, lane = ln[c], k = ease((d - 2) / 11); return {x: d, z: lerp(0, lane, k), c, d}; }), near = balls.reduce((a: A, b: A) => (b.d > -2 && b.d < 9 && (!a || Math.abs(b.d - 3) < Math.abs(a.d - 3)) ? b : a), null), g1 = balls.reduce((a: number, b: A) => a + (ln[b.c] / 9) * gs(b.d - 3, 3.1), 0);
  return <S bg="#dfe6e2"><defs><LG id="bg" s={['#f0f4f0', '#cdd8d2']} /></defs><R f="url(#bg)" /><path d={arr(40, (i: number) => pg(P, [[-120 + i * 7, -5, -80], [-120 + i * 7, -5, 120]], false) + pg(P, [[-120, -5, -80 + i * 7], [150, -5, -80 + i * 7]], false)).join('')} stroke="#c2cfc8" strokeWidth={2} /><path d={flr(P, -40, -4, 46, 6, -5) + flr(P, 8, -15, 46, 15, -5)} fill="#9fb0a8" opacity={0.5} />
    {[9, 0, -9].map((z) => <g key={z}><Box P={P} x={27} y={-4} z={z} w={38} h={3.4} d={6.4} c="#4b5a66" top="#39464f" /><path d={arr(14, (i: number) => { const x = 8.5 + ((i * 2.8 + (q % 1) * 2.8 * 2) % 37.5); return pg(P, [[x, -0.58, z - 3], [x, -0.58, z + 3]], false); }).join('')} stroke="#56656f" strokeWidth={3} /><Box P={P} x={27} y={-0.6} z={z + 3.1} w={38} h={0.9} d={0.4} c={z < 0 ? '#ffd72e' : z > 0 ? '#f4f6f2' : '#ff8a2c'} /><Box P={P} x={27} y={-0.6} z={z - 3.1} w={38} h={0.9} d={0.4} c={z < 0 ? '#ffd72e' : z > 0 ? '#f4f6f2' : '#ff8a2c'} /></g>)}
    <path d={pg(P, [[-1, -0.6, -3.3], [9, -0.6, -12.3], [9, -0.6, 12.3], [-1, -0.6, 3.3]])} fill="#44525c" /><path d={pg(P, [[-1, -0.6, -3.3], [9, -0.6, -12.3], [9, -4, -12.3], [-1, -4, -3.3]])} fill="#2f3b44" /><Box P={P} x={-20} y={-4} z={0} w={38} h={3.4} d={6.4} c="#4b5a66" top="#39464f" /><path d={arr(14, (i: number) => { const x = -38.5 + ((i * 2.8 + (q % 1) * 2.8 * 2) % 37.5); return pg(P, [[x, -0.58, -3], [x, -0.58, 3]], false); }).join('')} stroke="#56656f" strokeWidth={3} /><Box P={P} x={-20} y={-0.6} z={3.1} w={38} h={0.9} d={0.4} c="#2fa37a" />
    {[...balls].sort((a: A, b: A) => b.x + b.z - a.x - a.z).map((b: A, i: number) => { const p = P(b.x, 1.3, b.z), s = P(b.x, -0.55, b.z), o = Math.min(1, (b.d + 39) / 4, (46.5 - b.d) / 4); return o > 0 ? <g key={i} opacity={cl(o)}><ellipse cx={s[0] + 8} cy={s[1] + 4} rx={42} ry={23} fill="#1a242a" opacity={0.4} /><Ball x={p[0]} y={p[1]} r={45} c={b.c} a={-b.d * 0.55} b={0.6} /></g> : null; })}
    {[-1, 1].map((g) => { const a = 0.35 * g1, x0 = 5, z0 = g * 4.4, L = 6.5, ex = x0 + Math.cos(g * 0.45 + a) * L, ez = z0 + Math.sin(g * 0.45 + a) * L; return <g key={g}><path d={pg(P, [[x0, -0.5, z0], [ex, -0.5, ez], [ex, 1.5, ez], [x0, 1.5, z0]])} fill="#2fa37a" stroke="#1d6b50" strokeWidth={3} strokeLinejoin="round" /><circle cx={P(x0, 1.5, z0)[0]} cy={P(x0, 1.5, z0)[1]} r={13} fill="#e9eeea" stroke="#1d6b50" strokeWidth={4} /></g>; })}
    <Box P={P} x={-20} y={-0.6} z={3.1} w={0} h={0} d={0} /><Box P={P} x={-5} y={-4} z={5.4} w={3} h={14} d={2} c="#2fa37a" /><Box P={P} x={-5} y={8} z={0.6} w={4.6} h={3} d={9} c="#e9eeea" /><path d={pg(P, [[-5, 8, -2.6], [-7.4, -0.5, -2.9], [-7.4, -0.5, 2.9]]) + pg(P, [[-5, 8, -2.6], [-7.4, -0.5, 2.9], [-2.6, -0.5, 2.9]])} fill={near ? near.c : '#ffffff'} opacity={0.22} /><circle cx={P(-7.35, 9.5, -1)[0]} cy={P(-7.35, 9.5, -1)[1]} r={14} fill={balls.reduce((a: string, b: A) => (Math.abs(b.d + 5) < 3.6 ? b.c : a), '#9fb0a8')} stroke="#4b5a66" strokeWidth={4} /></S>;
};
