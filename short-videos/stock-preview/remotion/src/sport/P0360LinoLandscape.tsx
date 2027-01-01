import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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

const ln = (d: string, w: number, o = 1) => ({d, w, o});
const HAT = (sd: number, n: number, f: A) => { const r = mulberry32(sd); return arr(n, () => f(r)).join(''); };
const H1 = HAT(1, 130, (r: A) => { const x = r() * 1920, y = 470 + r() * 150; return `M${x} ${y}q${14 + r() * 14} ${20 + r() * 20} ${10 + r() * 20} ${50 + r() * 50}`; }), H3 = HAT(3, 170, (r: A) => { const x = r() * 1920, y = 700 + r() * 90; return `M${x} ${y}q30 ${-8 + r() * 8} ${60 + r() * 60} ${r() * 8}`; }), H4 = HAT(4, 260, (r: A) => { const x = r() * 1920, y = 950 + r() * 130; return `M${x} ${y}q${-6 + r() * 12} -18 ${-10 + r() * 20} -38`; });
export const P0360LinoLandscape = () => {
  const t = useT(), G = '#1f4a36', C = '#f3ead2', O = '#e57a36', P = cam({eye: [-44, 26, -60], at: [0, 0, 0], f: 1000, cx: 1000, cy: 850}), Q: A = (ox: number, oz: number) => { const q: A = (x: number, y: number, z: number) => P(x + ox, y, z + oz); q.C = (x: number, y: number, z: number) => P.C(x + ox, y, z + oz); q.V = P.V; return q; }; void ln;
  return <S bg={C}><circle cx={520} cy={330} r={150} fill={O} />{arr(48, (i: number) => { const L = i % 2 ? 560 : 760; return <path key={i} d={`M0 -178L${i % 2 ? 7 : 11} ${-L}H${i % 2 ? -7 : -11}Z`} fill={O} opacity={0.85} transform={`translate(520 330) rotate(${i * 7.5 + t * 15})`} />; })}<path d={arr(9, (i: number) => `M${420 + i * 22} ${250 + Math.abs(i - 4) * 12}v${150 - Math.abs(i - 4) * 24}`).join('')} stroke={C} strokeWidth={5} opacity={0.7} />
    {[[300, 130, 1], [1250, 170, 1.3], [1750, 90, 0.9]].map(([x, y, k], i) => <g key={i} transform={`translate(${fr(x / 2400 + t * (i % 2 ? 1 : 1)) * 2400 - 240} ${y}) scale(${k})`}><path d="M-170 30Q-190 -10 -130 -18Q-116 -76 -46 -60Q0 -108 66 -58Q140 -70 150 -10Q190 10 160 34Q0 46 -170 30Z" fill={C} stroke={G} strokeWidth={8} /><path d="M-110 8Q-80 -18 -46 0M-20 -20Q20 -50 60 -18M80 10Q110 -12 136 8M-60 24H60" stroke={G} strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
    <path d="M0 640L210 430L360 560L600 380L800 560L1010 420L1240 600L1480 400L1700 560L1920 440V1080H0Z" fill={G} /><path d={H1} stroke={C} strokeWidth={6} fill="none" strokeLinecap="round" clipPath="url(#m1)" /><clipPath id="m1"><path d="M0 660L210 450L360 580L600 400L800 580L1010 440L1240 620L1480 420L1700 580L1920 460V700H0Z" /></clipPath><path d="M600 380L560 430L604 420L640 450L660 424ZM1480 400L1430 460L1484 440L1530 470L1550 450ZM210 430L170 476L216 466L250 480Z" fill={C} />
    <path d="M0 720Q300 640 700 700T1400 680T1920 710V1080H0Z" fill="#3f7f52" /><path d={H3} stroke={C} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /><path d="M1920 742C1500 730 1380 760 1180 750S700 720 300 760L-20 790V830L320 790C700 760 1000 790 1200 786S1560 760 1920 776Z" fill={C} /><path d={arr(20, (i: number) => { const x = fr(i / 20 + t) * 2000 - 40; return `M${x} ${772 + 9 * Math.sin(x / 200)}q22 -7 44 0`; }).join('')} stroke="#3f7f9a" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M0 830Q500 780 1000 800T1920 820V1080H0Z" fill="#5f9f5a" /><path d={H4} stroke={G} strokeWidth={6} fill="none" strokeLinecap="round" />
    {[[-30, 20], [14, 16]].map(([ox, oz], i) => { const q = Q(ox, oz), [s, u] = rally(t + i * 0.13, 4), b = q(s * 4, flight(u, 2.5, 4), s * 17); return <g key={i}><path d={flr(q, -16, -30, 16, 30)} fill={G} /><path d={flr(q, -15, -29, 15, 29)} fill={O} /><path d={flr(q, -10, -22, 10, 22)} fill={i ? '#2f6f8a' : G} /><path d={linesD(q, 0.5)} fill={C} /><path d={pg(q, [[-11, 0, 0], [11, 0, 0], [11, 3.4, 0], [-11, 3.4, 0]])} fill={G} opacity={0.75} /><path d={pg(q, [[-11, 3.4, 0], [11, 3.4, 0]], false)} stroke={C} strokeWidth={6} /><circle cx={b[0]} cy={b[1]} r={11} fill={C} stroke={G} strokeWidth={4} /></g>; })}
    {[[120, 900, 1.3], [250, 860, 0.9], [1620, 900, 1.2], [1790, 960, 1.6], [1470, 850, 0.8], [60, 1040, 1.6]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k}) rotate(${1.5 * wave(t, 1, i * 0.17)})`}><path d="M-9 0V-60H9V0Z" fill={G} /><path d="M0 -230C60 -190 84 -110 60 -60C30 -40 -30 -40 -60 -60C-84 -110 -60 -190 0 -230Z" fill={G} /><path d="M0 -206V-66M0 -170l-26 20M0 -170l26 20M0 -136l-38 26M0 -136l38 26M0 -100l-40 24M0 -100l40 24" stroke={C} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}<path d={speckD(360, 1500, 1, 3)} fill={C} opacity={0.35} /></S>;
};
