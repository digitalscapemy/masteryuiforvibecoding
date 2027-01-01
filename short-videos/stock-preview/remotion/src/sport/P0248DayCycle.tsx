import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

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
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const P = cam({eye: [-50, 44, -50], at: [0, 0, 0], ortho: 17.5, cx: 1130, cy: 590});
const TR = [[-22, 30, 1.1], [-25, 14, 0.9], [-24, -6, 1.2], [20, 36, 1], [2, 38, 1.2], [-12, 37, 0.8], [24, 22, 0.9], [25, -4, 1.15], [23, -26, 0.95]];
const sky = [[0, '#10204a', 0.72, '#0c1638'], [0.2, '#10204a', 0.7, '#0c1638'], [0.3, '#f7a98a', 0.22, '#7a3b5c'], [0.4, '#a9dcf2', 0, '#1a3050'], [0.6, '#a9dcf2', 0, '#1a3050'], [0.72, '#ff9a6a', 0.25, '#7a2f4c'], [0.82, '#10204a', 0.7, '#0c1638'], [1, '#10204a', 0.72, '#0c1638']];
export const P0248DayCycle = () => {
  const t = fr(useT() + 0.45), i0 = Math.max(0, sky.findIndex((q: A, i: number) => t < (sky[i + 1]?.[0] as number ?? 2))), a = sky[i0] as A, b0 = sky[i0 + 1] as A, k = (t - a[0]) / (b0[0] - a[0]), bg = mix(a[1], b0[1], k), dk = lerp(a[2], b0[2], k), tint = mix(a[3], b0[3], k), night = cl((dk - 0.3) / 0.3);
  const q = cl((t - 0.24) / 0.52), az = lerp(-2.4, 0.7, q), el = Math.max(0.16, Math.sin(Math.PI * q)), L = Math.min(3.4, 1 / Math.tan(el * 1.2)), sx = Math.cos(az) * L, sz = Math.sin(az) * L, so = 0.34 * Math.min(1, Math.sin(Math.PI * q) * 4) * (t > 0.24 && t < 0.76 ? 1 : 0), sh = (x: number, z: number, h: number, w: number) => pg(P, [[x - w, 0.03, z + w], [x + w, 0.03, z - w], [x + w + sx * h, 0.03, z - w + sz * h], [x - w + sx * h, 0.03, z + w + sz * h]]);
  const [s, u, d] = rally(t, 4), b = P(d * s * 4, flight(u, 2.5, 4), s * 17);
  return <S bg={bg}><defs><RG id="lp" s={['#ffe9a6', '#ffcf6a']} o={[0.85, 0]} /><clipPath id="sl"><path d={flr(P, -30, -36, 30, 42)} /></clipPath></defs>
    {arr(60, (i: number) => <circle key={i} cx={(i * 331) % 1920} cy={(i * 197) % 700} r={1.5 + (i % 3)} fill="#fff" opacity={night * (0.5 + 0.4 * wave(t, 3, i * 0.17))} />)}
    {(() => { const A1 = Math.PI * (1 - (t - 0.24) / 0.52), A2 = Math.PI * (1 - fr(t + 0.24) / 0.48); return <><circle cx={430 + Math.cos(A1) * 340} cy={560 - Math.sin(A1) * 430} r={56} fill="#fff2b8" opacity={t > 0.24 && t < 0.76 ? 1 : 0} />{fr(t + 0.24) < 0.48 && <g transform={`translate(${430 + Math.cos(A2) * 340} ${560 - Math.sin(A2) * 430})`}><circle r={42} fill="#eef3ff" /><circle cx={-12} cy={-8} r={9} fill="#cfd8ef" /><circle cx={14} cy={12} r={6} fill="#cfd8ef" /></g>}</>; })()}
    <Box P={P} y={-5} z={3} w={60} h={5} d={78} c="#8fbf6b" l="#7a5a44" r="#5c4234" top="#8fc46e" /><path d={pg(P, [[-30, -1, -36], [30, -1, -36], [30, 0, -36], [-30, 0, -36]])} fill="#5f9a48" /><path d={flr(P, -30, -33.5, 30, -30)} fill="#e6d9b8" /><path d={flr(P, 17.5, -36, 20.5, 42)} fill="#e6d9b8" />
    <Court P={P} ap="#3f8f8a" c="#2f6fb5" k="#f2a65a" ax={15} az={28} w={0.38} /><g clipPath="url(#sl)"><path d={TR.map(([x, z, m]) => sh(x, z, 9 * m, 2.4 * m)).join('') + [[-15.6, -28], [15.6, 28]].map(([x, z]) => sh(x, z, 14, 0.3)).join('') + pg(P, [[-11, 0.03, 0], [11, 0.03, 0], [11 + sx * 3, 0.03, sz * 3], [-11 + sx * 3, 0.03, sz * 3]])} fill="#10283a" opacity={so} /></g>
    {s > 0 && <Ball x={b[0]} y={b[1]} r={11} c="#f8ff66" a={t * 18} />}<Net P={P} m="#1c2b3a" nx={40} ny={6} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={11} c="#f8ff66" a={t * 18} />}
    {TR.slice().sort((p, v) => v[0] + v[1] - p[0] - p[1]).map(([x, z, m], i) => { const p = P(x, 0, z), r = 62 * m, w = wave(t, 2, i * 0.13) * 2; return <g key={i}><path d={`M${p[0] - 6} ${p[1]}V${p[1] - 90 * m}H${p[0] + 6}V${p[1]}Z`} fill="#6b4a38" /><circle cx={p[0] + w} cy={p[1] - 112 * m} r={r} fill={i % 3 ? '#4f9a5c' : '#e0a24a'} /><circle cx={p[0] + w - r * 0.22} cy={p[1] - 112 * m - r * 0.22} r={r * 0.66} fill={i % 3 ? '#6fb873' : '#f2c06a'} /></g>; })}
    <path d={flr(P, -30, -36, 30, 42) + pg(P, [[-30, -5, -36], [30, -5, -36], [30, 0, -36], [-30, 0, -36]]) + pg(P, [[-30, -5, -36], [-30, 0, -36], [-30, 0, 42], [-30, -5, 42]])} fill={tint} opacity={dk * 0.82} />{TR.map(([x, z, m], i) => { const p = P(x, 0, z); return <circle key={i} cx={p[0]} cy={p[1] - 112 * m} r={62 * m} fill={tint} opacity={dk * 0.8} />; })}
    {[[-15.6, -28], [15.6, -28], [-15.6, 28], [15.6, 28]].map(([x, z], i) => { const f = P(x, 0, z), p = P(x, 14, z); return <g key={i}><path d={`M${f[0]} ${f[1]}V${p[1]}`} stroke="#2b3644" strokeWidth={7} /><ellipse cx={p[0] + (x < 0 ? 60 : -60)} cy={f[1] + (z < 0 ? -40 : 40)} rx={260} ry={130} fill="url(#lp)" opacity={night * 0.75} /><circle cx={p[0]} cy={p[1]} r={70} fill="url(#lp)" opacity={night} /><path d={`M${p[0] - 16} ${p[1] - 8}h32v14h-32Z`} fill={mix('#4a5666', '#fff3c4', night)} /></g>; })}</S>;
};
