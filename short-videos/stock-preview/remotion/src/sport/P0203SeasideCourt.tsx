import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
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
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const SP = [speckD(3, 900, 1, 3.4), speckD(9, 700, 1, 3)];
const Palm = ({x, y, s, t, ph}: A) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[[26, 34, '#a8763f', 0.35], [0, 0, '', 1]].map(([dx, dy, c, o]: A, k) => <g key={k} transform={`translate(${dx} ${dy})`} opacity={o}>{arr(9, (i: number) => { const a = i * 40 + wave(t, 1, ph + i * 0.13) * 5; return <g key={i} transform={`rotate(${a})`}><path d="M0 0C40 -34 120 -30 168 8C120 14 50 22 0 0Z" fill={c || (i % 2 ? '#2c8a57' : '#3fa564')} />{k === 1 && <path d="M8 0C60 -12 110 -8 160 7M40 -6l16 -15M70 -8l16 -14M100 -6l14 -11M50 4l14 10M84 4l14 8" stroke="#1d6a45" strokeWidth={4} fill="none" />}</g>; })}{k === 1 && <><circle r={15} fill="#8a5a2b" /><circle cx={14} cy={10} r={10} fill="#a8713a" /><circle cx={-12} cy={12} r={10} fill="#6f4520" /></>}</g>)}</g>;
export const P0203SeasideCourt = () => {
  const t = useT(), P = cam({eye: [0, 80, 0.01], at: [0, 0, 0.02], ortho: 15.5, cx: 840, cy: 560}), [s, u, d] = rally(t, 4), h = flight(u, 2.4, 4), bx = 840 + d * s * 78, by = 560 + s * 290;
  const shore = (k: number, off: number) => { const e = Math.sin(TAU * (t - k)) * 46; return 'M-20 -20' + arr(23, (i: number) => { const y = -20 + i * 51; return `L${(330 + off + e + 34 * Math.sin(y / 130 + k * 9) + 16 * Math.sin(y / 57 + TAU * (t + k))).toFixed(1)} ${y}`; }).join('') + 'L-20 1120Z'; };
  return <S bg="#f1d59c"><path d={SP[0]} fill="#d9b374" /><path d={SP[1]} fill="#fff0c9" />
    {arr(7, (i: number) => <path key={i} d={`M${1330 + i * 84} -20q40 280 -20 560t30 580`} stroke="#e2bd80" strokeWidth={9} fill="none" opacity={0.6} strokeDasharray="120 40" />)}
    <path d={shore(0.22, 92)} fill="#d8b47b" /><path d={shore(0.12, 52)} fill="#fffaf0" /><path d={shore(0.1, 30)} fill="#9fe3d6" /><path d={shore(0.05, 10)} fill="#fffaf0" opacity={0.9} /><path d={shore(0.03, -12)} fill="#4cc4c0" /><path d={shore(0.4, -130)} fill="#25a3b4" /><path d={shore(0.65, -240)} fill="#127f9e" />
    <path d={arr(40, (i: number) => { const x = (i * 97) % 250, y = fr(i * 0.137 + t * (i % 2 ? 1 : -1) * 0) * 1080, w = 26 + (i % 5) * 9; return `M${x + wave(t, 1, i * 0.1) * 18} ${y}q${w / 2} -9 ${w} 0`; }).join('')} stroke="#c9f5ee" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} />
    <g transform="rotate(-4 840 560)"><rect x={574} y={78} width={532} height={966} rx={10} fill="#c79f60" /><Court P={P} ap="#ef7f63" c="#1f9fae" k="#f7c55a" ax={16.6} az={30.5} w={0.34} />
      <path d={arr(70, (i: number) => `M${600 + (i * 131) % 480} ${90 + (i * 217) % 930}l${30 + (i % 4) * 14} ${(i % 3) - 1}`).join('')} stroke="#ffffff" strokeWidth={5} opacity={0.07} strokeLinecap="round" />
      <rect x={666} y={572} width={348} height={22} fill="#0d4a57" opacity={0.28} /><rect x={664} y={555} width={352} height={9} fill="#fffaf0" /><path d={arr(44, (i: number) => `M${668 + i * 8} 556v8`).join('')} stroke="#3a5a60" strokeWidth={1.5} /><circle cx={664} cy={560} r={9} fill="#334" /><circle cx={1016} cy={560} r={9} fill="#334" />
      <circle cx={bx + 12 + h * 9} cy={by + 12 + h * 9} r={11} fill="#0d3d4a" opacity={0.35} /><Ball x={bx} y={by} r={12 + h * 2} c="#fff36b" a={t * TAU * 3} /></g>
    {[['#e8503f', 1250, 300], ['#2f7fc1', 1262, 470], ['#f0a93b', 1246, 640]].map(([c, x, y]: A, i) => <g key={i}><ellipse cx={x + 26} cy={y + 30} rx={64} ry={60} fill="#a8763f" opacity={0.35} /><g transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.3) * 8})`}>{arr(8, (k: number) => <path key={k} d={`M0 0L${62 * Math.cos(k * 0.7854)} ${62 * Math.sin(k * 0.7854)}A62 62 0 0 1 ${62 * Math.cos((k + 1) * 0.7854)} ${62 * Math.sin((k + 1) * 0.7854)}Z`} fill={k % 2 ? '#fff7e6' : c} />)}<circle r={6} fill="#6b4a2a" /></g></g>)}
    <Palm x={1190} y={960} s={1.25} t={t} ph={0} /><Palm x={1330} y={60} s={1.4} t={t} ph={0.4} /><Palm x={1810} y={1010} s={1.1} t={t} ph={0.7} /></S>;
};
