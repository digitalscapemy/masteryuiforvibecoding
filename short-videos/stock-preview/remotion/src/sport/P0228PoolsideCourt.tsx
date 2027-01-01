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
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

export const P0228PoolsideCourt = () => {
  const t = useT(), P = cam({eye: [-34, 30, -50], at: [-4, 0, 0], f: 1120, cx: 1000, cy: 730}), [s, u, d] = rally(t, 4), b = P(15 + d * s * 4, flight(u, 2.5, 4), 2 + s * 17), Q: A = (x: number, y: number, z: number) => P(x + 15, y, z + 2); Q.C = (x: number, y: number, z: number) => P.C(x + 15, y, z + 2); Q.V = P.V;
  const pool = arr(40, (i: number) => { const a = (i / 40) * TAU; return [-22 + Math.cos(a) * 12 * (1 + 0.16 * Math.sin(a * 2)), 0, -2 + Math.sin(a) * 19 * (1 - 0.1 * Math.cos(a * 2))]; }), sc = (k: number) => pool.map((p: A) => [-22 + (p[0] + 22) * k, 0, -2 + (p[2] + 2) * k]);
  const umb = (x: number, z: number, c: string, k: number) => { const n = 10, tp = P(x, 8.4, z), rot = t * TAU / n * (k % 2 ? 2 : -2), pt = (i: number) => { const a = rot + (i / n) * TAU; return P(x + Math.cos(a) * 5, 6.4, z + Math.sin(a) * 5); }, sh = P(x + 3, 0, z + 3); return <g key={k}><ellipse cx={sh[0]} cy={sh[1]} rx={sh[2] * 4.6} ry={sh[2] * 2.1} fill="#8a4a4f" opacity={0.3} /><path d={pg(P, [[x, 0, z], [x, 7, z]], false)} stroke="#fff6e3" strokeWidth={6} />{arr(n, (i: number) => { const a = pt(i), e = pt(i + 1), m = Math.sin(rot + ((i + 0.5) / n) * TAU); return <path key={i} d={`M${tp[0]} ${tp[1]}L${a[0]} ${a[1]}L${e[0]} ${e[1]}Z`} fill={i % 2 ? (m > 0 ? '#f0dcc4' : '#fff6e3') : m > 0 ? mix(c, '#000000', 0.15) : c} />; })}<circle cx={tp[0]} cy={tp[1]} r={6} fill="#e8a33a" /></g>; };
  return <S bg="#f7b7a3"><defs><LG id="sk" s={['#f58f8b', '#fbc6a0', '#fde6bd']} /></defs><R f="url(#sk)" /><circle cx={430} cy={250} r={110} fill="#fff2cf" /><path d="M0 430L180 330L330 400L560 290L800 410L1060 320L1320 420L1600 310L1920 420V600H0Z" fill="#d9786f" /><path d="M0 470L260 390L520 460L860 400L1240 470L1560 400L1920 470V640H0Z" fill="#b8595c" />
    <path d={flr(P, -90, -49, 90, 90)} fill="#f3cf9d" />
    <g><Box P={P} x={-4} z={46} w={92} h={10} d={14} c="#fff3dc" l="#ffefd2" /><path d={pg(P, [[-54, 12.6, 36], [46, 9.6, 36], [46, 10.6, 36], [-54, 13.8, 36]])} fill="#1f9d9a" /><path d={pg(P, [[-54, 13.8, 36], [46, 10.6, 36], [46, 10.8, 54], [-54, 14, 54]])} fill="#f7fbf0" />{arr(9, (i: number) => { const x = -44 + i * 10, on = wave(t, 1, i * 0.21) > 0; return <g key={i}><path d={pg(P, [[x - 3.6, 0, 38.9], [x - 1, 0, 38.9], [x - 1, 7, 38.9], [x - 3.6, 7, 38.9]])} fill={['#e8a33a', '#ef6f5e', '#1f9d9a'][i % 3]} /><path d={pg(P, [[x + 0, 2.4, 38.9], [x + 4.6, 2.4, 38.9], [x + 4.6, 7, 38.9], [x, 7, 38.9]])} fill={on ? '#ffe9a8' : '#8fd0cc'} /></g>; })}</g>
    <path d={pg(P, sc(1.14))} fill="#fff6e3" /><path d={pg(P, sc(1))} fill="#1f9d9a" /><path d={pg(P, sc(0.93))} fill="#4cc9c4" />
    <path d={arr(26, (i: number) => { const r0 = mulberry32(i + 2), a = r0() * TAU, k = Math.sqrt(r0()) * 0.8, x = -22 + Math.cos(a) * 11 * k + wave(t, 1, r0()) * 0.8, z = -2 + Math.sin(a) * 17 * k, p = P(x, 0, z), w = p[2] * 1.5; return `M${p[0] - w} ${p[1]}q${w / 2} ${-9 * wave(t, 2, i * 0.13)} ${w} 0t${w} 0`; }).join('')} stroke="#dffbf2" strokeWidth={5} fill="none" strokeLinecap="round" />
    {(() => { const p = P(-20 + 5 * wave(t, 1), 0.6, -4 + 7 * wave(t, 1, 0.25)); return <g><ellipse cx={p[0]} cy={p[1]} rx={54} ry={26} fill="#ef6f5e" /><ellipse cx={p[0]} cy={p[1] - 3} rx={54} ry={26} fill="none" stroke="#fff6e3" strokeWidth={17} strokeDasharray="30 32" /><ellipse cx={p[0]} cy={p[1] - 1} rx={25} ry={11} fill="#4cc9c4" /></g>; })()}
    <Court P={Q} ap="#ef6f5e" c="#1f8f9a" k="#f2b84b" l="#fff6e3" ax={15} az={27} w={0.34} />{s > 0 && <Ball x={b[0]} y={b[1]} r={12} flat c="#fdfd6a" hole="#98962a" a={t * 18} />}<Net P={Q} m="#3a2630" tape="#fff6e3" post="#3a2630" nx={40} ny={6} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={13} flat c="#fdfd6a" hole="#98962a" a={t * 18} />}
    {umb(-40, 10, '#ef6f5e', 0)}{umb(-40, -12, '#1f9d9a', 1)}{umb(-4.5, 22, '#e8a33a', 2)}
    {[[1800, 1080, 1.3], [90, 640, 0.8], [1700, 560, 0.7]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d={`M-12 0Q${-4 + wave(t, 1, i / 3) * 4} -240 ${14 + wave(t, 1, i / 3) * 12} -440H${30 + wave(t, 1, i / 3) * 12}Q22 -240 14 0Z`} fill="#8a4a4f" /><g transform={`translate(${22 + wave(t, 1, i / 3) * 12} -440)`}>{[-170, -135, -100, -70, -40, -5, 30, 150].map((a, j) => <path key={j} d="M0 0C50 -40 130 -30 180 40C130 10 60 10 0 0Z" fill={j % 2 ? '#1f6f62' : '#2f8f78'} transform={`rotate(${a + wave(t, 1, j * 0.1) * 4})`} />)}</g></g>)}<path d={speckD(28, 1300, 1, 2.6)} fill="#7a3a3a" opacity={0.14} /></S>;
};
