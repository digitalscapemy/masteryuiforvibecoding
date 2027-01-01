import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
/** Garisan gelanggang pickleball sebenar: 20 × 44 kaki, dapur 7 kaki, garis tengah hanya di petak servis. */
const linesD = (P: A, w = 0.2, y = 0) => [[-10, -22, -10 + w, 22], [10 - w, -22, 10, 22], [-10, -22, 10, -22 + w], [-10, 22 - w, 10, 22], [-10, -7 - w, 10, -7], [-10, 7, 10, 7 + w], [-w / 2, -22, w / 2, -7], [-w / 2, 7, w / 2, 22]].map((q) => flr(P, q[0], q[1], q[2], q[3], y)).join('');
const Court = ({P, ap = '#2f7d5b', c = '#2563b8', k = '#1b4f99', l = '#ffffff', ax = 17, az = 31, w = 0.2}: A) => <g>{ap && <path d={flr(P, -ax, -az, ax, az)} fill={ap} />}<path d={flr(P, -10, -22, 10, 22)} fill={c} /><path d={flr(P, -10, -7, 10, 7)} fill={k} /><path d={linesD(P, w)} fill={l} /></g>;
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };
const padPts = (v = 0) => { const w = [0.33, 0.3, 0.36][v], h = [0.49, 0.55, 0.46][v]; return arr(28, (i: number) => { const a = (i / 28) * TAU, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** 0.55 * w, Math.sign(s) * Math.abs(s) ** 0.6 * h]; }); };
/** Paddle dalam ruang 3D: o = pusat muka, u = vektor kanan, v = vektor atas; k = skala (1 = saiz sebenar). */
const Pad3 = ({P, o, u = [1, 0, 0], v = [0, 1, 0], k = 1, c = '#e8452c', edge = '#14171d', grip = '#1f232b', c2 = '#ffffff', s = 0}: A) => { const q = (a: number, b: number) => [0, 1, 2].map((i) => o[i] + (u[i] * a + v[i] * b) * k), w = P(o[0], o[1], o[2])[2]; return (
  <g strokeLinejoin="round"><path d={pg(P, [q(-0.055, -0.45), q(0.055, -0.45), q(0.06, -0.95), q(-0.06, -0.95)])} fill={grip} stroke={grip} strokeWidth={w * 0.02 * k} /><path d={pg(P, padPts(s).map((p: A) => q(p[0], p[1])))} fill={c} stroke={edge} strokeWidth={w * 0.045 * k} /><path d={pg(P, [q(-0.3, -0.02), q(0.3, 0.16), q(0.3, 0.26), q(-0.3, 0.08)])} fill={c2} /></g>); };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

export const P0256GhostPaddles = () => {
  const t = useT(), P = cam({eye: [-13, 9.5, -35], at: [0, 3, 2], f: 1330, cx: 960, cy: 620}), n = 4, [s, u, d] = rally(t, n), z = s * 14, x = s * 3, b = P(x, flight(u, 3.2, 4.2), z), h = P(x, 0, z);
  const pad = (g: number, c: string, c2: string) => { const my = d === -g, hit = my ? (u < 0.22 ? 1 - u / 0.22 : 0) : u > 0.78 ? (u - 0.78) / 0.22 : 0, back = my ? 0 : win(u, 0.35, 0.72) * (1 - win(u, 0.8, 1)), xx = g > 0 ? 3.1 : -3.1, px = xx * (d * g < 0 ? 1 : 1) * (my ? 1 : 1), zz = g * (14.8 + back * 2.2 - hit * 0.9), y = 3.3 + 0.35 * wave(t, 2, g * 0.2) + back * 0.9, a = back * 0.9 - hit * 0.25, side = g * 3; const u3 = [Math.cos(0.15), 0, Math.sin(0.15) * g], v3 = [0, Math.cos(a), Math.sin(a) * g]; return <g key={g}><ellipse cx={P(side, 0, zz)[0]} cy={P(side, 0, zz)[1]} rx={P(side, 0, zz)[2] * 1.2} ry={P(side, 0, zz)[2] * 0.35} fill="#063b3f" opacity={0.35} /><g opacity={0.22}><Pad3 P={P} o={[side + 0.1, y + 0.1, zz + g * 0.35]} u={u3} v={v3} k={4.1} c={c} edge={c} grip={c} c2={c} /></g><Pad3 P={P} o={[side, y, zz]} u={u3} v={v3} k={4} c={c} c2={c2} /></g>; };
  return <S bg="#f5b8a0"><defs><LG id="sk" s={['#ff9a86', '#ffc9a8', '#ffe8cc']} /><LG id="gd" s={['#3aa8a2', '#1c7478']} /></defs><R f="url(#sk)" /><circle cx={1460} cy={260} r={130} fill="#fff1d6" opacity={0.9} />{arr(5, (i: number) => <rect key={i} x={fr(i * 0.23 + t) * 2600 - 400} y={110 + i * 62} width={330 - i * 30} height={18} rx={9} fill="#fff" opacity={0.45} />)}<path d="M0 470Q480 380 960 440T1920 400V700H0Z" fill="#e88d80" /><path d="M0 520Q480 450 960 500T1920 470V720H0Z" fill="#c96f74" /><path d={flr(P, -120, -21, 160, 200)} fill="url(#gd)" />
    <Court P={P} ap="#2b9490" c="#17626b" k="#ff8468" ax={16} az={30} w={0.24} /><ellipse cx={h[0]} cy={h[1]} rx={h[2] * 0.5} ry={h[2] * 0.16} fill="#052c33" opacity={0.5} />
    {pad(1, '#ffd34d', '#ffffff')}{arr(7, (j: number) => { const [s2, u2, d2] = rally(t - (j + 1) * 0.004, n), q = P(s2 * 3, flight(u2, 3.2, 4.2), s2 * 14); return <circle key={j} cx={q[0]} cy={q[1]} r={q[2] * 0.4 * (1 - j / 8)} fill="#f6ff8a" opacity={0.2} />; })}{z > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.46} c="#eeff4a" a={t * 24} />}<Net P={P} m="#0b2f35" />{z <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.46} c="#eeff4a" a={t * 24} />}{pad(-1, '#7a4fd0', '#ffffff')}</S>;
};
