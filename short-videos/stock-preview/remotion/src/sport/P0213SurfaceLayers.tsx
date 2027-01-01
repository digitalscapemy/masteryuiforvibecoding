import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Sh = ({x, y, rx, ry = rx * 0.25, o = 0.5, c = '#000'}: A) => <><RG id={`sh${c.slice(1)}`} s={[[0.1, c, 1], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#sh${c.slice(1)})`} opacity={o} /></>;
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
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };

const SP = [speckD(1, 2600, 2, 6), speckD(2, 2200, 1.5, 4)];
export const P0213SurfaceLayers = () => {
  const t = useT(), k = 0.18 + 0.82 * (0.5 + 0.5 * Math.cos(TAU * t)), P = cam({eye: [-40, 34, -46], at: [0, 0, 0], ortho: 24, cx: 720, cy: 560});
  const LY: A = [['#5b4a3c', '#3e3229', 3.4], ['#3b3e44', '#26282d', 2.4], ['#62666e', '#474a51', 1.3], ['#23936f', '#176b50', 0.8], ['#2f74cf', '#1e559e', 0.8]];
  let y = -9 - k * 6; const o: A = []; LY.forEach((l: A, i: number) => { o.push([y, l, i]); y += l[2] + k * 4.6; }); const top = y - k * 4.6;
  return <S bg="#e8ecef"><defs><LG id="bg" s={['#f7f9fa', '#d3dbe1']} /></defs><R f="url(#bg)" /><Sh x={760} y={920} rx={720} ry={150} o={0.3} c="#22303c" />
    {o.map(([yy, l, i]: A) => <g key={i}>{i > 0 && <path d={flr(P, -13, -13, 13, 13, yy - k * 4.6)} fill="#0c141c" opacity={0.26 * (1 - k * 0.5)} />}<Box P={P} y={yy} w={27} h={l[2]} d={27} c={l[0]} l={l[1]} r={mix(l[1], '#000000', 0.3)} top={l[0]} />
      {i < 3 && (() => { const r = mulberry32(i * 9 + 4); return <><path d={arr(i === 0 ? 120 : 260, () => { const p = P(r() * 26 - 13, yy + l[2], r() * 26 - 13), s = (i === 0 ? 9 : 4) * (0.5 + r()); return ell(p[0], p[1], s, s * 0.6); }).join('')} fill={['#8a735f', '#6d727b', '#8b9099'][i]} opacity={0.8} /><path d={arr(i === 0 ? 50 : 90, () => { const p = P(r() * 26 - 13, yy + r() * l[2], -13.5), s = (i === 0 ? 8 : 4) * (0.5 + r()); return ell(p[0], p[1], s, s * 0.8); }).join('')} fill={['#7a6451', '#5a5f68', '#777c86'][i]} /></>; })()}
      {i === 3 && <path d={arr(14, (j: number) => pg(P, [[-13.4, yy + l[2], -12 + j * 1.9], [13.4, yy + l[2], -11 + j * 1.9]], false)).join('')} stroke="#5cc59d" strokeWidth={4} opacity={0.35} />}</g>)}
    <g><path d={[flr(P, -10, -10, 10, -9), flr(P, -10, 9, 10, 10), flr(P, -10, -10, -9, 10), flr(P, 9, -10, 10, 10), flr(P, -0.5, -10, 0.5, 3), flr(P, -10, 3, 10, 4)].join('')} transform={`translate(0 ${P(0, 0, 0)[1] - P(0, top, 0)[1] > 0 ? P(0, top, 0)[1] - P(0, 0, 0)[1] : 0})`} fill="#ffffff" stroke="#c4cfd9" strokeWidth={1.5} /></g>
    {o.map(([yy, l, i]: A) => { const p = P(13.5, yy + l[2] / 2, 13.5); return <g key={i} opacity={win(k, 0.35, 0.8)}><path d={`M${p[0] + 10} ${p[1]}H1420`} stroke="#5b6b79" strokeWidth={3} strokeDasharray="4 9" strokeLinecap="round" /><circle cx={1440} cy={p[1]} r={18} fill={l[0]} stroke="#fff" strokeWidth={5} /></g>; })}
    {(() => { const h = Math.abs(wave(t, 2)) * 110, p = P(2, top, -4); return <><ellipse cx={p[0]} cy={p[1]} rx={30 - h * 0.1} ry={13} fill="#0c141c" opacity={0.3} /><Ball x={p[0]} y={p[1] - 30 - h} r={32} c="#e6f23f" a={t * TAU * 2} b={0.4} /></>; })()}</S>;
};
