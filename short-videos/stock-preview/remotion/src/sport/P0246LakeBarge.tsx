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
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const wash = (seed: number, c: string, n: number, y0: number, y1: number, o: number) => { const r = mulberry32(seed); return arr(n, (i: number) => <ellipse key={`${seed}${i}`} cx={r() * W} cy={y0 + r() * (y1 - y0)} rx={140 + r() * 360} ry={14 + r() * 46} fill={c} opacity={o * (0.4 + r() * 0.6)} />); };
const Bal = ({x, y, s, c, c2, o = 1}: A) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M0 -170C-110 -170 -150 -70 -120 0C-100 46 -46 84 -24 112H24C46 84 100 46 120 0C150 -70 110 -170 0 -170Z" fill={c} /><path d="M0 -170C-60 -160 -84 -70 -66 0C-54 46 -24 84 -12 112H-24C-46 84 -100 46 -120 0C-150 -70 -110 -170 0 -170ZM0 -170C60 -160 84 -70 66 0C54 46 24 84 12 112H-12C-10 84 -14 46 -18 0C-24 -70 -18 -160 0 -170Z" fill={c2} /><path d="M0 -170C-110 -170 -150 -70 -120 0C-112 20 -96 38 -80 54C-120 -40 -80 -140 0 -170Z" fill="#fff" opacity={0.25} /><path d="M-20 112L-16 146M20 112L16 146" stroke="#7a5a6a" strokeWidth={3} /><path d="M-19 146H19L15 172H-15Z" fill="#a8785a" /></g>;
export const P0246LakeBarge = () => {
  const t = useT(), bob = wave(t, 1) * 6, P = cam({eye: [-34, 17, -44], at: [0, 1, 0], f: 1180, cx: 1000, cy: 800 + bob}), [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 4), s * 17), h = P(d * s * 4, 0, s * 17);
  const BL = [[330, 0.75, '#f2937f', '#fbe3c6', 0], [640, 0.45, '#9b8fd0', '#f6e6ee', 0.4], [1290, 0.6, '#f2b866', '#fff0d2', 0.65], [1660, 0.95, '#7fb0c9', '#f8ecdf', 0.25], [960, 0.3, '#e58fa6', '#fff1ea', 0.82]];
  return <S bg="#efe3ef"><defs><LG id="sk" s={['#b9b4dd', '#f3c9cf', '#fde5cb']} /><LG id="wt" s={['#f6d8cf', '#c3bfe0', '#8f9cc9']} /><LG id="ms" s={['#fff8f2', '#fff8f2', '#fff8f2']} o={[0, 0.85, 0]} /></defs><R f="url(#sk)" />{wash(1, '#ffffff', 9, 40, 420, 0.3)}{wash(2, '#e9a9bb', 6, 200, 480, 0.14)}
    <path d="M0 560C140 470 240 400 380 470C520 540 620 420 780 440C960 470 1060 540 1220 460C1400 370 1520 440 1660 480C1780 510 1860 470 1920 450V660H0Z" fill="#a9a3cf" opacity={0.7} /><path d="M0 600C220 540 420 560 640 590C900 620 1200 540 1500 580C1700 600 1840 560 1920 570V680H0Z" fill="#8f8cc0" opacity={0.75} />
    {BL.map(([x, k, c, c2, ph]: A, i) => { const q = fr(ph + t), y = 640 - q * 900, o = Math.min(1, q * 7) * Math.min(1, (1 - q) * 8); return <Bal key={i} x={x + wave(t, 1, ph) * 24} y={y} s={k} c={c} c2={c2} o={o} />; })}
    <rect y={640} width={W} height={440} fill="url(#wt)" />{wash(5, '#ffffff', 10, 660, 1060, 0.16)}<path d={arr(44, (i: number) => { const y = 668 + i * 9.4, x = (i * 283) % 1900, w = 50 + i * 3; return `M${x + wave(t, 1, i * 0.13) * 30} ${y}q${w / 2} ${-5 - i * 0.1} ${w} 0t${w} 0`; }).join('')} stroke="#fff" strokeWidth={3.4} fill="none" opacity={0.45} strokeLinecap="round" />
    <ellipse cx={1000} cy={930 + bob * 0.4} rx={790} ry={130} fill="#5f6da6" opacity={0.3} />
    <Box P={P} y={-2.6} w={38} h={2.2} d={66} c="#b98a66" l="#8e6449" r="#6f4d3b" top="#cfa27a" /><path d={arr(34, (i: number) => pg(P, [[-19, -0.38, -33 + i * 2], [19, -0.38, -33 + i * 2]], false)).join('')} stroke="#a67b57" strokeWidth={2} />{arr(8, (i: number) => { const p = P(-19, -1.6, -30 + i * 8.5); return <circle key={i} cx={p[0]} cy={p[1]} r={p[2] * 0.9} fill="#4b3a45" stroke="#2f2530" strokeWidth={3} />; })}
    <Court P={P} ap="#7fa89f" c="#5b7fb5" k="#f0b27a" ax={14.5} az={28} w={0.28} /><ellipse cx={h[0]} cy={h[1]} rx={h[2] * 0.45} ry={h[2] * 0.15} fill="#2b3a66" opacity={0.4} />{s > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.42} c="#fff07a" a={t * 18} />}<Net P={P} m="#3b3a5a" nx={44} ny={6} mo={0.6} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.42} c="#fff07a" a={t * 18} />}
    {arr(5, (i: number) => <ellipse key={i} cx={fr(t * (i % 2 ? 1 : -1) + i * 0.21) * 3100 - 600} cy={640 + i * 74} rx={560} ry={42} fill="url(#ms)" opacity={0.5} />)}<path d={speckD(46, 1500, 1, 2.6)} fill="#6a5a80" opacity={0.1} /></S>;
};
