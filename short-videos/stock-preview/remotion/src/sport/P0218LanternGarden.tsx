import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const Lan = ({x, y, s, t, ph}: A) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-118} r={150} fill="url(#lg)" opacity={0.75 + 0.2 * wave(t, 2, ph)} /><g fill="#2c3454" stroke="#141a33" strokeWidth={4} strokeLinejoin="round"><path d="M-44 0H44L36 -18H-36Z" /><path d="M-15 -18H15V-74H-15Z" /><path d="M-40 -74H40L32 -92H-32Z" /><path d="M-30 -92H30V-142H-30Z" /><path d="M-66 -142Q-30 -152 -18 -178H18Q30 -152 66 -142Q40 -134 0 -134T-66 -142Z" /><circle cy={-188} r={11} /></g><path d="M-18 -98H18V-136H-18Z" fill="#ffd88a" /><path d="M0 -98V-136M-18 -117H18" stroke="#141a33" strokeWidth={4} /></g>;
const cloudL = (y: number, x: number, w: number) => `M${x} ${y}h${w}a14 14 0 0 1 0 28h-${w * 0.3}a14 14 0 0 0 0 28h-${w * 0.55}a14 14 0 0 1 0 -28h${w * 0.1}a14 14 0 0 0 0 -28h-${w * 0.25}a14 14 0 0 1 0 -0Z`;
export const P0218LanternGarden = () => {
  const t = useT(), P = cam({eye: [-38, 11, -20], at: [2, 2, 2], f: 1180, cx: 980, cy: 760}), [s, u, d] = rally(t, 4), z = s * 17, b = P(d * s * 4, flight(u, 2.5, 4), z), h = P(d * s * 4, 0, z);
  return <S bg="#f0c9a0"><defs><LG id="sk" s={[[0, '#2b3a6b'], [0.3, '#6d6b96'], [0.52, '#e79a79'], [0.64, '#f8d3a0']]} /><RG id="lg" s={['#ffdf9a', '#ffb765']} o={[0.6, 0]} /><LG id="gr" s={['#46607a', '#24385c']} /></defs><R f="url(#sk)" />
    <circle cx={700} cy={430} r={110} fill="#f7e6c4" /><g fill="#f8dcb6" opacity={0.75}>{[[250, 200, 420], [330, 900, 520], [150, 1100, 360], [400, 60, 380]].map(([y, x, w], i) => <path key={i} d={cloudL(y, x + wave(t, 1, i * 0.27) * 46, w)} />)}</g>
    <path d="M0 640L300 470L420 520L640 430L900 580L1200 480L1500 590L1920 460V800H0Z" fill="#56638c" /><path d="M300 470L270 530L320 510L350 545L420 520ZM640 430L600 490L650 470L690 510L720 476Z" fill="#f2e3d3" /><path d="M0 690Q400 610 800 680T1920 640V820H0Z" fill="#3b4f78" />
    <rect y={700} width={W} height={380} fill="url(#gr)" /><path d={flr(P, -16, -30, 16, 30)} fill="#33597a" stroke="#141a33" strokeWidth={4} /><Court P={P} ap="" c="#3f7f95" k="#c8694f" l="#fbeed6" w={0.28} /><path d={arr(30, (i: number) => `M${(i * 211) % 1900} ${730 + ((i * 67) % 330)}h${30 + (i % 4) * 26}`).join('')} stroke="#1c2b4b" strokeWidth={3} opacity={0.35} />
    <ellipse cx={h[0]} cy={h[1]} rx={13} ry={5} fill="#141a33" opacity={0.5} />{z > 0 && <Ball x={b[0]} y={b[1]} r={13} flat c="#ffe27a" hole="#8a5b1f" line="#141a33" a={t * 18} />}<Net P={P} m="#141a33" tape="#fbeed6" post="#141a33" mo={0.7} nx={48} ny={7} />{z <= 0 && <Ball x={b[0]} y={b[1]} r={14} flat c="#ffe27a" hole="#8a5b1f" line="#141a33" a={t * 18} />}
    <Lan x={430} y={800} s={0.8} t={t} ph={0} /><Lan x={1500} y={830} s={1} t={t} ph={0.4} /><Lan x={250} y={1010} s={1.5} t={t} ph={0.7} />
    <g fill="#f6e3cc">{arr(5, (i: number) => <path key={i} d={cloudL(660 + i * 62, fr(t * (i % 2 ? 1 : -1) + i * 0.23) * 2700 - 500, 340 + i * 60)} opacity={0.3 + (i % 3) * 0.08} />)}</g>
    <g transform={`rotate(${wave(t, 1) * 0.8} 1920 120)`} stroke="#141a33" strokeWidth={4}><path d="M1960 60C1800 110 1700 90 1560 180C1480 230 1400 220 1330 250L1336 262C1420 244 1500 250 1580 206C1700 140 1820 170 1960 130Z" fill="#4a3a4a" />{[[1340, 236, 0.8], [1480, 196, 1], [1600, 130, 1.1], [1720, 90, 1.2], [1850, 60, 1.3], [1660, 200, 0.9], [1800, 170, 1.1]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 2, i * 0.17) * 4}) scale(${k})`}><path d="M-92 14C-96 -14 -66 -22 -54 -14C-46 -44 -8 -44 0 -24C14 -46 52 -38 54 -14C76 -24 98 -4 88 14C50 26 -50 26 -92 14Z" fill="#2e6a63" /><path d={arr(9, (j: number) => `M${-70 + j * 18} 12l${(j - 4) * 2} -22`).join('')} stroke="#8cc0a2" strokeWidth={3} /></g>)}</g>
    <path d={speckD(19, 1500, 1, 2.6)} fill="#141a33" opacity={0.12} /></S>;
};
