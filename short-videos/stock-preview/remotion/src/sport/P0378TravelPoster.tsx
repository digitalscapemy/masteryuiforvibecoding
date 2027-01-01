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

export const P0378TravelPoster = () => {
  const t = useT(), P = cam({eye: [-30, 26, -46], at: [0, 0, 0], f: 900, cx: 1370, cy: 800}), [s, u] = rally(t, 4), b = P(s * 4, flight(u, 2.5, 4.5), s * 17), palm = (x: number, y: number, k: number, g: number, p: number) => <g key={x} transform={`translate(${x} ${y}) scale(${k * g} ${k})`}><path d="M-16 0Q-6 -190 50 -340L66 -334Q20 -180 18 0Z" fill="#7a3f2a" /><path d="M2 0Q6 -190 58 -338L66 -334Q20 -180 18 0Z" fill="#b8683c" />{[-165, -130, -95, -50, -15, 20, 50].map((a, i) => <g key={i} transform={`translate(58 -338) rotate(${a + 5 * wave(t, 2, p + i * 0.09)})`}><path d="M0 0Q90 -50 190 24Q150 10 130 20L112 4L96 14L78 -2L60 10L44 -4L26 8Z" fill={i % 2 ? '#0f6a5c' : '#16897a'} /></g>)}<circle cx={50} cy={-326} r={13} fill="#5b2a1c" /><circle cx={70} cy={-322} r={13} fill="#7a3f2a" /></g>;
  return <S bg="#ffcf8a"><defs><LG id="sk" s={['#ff9a6a', '#ffc27a', '#ffe7b0']} /><LG id="se" s={['#1f8fa8', '#3fc0b8', '#9fe4c8']} /></defs><R f="url(#sk)" />{arr(18, (i: number) => <path key={i} d={`M620 560L${620 + Math.cos(Math.PI + (i / 18) * Math.PI) * 1900} ${560 + Math.sin(Math.PI + (i / 18) * Math.PI) * 1900}L${620 + Math.cos(Math.PI + ((i + 0.5) / 18) * Math.PI) * 1900} ${560 + Math.sin(Math.PI + ((i + 0.5) / 18) * Math.PI) * 1900}Z`} fill="#fff0c0" opacity={0.28} transform={`rotate(${3 * wave(t, 1)} 620 560)`} />)}<circle cx={620} cy={520} r={130} fill="#fff6d6" />
    <path d="M1000 620L1180 380L1250 330L1310 360L1390 290L1500 420L1620 500L1920 600V700H1000Z" fill="#b85a6a" /><path d="M1250 330L1310 360L1390 290L1500 420L1620 500L1920 600V700H1380Q1430 560 1340 470Q1310 400 1250 330Z" fill="#8a3f5c" /><path d="M0 610L160 560L330 590L470 620H0Z" fill="#d8808a" /><rect y={612} width={W} height={468} fill="url(#se)" />{arr(26, (i: number) => { const r = mulberry32(i + 3), y = 630 + r() * 260, k = (y - 600) / 260; return <path key={i} d={`M${r() * 1200 - 60 + 40 * wave(t, 1, r())} ${y}h${60 + 150 * k}`} stroke="#eafff2" strokeWidth={4 + 5 * k} strokeLinecap="round" opacity={0.35 + 0.35 * wave(t, 2, r())} />; })}<path d="M560 622h120M530 640h180M566 660h110M586 682h70" stroke="#fff6d6" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
    {(() => { const x = 420 + 90 * wave(t, 1), y = 760 + 5 * wave(t, 3); return <g transform={`translate(${x} ${y}) rotate(${3 * wave(t, 2)})`}><path d="M-110 0H120Q96 50 60 52H-70Q-100 40 -110 0Z" fill="#cf3f3a" /><path d="M-110 0H120L112 14H-106Z" fill="#fff6e0" /><path d="M0 0V-270" stroke="#5b2a1c" strokeWidth={9} /><path d={`M12 -262Q${130 + 12 * wave(t, 2)} -130 120 -20H12Z`} fill="#fffaf0" /><path d={`M-10 -240Q${-90 - 8 * wave(t, 2)} -110 -92 -20H-10Z`} fill="#ffd24a" /><Ball x={56} y={-96} r={30} flat c="#cf3f3a" hole="#fffaf0" line="#cf3f3a" n={18} hr={0.16} a={0.5} /><path d="M-130 62q40 -14 80 0t80 0t80 0" stroke="#eafff2" strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })()}
    <path d="M700 1080Q760 850 1010 760Q1300 660 1920 700V1080Z" fill="#ffe2a8" /><path d="M690 1080Q750 842 1004 750Q1300 648 1920 690" stroke="#fffaf0" strokeWidth={16 + 5 * wave(t, 2)} fill="none" opacity={0.9} /><path d="M1560 700Q1700 640 1920 640V740H1540Z" fill="#16897a" /><path d="M1640 676h180v-80h-180Z" fill="#fffaf0" /><path d="M1610 600L1730 530L1850 600Z" fill="#cf3f3a" /><path d="M1664 676v-50h36v50ZM1730 626h60v26h-60Z" fill="#1f8fa8" /><Court P={P} ap="#1f8fa8" c="#cf4f44" k="#ff9a5a" ax={14} az={27} w={0.45} />{s > 0 && <Ball x={b[0]} y={b[1]} r={12} c="#fff04a" a={t * 20} />}<Net P={P} m="#173f4c" nx={36} ny={6} />{s <= 0 && <Ball x={b[0]} y={b[1]} r={13} c="#fff04a" a={t * 20} />}
    {palm(960, 940, 1.15, -1, 0)}{palm(1830, 1060, 1.5, -1, 0.3)}{palm(880, 1080, 0.9, -1, 0.6)}{[[1180, 190, 1], [1260, 230, 0.7], [1100, 240, 0.6]].map(([x, y, k], i) => <path key={i} d={`M-36 ${-10 - 8 * wave(t, 4, i * 0.2)}Q-16 ${-14} 0 4Q16 ${-14} 36 ${-10 - 8 * wave(t, 4, i * 0.2)}`} stroke="#7a2f4c" strokeWidth={7} fill="none" strokeLinecap="round" transform={`translate(${x + 60 * wave(t, 1, i * 0.1)} ${y}) scale(${k})`} />)}<path d={speckD(378, 2000, 1, 2.8)} fill="#7a3f2a" opacity={0.13} /></S>;
};
