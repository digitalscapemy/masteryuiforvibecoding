import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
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

const P = cam({eye: [0, 5.5, -46], at: [0, 9, 20], f: 1500, cy: 600});
const ST = (() => { const r = mulberry32(8); return arr(1500, (i: number) => { const row = Math.floor(r() * 16), x = r() * 130 - 65; return [x, 5 + row * 1.5, 52 + row * 2.4, r()]; }); })();
export const P0204ArenaSpotlights = () => {
  const t = useT(), L = arr(8, (i: number) => { const x = -35 + i * 10, sg = i % 2 ? 1 : -1, tx = x * 0.3 + 20 * Math.sin(TAU * (t + i * 0.11)) * sg, tz = 14 * Math.cos(TAU * (t * (i % 3 ? 1 : 2) + i * 0.23)); return {a: P(x, 31, 26), b: P(tx, 0, tz), c: i % 2 ? '#ff3fb4' : '#33d6ff', i}; });
  return <S bg="#07060f"><defs><LG id="bk" s={['#0a0817', '#241546', '#0b0a1a']} />{L.map((l: A) => <LG key={l.i} id={`bm${l.i}`} u={[l.a[0], l.a[1], l.b[0], l.b[1]]} s={['#ffffff', l.c, l.c]} o={[0.75, 0.33, 0.06]} />)}<RG id="pm" s={['#ffffff', '#ff6cc8', '#ff3fb4']} o={[0.55, 0.3, 0]} /><RG id="pc" s={['#ffffff', '#6fe4ff', '#33d6ff']} o={[0.55, 0.3, 0]} /></defs><R f="url(#bk)" />
    <path d={arr(16, (k: number) => pg(P, [[-90, 4 + k * 1.5, 51 + k * 2.4], [90, 4 + k * 1.5, 51 + k * 2.4], [90, 4.8 + k * 1.5, 51 + k * 2.4], [-90, 4.8 + k * 1.5, 51 + k * 2.4]])).join('')} fill="#2c1d55" />
    {[0, 1, 2].map((g) => <path key={g} d={ST.filter((_: A, i: number) => i % 3 === g).map((q: A) => { const p = P(q[0], q[1], q[2]); return `M${p[0].toFixed(0)} ${p[1].toFixed(0)}h5v5h-5z`; }).join('')} fill={['#8b6fe0', '#ff8fd6', '#8fe8ff'][g]} opacity={0.35 + 0.35 * wave(t, 2, g / 3)} />)}
    <path d={pg(P, [[-60, 0, 50], [60, 0, 50], [60, 4, 50], [-60, 4, 50]])} fill="#3a1f6e" /><path d={pg(P, [[-60, 3.6, 49.9], [60, 3.6, 49.9], [60, 4, 49.9], [-60, 4, 49.9]])} fill="#ff3fb4" opacity={0.8} />
    <path d={flr(P, -70, -45, 70, 50)} fill="#120d26" /><Court P={P} ap="#1b1440" c="#272070" k="#3a1f7c" l="#f3f0ff" />
    {L.map((l: A) => <ellipse key={l.i} cx={l.b[0]} cy={l.b[1]} rx={l.b[2] * 7} ry={l.b[2] * 1.5} fill={`url(#${l.i % 2 ? 'pm' : 'pc'})`} />)}
    <Net P={P} m="#c9c2ff" mo={0.45} back="#0c0820" />
    <path d={`${pg(P, [[-42, 31, 26], [42, 31, 26]], false)}${pg(P, [[-42, 34, 26], [42, 34, 26]], false)}${arr(43, (i: number) => pg(P, [[-42 + i * 2, i % 2 ? 31 : 34, 26], [-40 + i * 2, i % 2 ? 34 : 31, 26]], false)).join('')}`} stroke="#6d5fa3" strokeWidth={6} fill="none" />
    {L.map((l: A) => { const dx = l.b[0] - l.a[0], dy = l.b[1] - l.a[1], n = Math.hypot(dx, dy), ox = -dy / n, oy = dx / n, w = l.b[2] * 5; return <g key={l.i}><path d={`M${l.a[0] - ox * 9} ${l.a[1] - oy * 9}L${l.b[0] - ox * w} ${l.b[1] - oy * w}L${l.b[0] + ox * w} ${l.b[1] + oy * w}L${l.a[0] + ox * 9} ${l.a[1] + oy * 9}Z`} fill={`url(#bm${l.i})`} /><path d={`M${l.a[0] - ox * 4} ${l.a[1]}L${l.b[0] - ox * w * 0.4} ${l.b[1]}L${l.b[0] + ox * w * 0.4} ${l.b[1]}L${l.a[0] + ox * 4} ${l.a[1]}Z`} fill={`url(#bm${l.i})`} opacity={0.6} /><g transform={`translate(${l.a[0]} ${l.a[1]}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI - 90})`}><rect x={-17} y={-30} width={34} height={42} rx={9} fill="#171029" stroke="#6d5fa3" strokeWidth={3} /><ellipse cy={12} rx={14} ry={6} fill="#fff" /></g></g>; })}
    <Vig c="#030208" o={0.7} /></S>;
};
