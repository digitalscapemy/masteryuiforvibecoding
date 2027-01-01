import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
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

export const P0217RainSqueegee = () => {
  const t = useT(), P = cam({eye: [0, 7, -22], at: [0, 1, 4], f: 1250, cy: 470}), q = fr(t + 0.42), z = lerp(-1.6, -19.4, ease(q * 1.05)), L = P(-9, 0, z), Rr = P(9, 0, z), s = L[2], ro = z * 60, fd = Math.min(1, q * 12) * Math.min(1, (1 - q) * 12);
  return <S bg="#55707f"><defs><LG id="sk" s={['#45606f', '#8ba3ad', '#d5dedb']} /><LG id="fl" s={['#9db4b6', '#3e8b86', '#1f6a6c']} /><LG id="wt" s={['#dfeaea', '#9fc0c4', '#4f8d95']} o={[0.7, 0.5, 0.35]} /></defs><R f="url(#sk)" />
    {arr(9, (i: number) => <ellipse key={i} cx={(i * 263) % 1920 + wave(t, 1, i * 0.1) * 30} cy={70 + (i * 47) % 170} rx={260} ry={60} fill={i % 2 ? '#5d7886' : '#a9bcc2'} opacity={0.35} />)}
    <path d={arr(24, (i: number) => `M${i * 84 - 20} 412q20 ${-70 - (i % 4) * 22} 46 -74t50 74Z`).join('')} fill="#3d5b5c" /><path d={flr(P, -70, -21, 70, 60)} fill="url(#fl)" />
    <Court P={P} ap="#2f8079" c="#2d6fa8" k="#dd8548" ax={17} az={32} w={0.22} />
    <g opacity={0.9}><path d={flr(P, -17, -21, 17, Math.max(-20.9, z))} fill="url(#wt)" />
      {arr(20, (i: number) => { const r0 = mulberry32(i + 5), x = r0() * 30 - 15, zz = r0() * 18 - 20; if (zz > z - 1) return null; const k = fr(t * (2 + (i % 2)) + r0()), p = P(x, 0, zz); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2] * 1.5 * k} ry={p[2] * 0.42 * k} fill="none" stroke="#ffffff" strokeWidth={2.5} opacity={(1 - k) * 0.75} />; })}
      <path d={arr(12, (i: number) => { const p = P(-13 + i * 2.4, 0, lerp(-20, z, fr(i * 0.37))); return z > -15 ? `M${p[0]} ${p[1]}q${p[2]} ${-4} ${p[2] * 2} 0` : ''; }).join('')} stroke="#fff" strokeWidth={4} fill="none" opacity={0.45} /></g>
    
    <path d={flr(P, -17, 0.4, 17, 32)} fill="url(#wt)" opacity={0.5} /><Net P={P} m="#17343c" mo={0.8} />
    <g opacity={fd}><path d={`M${L[0] - 20} ${L[1] + s * 0.25}` + arr(19, (i: number) => { const x = L[0] - 20 + ((Rr[0] - L[0] + 40) * (i + 1)) / 19; return `Q${x - 20} ${L[1] + s * (0.5 + 0.22 * Math.sin(TAU * (t * 6 + i * 0.37)))} ${x} ${L[1] + s * 0.25}`; }).join('') + `L${Rr[0]} ${L[1] - s * 0.3}H${L[0]}Z`} fill="#eef8f6" opacity={0.85} />
      <path d={`M960 ${L[1] - s * 0.8}L${960 - s * 1.1} ${L[1] - s * 6.4}M960 ${L[1] - s * 0.8}L${960 + s * 1.1} ${L[1] - s * 6.4}M${960 - s * 1.3} ${L[1] - s * 6.4}H${960 + s * 1.3}`} stroke="#f0e9da" strokeWidth={s * 0.2} strokeLinecap="round" /><path d={`M${960 - s * 1.3} ${L[1] - s * 6.4}H${960 + s * 1.3}`} stroke="#e2543c" strokeWidth={s * 0.32} strokeLinecap="round" /><path d={`M${L[0] + s} ${L[1] - s * 0.55}L960 ${L[1] - s * 1.5}L${Rr[0] - s} ${L[1] - s * 0.55}`} stroke="#cfd6d4" strokeWidth={s * 0.16} fill="none" />
      <rect x={L[0]} y={L[1] - s * 0.95} width={Rr[0] - L[0]} height={s * 1.15} rx={s * 0.5} fill="#f2b33d" /><rect x={L[0] + s * 0.2} y={L[1] - s * 0.88} width={Rr[0] - L[0] - s * 0.4} height={s * 0.28} rx={s * 0.14} fill="#ffe08a" /><path d={arr(37, (i: number) => { const x = lerp(L[0] + s * 0.4, Rr[0] - s * 0.4, i / 36), v = fr(ro / 360 + i * 0.5); return `M${x} ${L[1] - s * 0.9 + v * s}v${s * 0.12}`; }).join('')} stroke="#b97a1c" strokeWidth={s * 0.06} /><circle cx={L[0]} cy={L[1] - s * 0.38} r={s * 0.36} fill="#364951" /><circle cx={Rr[0]} cy={L[1] - s * 0.38} r={s * 0.36} fill="#364951" /></g>
    <Vig c="#0e2530" o={0.4} /></S>;
};
