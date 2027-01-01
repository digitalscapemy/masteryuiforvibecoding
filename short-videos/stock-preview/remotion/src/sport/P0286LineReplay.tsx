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
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };

export const P0286LineReplay = () => {
  const t = useT(), zm = ease(0.5 - 0.5 * Math.cos(TAU * (t - 0.02))), P = cam({eye: [lerp(-9, -3.4, zm), lerp(6, 2.3, zm), lerp(-34, -27.2, zm)], at: [lerp(0, 0.5, zm), 0.2, lerp(-14, -21.2, zm)], f: 1150, cx: 1060, cy: 560}), B0 = [0.6, 0, -21.95], u = fr(t + 0.06), K = (v: number) => v < 0.5 ? [lerp(5, B0[0], v / 0.5), 4.6 * (1 - (v / 0.5)) ** 0.9 * (1 + 0.6 * (v / 0.5)) + 0.13, lerp(4, B0[2], v / 0.5)] : [lerp(B0[0], -2, (v - 0.5) / 0.5), 0.13 + 4 * 1.5 * ((v - 0.5) / 0.5) * (1 - 0.5 * (v - 0.5) / 0.5), lerp(B0[2], -33, (v - 0.5) / 0.5)];
  const mk = hold(u, 0.5, 0.54, 0.88, 0.98), pt = (a: number, b: number, c: string, w: number, o: number) => <path d={pg(P, arr(30, (i: number) => K(lerp(a, b, i / 29))), false)} stroke={c} strokeWidth={w} fill="none" opacity={o} strokeLinecap="round" />, el = (r: number) => pg(P, arr(28, (i: number) => { const a = (i / 28) * TAU; return [B0[0] + Math.cos(a) * 0.13 * r, 0.006, B0[2] + Math.sin(a) * 0.24 * r]; })), bu = Math.min(u, 0.985), k = K(bu), b = P(k[0], k[1], k[2]), s = P(k[0], 0, k[2]);
  return <S bg="#3a4048"><defs><LG id="bg" s={['#2a2f36', '#4c545e']} /></defs><R f="url(#bg)" /><path d={flr(P, -60, -33, 60, 40)} fill="#59636e" /><path d={arr(61, (i: number) => pg(P, [[-30 + i, 0.001, -33], [-30 + i, 0.001, 26]], false)).join('') + arr(60, (i: number) => pg(P, [[-30, 0.001, -33 + i], [30, 0.001, -33 + i]], false)).join('')} stroke="#707b87" strokeWidth={1.4} /><path d={flr(P, -10, -22, 10, 22, 0.002)} fill="#3f8f6a" opacity={0.85} /><path d={linesD(P, 0.17, 0.004)} fill="#ffffff" /><Net P={P} m="#dfe7ee" mo={0.3} nx={40} ny={6} />
    {pt(0, Math.min(u, 0.5), '#ffe14a', 5, 0.9)}{u > 0.5 && pt(0.5, u, '#ffe14a', 5, 0.5)}{arr(9, (i: number) => { const v = u - (i + 1) * 0.022; if (v < 0) return null; const q = K(v), p = P(q[0], q[1], q[2]); return <circle key={i} cx={p[0]} cy={p[1]} r={p[2] * 0.125} fill="none" stroke="#ffe14a" strokeWidth={2} opacity={0.6 - i * 0.06} />; })}
    <path d={el(1)} fill="#12181e" opacity={mk} /><path d={el(1.5 + 0.25 * wave(t, 8))} fill="none" stroke="#7dff9a" strokeWidth={5} opacity={mk} />{mk > 0.01 && (() => { const p = P(B0[0], 0, B0[2]); return <g stroke="#7dff9a" strokeWidth={4} fill="none" opacity={mk}><path d={`M${p[0]} ${p[1]}L${p[0] + 190} ${p[1] - 190}H${p[0] + 330}`} /><circle cx={p[0] + 372} cy={p[1] - 190} r={40} fill="#1e3b2c" /><path d={`M${p[0] + 353} ${p[1] - 190}l14 15l26 -30`} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>; })()}
    <ellipse cx={s[0]} cy={s[1]} rx={s[2] * 0.14} ry={s[2] * 0.05} fill="#10151a" opacity={0.45} /><Ball x={b[0]} y={b[1]} r={b[2] * 0.14} c="#f4ec3a" a={t * 30} b={0.4} n={40} o={cl((1 - u) * 20)} /><g fill="none" stroke="#dfe7ee" strokeWidth={5} opacity={0.7}><path d="M70 150V70H150M1850 150V70H1770M70 930V1010H150M1850 930V1010H1770" /></g><circle cx={120} cy={120} r={12} fill={wave(t, 5) > 0 ? '#ff4a4a' : '#7a2a2a'} /></S>;
};
