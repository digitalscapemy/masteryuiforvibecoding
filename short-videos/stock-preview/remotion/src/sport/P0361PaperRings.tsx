import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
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
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const RG_ = (() => arr(9, (k: number) => { const r = mulberry32(k + 20), n = 10 + k, b = 150 + k * 92, ph = arr(3, () => r() * TAU), m = [3, 5, 8]; return arr(90, (i: number) => { const a = (i / 90) * TAU, q = b * (1 + 0.05 * Math.sin(m[0] * a + ph[0]) + 0.035 * Math.sin(m[1] * a + ph[1]) + 0.02 * Math.sin(m[2] * a + ph[2])); void n; return [Math.cos(a) * q * 1.18, Math.sin(a) * q]; }); }))();
export const P0361PaperRings = () => {
  const t = useT(), P = cam({eye: [-24, 26, -32], at: [0, 0, 0], f: 262, cx: 0, cy: 6}), [s, u] = rally(t, 4), b = P(s * 4, flight(u, 2.5, 5), s * 17), C = ['#dff6ff', '#b5e4fa', '#8fd0f2', '#68b8e8', '#479cd9', '#3180c4', '#2366aa', '#184c8a', '#10366a'];
  return <S bg="#0b2850"><g transform="translate(960 540)"><rect x={-960} y={-540} width={W} height={H} fill="#eafaff" /><circle r={150} fill="#c9f23a" /><path d={pg(P, [[-15, 0, -29], [15, 0, -29], [15, 0, 29], [-15, 0, 29]])} fill="#ff8a5c" /><path d={flr(P, -10, -22, 10, 22)} fill="#1f5fb0" /><path d={flr(P, -10, -7, 10, 7)} fill="#184c8a" /><path d={linesD(P, 0.6)} fill="#fff" /><path d={pg(P, [[-11, 0, 0], [11, 0, 0], [11, 3.4, 0], [-11, 3.4, 0]])} fill="#fff" opacity={0.7} /><circle cx={b[0]} cy={b[1]} r={9} fill="#fff04a" stroke="#b89a1c" strokeWidth={2} />
      {RG_.map((p: A, k: number) => { const a = (k % 2 ? 1 : -1) * 22 * wave(t, 1, k * 0.11), sc = 1 + 0.035 * wave(t, 1, k * 0.13 + 0.3), D = `M-1400 -1000H1400V1000H-1400Z` + pl(p, true); return <g key={k} transform={`rotate(${a}) scale(${sc})`}><path d={pl(p, true)} fill="none" stroke="#06182f" strokeWidth={34} opacity={0.07} transform={`rotate(${-a}) translate(0 12) rotate(${a})`} /><path d={pl(p, true)} fill="none" stroke="#06182f" strokeWidth={16} opacity={0.12} transform={`rotate(${-a}) translate(0 9) rotate(${a})`} /><path d={D} fillRule="evenodd" fill={C[k]} /><path d={pl(p, true)} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.5} /></g>; })}</g><path d={speckD(361, 2200, 1, 2.6)} fill="#ffffff" opacity={0.08} /></S>;
};
