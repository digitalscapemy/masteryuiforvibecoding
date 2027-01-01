import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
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
const padPts = (v = 0) => { const w = [0.33, 0.3, 0.36][v], h = [0.49, 0.55, 0.46][v]; return arr(28, (i: number) => { const a = (i / 28) * TAU, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** 0.55 * w, Math.sign(s) * Math.abs(s) ** 0.6 * h]; }); };

const P = cam({eye: [-50, 42, -50], at: [0, 0, 0], ortho: 21.5, cx: 1180, cy: 700});
export const P0316HeatPress = () => {
  const t = useT(), n = 2, u = fr(t * n + 0.3), pr = hold(u, 0.12, 0.26, 0.58, 0.7), mv = ease((u - 0.74) / 0.24), pad = (x: number, z: number, y: number, c: string, e: string, k: A) => <g key={k}>{[0.34, 0.17, 0].map((h) => <path key={h} d={pg(P, [...padPts(0).map((p: A) => [x + p[1] * 8.2, y + 0.5 - h, z + p[0] * 8.2])])} fill={h ? e : c} />)}<path d={pg(P, [[x - 3.9, y + 0.5, z - 0.6], [x - 7.4, y + 0.5, z - 0.6], [x - 7.4, y + 0.5, z + 0.6], [x - 3.9, y + 0.5, z + 0.6]])} fill="#23262e" /><path d={pg(P, [[x + 2.4, y + 0.52, z - 2.6], [x - 0.4, y + 0.52, z + 2.6], [x - 1.7, y + 0.52, z + 2.6], [x + 1.1, y + 0.52, z - 2.6]])} fill="#ffffff" opacity={0.85} /></g>;
  const Y = lerp(9.5, 3.5, pr), XS = arr(5, (i: number) => -28 + (i - (mv > 0 ? mv : 0) * -1) * 14);
  return <S bg="#dfe3e6"><defs><LG id="bg" s={['#eff2f4', '#ccd3d8']} /><RG id="ht" s={['#ff8a3c', '#ff5a1c']} o={[0.75, 0]} /></defs><R f="url(#bg)" /><path d={arr(40, (i: number) => pg(P, [[-90 + i * 6, -4, -80], [-90 + i * 6, -4, 120]], false) + pg(P, [[-90, -4, -80 + i * 6], [140, -4, -80 + i * 6]], false)).join('')} stroke="#c3ccd2" strokeWidth={2} /><path d={flr(P, -42, -12, 44, 14, -4)} fill="#a9b4bc" opacity={0.6} />
    <Box P={P} x={0} y={-4} z={0} w={80} h={4.4} d={11} c="#56616c" top="#3b444d" l="#6b7783" r="#454f59" />{arr(30, (i: number) => { const x = -39.5 + i * 2.8 + fr(t * n * 5) * 2.8 * (u > 0.74 ? 1 : 0) * 0 + mv * 2.8 * 5; const xx = ((x + 39.5) % 84) - 39.5; return xx < 39 ? <path key={i} d={pg(P, [[xx, 0.42, -5], [xx, 0.42, 5]], false)} stroke="#5b6671" strokeWidth={3} /> : null; })}
    <Box P={P} x={0} y={-4} z={11} w={17} h={28} d={4} c="#e8483a" /><Box P={P} x={-7.5} y={0} z={7} w={1.6} h={21} d={1.6} c="#c9d2da" /><Box P={P} x={7.5} y={0} z={7} w={1.6} h={21} d={1.6} c="#c9d2da" />
    {XS.slice().reverse().map((x, i) => { const k = 4 - i, done = x > 1, act = Math.abs(x) < 1, c = done ? mix('#ff7a3c', '#2b62d8', cl((x - 1) / 13)) : act ? mix('#9aa3ad', '#ff7a3c', u < 0.74 ? win(u, 0.2, 0.55) : 1) : '#9aa3ad'; return x > -38 && x < 36 ? pad(x, 0, 0.42, c, mix(c, '#000000', 0.35), k) : null; })}
    <ellipse cx={P(0, 1, 0)[0]} cy={P(0, 1, 0)[1]} rx={330} ry={170} fill="url(#ht)" opacity={0.25 + 0.6 * pr} />
    <Box P={P} x={0} y={Y} z={0} w={15} h={2} d={12} c="#6b7783" l={mix('#6b7783', '#ff6a2a', 0.5)} r={mix('#454f59', '#ff4a1a', 0.5)} /><Box P={P} x={0} y={Y + 2} z={0} w={12} h={1.6} d={9} c="#8d99a5" />{[-3.4, 3.4].map((x) => <Box key={x} P={P} x={x} y={Y + 3.6} z={0} w={2.2} h={22 - Y - 3.6} d={2.2} c="#eef2f5" l="#dfe6ec" r="#aeb9c3" />)}<Box P={P} x={0} y={21} z={2} w={19} h={6} d={20} c="#e8483a" /><Box P={P} x={-3.4} y={27} z={2} w={4} h={3} d={4} c="#ffc43a" /><Box P={P} x={3.4} y={27} z={2} w={4} h={3} d={4} c="#ffc43a" />
    {(() => { const p = P(-9.5, 24.5, -4); return arr(3, (i: number) => <circle key={i} cx={P(-5 + i * 3.2, 24, -8.02)[0]} cy={P(-5 + i * 3.2, 24, -8.02)[1]} r={9} fill={i === (pr > 0.5 ? 0 : mv > 0 && u > 0.74 ? 2 : 1) ? ['#ff5a3c', '#ffd34a', '#6fe07a'][i] : '#7a1f18'} />); })()}
    {arr(14, (i: number) => { const q = fr(t * 4 + i / 14), g = i % 2 ? 1 : -1, p = P(g * 8, 2.5, -4 + (i % 5) * 2); return <circle key={i} cx={p[0] + g * q * 130 + 12 * wave(t, 3, i * 0.2)} cy={p[1] - q * 210} r={12 + q * 42} fill="#ffffff" opacity={0.55 * (1 - q) * cl(pr * 1.4)} />; })}</S>;
};
