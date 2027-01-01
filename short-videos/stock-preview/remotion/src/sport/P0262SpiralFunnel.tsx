import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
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
/** Kanvas 2D resolusi 4K, dilukis semula setiap frame. */
const Cv = ({draw}: A) => { const r = React.useRef<A>(null); React.useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); draw(g); }); return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Bola berlubang pada kanvas. */
const cball = (g: A, x: number, y: number, r: number, c = '#d9f03a', a = 0, b = 0, n = 40, hole?: A) => { const q = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.05, x, y, r * 1.05); q.addColorStop(0, mix(c, '#ffffff', 0.7)); q.addColorStop(0.45, c); q.addColorStop(1, mix(c, '#1a1408', 0.5)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = hole ?? mix(c, '#1c1a08', 0.7); g.fill(new Path2D(holesD(x, y, r, a, b, n))); };

const P = cam({eye: [0, 30, -38], at: [0, -2.5, 0], f: 1500, cy: 520});
const yy = (r: number) => -9 / (r * 0.36 + 0.42) + 1.4;
export const P0262SpiralFunnel = () => {
  const t = useT(), C = ['#ff6b6b', '#ffd23f', '#38c9a8', '#4f8dff', '#b57bff', '#ff9f4a'], n = 18;
  return <><S bg="#e9edf3"><defs><RG id="bg" s={['#ffffff', '#dfe5ee', '#bcc7d6']} /></defs><R f="url(#bg)" />
    {arr(34, (i: number) => { const r = 19 - i * 0.55, c = P(0, yy(r), 0), e = P(r, yy(r), 0), f = P(0, yy(r), -r), g = P(0, yy(r), r); return <ellipse key={i} cx={960} cy={(f[1] + g[1]) / 2} rx={e[0] - c[0]} ry={Math.abs(f[1] - g[1]) / 2} fill={mix('#fbfcfe', '#2c3850', (i / 33) ** 2.3)} stroke={i === 0 ? '#aebacb' : mix('#e3e9f2', '#3c4a66', (i / 33) ** 2)} strokeWidth={i === 0 ? 10 : 2} />; })}{(() => { const r = 19, e = P(r, yy(r), 0), f = P(0, yy(r), -r), g = P(0, yy(r), r); return <ellipse cx={960} cy={(f[1] + g[1]) / 2} rx={e[0] - 960} ry={Math.abs(f[1] - g[1]) / 2} fill="none" stroke="#ffffff" strokeWidth={5} />; })()}</S>
    <Cv draw={(g: A) => { const B = arr(n, (i: number) => { const q = fr((i + t * 6) / n), r = 17.5 * (1 - q) ** 0.72 + 0.7, a = -TAU * (Math.pow(q, 1.9) * 7 + q * 2.2) + 0.4, h = yy(r) + 0.9, p = P(Math.cos(a) * r, h, Math.sin(a) * r), s = P(Math.cos(a) * r, yy(r), Math.sin(a) * r), id = i; return {p, s, q, id, a}; }).sort((a: A, b: A) => b.p[3] - a.p[3]); B.forEach((b: A) => { const o = Math.min(1, b.q * 12, (1 - b.q) * 14); g.globalAlpha = 0.28 * o; g.fillStyle = '#26324a'; g.beginPath(); g.ellipse(b.s[0] + 8, b.s[1] + 6, b.p[2] * 1.05, b.p[2] * 0.6, 0, 0, TAU); g.fill(); g.globalAlpha = 1; cball(g, b.p[0], b.p[1], Math.max(0.5, b.p[2] * 0.92 * Math.min(1, b.q * 12) * Math.min(1, (1 - b.q) * 14)), C[b.id % 6], b.a * 2, 0.5 + b.q * 9, 34); }); }} /></>;
};
