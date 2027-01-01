import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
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

const MAP = 'M0 -50L9 -26L26 -36L22 -12L46 -14L36 2L48 12L20 20L22 34L4 26L3 52H-3L-4 26L-22 34L-20 20L-48 12L-36 2L-46 -14L-22 -12L-26 -36L-9 -26Z';
const tree = (x: number, y: number, s: number, c: A, t: number, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-16 0C-10 -90 -14 -150 -60 -210L-46 -218C-24 -190 -8 -170 -2 -150C4 -190 20 -220 50 -250L62 -240C30 -200 18 -120 18 0Z" fill="#5a3234" />{[[0, 0, 0], [1, 10, -12], [2, 22, -26]].map(([i, dx, dy]: A) => <g key={i} transform={`translate(${-dx * 0.6 + wave(t, 1, k * 0.2 + i * 0.1) * (3 + i * 2)} ${-250 + dy})`}><path d="M-170 40C-210 -10 -170 -70 -120 -70C-120 -130 -40 -160 0 -120C40 -170 130 -140 130 -80C190 -70 200 10 160 40C110 76 -110 80 -170 40Z" fill="#3a1a1f" opacity={0.18} transform={`translate(7 10) scale(${1 - i * 0.2})`} /><path d="M-170 40C-210 -10 -170 -70 -120 -70C-120 -130 -40 -160 0 -120C40 -170 130 -140 130 -80C190 -70 200 10 160 40C110 76 -110 80 -170 40Z" fill={c[i]} transform={`scale(${1 - i * 0.2})`} /></g>)}</g>;
export const P0229AutumnCourt = () => {
  const t = useT(), P = cam({eye: [30, 22, -46], at: [3, 0, 0], f: 1150, cx: 760, cy: 740}), [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 4), s * 17), h = P(d * s * 4, 0, s * 17);
  const L = arr(54, (i: number) => { const r0 = mulberry32(i * 5 + 1), a = r0(), y0 = r0(), sc = 0.4 + r0() * 0.9, k = 1 + (i % 2), q = fr(a + t * k); return {x: lerp(2100, -180, q), y: 120 + y0 * 880 + Math.sin(TAU * (q * 2 + y0)) * 90 - Math.sin(Math.PI * q) * 60, r: TAU * (t * (1 + (i % 3)) + a), f: Math.cos(TAU * (t * (2 + (i % 3)) + y0)), sc, c: ['#e4572e', '#f29e38', '#c8372d', '#f6c04d', '#a82e2e'][i % 5]}; });
  return <S bg="#f8e3bf">{[['#f4d3a0', 300], ['#eebd82', 380], ['#dd9a63', 460]].map(([c, y]: A, i) => <g key={i}><path d={`M0 ${y + 14}Q300 ${y - 90} 640 ${y - 6}T1240 ${y - 26}T1920 ${y}V1080H0Z`} fill="#7a3a2a" opacity={0.12} /><path d={`M0 ${y}Q300 ${y - 104} 640 ${y - 20}T1240 ${y - 40}T1920 ${y - 14}V1080H0Z`} fill={c} /></g>)}
    {tree(190, 640, 1, ['#c8372d', '#e4572e', '#f2793a'], t, 1)}{tree(530, 560, 0.8, ['#d98a2b', '#f2aa3c', '#f8c862'], t, 2)}{tree(980, 560, 0.85, ['#a82e2e', '#c8372d', '#e4572e'], t, 3)}{tree(1380, 580, 1, ['#d9712b', '#f29038', '#f8b155'], t, 4)}
    <path d="M0 600Q960 560 1920 610V1080H0Z" fill="#6f8f5a" /><path d="M0 622Q960 582 1920 632V1080H0Z" fill="#5f8050" />
    <path d={flr(P, -17, -31, 18.5, 31)} fill="#2a3a2a" opacity={0.3} /><Court P={P} ap="#2f6650" c="#3c8a78" k="#c95a3c" l="#fff4de" ax={16} az={30} w={0.28} />
    {arr(46, (i: number) => { const r0 = mulberry32(i + 300), p = P(-16 + r0() * 32, 0, -29 + r0() * 58); return <path key={i} d={MAP} fill={['#e4572e', '#f29e38', '#c8372d', '#f6c04d'][i % 4]} transform={`translate(${p[0]} ${p[1]}) scale(${p[2] * 0.014} ${p[2] * 0.008}) rotate(${r0() * 360})`} />; })}
    <ellipse cx={h[0]} cy={h[1]} rx={h[2] * 0.45} ry={h[2] * 0.15} fill="#17302a" opacity={0.5} />{s > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.4} flat c="#fff05c" hole="#9a8420" a={t * 18} />}<Net P={P} m="#22302a" post="#22302a" nx={46} ny={7} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.4} flat c="#fff05c" hole="#9a8420" a={t * 18} />}
    <g transform="translate(1590 900)"><path d="M-10 90H14V-420H-10Z" fill="#3a2a2e" /><path d="M-34 -420H38L24 -500H-20Z" fill="#ffe3a0" /><path d="M-44 -500H48L2 -540Z" fill="#3a2a2e" /><path d="M-34 -420H38V-408H-34Z" fill="#3a2a2e" /><path d="M-200 30H-60V50H-200ZM-200 -30H-60V-12H-200ZM-190 50V96H-176V50ZM-84 50V96H-70V50ZM-190 -40V40H-178V-40ZM-82 -40V40H-70V-40Z" fill="#8a4a33" /></g>
    {L.map((l: A, i: number) => <g key={i}><path d={MAP} transform={`translate(${l.x + 10} ${l.y + 16}) rotate(${(l.r * 180) / Math.PI}) scale(${l.sc} ${l.sc * l.f})`} fill="#3a1a1f" opacity={0.16} /><path d={MAP} transform={`translate(${l.x} ${l.y}) rotate(${(l.r * 180) / Math.PI}) scale(${l.sc} ${l.sc * l.f})`} fill={l.f > 0 ? l.c : mix(l.c, '#3a1210', 0.3)} /></g>)}</S>;
};
