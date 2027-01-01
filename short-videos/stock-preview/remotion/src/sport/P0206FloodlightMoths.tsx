import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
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

const STR = [speckD(2, 160, 1.5, 3.4, [0, 0, W, 700]), speckD(7, 160, 1.5, 3, [0, 0, W, 700])];
const TR = (() => { const r = mulberry32(33); return arr(26, (i: number) => [i * 78 + r() * 30, 70 + r() * 120, 60 + r() * 50]); })();
export const P0206FloodlightMoths = () => {
  const t = useT(), P = cam({eye: [-34, 7, -34], at: [4, 3.4, 4], f: 1150, cx: 860, cy: 760}), top = [1400, 250];
  return <S bg="#071226"><defs><LG id="sk" s={['#050c1e', '#0d2145', '#274a72']} /><LG id="cone" u={[1400, 250, 1000, 1000]} s={['#fff3b8', '#ffd864', '#ffd864']} o={[0.62, 0.22, 0]} /><RG id="gl" s={['#fffbe0', '#ffe07a', '#ffcf4a']} o={[1, 0.35, 0]} /></defs><R f="url(#sk)" />
    <path d={STR[0]} fill="#cfe0ff" opacity={0.55 + 0.3 * wave(t, 2)} /><path d={STR[1]} fill="#cfe0ff" opacity={0.55 - 0.3 * wave(t, 2)} />
    {TR.map((q: A, i: number) => <ellipse key={i} cx={q[0] + wave(t, 1, i * 0.1) * 4} cy={760 - q[1] * 0.4} rx={q[2]} ry={q[1]} fill={i % 2 ? '#0a1a30' : '#0d2039'} />)}<rect y={740} width={W} height={340} fill="#0a1a2c" />
    <path d={flr(P, -18, -33, 18, 33)} fill="#153b4a" /><path d={flr(P, -10, -22, 10, 22)} fill="#235a78" /><path d={flr(P, -10, -7, 10, 7)} fill="#1c4b68" /><ellipse cx={1010} cy={850} rx={620} ry={96} fill="url(#gl)" opacity={0.4} /><path d={linesD(P, 0.24)} fill="#fff4c9" />
    <path d={arr(34, (i: number) => pg(P, [[18, 0, -33 + i * 2], [18, 10, -31 + i * 2], [18, 10, -33 + i * 2], [18, 0, -31 + i * 2]], false)).join('')} stroke="#1a3350" strokeWidth={1.6} fill="none" /><path d={arr(9, (i: number) => pg(P, [[18, 0, -33 + i * 8.25], [18, 10, -33 + i * 8.25]], false)).join('') + pg(P, [[18, 10, -33], [18, 10, 33]], false)} stroke="#0a1626" strokeWidth={6} fill="none" />
    <Net P={P} m="#06101f" mo={0.8} tape="#ffeeb0" post="#06101f" />
    <path d="M1330 262L330 1080H1790L1470 262Z" fill="url(#cone)" />
    <path d="M1392 285L1386 1080H1426L1412 285Z" fill="#040a16" /><path d="M1300 262H1500V284H1300Z" fill="#040a16" />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1318 + i * 54} 222) rotate(${-14 + i * 2})`}><rect x={-22} y={-26} width={46} height={62} rx={7} fill="#081224" /><ellipse cy={35} rx={19} ry={9} fill="#fffbe0" /></g>)}
    <circle cx={1400} cy={262} r={330} fill="url(#gl)" opacity={0.5 + 0.03 * wave(t, 7)} />
    {arr(17, (i: number) => { const r0 = mulberry32(i * 7 + 3), A0 = 60 + r0() * 210, B0 = 34 + r0() * 130, k = 1 + Math.floor(r0() * 3), ph = r0(), sg = i % 2 ? 1 : -1, a = TAU * (k * t * sg + ph), x = top[0] + A0 * Math.cos(a) + 26 * wave(t, k + 3, ph), y = top[1] + 30 + B0 * Math.sin(a) + 18 * wave(t, k + 4, ph * 2), f = 0.35 + 0.65 * Math.abs(wave(t, 34 + i, ph)), sz = 0.55 + r0() * 0.75, rot = (a * 180) / Math.PI + (sg > 0 ? 90 : -90), near = B0 * Math.sin(a) > 0; return <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${sz})`} fill={near ? '#2a2334' : '#fff0b5'}><path d={`M0 -4C${14 * f} -26 ${34 * f} -24 ${32 * f} -8C${30 * f} 4 ${14 * f} 6 0 6C${-14 * f} 6 ${-30 * f} 4 ${-32 * f} -8C${-34 * f} -24 ${-14 * f} -26 0 -4Z`} /><path d={`M0 2C${10 * f} 4 ${22 * f} 8 ${18 * f} 20C${10 * f} 24 ${4 * f} 14 0 8C${-4 * f} 14 ${-10 * f} 24 ${-18 * f} 20C${-22 * f} 8 ${-10 * f} 4 0 2Z`} opacity={0.8} /><ellipse rx={3.4} ry={12} fill={near ? '#120d1a' : '#b98d3a'} /></g>; })}</S>;
};
