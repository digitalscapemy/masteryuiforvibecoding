import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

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
const Ball = ({x = 0, y = 0, r = 40, c = '#d9f03a', a = 0, b = 0, n = 40, hole, flat, line, o}: A) => { const id = 'bl' + c.slice(1), d = holesD(x, y, r, a, b, n); return (
  <g opacity={o}>{!flat && <RG id={id} s={[mix(c, '#ffffff', 0.75), mix(c, '#ffffff', 0.15), c, mix(c, '#1a1408', 0.45)]} c={[0.36, 0.3, 0.75]} />}
    <circle cx={x} cy={y} r={r} fill={flat ? c : `url(#${id})`} stroke={line} strokeWidth={line ? r * 0.07 : 0} />
    {!flat && <path d={d} fill={mix(c, '#ffffff', 0.55)} transform={`translate(${r * 0.014} ${r * 0.02})`} />}
    <path d={d} fill={hole ?? mix(c, '#1c1a08', 0.72)} /></g>); };
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];
/** Kamera 3D ringkas. Unit dunia = kaki: x lebar gelanggang, y tinggi, z panjang. ortho = skala tetap (isometrik). */
const cam = ({eye, at = [0, 0, 0], f = 1400, cx = W / 2, cy = H / 2, ortho}: A) => {
  const d = [at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]], q = Math.atan2(d[0], d[2]), p = Math.atan2(-d[1], Math.hypot(d[0], d[2])), cq = Math.cos(q), sq = Math.sin(q), cp = Math.cos(p), sp = Math.sin(p);
  const C = (X: number, Y: number, Z: number) => { const a = X - eye[0], b = Y - eye[1], c = Z - eye[2], z1 = a * sq + c * cq; return [a * cq - c * sq, b * cp + z1 * sp, z1 * cp - b * sp]; };
  const V = (c: A) => { const s = ortho ?? f / Math.max(c[2], 0.05); return [cx + c[0] * s, cy - c[1] * s, s, c[2]]; };
  const P: A = (X: number, Y: number, Z: number) => V(C(X, Y, Z)); P.C = C; P.V = V; P.o = ortho; return P;
};

export const P0399KineticMobile = () => {
  const t = fr(useT() + 0.62), P = cam({eye: [0, 0, -60], at: [0, 0, 0], f: 1300, cx: 1240, cy: 430}), it: A[] = [], w: A[] = [], nd = (x: number, y: number, z: number, L: number, turns: number, ph: number, l: A, r: A) => { const a = TAU * (t * turns + ph), dx = Math.cos(a), dz = Math.sin(a), tl = 0.5 * wave(t, 1, ph); [[-1, l], [1, r]].forEach(([g, q]: A) => { const ln = L * q.k, p = [x + g * dx * ln, y - 0.9 + g * tl, z + g * dz * ln]; w.push([[x, y, z], [x + g * dx * ln * 0.5, y + 0.9, z + g * dz * ln * 0.5], p]); const b = [p[0], p[1] - q.d, p[2]]; w.push([p, p, b]); if (q.n) nd(b[0], b[1], b[2], q.n[0], q.n[1], q.n[2], q.n[3], q.n[4]); else it.push([b, q.s, q.c, q.z, a * 2 * (g as number) + ph]); }); };
  nd(0, 16, 0, 15, 1, 0.08, {k: 0.9, d: 3.5, n: [8.5, -1, 0.3, {k: 1, d: 3, s: 'd', c: '#e5322a', z: 3.4}, {k: 0.8, d: 3.6, n: [5.4, 1, 0.55, {k: 1, d: 3, s: 'b', c: '#f4e53a', z: 2.7}, {k: 1, d: 4.6, s: 'l', c: '#1f4fa8', z: 2.6}]}]}, {k: 1, d: 2.6, n: [8, -1, 0.7, {k: 1, d: 2.8, s: 'p', c: '#1f4fa8', z: 4.6}, {k: 0.9, d: 3.4, n: [5.6, 1, 0.2, {k: 1, d: 2.6, s: 'd', c: '#16161c', z: 2.3}, {k: 1, d: 3.4, s: 'b', c: '#ff8a2a', z: 3}]}]});
  const dr = (sh: boolean) => <g>{w.map(([a, b, c]: A, i: number) => { const p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]), r = P(c[0], c[1], c[2]); return <path key={i} d={`M${p[0]} ${p[1]}Q${q[0]} ${q[1]} ${r[0]} ${r[1]}`} stroke={sh ? '#8a8a94' : '#1c1c22'} strokeWidth={sh ? 6 : 5} fill="none" strokeLinecap="round" />; })}{[...it].sort((a, b) => b[0][2] - a[0][2]).map(([b, s, c, z, a]: A, i: number) => { const p = P(b[0], b[1], b[2]), r = z * p[2], f = Math.max(0.1, Math.abs(Math.cos(a))), C = sh ? '#8a8a94' : c, back = Math.cos(a) < 0; return <g key={i} transform={`translate(${p[0]} ${p[1]})`}>{s === 'b' ? sh ? <circle cy={r} r={r} fill={C} /> : <Ball y={r} r={r} c={c} a={a * 0.5} b={0.3} n={24} /> : s === 'd' ? <ellipse cy={r} rx={r * f} ry={r} fill={sh ? C : back ? mix(c, '#000000', 0.25) : c} /> : s === 'l' ? <path d={`M0 0C${-r * 1.1 * f} ${r * 0.8} ${-r * 0.7 * f} ${r * 1.9} 0 ${r * 2.5}C${r * 0.7 * f} ${r * 1.9} ${r * 1.1 * f} ${r * 0.8} 0 0Z`} fill={sh ? C : back ? mix(c, '#000000', 0.2) : c} /> : <g transform={`translate(0 ${r * 1.15}) scale(${(r / 105) * f} ${r / 105})`}><path d={PADS[0]} fill={sh ? C : back ? mix(c, '#000000', 0.25) : c} /><path d="M-15 104H15V210H-15Z" fill={sh ? C : '#16161c'} />{!sh && <><circle cy={-10} r={44} fill="#fff" /><circle cy={-10} r={24} fill="#e5322a" /></>}</g>}</g>; })}</g>;
  return <S bg="#f1efea"><defs><LG id="bg" s={['#fbfaf7', '#e4e1da']} x={1} y={1} /><LG id="fl" s={['#d6d0c4', '#bdb5a6']} /></defs><R f="url(#bg)" /><path d="M0 930H1920V1080H0Z" fill="url(#fl)" /><path d="M0 924H1920V936H0Z" fill="#fff" opacity={0.7} /><path d="M-100 0L560 0L1080 930H240Z" fill="#fff" opacity={0.5} /><path d="M700 0L900 0L1420 930H1220Z" fill="#fff" opacity={0.35} /><clipPath id="wl"><rect width={W} height={926} /></clipPath><g clipPath="url(#wl)"><g opacity={0.2} transform="translate(-130 110) scale(1)"><path d="M1240 -200V90" stroke="#8a8a94" strokeWidth={6} />{dr(true)}</g></g><path d={`M1240 -10V${P(0, 16, 0)[1]}`} stroke="#1c1c22" strokeWidth={5} /><circle cx={1240} cy={P(0, 16, 0)[1]} r={9} fill="#e5322a" />{dr(false)}</S>;
};
