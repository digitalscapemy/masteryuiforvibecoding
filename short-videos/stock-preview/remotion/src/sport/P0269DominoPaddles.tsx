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
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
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
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];
const Paddle = ({x = 0, y = 0, s = 1, r = 0, sx = 1, c = '#2456d8', c2 = '#ffffff', edge = '#15181f', grip = '#22262e', v = 0, art = 'band', flat, line, children}: A) => { const id = `pd${c.slice(1)}`, k = `pc${v}`; return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`}>{!flat && <LG id={id} s={[mix(c, '#ffffff', 0.28), c, mix(c, '#000000', 0.25)]} x={1} />}<clipPath id={k}><path d={PADS[v]} /></clipPath>
    <rect x={-15} y={104} width={30} height={118} rx={7} fill={grip} stroke={line} strokeWidth={line ? 5 : 0} /><path d={arr(7, (i: number) => `M-15 ${138 + i * 12}L15 ${128 + i * 12}`).join('')} stroke={mix(grip, '#ffffff', 0.22)} strokeWidth={2.5} /><rect x={-18} y={214} width={36} height={11} rx={5} fill={edge} /><rect x={-15} y={118} width={30} height={8} fill={c2} />
    <path d={PADS[v]} fill={flat ? c : `url(#${id})`} />
    <g clipPath={`url(#${k})`}>{art === 'band' ? <path d="M-90 30L90 -40V-10L-90 60ZM-90 74L90 4V14L-90 84Z" fill={c2} /> : art === 'ring' ? <><circle r={46} fill="none" stroke={c2} strokeWidth={14} /><circle r={16} fill={c2} /></> : art === 'split' ? <path d="M-90 -130H10L-30 130H-90Z" fill={c2} /> : art === 'chev' ? <path d="M-90 20L0 -50L90 20V50L0 -20L-90 50ZM-90 80L0 10L90 80V96L0 26L-90 96Z" fill={c2} /> : art === 'dots' ? <path d={arr(35, (i: number) => ell(-60 + (i % 5) * 30, -90 + Math.floor(i / 5) * 30, 7 - Math.floor(i / 5) * 0.8, 7 - Math.floor(i / 5) * 0.8)).join('')} fill={c2} /> : art === 'sun' ? <><circle cy={60} r={44} fill={c2} /><path d={arr(9, (i: number) => { const q = Math.PI * (1 + i / 8); return `M${Math.cos(q) * 56} ${60 + Math.sin(q) * 56}L${Math.cos(q) * 200} ${60 + Math.sin(q) * 200}`; }).join('')} stroke={c2} strokeWidth={9} /></> : null}{children}</g>
    <path d={PADS[v]} fill="none" stroke={edge} strokeWidth={7} /></g>); };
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
const padPts = (v = 0) => { const w = [0.33, 0.3, 0.36][v], h = [0.49, 0.55, 0.46][v]; return arr(28, (i: number) => { const a = (i / 28) * TAU, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** 0.55 * w, Math.sign(s) * Math.abs(s) ** 0.6 * h]; }); };
/** Paddle dalam ruang 3D: o = pusat muka, u = vektor kanan, v = vektor atas; k = skala (1 = saiz sebenar). */
const Pad3 = ({P, o, u = [1, 0, 0], v = [0, 1, 0], k = 1, c = '#e8452c', edge = '#14171d', grip = '#1f232b', c2 = '#ffffff', s = 0}: A) => { const q = (a: number, b: number) => [0, 1, 2].map((i) => o[i] + (u[i] * a + v[i] * b) * k), w = P(o[0], o[1], o[2])[2]; return (
  <g strokeLinejoin="round"><path d={pg(P, [q(-0.055, -0.45), q(0.055, -0.45), q(0.06, -0.95), q(-0.06, -0.95)])} fill={grip} stroke={grip} strokeWidth={w * 0.02 * k} /><path d={pg(P, padPts(s).map((p: A) => q(p[0], p[1])))} fill={c} stroke={edge} strokeWidth={w * 0.045 * k} /><path d={pg(P, [q(-0.3, -0.02), q(0.3, 0.16), q(0.3, 0.26), q(-0.3, 0.08)])} fill={c2} /></g>); };

export const P0269DominoPaddles = () => {
  const t = useT(), P = cam({eye: [0, 17, -26], at: [0, 1.4, 2], f: 1250, cy: 560}), n = 34, C = ['#e2433b', '#f7f3ea', '#2f5fc4'];
  const L = arr(n, (i: number) => { const a = lerp(-2.75, 0.55, i / (n - 1)), r = 12.5, x = Math.cos(a) * r * 1.25, z = Math.sin(a) * r * 0.85 + 5, tx = -Math.sin(a) * 1.25, tz = Math.cos(a) * 0.85, m = Math.hypot(tx, tz), ph = fr(t - i / n * 0.42), f = Math.min(1, ph / 0.05) ** 2 * (1 - win(ph, 0.5, 0.6)); return {x, z, tx: tx / m, tz: tz / m, f: f * 1.16, i}; }).sort((a: A, b: A) => b.z - a.z);
  return <S bg="#f3dfc1"><defs><LG id="bg" s={['#f8ead0', '#eccfa4']} /><RG id="sp" s={['#fffaf0', '#fffaf0']} o={[0.7, 0]} /></defs><R f="url(#bg)" /><path d={flr(P, -60, -24, 60, 60)} fill="#e9c795" /><ellipse cx={960} cy={560} rx={760} ry={330} fill="url(#sp)" /><path d={arr(25, (i: number) => pg(P, [[-60 + i * 5, 0, -24], [-60 + i * 5, 0, 60]], false)).join('')} stroke="#d8b07a" strokeWidth={2.5} opacity={0.6} /><path d={flr(P, -60, 17, 60, 17.5) + flr(P, -16, -24, -15.5, 60)} fill="#fff" opacity={0.0} />
    {L.map((p: A) => { const c = Math.cos(p.f), s = Math.sin(p.f), u = [p.tz, 0, -p.tx], v = [p.tx * s, c, p.tz * s], k = 2.9, o = [p.x + v[0] * 0.95 * k, v[1] * 0.95 * k + 0.02, p.z + v[2] * 0.95 * k], sh = P(p.x + p.tx * (0.4 + 2.6 * s), 0.01, p.z + p.tz * (0.4 + 2.6 * s)); return <g key={p.i}><ellipse cx={sh[0]} cy={sh[1]} rx={sh[2] * (1 + 0.9 * s)} ry={sh[2] * 0.5} fill="#7a4f22" opacity={0.2} /><Pad3 P={P} o={o.map((q, j) => q + [p.tx * 0.16, 0, p.tz * 0.16][j])} u={u} v={v} k={k} c="#2a2430" edge="#2a2430" grip="#2a2430" c2="#2a2430" /><Pad3 P={P} o={o} u={u} v={v} k={k} c={C[p.i % 3]} c2={C[(p.i + 1) % 3]} edge="#2a2430" /></g>; })}
    {(() => { const h = Math.abs(wave(t, 2)) * 2.4 + 0.8, p = P(0, h, 4), s = P(0, 0, 4); return <><ellipse cx={s[0]} cy={s[1]} rx={s[2] * 0.9} ry={s[2] * 0.4} fill="#7a4f22" opacity={0.28} /><Ball x={p[0]} y={p[1]} r={p[2] * 0.85} c="#f6dc3a" a={t * TAU * 2} b={0.4} /></>; })()}</S>;
};
