import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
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
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const Tent = ({x, y, s, c, t, ph}: A) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-118 12H142V36H-100Z" fill="#3c5b57" opacity={0.22} /><path d="M-110 -70H110V14H-110Z" fill="#fff8ec" />{arr(5, (i: number) => <rect key={i} x={-110 + i * 48} y={-70} width={24} height={84} fill={c} />)}<path d="M-34 14V-40Q0 -66 34 -40V14Z" fill="#7a5a6b" /><path d="M-34 14V-40Q-20 -50 -8 -54Q-16 -10 -34 14ZM34 14V-40Q20 -50 8 -54Q16 -10 34 14Z" fill="#fff" /><path d="M0 -190Q-40 -96 -130 -66H130Q40 -96 0 -190Z" fill="#fff8ec" /><path d="M0 -190Q-26 -96 -78 -66H-28Q-8 -96 0 -190ZM0 -190Q8 -96 28 -66H78Q26 -96 0 -190Z" fill={c} />{arr(10, (i: number) => <path key={i} d={`M${-130 + i * 26} -67h26a13 15 0 0 1 -26 0Z`} fill={i % 2 ? '#fff8ec' : c} />)}<path d="M0 -188V-262" stroke="#7a5a6b" strokeWidth={5} /><path d={pl([...arr(7, (i: number) => [i * 11, -260 + i * 2 + 5 * Math.sin(TAU * (t * 3 - i * 0.16 + ph)) * i * 0.22]), ...arr(7, (i: number) => [66 - i * 11, -232 - (6 - i) * 1.5 + 5 * Math.sin(TAU * (t * 3 - (6 - i) * 0.16 + ph)) * (6 - i) * 0.22])], true)} fill={c} /></g>;
const TREE = (x: number, y: number, s: number, k: number, t: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, k * 0.13) * 1.5})`}><ellipse cx={20} cy={4} rx={50} ry={13} fill="#3c5b57" opacity={0.2} /><rect x={-5} y={-40} width={10} height={44} fill="#8b6a58" /><circle cy={-74} r={46} fill="#5da287" /><circle cx={-9} cy={-83} r={33} fill="#7cbf9d" /><circle cx={-14} cy={-91} r={18} fill="#a4d8b6" /></g>;
export const P0211TentVillage = () => {
  const t = useT(), P = (ox: number, oy: number) => cam({eye: [-50, 52, -60], at: [0, 0, 0], ortho: 8.6, cx: ox, cy: oy}), CT = [[760, 380, '#ef8d77', '#5b9fc4'], [1120, 600, '#7bb8a0', '#f2b45f'], [700, 790, '#6ba3cf', '#e9786b']];
  return <S bg="#bfe3cb">{[['#a9d8bb', 0], ['#97cdac', 130], ['#84c09c', 330], ['#73b38e', 560]].map(([c, y]: A, i) => <g key={i}><path d={`M0 ${y + 74 + i * 20}Q480 ${y - 20} 960 ${y + 70}T1920 ${y + 40}V1080H0Z`} fill="#3c5b57" opacity={0.1} /><path d={`M0 ${y + 60 + i * 20}Q480 ${y - 34} 960 ${y + 56}T1920 ${y + 26}V1080H0Z`} fill={c} /></g>)}
    <path d="M-20 560Q420 520 620 590T1060 420T1940 300" stroke="#fdf3df" strokeWidth={58} fill="none" /><path d="M420 1100Q600 940 560 600" stroke="#fdf3df" strokeWidth={46} fill="none" />
    {CT.map(([x, y, a, c]: A, i) => { const Q = P(x, y), [s, u, d] = rally(t + i * 0.13, 4 + (i === 1 ? 2 : 0)), b = Q(d * s * 4, flight(u, 2.4, 4), s * 17), h = Q(d * s * 4, 0, s * 17); return <g key={i}><path d={flr(Q, -16, -29, 18.5, 27)} fill="#3c5b57" opacity={0.25} /><Court P={Q} ap={a} c={c} k="#fff1d8" l="#ffffff" ax={15} az={28} w={0.5} /><path d={pg(Q, [[-11, 0, 0], [11, 0, 0], [11, 3.4, 0], [-11, 3.4, 0]])} fill="#ffffff" opacity={0.75} /><path d={pg(Q, [[-11, 3.4, 0], [11, 3.4, 0]], false)} stroke="#fff" strokeWidth={5} /><circle cx={h[0]} cy={h[1]} r={6} fill="#37515a" opacity={0.4} /><circle cx={b[0]} cy={b[1]} r={8.5} fill="#ffe95c" stroke="#d3ac26" strokeWidth={2} /></g>; })}
    {TREE(90, 300, 1.1, 1, t)}{TREE(200, 330, 0.8, 2, t)}{TREE(1510, 250, 0.9, 3, t)}{TREE(1620, 270, 1.15, 4, t)}{TREE(1760, 250, 0.8, 5, t)}
    <Tent x={360} y={330} s={0.78} c="#e9786b" t={t} ph={0} /><Tent x={580} y={250} s={0.7} c="#5b9fc4" t={t} ph={0.3} /><Tent x={1180} y={270} s={0.78} c="#f2b45f" t={t} ph={0.6} /><Tent x={1420} y={400} s={0.95} c="#7a9fd4" t={t} ph={0.1} />
    <Tent x={230} y={650} s={1.05} c="#f2b45f" t={t} ph={0.5} /><Tent x={330} y={960} s={1.2} c="#9b86c9" t={t} ph={0.8} />{TREE(90, 860, 1.3, 6, t)}{TREE(1040, 960, 1.1, 7, t)}{TREE(1160, 1010, 0.9, 8, t)}</S>;
};
