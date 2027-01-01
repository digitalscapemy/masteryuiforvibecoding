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
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Sh = ({x, y, rx, ry = rx * 0.25, o = 0.5, c = '#000'}: A) => <><RG id={`sh${c.slice(1)}`} s={[[0.1, c, 1], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#sh${c.slice(1)})`} opacity={o} /></>;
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
/** Garisan gelanggang pickleball sebenar: 20 × 44 kaki, dapur 7 kaki, garis tengah hanya di petak servis. */
const linesD = (P: A, w = 0.2, y = 0) => [[-10, -22, -10 + w, 22], [10 - w, -22, 10, 22], [-10, -22, 10, -22 + w], [-10, 22 - w, 10, 22], [-10, -7 - w, 10, -7], [-10, 7, 10, 7 + w], [-w / 2, -22, w / 2, -7], [-w / 2, 7, w / 2, 22]].map((q) => flr(P, q[0], q[1], q[2], q[3], y)).join('');
const Court = ({P, ap = '#2f7d5b', c = '#2563b8', k = '#1b4f99', l = '#ffffff', ax = 17, az = 31, w = 0.2}: A) => <g>{ap && <path d={flr(P, -ax, -az, ax, az)} fill={ap} />}<path d={flr(P, -10, -22, 10, 22)} fill={c} /><path d={flr(P, -10, -7, 10, 7)} fill={k} /><path d={linesD(P, w)} fill={l} /></g>;
const Net = ({P, m = '#10151c', tape = '#ffffff', post = '#2b3038', nx = 66, ny = 9, sw = 1.3, mo = 0.75, back}: A) => { const hy = (x: number) => 3 - 0.17 * Math.cos((x / 22) * Math.PI); return (
  <g>{back && <path d={pg(P, [[-11, 0.1, 0], [11, 0.1, 0], [11, 3, 0], [0, 2.83, 0], [-11, 3, 0]])} fill={back} />}
    <path d={arr(nx + 1, (i: number) => { const x = -11 + (22 * i) / nx; return pg(P, [[x, 0.12, 0], [x, hy(x), 0]], false); }).join('') + arr(ny, (j: number) => pg(P, arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, 0.12 + ((hy(x) - 0.12) * j) / ny, 0]; }), false)).join('')} stroke={m} strokeWidth={sw} fill="none" opacity={mo} />
    <path d={pg(P, [...arr(9, (i: number) => { const x = -11 + (22 * i) / 8; return [x, hy(x), 0]; }), ...arr(9, (i: number) => { const x = 11 - (22 * i) / 8; return [x, hy(x) - 0.28, 0]; })])} fill={tape} />
    {[-11.1, 11.1].map((x) => <path key={x} d={pg(P, [[x - 0.13, 0, 0], [x + 0.13, 0, 0], [x + 0.13, 3.1, 0], [x - 0.13, 3.1, 0]])} fill={post} />)}</g>); };

