import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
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
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

export const P0210ShipDeck = () => {
  const t = useT(), tilt = wave(t, 1) * 1.7, hv = wave(t, 1, 0.25) * 14, P = cam({eye: [0, 10, -40], at: [0, 4.2, 10], f: 1300, cy: 640}), [s, u, d] = rally(t, 4), bz = s * 18, b = P(d * s * 4, flight(u, 2.5, 3.6), bz);
  const sea = (y: number, k: number, a: number, ph: number) => `M-100 1100V${y}` + arr(34, (i: number) => `Q${-70 + i * 64} ${y - a * (1 + 0.3 * wave(t, 1, i * 0.25))} ${-40 + i * 64 + 24 * 0} ${y + 6 * Math.sin(TAU * (k * t + i * 0.25 + ph))}`).join('') + 'V1100Z';
  return <S bg="#f3e3c2"><g transform={`rotate(${tilt} 960 620) translate(0 ${hv})`}><rect x={-200} y={-200} width={2400} height={800} fill="#f3e3c2" />
      {arr(13, (i: number) => <path key={i} d={`M960 470L${960 + Math.cos(Math.PI + (i * Math.PI) / 12.5) * 1700} ${470 + Math.sin(Math.PI + (i * Math.PI) / 12.5) * 1700}L${960 + Math.cos(Math.PI + ((i + 0.5) * Math.PI) / 12.5) * 1700} ${470 + Math.sin(Math.PI + ((i + 0.5) * Math.PI) / 12.5) * 1700}Z`} fill="#f2c98a" opacity={0.55} />)}<circle cx={960} cy={470} r={120} fill="#e4572e" />
      <path d={sea(470, 1, 14, 0)} fill="#2f6f83" /><path d={sea(500, 2, 16, 0.3)} fill="#1f5570" /><path d={sea(545, 1, 20, 0.6)} fill="#173f5c" /><path d={arr(20, (i: number) => `M${820 + ((i * 61) % 280)} ${486 + i * 5}h${30 + (i % 4) * 20}`).join('')} stroke="#f2a65a" strokeWidth={4} opacity={0.8} /></g>
    {[[280, 1], [470, 0.82]].map(([x, k]: A, i) => <g key={i}>{arr(6, (j: number) => { const q = fr(t + j / 6 + i * 0.08); return <circle key={j} cx={x + 20 - q * 340 * k} cy={200 - q * 170 + i * 20} r={(26 + q * 74) * k} fill={j % 2 ? '#6f7f86' : '#8d9a9b'} opacity={Math.min(1, q * 8) * (1 - q) * 0.85} />; })}<path d={`M${x - 62 * k} 640L${x - 46 * k} 205H${x + 66 * k}L${x + 78 * k} 640Z`} fill="#d23c2a" /><path d={`M${x + 20 * k} 640L${x + 20 * k} 205H${x + 66 * k}L${x + 78 * k} 640Z`} fill="#9f2a20" /><path d={`M${x - 46 * k} 205H${x + 66 * k}L${x + 69 * k} 266H${x - 49 * k}Z`} fill="#15263b" /><path d={`M${x - 51 * k} 296H${x + 70 * k}v26H${x - 52 * k}Z`} fill="#f7ecd4" /></g>)}
    <path d="M0 560H640V680H0Z" fill="#f7ecd4" /><path d="M0 560H640V580H0Z" fill="#cdb993" />{arr(5, (i: number) => <g key={i}><circle cx={80 + i * 118} cy={626} r={27} fill="#15263b" /><circle cx={80 + i * 118} cy={626} r={19} fill="#f6c667" /></g>)}
    <path d={flr(P, -60, -38, 60, 34)} fill="#c98b4e" /><path d={arr(60, (i: number) => pg(P, [[-60 + i * 2, 0, -38], [-60 + i * 2, 0, 34]], false)).join('')} stroke="#9a6231" strokeWidth={2.5} opacity={0.75} />
    <path d={flr(P, -10, -22, 10, 22)} fill="#1f5570" /><path d={flr(P, -10, -7, 10, 7)} fill="#d8703c" /><path d={linesD(P, 0.3)} fill="#f7ecd4" />
    <path d={pg(P, [[-60, 6, 34], [60, 6, 34]], false) + pg(P, [[-60, 3.6, 34], [60, 3.6, 34]], false) + pg(P, [[-60, 1.4, 34], [60, 1.4, 34]], false)} stroke="#f7ecd4" strokeWidth={6} /><path d={arr(25, (i: number) => pg(P, [[-60 + i * 5, 0, 34], [-60 + i * 5, 6.2, 34]], false)).join('')} stroke="#f7ecd4" strokeWidth={8} />
    <g transform={`translate(1550 588) rotate(${wave(t, 1, 0.1) * 7} 0 -40)`}><circle r={46} fill="none" stroke="#f7ecd4" strokeWidth={28} /><circle r={46} fill="none" stroke="#d23c2a" strokeWidth={28} strokeDasharray="36.1 36.1" /></g>
    <ellipse cx={P(d * s * 4, 0, bz)[0]} cy={P(0, 0, bz)[1]} rx={b[2] * 0.5} ry={b[2] * 0.14} fill="#0b1c2b" opacity={0.5} />{bz > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.4} c="#f6c93f" flat hole="#8a5a14" a={t * TAU * 3} />}<Net P={P} m="#0f2233" mo={0.8} tape="#f7ecd4" post="#d23c2a" nx={50} ny={7} sw={1.7} />{bz <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.4} c="#f6c93f" flat hole="#8a5a14" a={t * TAU * 3} />}
    {arr(4, (i: number) => { const a = TAU * (t + i * 0.25), x = 1380 + Math.cos(a) * (190 + i * 20), y = 190 + Math.sin(a) * 60 + i * 12, f = wave(t, 8, i * 0.2) * 16; return <path key={i} d={`M${x - 44} ${y - 10 - f}Q${x - 20} ${y - 20 - f * 0.4} ${x} ${y}Q${x + 20} ${y - 20 - f * 0.4} ${x + 44} ${y - 10 - f}Q${x + 18} ${y - 8} ${x} ${y + 9}Q${x - 18} ${y - 8} ${x - 44} ${y - 10 - f}Z`} fill="#15263b" />; })}
    <path d={speckD(15, 1400, 1, 2.5)} fill="#7a5a30" opacity={0.18} /></S>;
};
