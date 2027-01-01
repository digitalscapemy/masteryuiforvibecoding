import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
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

const P = cam({eye: [0, 6, -60], at: [0, 6, 0], f: 1080, cy: 560});
const OC = [[-11, 0], [11, 0], [13, 5], [11, 12.5], [6, 15], [-6, 15], [-11, 12.5], [-13, 5]];
export const P0242PlayerTunnel = () => {
  const t = useT(), N = 14, [s, u, d] = rally(t, 4), Q = (x: number, y: number, z: number) => P(x, y, z + 60); const Qa: A = Q; Qa.C = (x: number, y: number, z: number) => P.C(x, y, z + 60); Qa.V = P.V; const b = Q(d * s * 4, flight(u, 2.6, 4.5), s * 18);
  return <S bg="#030814"><defs><RG id="ex" s={['#ffffff', '#bfe6ff', '#4fa8ff']} o={[0.9, 0.4, 0]} /><LG id="fl" s={['#7fc4ff', '#123a6b', '#050d1e']} /><LG id="ar" s={['#9fd4ff', '#e8f6ff']} /></defs>
    <path d={pg(P, OC.map(([x, y]) => [x, y, 30]))} fill="url(#ar)" /><g>{arr(9, (i: number) => <path key={i} d={`M${700 + i * 65} 400L${660 + i * 75 + wave(t, 1, i * 0.1) * 20} 600H${690 + i * 75 + wave(t, 1, i * 0.1) * 20}L${715 + i * 65} 400Z`} fill="#fff" opacity={0.35} />)}<path d={pg(P, [[-15, 0, 30], [15, 0, 30], [15, 0, 110], [-15, 0, 110]])} fill="#1f5f9f" /><Court P={Qa} ap="#2f7fc4" c="#1c4f93" k="#ff8a4a" w={0.3} ax={14} az={27} /><Net P={Qa} nx={30} ny={5} /><Ball x={b[0]} y={b[1]} r={9} c="#f5ff5a" a={t * 18} /></g>
    <path d={OC.map((p: A, i: number) => { const q = OC[(i + 1) % 8]; return i === 0 ? '' : pg(P, [[p[0], p[1], -59], [q[0], q[1], -59], [q[0], q[1], 30], [p[0], p[1], 30]]); }).join('')} fill="#081227" />{OC.map((p: A, i: number) => { const q = OC[(i + 1) % 8]; return i ? <path key={i} d={pg(P, [[p[0], p[1], -59], [q[0], q[1], -59], [q[0], q[1], 30], [p[0], p[1], 30]])} fill={['', '#0b1a36', '#0d2040', '#0a1730', '#071226', '#0a1730', '#0d2040', '#0b1a36'][i]} /> : null; })}<path d={flr(P, -11, -59, 11, 30)} fill="url(#fl)" />
    {arr(N, (i: number) => { const z = 29.5 - i * 6.4, br = 0.25 + 0.75 * pulse(t * 2, i / N * -1 + 1, 0.16) + 0.5 * pulse(t * 2, 0.5 - i / N, 0.16), w = P(0, 0, z)[2], pt = pg(P, [...OC.slice(1), OC[0]].map(([x, y]) => [x * 0.995, y, z]), false); return <g key={i}><path d={pg(P, [...OC.slice(1), OC[0]].map(([x, y]) => [x, y, z - 1.4]), false)} stroke="#102548" strokeWidth={w * 0.9} fill="none" /><path d={pt} stroke="#2f8cff" strokeWidth={w * 0.95} fill="none" opacity={0.2 * br} /><path d={pt} stroke={mix('#1b5fc4', '#dff3ff', br)} strokeWidth={w * 0.26} fill="none" /><path d={pg(P, [[-11, 0, z], [11, 0, z]], false)} stroke="#8fd0ff" strokeWidth={w * 0.2} opacity={0.5 * br} /></g>; })}
    {[-10.4, 10.4].map((x, i) => <path key={i} d={flr(P, x - 0.2, -59, x + 0.2, 30, 0.05)} fill="#dff3ff" />)}{arr(9, (i: number) => { const z = -56 + fr(i / 9 + t * 1) * 84; return <path key={i} d={pg(P, [[-1.6, 0.05, z], [0, 0.05, z + 2.6], [1.6, 0.05, z], [1.6, 0.05, z + 1.4], [0, 0.05, z + 4], [-1.6, 0.05, z + 1.4]])} fill="#e9f7ff" opacity={0.7 * Math.sin(Math.PI * fr(i / 9 + t))} />; })}
    <ellipse cx={960} cy={560} rx={560} ry={430} fill="url(#ex)" opacity={0.42 + 0.05 * wave(t, 2)} /><Vig c="#01030a" o={0.7} /></S>;
};
