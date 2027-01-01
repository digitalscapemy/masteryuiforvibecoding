import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0389BallArch = () => {
  const t = useT(), P = cam({eye: [0, 7, -46], at: [0, 9, 20], f: 1150, cx: 960, cy: 520}), n = 21, C = ['#f4e53a', '#ff7a4a', '#3fc0c8', '#ffffff'], HK = ['#9a7a10', '#a83a14', '#14727a', '#9fb0bc'];
  const B = arr(n, (i: number) => { const a = Math.PI * (i / (n - 1)), p = [-Math.cos(a) * 15.5, Math.max(0, Math.sin(a) * 15) + 2.2, 0]; return [p, i]; });
  return <S bg="#6fc3f0"><defs><LG id="sk" s={['#3f9fe4', '#9fdcf6', '#f2fbf4']} /></defs><R f="url(#sk)" />{[[300, 190, 1.2], [1620, 150, 1], [900, 90, 0.7]].map(([x, y, k], i) => <path key={i} d="M-150 20Q-166 -14 -110 -22Q-96 -74 -30 -56Q20 -96 72 -46Q140 -52 138 0Q150 24 120 26H-130Z" fill="#fff" opacity={0.92} transform={`translate(${x + 44 * wave(t, 1, i * 0.3)} ${y}) scale(${k})`} />)}
    <path d={`M0 ${P(0, 0, 200)[1] + 4}H1920V1080H0Z`} fill="#7cc66a" />{arr(15, (i: number) => <path key={i} d={ell(i * 140, P(0, 0, 160)[1] - 20 - (i % 3) * 16, 96, 64 + (i % 2) * 20)} fill={i % 2 ? '#4f9f5a' : '#3f8a50'} />)}<path d={`M0 ${P(0, 0, 110)[1]}H1920V1080H0Z`} fill="#8fd476" /><path d={flr(P, -60, 38, 60, 110)} fill="#3f9fb8" /><path d={flr(P, -10, 46, 10, 90)} fill="#2f6fc0" /><path d={flr(P, -52, 46, -20, 90)} fill="#2f6fc0" /><path d={flr(P, 20, 46, 52, 90)} fill="#2f6fc0" /><path d={[46, 61, 75, 90].map((z) => flr(P, -52, z - 0.3, -20, z + 0.3) + flr(P, -10, z - 0.3, 10, z + 0.3) + flr(P, 20, z - 0.3, 52, z + 0.3)).join('') + [-52, -36, -20, -10, 0, 10, 20, 36, 52].map((x) => flr(P, x - 0.25, 46, x + 0.25, 90)).join('')} fill="#fff" />{[[-52, -20], [-10, 10], [20, 52]].map(([a, b], i) => <path key={i} d={pg(P, [[a, 0, 68], [b, 0, 68], [b, 3.2, 68], [a, 3.2, 68]])} fill="#14304a" opacity={0.5} stroke="#fff" strokeWidth={3} />)}
    <path d={pg(P, [[-9, 0, -44], [9, 0, -44], [7, 0, 38], [-7, 0, 38]])} fill="#f7e3bc" /><path d={arr(9, (i: number) => { const z = -38 + i * 9; return flr(P, -8, z, 8, z + 0.35); }).join('')} fill="#dcc08a" />{[-1, 1].map((g) => arr(6, (i: number) => { const p = P(g * 10.6, 0, -28 + i * 11), s = p[2]; return <g key={`${g}${i}`} transform={`translate(${p[0]} ${p[1]})`}>{[-1.1, 0, 1.1].map((d, m) => <g key={m} transform={`translate(${d * s} 0) rotate(${3 * wave(t, 2, i * 0.15 + m * 0.2)})`}><path d={`M0 0V${-1.5 * s}`} stroke="#3f8a50" strokeWidth={0.22 * s} /><circle cy={-1.7 * s} r={0.62 * s} fill={['#ff6a8a', '#ffd24a', '#ffffff'][(i + m) % 3]} /><circle cy={-1.7 * s} r={0.24 * s} fill="#d98a1c" /></g>)}</g>; }))}
    {[-1, 1].map((g) => [22.5, 27.5].map((x, m) => { const a = P(g * x, 0, 4), b = P(g * x, 21 - m * 3, 4), s = a[2], F = arr(9, (i: number) => { const v = i / 8; return [b[0] + g * v * 6.4 * s, b[1] + 0.3 * s + 0.55 * s * v * Math.sin(TAU * (t * 3 - v * 0.9 + m * 0.3))]; }); return <g key={`${g}${m}`}><path d={`M${a[0]} ${a[1]}V${b[1]}`} stroke="#f2f6f8" strokeWidth={0.34 * s} strokeLinecap="round" /><circle cx={b[0]} cy={b[1]} r={0.4 * s} fill="#ffc93a" /><path d={`${pl(F)}${[...F].reverse().map((p) => `L${p[0]} ${p[1] + 4 * s}`).join('')}Z`} fill={m ? '#3fc0c8' : '#ff7a4a'} /><circle cx={F[4][0]} cy={F[4][1] + 2 * s} r={1.15 * s} fill="#fff" /><path d={holesD(F[4][0], F[4][1] + 2 * s, 1.05 * s, 0.4, 0.4, 14, 0.17)} fill={m ? '#178a92' : '#c9501f'} /></g>; }))}
    {B.map(([p, i]: A) => { const q = P(p[0], p[1], p[2]), s = q[2] * (2.12 + 0.07 * wave(t, 2, i / n)); return <g key={i}>{i === 0 || i === n - 1 ? <ellipse cx={q[0]} cy={P(p[0], 0, 0)[1]} rx={s * 1.3} ry={s * 0.3} fill="#2f6f3a" opacity={0.4} /> : null}<Ball x={q[0]} y={q[1]} r={s} c={C[i % 4]} hole={HK[i % 4]} a={t * TAU * (i % 2 ? 1 : -1) + i} b={0.4} n={26} /></g>; })}</S>;
};
