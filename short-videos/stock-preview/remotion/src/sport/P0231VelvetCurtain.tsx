import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0231VelvetCurtain = () => {
  const t = fr(useT() + 0.4), o = hold(t, 0.06, 0.4, 0.66, 0.97), P = cam({eye: [0, 9, -46], at: [0, 6.5, 4], f: 1180, cy: 600}), n = 15, [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.6, 4), s * 18), h = P(d * s * 4, 0, s * 18);
  const fold = (sg: number) => arr(n, (i: number) => { const w = lerp(1010, 250, o), x0 = (i / n) * w, x1 = ((i + 1) / n) * w, X = (x: number, y: number) => { const q = y / 980, pull = o * 90 * Math.sin(Math.PI * Math.min(1, q * 1.15)) * (x / w), sw = 9 * Math.sin(TAU * (t * 2 + i * 0.13 + q * 0.5)) * q; return sg < 0 ? x - pull + sw : W - x + pull - sw; }, pt = arr(9, (k: number) => k * 122), m = lerp(x0, x1, 0.4); return <g key={`${sg}${i}`}><path d={pl([...pt.map((y: number) => [X(x0, y), y]), ...pt.slice().reverse().map((y: number) => [X(x1, y), y + (y > 900 ? 14 * Math.sin(i * 2) : 0)])], true)} fill="#8d1420" /><path d={pl([...pt.map((y: number) => [X(lerp(x0, x1, 0.12), y), y]), ...pt.slice().reverse().map((y: number) => [X(m, y), y])], true)} fill="#d22a36" /><path d={pl([...pt.map((y: number) => [X(lerp(x0, x1, 0.2), y), y]), ...pt.slice().reverse().map((y: number) => [X(lerp(x0, x1, 0.28), y), y])], true)} fill="#f2616a" opacity={0.7} /><path d={pl([...pt.map((y: number) => [X(lerp(x0, x1, 0.78), y), y]), ...pt.slice().reverse().map((y: number) => [X(x1, y), y])], true)} fill="#57080f" /></g>; });
  return <S bg="#12060a"><defs><LG id="bk" s={['#1b1030', '#3b2358', '#221238']} /><LG id="bm" s={['#fff3cc', '#fff3cc']} o={[0.55, 0]} /><RG id="sp" s={['#fff6d6', '#ffe7a8']} o={[0.55, 0]} /></defs><R f="url(#bk)" /><path d={flr(P, -60, -45, 60, 40)} fill="#3a2618" /><path d={arr(41, (i: number) => pg(P, [[-60 + i * 3, 0, -45], [-60 + i * 3, 0, 40]], false)).join('')} stroke="#24160d" strokeWidth={3} />
    <Court P={P} ap="#1f6b70" c="#27519c" k="#e0713a" w={0.25} /><ellipse cx={960} cy={700} rx={620} ry={120} fill="url(#sp)" />{[420, 960, 1500].map((x, i) => <path key={i} d={`M${x - 20} 90L${960 + (x - 960) * 0.35 - 260} 760H${960 + (x - 960) * 0.35 + 260}L${x + 20} 90Z`} fill="url(#bm)" opacity={0.6 + 0.15 * wave(t, 1, i / 3)} />)}
    <ellipse cx={h[0]} cy={h[1]} rx={h[2] * 0.5} ry={h[2] * 0.13} fill="#000" opacity={0.5} />{s > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.42} c="#eaff4a" a={t * 18} />}<Net P={P} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.42} c="#eaff4a" a={t * 18} />}
    {fold(-1)}{fold(1)}<path d="M0 0H1920V120H0Z" fill="#7a0f1a" />{arr(12, (i: number) => { const x = i * 160; return <g key={i}><path d={`M${x} 90Q${x + 80} ${250 + 8 * wave(t, 1, i * 0.1)} ${x + 160} 90Z`} fill="#b01c2a" /><path d={`M${x + 26} 90Q${x + 80} ${206 + 8 * wave(t, 1, i * 0.1)} ${x + 134} 90Z`} fill="#d5303d" /><path d={`M${x} 90Q${x + 80} ${250 + 8 * wave(t, 1, i * 0.1)} ${x + 160} 90`} stroke="#f0c04f" strokeWidth={9} fill="none" /><path d={`M${x - 7} 90h14l6 74h-26Z`} fill="#f0c04f" /><path d={`M${x - 9} 130v34M${x} 130v36M${x + 9} 130v34`} stroke="#b9832a" strokeWidth={3} /></g>; })}<path d="M0 0H1920V70Q960 108 0 70Z" fill="#5b0a13" /><path d="M0 70Q960 108 1920 70" stroke="#f0c04f" strokeWidth={10} fill="none" />
    <path d="M0 1010H1920V1080H0Z" fill="#1c0e0a" /><path d="M0 1010H1920" stroke="#f0c04f" strokeWidth={6} />{arr(14, (i: number) => <g key={i} transform={`translate(${70 + i * 137} 1012)`}><path d="M-34 0A34 30 0 0 1 34 0Z" fill="#3a221a" /><circle r={74} fill="url(#sp)" opacity={0.7 + 0.3 * wave(t, 2, i * 0.14)} /></g>)}</S>;
};
