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
/** Garisan gelanggang pickleball sebenar: 20 × 44 kaki, dapur 7 kaki, garis tengah hanya di petak servis. */
const linesD = (P: A, w = 0.2, y = 0) => [[-10, -22, -10 + w, 22], [10 - w, -22, 10, 22], [-10, -22, 10, -22 + w], [-10, 22 - w, 10, 22], [-10, -7 - w, 10, -7], [-10, 7, 10, 7 + w], [-w / 2, -22, w / 2, -7], [-w / 2, 7, w / 2, 22]].map((q) => flr(P, q[0], q[1], q[2], q[3], y)).join('');
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const P = cam({eye: [-22, 27, -38], at: [-1, 0, 0], f: 1230, cx: 1020, cy: 590});
const HS = [[-6, 15, 5, 0], [6.5, 18, 4.4, 0.3], [5, 9, 3.6, 0.55], [-4, -16, 5.2, 0.2], [7, -12, 4, 0.7], [0, 19, 3.4, 0.85], [-7.5, -8.5, 3.2, 0.45]];
export const P0265LandingHeatmap = () => {
  const t = useT(), val = (x: number, z: number) => HS.reduce((a, h) => a + (0.62 + 0.38 * wave(t, 1, h[3])) * Math.exp(-((x - h[0]) ** 2 + (z - h[1]) ** 2) / (h[2] * h[2])), 0), C = ['#1b2f7a', '#2c6fd6', '#2fd0b0', '#ffe14a', '#ff5a36'];
  return <S bg="#070c1c"><defs><RG id="bg" s={['#16234a', '#0a1128', '#050814']} /></defs><R f="url(#bg)" /><path d={arr(29, (i: number) => pg(P, [[-70 + i * 5, 0, -37], [-70 + i * 5, 0, 90]], false) + pg(P, [[-70, 0, -37 + i * 5], [70, 0, -37 + i * 5]], false)).join('')} stroke="#1a2a58" strokeWidth={1.5} /><path d={flr(P, -10, -22, 10, 22)} fill="#0f1a3c" />
    {arr(44, (j: number) => arr(20, (i: number) => { const x = -9.5 + i, z = -21.5 + (43 - j), v = Math.min(1.25, val(x, z)) / 1.25, q = Math.min(3.99, v * 4); return v > 0.06 ? <path key={`${i}${j}`} d={flr(P, x - 0.46, z - 0.46, x + 0.46, z + 0.46)} fill={mix(C[Math.floor(q)], C[Math.floor(q) + 1], q % 1)} opacity={0.25 + v * 0.75} /> : null; }))}
    <path d={linesD(P, 0.24)} fill="#e9f0ff" /><Net P={P} m="#9db4ff" mo={0.4} tape="#e9f0ff" post="#9db4ff" nx={44} ny={6} />
    {HS.map((h, i) => { const u = fr(t * 2 + i * 0.37), q = cl(u / 0.5), x = lerp(-h[0] * 0.5, h[0], q), z = lerp(-Math.sign(h[1]) * 17, h[1], q), y = 4 * 7 * q * (1 - q) + 2.4 * (1 - q), p = P(x, y, z), g = P(h[0], 0, h[1]), k = cl((u - 0.5) / 0.35); return <g key={i}>{u < 0.52 && <><path d={pl(arr(14, (m: number) => { const qq = Math.max(0, q - 0.34 * (m / 13)); return P(lerp(-h[0] * 0.5, h[0], qq), 4 * 7 * qq * (1 - qq) + 2.4 * (1 - qq), lerp(-Math.sign(h[1]) * 17, h[1], qq)); }))} stroke="#ffffff" strokeWidth={3.5} fill="none" opacity={0.45} /><circle cx={p[0]} cy={p[1]} r={p[2] * 0.3} fill="#f6ff7a" /></>}<ellipse cx={g[0]} cy={g[1]} rx={g[2] * 2.6 * k} ry={g[2] * 1.4 * k} fill="none" stroke="#fff" strokeWidth={4} opacity={u > 0.5 ? 1 - k : 0} /></g>; })}
    <g transform="translate(110 330)">{arr(7, (i: number) => { const v = 0.45 + 0.4 * wave(t, 1, HS[i][3]) * 0.5 + (i * 37 % 10) * 0.03; return <g key={i} transform={`translate(0 ${i * 54})`}><rect width={260} height={18} rx={9} fill="#16234a" /><rect width={260 * v} height={18} rx={9} fill={mix(C[Math.floor(v * 4)], C[Math.floor(v * 4) + 1], (v * 4) % 1)} /></g>; })}</g><g transform="translate(110 770)">{arr(26, (i: number) => <rect key={i} x={i * 10} width={10} height={16} fill={mix(C[Math.min(3, Math.floor((i / 26) * 4))], C[Math.min(3, Math.floor((i / 26) * 4)) + 1], ((i / 26) * 4) % 1)} />)}</g></S>;
};
