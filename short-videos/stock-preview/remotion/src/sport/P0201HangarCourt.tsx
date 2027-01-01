import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const P = cam({eye: [0, 12, -50], at: [0, 7, 10], f: 1350, cy: 560});
const rib = (z: number, q = 0) => arr(25, (i: number) => { const a = Math.PI * (i / 24); return [Math.cos(a) * (44 - q), 9 + Math.sin(a) * (25 - q), z]; });
const DUST = (() => { const r = mulberry32(4); return arr(60, () => [r() * 60 - 30, 3 + r() * 20, r() * 50 - 20, r(), 1 + Math.floor(r() * 2)]); })();
export const P0201HangarCourt = () => {
  const t = useT(), o = 5 + 25 * (0.5 - 0.5 * Math.cos(TAU * t)), [s, u, d] = rally(t, 6), bz = s * 19, by = flight(u, 2.6, 4.4), b = P(s * 4 * d, by + 0.3, bz), sh = P(s * 4 * d, 0, bz);
  const Z = 58, door = (sg: number, k: number) => { const a = sg * (k > 0.7 ? o * 0.9 + 0.2 : o * 0.45 + 14.5), w = sg * 15; return <g key={`${sg}${k}`}><path d={pg(P, [[a, 0, Z + k], [a + w, 0, Z + k], [a + w, 25, Z + k], [a, 25, Z + k]])} fill={k > 0.7 ? '#33506b' : '#2a435b'} /><path d={arr(7, (i: number) => flrv(a + (w * i) / 6, Z + k)).join('') } stroke="#1c2f42" strokeWidth={3} /><path d={pg(P, [[a + w * 0.1, 16, Z + k], [a + w * 0.9, 16, Z + k], [a + w * 0.9, 20, Z + k], [a + w * 0.1, 20, Z + k]])} fill="#f6b36a" opacity={0.75} /></g>; };
  return <S bg="#0f1d2b"><defs><LG id="sky" s={['#f0603f', '#ff9a4d', '#ffe0a0']} /><LG id="fl" s={['#b9743f', '#27445c', '#142433']} /><LG id="lt" s={['#ffe6ac', '#ffb25c']} o={[0.9, 0]} /><LG id="wl" s={['#16293b', '#35536c', '#16293b']} x={1} y={0} /></defs>
    <path d={pg(P, [...rib(Z), [-44, 0, Z], [44, 0, Z]])} fill="url(#sky)" />
    <circle cx={P(0, 9, Z)[0] - 130} cy={P(0, 9, Z)[1]} r={64} fill="#fff3cf" /><path d={`M560 ${P(0, 3, Z)[1]}q120 -46 230 -18t260 -14t330 30V700H560Z`} fill="#a84f3d" />
    <g transform={`translate(${W / 2 + 40} ${P(0, 2, Z)[1] - 8})`} fill="#3c2434"><ellipse rx={31} ry={33} cy={-38} /><path d="M-250 -34L0 -52L250 -34L0 -26ZM-5 -70h10v-62h-10ZM-70 -128h140v9h-140Z" /><circle cx={-110} cy={-18} r={17} /><circle cx={110} cy={-18} r={17} /><path d="M-17 -48q17 -12 34 0l-4 9h-26Z" fill="#ffcf8a" /><path d="M-8 -8h16v14h-16ZM-116 -4h12v10h-12ZM104 -4h12v10h-12Z" /></g>
    {[-1, 1].flatMap((g) => [door(g, 1), door(g, 0.5)])}
    <path d={pg(P, [[-44, 25, Z - 1], [44, 25, Z - 1], [44, 34.5, Z - 1], [-44, 34.5, Z - 1]])} fill="#1c3146" />{[-1, 1].map((g) => <path key={g} d={pg(P, [[g * 28, 0, Z - 1], [g * 44, 0, Z - 1], [g * 44, 26, Z - 1], [g * 28, 26, Z - 1]])} fill="#1c3146" />)}
    <path d={flr(P, -44, -48, 44, Z)} fill="url(#fl)" />
    {[-1, 1].map((g) => <path key={g} d={pg(P, [[g * 44, 0, -48], [g * 44, 0, Z], [g * 44, 11, Z], [g * 44, 11, -48]])} fill={g < 0 ? '#1d3549' : '#22405a'} />)}
    <path d={arr(12, (i: number) => pg(P, [...rib(-44 + i * 9.2).slice(0, 25), ...rib(-34.8 + i * 9.2).reverse()]) ).join('')} fill="url(#wl)" />
    {arr(12, (i: number) => { const z = Z - 2 - i * 9; return <g key={i}><path d={pg(P, rib(z), false)} stroke="#6f8ca4" strokeWidth={P(0, 0, z)[2] * 0.55} fill="none" /><path d={pg(P, rib(z, 3), false)} stroke="#0e1b28" strokeWidth={P(0, 0, z)[2] * 0.3} fill="none" /><path d={arr(24, (j: number) => pg(P, [rib(z, j % 2 ? 0 : 3)[j], rib(z, j % 2 ? 3 : 0)[j + 1]], false)).join('')} stroke="#4f6a80" strokeWidth={P(0, 0, z)[2] * 0.16} /></g>; })}
    {arr(5, (i: number) => { const z = 42 - i * 17, a = P(-7, 28, z), c = P(7, 28, z); return <path key={i} d={`M${a[0]} ${a[1]}H${c[0]}`} stroke="#fff6dc" strokeWidth={a[2] * 0.5} strokeLinecap="round" />; })}
    <Court P={P} ap="#1f6f78" c="#1f5fb4" k="#e8743b" ax={17} az={30} />
    <path d={pg(P, [[-o - 0.5, 0, Z], [o + 0.5, 0, Z], [o * 1.25 + 6, 0, -45], [-o * 1.25 - 6, 0, -45]])} fill="url(#lt)" opacity={0.36} />
    <ellipse cx={sh[0]} cy={sh[1]} rx={sh[2] * 0.5} ry={sh[2] * 0.16} fill="#0a1420" opacity={0.45} />
    {bz > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.36} c="#f6f04a" a={t * TAU * 3} b={t * TAU * 2} />}<Net P={P} m="#0c1620" />{bz <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.36} c="#f6f04a" a={t * TAU * 3} b={t * TAU * 2} />}
    {DUST.map((q: A, i: number) => { const p = P(q[0] + wave(t, 1, q[3]) * 2, q[1] + wave(t, q[4], q[3] * 2), q[2]); return <circle key={i} cx={p[0]} cy={p[1]} r={p[2] * 0.045} fill="#ffe7b8" opacity={0.5 * (o / 30)} />; })}
    <Vig c="#060d15" o={0.55} /></S>;
};
const flrv = (x: number, z: number) => pg(P, [[x, 0, z], [x, 25, z]], false);
