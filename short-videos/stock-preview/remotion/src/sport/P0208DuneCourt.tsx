import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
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
const Court = ({P, ap = '#2f7d5b', c = '#2563b8', k = '#1b4f99', l = '#ffffff', ax = 17, az = 31, w = 0.2}: A) => <g>{ap && <path d={flr(P, -ax, -az, ax, az)} fill={ap} />}<path d={flr(P, -10, -22, 10, 22)} fill={c} /><path d={flr(P, -10, -7, 10, 7)} fill={k} /><path d={linesD(P, w)} fill={l} /></g>;
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };

const wash = (seed: number, c: string, n: number, y0: number, y1: number, o: number) => { const r = mulberry32(seed); return arr(n, (i: number) => <ellipse key={`${seed}${i}`} cx={r() * W} cy={y0 + r() * (y1 - y0)} rx={120 + r() * 320} ry={20 + r() * 60} fill={c} opacity={o * (0.4 + r() * 0.6)} />); };
const SP = speckD(41, 1500, 1, 3.2, [0, 430, W, 650]);
export const P0208DuneCourt = () => {
  const t = useT(), P = cam({eye: [-30, 22, -46], at: [-3, 0, 2], f: 1250, cx: 960, cy: 700}), pole = [[-16, -12], [16, -12], [16, 14], [-16, 14]].map(([x, z], i) => [x, i % 2 ? 13 : 10, z]);
  const cv = (i: number, j: number) => { const a = i / 8, b = j / 8, y = lerp(lerp(10, 13, a), lerp(13, 10, a), b) - 2.4 * Math.sin(Math.PI * a) * 0.6 - 1.2 * Math.sin(Math.PI * b) + 0.5 * Math.sin(TAU * (t * 2 - a - b * 0.7)) * Math.sin(Math.PI * a) * 1.4; return [lerp(-16, 16, a), y, lerp(-12, 14, b)]; };
  return <S bg="#fbeedb"><defs><LG id="sk" s={['#f6c9a0', '#fbe3c4', '#fdf3e2']} /><LG id="d1" s={['#e9a268', '#f7d2a0']} /><LG id="d2" s={['#c9683c', '#f0b27a']} /><LG id="d3" s={['#dd8a52', '#f3c48d']} /></defs><R f="url(#sk)" />{wash(1, '#f0a77c', 9, 40, 330, 0.16)}{wash(2, '#fff9ee', 7, 90, 380, 0.5)}
    <circle cx={1500} cy={210} r={92} fill="#fff6df" /><circle cx={1500} cy={210} r={128} fill="#fff1d0" opacity={0.5} />
    <path d="M0 520C220 440 420 400 620 470C820 540 980 420 1210 400C1480 378 1690 470 1920 430V1080H0Z" fill="url(#d1)" /><path d="M1210 400C1180 470 1060 520 900 560C1180 560 1500 500 1920 520V430C1690 470 1480 378 1210 400Z" fill="#cf7c4b" opacity={0.65} /><path d="M620 470C560 520 300 560 0 580V520C220 440 420 400 620 470Z" fill="#d98a57" opacity={0.5} />
    <path d="M0 660C300 560 560 540 820 600C1180 680 1500 560 1920 600V1080H0Z" fill="url(#d3)" />{wash(3, '#b9552f', 10, 620, 1040, 0.09)}{wash(4, '#ffe2b4', 10, 600, 1040, 0.22)}
    <path d={arr(18, (i: number) => { const y = 640 + i * 26; return `M${-60 + (i % 4) * 90} ${y}q240 ${-26 - (i % 3) * 9} 480 0t480 0t480 0t520 0`; }).join('')} stroke="#b8602f" strokeWidth={3} fill="none" opacity={0.2} /><path d={SP} fill="#a04d26" opacity={0.28} />
    <Court P={P} ap="#c9603a" c="#2f8f93" k="#f0c07c" l="#fffaf0" ax={15} az={28} w={0.28} />{[0, 1, 2].map((k) => <path key={k} d={flr(P, -15 + k * 0.4, -28 + k, 15 - k * 2, 28 - k * 3)} fill="#7a2c14" opacity={0.05} />)}
    <path d={pg(P, [[-11, 0.02, -13], [19, 0.02, -11], [20, 0.02, 13], [-12, 0.02, 11]])} fill="#3a1c2a" opacity={0.28} />
    <Net P={P} m="#5b2f22" mo={0.55} tape="#fffaf0" post="#6b3a25" nx={50} ny={7} />
    <path d={pole.map((p: A) => pg(P, [[p[0], 0, p[2]], [p[0], p[1], p[2]]], false)).join('')} stroke="#7b4326" strokeWidth={9} strokeLinecap="round" /><path d={pole.map((p: A) => pg(P, [[p[0], p[1], p[2]], [p[0] * 1.5, 0, p[2] * 1.5]], false)).join('')} stroke="#8a5433" strokeWidth={2.5} />
    {arr(8, (j: number) => arr(8, (i: number) => { const a = cv(i, 7 - j), b = cv(i + 1, 7 - j), c = cv(i + 1, 8 - j), d = cv(i, 8 - j), sl = (b[1] - a[1]) * 2.2; return <path key={`${i}${j}`} d={pg(P, [a, b, c, d])} fill={mix(i % 2 ? '#fff3df' : '#e98c55', sl > 0 ? '#ffffff' : '#8a3d22', Math.min(0.5, Math.abs(sl) * 0.35))} stroke="#00000010" strokeWidth={0.5} opacity={0.96} />; }))}
    {arr(26, (i: number) => { const q = fr(t * (1 + (i % 2)) + i * 0.137), y = 600 + ((i * 83) % 440), a = Math.sin(Math.PI * q); return <path key={i} d={`M${q * 2300 - 300} ${y}q90 ${-14 * a - 6} 190 0t190 -4`} stroke="#fff1d6" strokeWidth={3 + (i % 3) * 2} fill="none" opacity={a * 0.5} strokeLinecap="round" />; })}</S>;
};
