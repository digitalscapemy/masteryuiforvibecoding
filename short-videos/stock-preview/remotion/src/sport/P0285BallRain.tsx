import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
/** Kanvas 2D resolusi 4K, dilukis semula setiap frame. */
const Cv = ({draw}: A) => { const r = React.useRef<A>(null); React.useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); draw(g); }); return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Bola berlubang pada kanvas. */
const cball = (g: A, x: number, y: number, r: number, c = '#d9f03a', a = 0, b = 0, n = 40, hole?: A) => { const q = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.05, x, y, r * 1.05); q.addColorStop(0, mix(c, '#ffffff', 0.7)); q.addColorStop(0.45, c); q.addColorStop(1, mix(c, '#1a1408', 0.5)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = hole ?? mix(c, '#1c1a08', 0.7); g.fill(new Path2D(holesD(x, y, r, a, b, n))); };

const BL = (() => { const r = mulberry32(85); return arr(330, () => ({x: r() * 54 - 27, z: r() * 74 - 20, p: r(), k: 1 + Math.floor(r() * 2), h: 24 + r() * 14, vx: (r() - 0.5) * 9, vz: (r() - 0.5) * 7, c: r() < 0.8 ? '#f4e534' : r() < 0.5 ? '#ffffff' : '#ff9d3c', a: r() * 6})); })();
export const P0285BallRain = () => {
  const t = useT(), P = cam({eye: [-16, 13, -36], at: [1, 5.2, 6], f: 1150, cx: 960, cy: 580});
  return <><S bg="#0d2f6e"><defs><LG id="bg" s={['#0a2050', '#1c56b0', '#5f9fe8']} /><RG id="sp" s={['#ffffff', '#ffffff']} o={[0.35, 0]} /></defs><R f="url(#bg)" /><ellipse cx={960} cy={430} rx={980} ry={300} fill="url(#sp)" /><path d={flr(P, -90, -35, 90, 120)} fill="#164a9c" /><Court P={P} ap="#1f5fc0" c="#2f7ce6" k="#f08a3c" w={0.26} ax={17} az={31} /></S>
    <Cv draw={(g: A) => { const D: A = []; BL.forEach((b) => { const q = fr(b.p + t * b.k), F = 0.5, B = [[0, F], [F, F + 0.22], [F + 0.22, F + 0.37], [F + 0.37, F + 0.47], [F + 0.47, F + 0.53]], hh = [0, 7, 3.2, 1.3, 0.4]; let y = 0.5, i = B.findIndex((w) => q < w[1]); const mv = cl((q - F) / 0.5); if (i === 0) y = b.h * (1 - (q / F) ** 2) + 0.5; else if (i > 0) { const u = (q - B[i][0]) / (B[i][1] - B[i][0]); y = 0.5 + 4 * hh[i] * u * (1 - u); } const x = b.x + b.vx * mv * 1.3, z = b.z + b.vz * mv * 1.3, p = P(x, y, z), s = P(x, 0, z); if (p[3] > 6) D.push([p, s, y, b, q]); }); D.sort((a: A, b: A) => b[0][3] - a[0][3]); D.forEach(([p, s, y, b, q]: A) => { const f = Math.min(1, (1 - q) * 9, q * 20); g.globalAlpha = 0.34 * Math.max(0, 1 - y / 26) * f; g.fillStyle = '#06204e'; g.beginPath(); g.ellipse(s[0], s[1], s[2] * 0.6, s[2] * 0.2, 0, 0, TAU); g.fill(); }); g.globalAlpha = 1; D.forEach(([p, s, y, b, q]: A) => { const f = Math.min(1, (1 - q) * 9, q * 20); cball(g, p[0], p[1], Math.max(0.3, p[2] * 0.52 * f), b.c, b.a + q * 14, b.a * 2 + q * 9, p[2] > 30 ? 40 : 24); }); }} /></>;
};
