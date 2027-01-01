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

const COL = [['#ff8fa3', '#fff3f0'], ['#ffc75f', '#fff6df'], ['#7ecbe0', '#f2fbff'], ['#b39ddb', '#f7f2ff'], ['#8fd694', '#f4fff2'], ['#ff9f68', '#fff2e6']];
const PP = (() => { const r = mulberry32(9), o: A = []; for (let j = 0; j < 12; j++) for (let i = 0; i < 18; i++) { const x = i * 116 + (j % 2) * 58 - 30 + (r() - 0.5) * 22, y = j * 100 - 14 + (r() - 0.5) * 20; if (Math.abs(x - 960) < 585 && Math.abs(y - 540) < 325) continue; o.push([x, y, 52 + r() * 15, Math.floor(r() * 6), r(), r() > 0.5 ? 1 : -1, 6 + 2 * Math.floor(r() * 2)]); } return o; })();
export const P0234ParasolCrowd = () => {
  const t = useT(), P = cam({eye: [-80, 0.01, 0].map((v, i) => [0, 80, 0.01][i]), at: [0, 0, 0.02], ortho: 18, cx: 0, cy: 0}), [s, u, d] = rally(t, 4), h = flight(u, 2.4, 4);
  return <S bg="#d9cba8"><path d={speckD(4, 1200, 1, 3)} fill="#b9a67c" /><g transform="translate(960 540) rotate(90)"><rect x={-300} y={-556} width={618} height={1130} rx={16} fill="#8a7a55" opacity={0.35} /><Court P={P} ap="#3fa46a" c="#57bd80" k="#2f8f5a" ax={16} az={30} w={0.34} /><rect x={-208} y={6} width={416} height={20} fill="#184a33" opacity={0.3} /><rect x={-208} y={-5} width={416} height={10} fill="#fff" /><path d={arr(50, (i: number) => `M${-204 + i * 8.3} -5v10`).join('')} stroke="#2a4a3a" strokeWidth={1.6} /><circle cx={-208} r={9} fill="#2a4a3a" /><circle cx={208} r={9} fill="#2a4a3a" />
      <circle cx={d * s * 90 + 10 + h * 8} cy={s * 320 + h * 8} r={12} fill="#10402a" opacity={0.35} /><Ball x={d * s * 90} y={s * 320} r={14 + h * 2.4} c="#fff04d" a={t * 20} /></g>
    {PP.map((q: A, i: number) => <ellipse key={i} cx={q[0] + 16} cy={q[1] + 20} rx={q[2]} ry={q[2] * 0.96} fill="#5b4a22" opacity={0.24} />)}
    {PP.map(([x, y, r, c, ph, sg, n]: A, i: number) => { const a0 = (t * sg * (360 / n) * 2 + ph * 360), dx = wave(t, 1, ph) * 4, V = (k: number, q = 1) => [Math.cos((k * TAU) / n) * r * q, Math.sin((k * TAU) / n) * r * q]; return <g key={i} transform={`translate(${x + dx} ${y + wave(t, 1, ph + 0.25) * 4}) rotate(${a0})`}>{[0, 1].map((g) => <path key={g} d={arr(n / 2, (k: number) => { const p = V(k * 2 + g), q = V(k * 2 + g + 1), m = V(k * 2 + g + 0.5, 0.9); return `M0 0L${p[0]} ${p[1]}Q${m[0]} ${m[1]} ${q[0]} ${q[1]}Z`; }).join('')} fill={COL[c][g]} />)}<path d={arr(n, (k: number) => { const p = V(k); return `M0 0L${p[0]} ${p[1]}`; }).join('')} stroke={mix(COL[c][0], '#000000', 0.18)} strokeWidth={1.6} /><circle r={5} fill={mix(COL[c][0], '#000000', 0.35)} /></g>; })}</S>;
};