export const P0254BallMachine = () => {
  const t = useT(), n = 5, k = fr(t * n), rec = Math.exp(-(((k > 0.5 ? k - 1 : k) / 0.06) ** 2)), PX = 700, PY = 470, P = cam({eye: [-16, 7, -30], at: [8, 4, 10], f: 1100, cx: 1100, cy: 560});
  return <S bg="#a9d4e6"><defs><LG id="sk" s={['#6fb6d8', '#cfeaf2']} /><LG id="bd" s={['#ff9a4a', '#e8641f', '#b8430f']} /><LG id="dk" s={['#4a5562', '#232a33']} /><LG id="hp" s={['#eaf4f8', '#b9cdd6']} x={1} y={0} /></defs><R f="url(#sk)" /><path d={arr(22, (i: number) => `M${i * 92 - 20} 430q24 ${-90 - (i % 4) * 30} 50 -94t56 94Z`).join('')} fill="#5d9a86" /><path d={flr(P, -80, -29, 120, 90)} fill="#2e8a6f" /><Court P={P} ap="#2e8a6f" c="#2b6ab8" k="#235a9f" w={0.26} /><path d={arr(40, (i: number) => pg(P, [[-60 + i * 4, 0, 52], [-60 + i * 4, 11, 52]], false)).join('') + pg(P, [[-60, 11, 52], [100, 11, 52]], false)} stroke="#2f5a55" strokeWidth={3} /><Net P={P} />
    {arr(3, (j: number) => { const q = (k + j) / 2.6; if (q > 1) return null; const x = PX + 130 + q * 1250, y = PY - 20 - 4 * 190 * q * (1 - q) + q * 150, r = lerp(46, 15, q); return <g key={j}>{arr(5, (m: number) => <circle key={m} cx={x - (m + 1) * 24 * (1 - q * 0.6)} cy={y + (m + 1) * (1 - 2 * q) * 12} r={r * (0.86 - m * 0.13)} fill="#eaff4a" opacity={0.2 - m * 0.035} />)}<Ball x={x} y={y} r={r} c="#e6f83a" a={t * 40 + j} b={j} /></g>; })}
    <Sh x={500} y={985} rx={430} ry={46} o={0.5} c="#0c2a26" /><g transform={`translate(${-rec * 9} 0)`}><path d="M300 960L380 690H430L372 960ZM700 960L610 690H560L628 960Z" fill="url(#dk)" />{[330, 660].map((x) => <g key={x}><circle cx={x} cy={940} r={52} fill="#1d232b" /><circle cx={x} cy={940} r={26} fill="#8c99a6" /><circle cx={x} cy={940} r={9} fill="#1d232b" /></g>)}
      <rect x={270} y={420} width={450} height={290} rx={40} fill="url(#bd)" /><rect x={292} y={438} width={406} height={30} rx={15} fill="#ffc48f" opacity={0.7} /><rect x={310} y={600} width={170} height={76} rx={14} fill="#2b333d" />{[0, 1, 2].map((i) => <circle key={i} cx={344 + i * 50} cy={638} r={15} fill={Math.floor(t * 15) % 3 === i ? '#9dff6a' : '#4b5866'} />)}
      <path d="M560 470H700Q740 470 740 510V560Q740 590 700 590H560Z" fill="#2b333d" />{[[640, 455, 1], [640, 560, -1]].map(([x, y, g], i) => <g key={i} transform={`translate(${x} ${y + 10})`}><circle r={54} fill="#151a20" /><circle r={44} fill="none" stroke="#3a4653" strokeWidth={8} /><g transform={`rotate(${g * t * 360 * 15})`}>{[0, 60, 120].map((a) => <rect key={a} x={-38} y={-5} width={76} height={10} fill="#ff8a3a" transform={`rotate(${a})`} />)}</g><circle r={12} fill="#d6dee4" /></g>)}<path d="M700 440H800V462L716 480ZM700 600H800V578L716 560Z" fill="#232a33" />
      <path d="M270 420L200 150H790L720 420Z" fill="url(#hp)" opacity={0.55} />{arr(42, (i: number) => { const row = Math.floor(i / 7), x = 262 + row * -9 + (i % 7) * (70 + row * 3) + (row % 2) * 24, y = 388 - row * 44; return y > 185 && x + 29 < 720 + (420 - y) * 0.26 && x - 29 > 270 - (420 - y) * 0.26 ? <Ball key={i} x={x} y={y + 3 * Math.abs(wave(t, n * 2, i * 0.37))} r={31} c={i % 4 ? '#e6f83a' : '#ffb03a'} a={i * 1.3} b={i} /> : null; })}<path d="M200 150H790L782 182H208Z" fill="#dfeaf0" /><path d="M270 420L200 150H790L720 420Z" fill="none" stroke="#7f98a6" strokeWidth={9} strokeLinejoin="round" /><path d="M262 200L306 400" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} /></g></S>;
};
