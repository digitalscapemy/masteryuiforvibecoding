import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
/** Garisan gelanggang pickleball sebenar: 20 × 44 kaki, dapur 7 kaki, garis tengah hanya di petak servis. */
const linesD = (P: A, w = 0.2, y = 0) => [[-10, -22, -10 + w, 22], [10 - w, -22, 10, 22], [-10, -22, 10, -22 + w], [-10, 22 - w, 10, 22], [-10, -7 - w, 10, -7], [-10, 7, 10, 7 + w], [-w / 2, -22, w / 2, -7], [-w / 2, 7, w / 2, 22]].map((q) => flr(P, q[0], q[1], q[2], q[3], y)).join('');
const Court = ({P, ap = '#2f7d5b', c = '#2563b8', k = '#1b4f99', l = '#ffffff', ax = 17, az = 31, w = 0.2}: A) => <g>{ap && <path d={flr(P, -ax, -az, ax, az)} fill={ap} />}<path d={flr(P, -10, -22, 10, 22)} fill={c} /><path d={flr(P, -10, -7, 10, 7)} fill={k} /><path d={linesD(P, w)} fill={l} /></g>;
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };
/** Kanvas 2D resolusi 4K, dilukis semula setiap frame. */
const Cv = ({draw}: A) => { const r = React.useRef<A>(null); React.useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); draw(g); }); return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };

const PT = (() => { const r = mulberry32(55); return arr(620, () => ({r0: 3 + r() * 30, a: r(), y: r(), k: 1 + Math.floor(r() * 2), w: 1 + Math.floor(r() * 2), s: 0.35 + r() * 0.5, c: ['#ffcf4a', '#ffe9a0', '#3f8cff', '#9fc8ff', '#ffffff'][Math.floor(r() * 5)], ph: r(), z: r()})); })();
export const P0244CenterConfetti = () => {
  const t = useT(), P = cam({eye: [-22, 12, -38], at: [0, 6, 4], f: 1150, cx: 980, cy: 600});
  return <><S bg="#071634"><defs><LG id="bg" s={['#050f28', '#123a80', '#1b57a8']} /><RG id="sp" s={['#dff0ff', '#6fb0ff']} o={[0.6, 0]} /><LG id="bm" s={['#ffffff', '#8fc4ff']} o={[0.45, 0]} /></defs><R f="url(#bg)" />
    {arr(6, (k: number) => <path key={k} d={`M0 ${330 + k * 30}H1920`} stroke="#0b2455" strokeWidth={16} strokeDasharray={`${13 + k * 2} ${9 + k}`} />)}{arr(7, (i: number) => { const x = 140 + i * 280; return <g key={i}><path d={`M${x - 12} 0L${x - 150 + wave(t, 1, i * 0.14) * 90} 900H${x + 90 + wave(t, 1, i * 0.14) * 90}L${x + 12} 0Z`} fill="url(#bm)" opacity={0.55} /><circle cx={x} cy={6} r={18} fill="#fff" /></g>; })}
    <path d={flr(P, -60, -37, 60, 50)} fill="#0c2a5e" /><Court P={P} ap="#1747a0" c="#2f7cf0" k="#ffb938" ax={17} az={30} w={0.26} /><ellipse cx={1000} cy={760} rx={620} ry={130} fill="url(#sp)" opacity={0.6} /><path d={arr(260, (i: number) => { const r0 = mulberry32(i + 9), p = P(r0() * 50 - 25, 0, r0() * 60 - 30), q = p[2] * 0.3; return p[2] > 0 && p[2] < 120 ? `M${p[0]} ${p[1]}l${q} ${-q * 0.2}l${-q * 0.2} ${q * 0.4}l${-q} ${q * 0.2}Z` : ''; }).join('')} fill="#ffdf7e" opacity={0.85} /><Net P={P} m="#06122c" /></S>
    <Cv draw={(g: A) => { const L = PT.map((q: A) => { const y = 27 * (1 - fr(q.y + q.k * t)) - 1, a = TAU * (q.a + q.w * t), rr = q.r0 * (0.55 + 0.45 * Math.sin((Math.PI * y) / 26 + 0.4)), p = P(Math.cos(a) * rr, y, Math.sin(a) * rr + 4); return [p, q, y]; }).filter((e: A) => e[0][3] > 4).sort((a: A, b: A) => b[0][3] - a[0][3]); L.forEach(([p, q, y]: A) => { const s = p[2] * q.s, f = Math.cos(TAU * (q.ph + t * (3 + Math.floor(q.z * 4)))); g.save(); g.globalAlpha = Math.min(1, y + 1) * Math.min(1, (26 - y) / 2); g.translate(p[0], p[1]); g.rotate(TAU * (q.ph + t * (q.z > 0.5 ? 1 : -1))); g.scale(1, f); g.fillStyle = f > 0 ? q.c : mix(q.c, '#0a2050', 0.35); g.fillRect(-s / 2, -s * 0.28, s, s * 0.56); g.restore(); }); }} /></>;
};
