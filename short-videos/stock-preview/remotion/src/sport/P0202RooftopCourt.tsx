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
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const P = cam({eye: [-60, 62, -60], at: [0, 0, 0], ortho: 19, cx: 1270, cy: 520});
const BL = (() => { const r = mulberry32(21), o: A = []; for (let i = -5; i < 6; i++) for (let j = -5; j < 6; j++) { if (Math.abs(i) < 2 && Math.abs(j) < 2) continue; o.push({x: i * 27 + r() * 5, z: j * 30 + r() * 5, w: 16 + r() * 7, d: 16 + r() * 8, top: -14 - r() * 44, s: Math.floor(r() * 999), c: ['#4a2f73', '#5b3a84', '#3d2a68', '#6b4590'][Math.floor(r() * 4)]}); } return o.sort((a: A, b: A) => b.x + b.z - a.x - a.z); })();
const Win = ({b, t}: A) => { const r = mulberry32(b.s), on: A = [], off: A = []; for (let k = 0; k < 9; k++) for (let j = 0; j < 4; j++) for (const sd of [0, 1]) { const y = b.top - 4 - k * 4.4, q = r(), ph = r(), a = (sd ? b.d : b.w) * (-0.36 + j * 0.21), e = (sd ? b.d : b.w) * 0.12; const f = sd ? [[b.x - b.w / 2, y, b.z + a], [b.x - b.w / 2, y, b.z + a + e], [b.x - b.w / 2, y - 2.3, b.z + a + e], [b.x - b.w / 2, y - 2.3, b.z + a]] : [[b.x + a, y, b.z - b.d / 2], [b.x + a + e, y, b.z - b.d / 2], [b.x + a + e, y - 2.3, b.z - b.d / 2], [b.x + a, y - 2.3, b.z - b.d / 2]]; (q > 0.55 && (q < 0.9 || wave(t, 1, ph) > 0) ? on : off).push(pg(P, f)); } return <><path d={off.join('')} fill="#2b1c50" /><path d={on.join('')} fill={b.s % 3 ? '#ffc46b' : '#ff8f7a'} /></>; };
export const P0202RooftopCourt = () => {
  const t = useT(), [s, u, d] = rally(t, 4), bz = s * 17, b = P(d * s * 5, flight(u, 2.5, 5), bz), sh = P(d * s * 5, 0, bz), fan = t * TAU * 2;
  const bulbs = (a: A, c: A, n: number, k: number) => arr(n + 1, (i: number) => { const q = i / n; const p = P(lerp(a[0], c[0], q), 11 - 4 * 2.2 * q * (1 - q) + wave(t, 1, k) * 0.15, lerp(a[2], c[2], q)); return p; });
  return <S bg="#8a4a8f"><defs><LG id="bg" s={['#6a3f97', '#b5588d', '#f2876f']} /></defs><R f="url(#bg)" />
    {BL.map((b: A, i: number) => <g key={i}><Box P={P} x={b.x} y={-130} z={b.z} w={b.w} h={130 + b.top} d={b.d} c={b.c} l="#4d3178" r="#37235e" top="#8a5aa6" /><Win b={b} t={t} />{i % 3 === 0 && <Box P={P} x={b.x + 3} y={b.top} z={b.z + 2} w={5} h={4} d={5} c="#7a4f9c" />}</g>)}
    <R f="url(#bg)" o={0.16} />
    <Box P={P} y={-120} w={52} d={74} h={119} c="#5a3d8a" l="#3f2b6d" r="#2f2056" top="#c9b3d9" />
    <path d={arr(22, (k: number) => arr(11, (j: number) => (k * 7 + j * 5) % 4 ? pg(P, [[-24 + j * 4.5, -6 - k * 4, -37], [-21.5 + j * 4.5, -6 - k * 4, -37], [-21.5 + j * 4.5, -8.4 - k * 4, -37], [-24 + j * 4.5, -8.4 - k * 4, -37]]) : '').join('')).join('')} fill="#ffcf7d" /><path d={arr(22, (k: number) => arr(15, (j: number) => (k * 3 + j * 11) % 5 > 1 ? pg(P, [[-26, -6 - k * 4, -35 + j * 4.7], [-26, -6 - k * 4, -32.4 + j * 4.7], [-26, -8.4 - k * 4, -32.4 + j * 4.7], [-26, -8.4 - k * 4, -35 + j * 4.7]]) : '').join('')).join('')} fill="#e67f7c" />
    <path d={flr(P, -26, -37, 26, 37, -1)} fill="#cbb5da" /><path d={flr(P, -24.5, -35.5, 24.5, 35.5, -1)} fill="#a88bc0" />
    <g transform="translate(0 0)"><Court P={P} ap="#e46f6a" c="#3b4fae" k="#f4a259" ax={15.5} az={29} w={0.35} /></g>
    {[[20, 27], [20, 19]].map(([x, z], i) => <g key={i}><Box P={P} x={x} y={-1} z={z} w={6} h={4.4} d={6} c="#e9dff0" /><path d={ell(P(x, 3.4, z)[0], P(x, 3.4, z)[1], 46, 32)} fill="#5a4377" /><path d={arr(5, (k: number) => { const a = fan * (i ? -1 : 1) + (k * TAU) / 5, p = P(x, 3.4, z), q = P(x + Math.cos(a) * 2.3, 3.4, z + Math.sin(a) * 2.3), q2 = P(x + Math.cos(a + 0.5) * 2.3, 3.4, z + Math.sin(a + 0.5) * 2.3); return `M${p[0]} ${p[1]}L${q[0]} ${q[1]}L${q2[0]} ${q2[1]}Z`; }).join('')} fill="#cdbbe0" /></g>)}
    <Box P={P} x={20} y={-1} z={-8} w={7} h={9} d={12} c="#d98fa6" />
    <path d={[...arr(20, (i: number) => pg(P, [[25, -1, -36 + i * 3.8], [25, 3, -36 + i * 3.8]], false)), ...arr(14, (i: number) => pg(P, [[-25 + i * 3.85, -1, 36], [-25 + i * 3.85, 3, 36]], false)), pg(P, [[-25, 3, 36], [25, 3, 36], [25, 3, -36]], false)].join('')} stroke="#f7e6ef" strokeWidth={4} fill="none" />
    <ellipse cx={sh[0]} cy={sh[1]} rx={11} ry={7} fill="#1d1646" opacity={0.5} />{bz > 0 && <Ball x={b[0]} y={b[1]} r={12} c="#fff04f" a={fan} />}<Net P={P} m="#241a4b" mo={0.6} sw={1.6} nx={44} ny={6} />{bz <= 0 && <Ball x={b[0]} y={b[1]} r={12} c="#fff04f" a={fan} />}
    {[[-15.5, -29], [15.5, -29], [15.5, 29], [-15.5, 29]].map(([x, z], i, q) => { const n = q[(i + 1) % 4], B = bulbs([x, 0, z], [n[0], 0, n[1]], i % 2 ? 16 : 9, i * 0.2), f = P(x, 0, z), h = P(x, 11, z); return <g key={i}><path d={`M${f[0]} ${f[1]}L${h[0]} ${h[1]}`} stroke="#43306e" strokeWidth={6} /><path d={pl(B)} stroke="#43306e" strokeWidth={2.5} fill="none" />{B.map((p: A, j: number) => <g key={j}><circle cx={p[0]} cy={p[1] + 7} r={15} fill="#ffdf8a" opacity={0.18 + 0.14 * wave(t, 2, j * 0.17 + i * 0.3)} /><circle cx={p[0]} cy={p[1] + 7} r={5.5} fill="#fff1bd" /></g>)}</g>; })}
    <LG id="lf" s={['#7a3f93', '#7a3f93']} o={[0.95, 0]} x={1} y={0} /><R f="url(#lf)" width={900} /></S>;
};
