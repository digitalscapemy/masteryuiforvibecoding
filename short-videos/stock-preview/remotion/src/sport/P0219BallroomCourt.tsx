import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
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
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const P = cam({eye: [0, 10, -44], at: [0, 8, 10], f: 1250, cy: 560});
const Chan = ({x, y, s, t, ph}: A) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -400V-110" stroke="#c99b3f" strokeWidth={5} /><circle r={230} fill="url(#cg)" />{[[110, -70, 12, 24], [165, -10, 16, 34], [100, 50, 10, 22]].map(([rx, y0, n, cl0], k) => <g key={k}><ellipse cy={y0} rx={rx} ry={rx * 0.2} fill="none" stroke="#e9c366" strokeWidth={7} />{arr(n, (i: number) => { const a = (i / n) * TAU + t * TAU * (k % 2 ? 1 : -1), cx = Math.cos(a) * rx, cy = y0 + Math.sin(a) * rx * 0.2, g = 0.5 + 0.5 * wave(t, 3 + (i % 3), i * 0.19 + ph); return <g key={i} opacity={Math.sin(a) < 0 ? 0.55 : 1}><path d={`M${cx} ${cy}l-6 ${cl0 * 0.5}l6 ${cl0 * 0.7}l6 ${-cl0 * 0.7}Z`} fill={mix('#e6d7b0', '#ffffff', g)} />{k === 1 && <><rect x={cx - 3} y={cy - 24} width={6} height={22} fill="#fff6dd" /><ellipse cx={cx} cy={cy - 32} rx={5} ry={9 + g * 3} fill="#ffe9a0" /></>}</g>; })}</g>)}<path d="M0 -110V60" stroke="#e9c366" strokeWidth={10} /><circle cy={-118} r={15} fill="#f3d47f" /><path d="M0 60l-16 26l16 40l16 -40Z" fill="#fff5d6" /></g>;
export const P0219BallroomCourt = () => {
  const t = useT(), [s, u, d] = rally(t, 4), z = s * 18, b = P(d * s * 4, flight(u, 2.5, 4), z), h = P(d * s * 4, 0, z), win0 = (x: number, w: number, hh: number, k: number) => <g key={k}><path d={`M${x - w} 610V${610 - hh}A${w} ${w} 0 0 1 ${x + w} ${610 - hh}V610Z`} fill="url(#nt)" stroke="#d9ac4b" strokeWidth={12} /><path d={`M${x} 610V${610 - hh - w}M${x - w} ${610 - hh}H${x + w}M${x - w} ${610 - hh / 2}H${x + w}M${x} ${610 - hh}L${x - w * 0.7} ${610 - hh - w * 0.7}M${x} ${610 - hh}L${x + w * 0.7} ${610 - hh - w * 0.7}`} stroke="#d9ac4b" strokeWidth={5} /><path d={`M${x - w - 26} ${610 - hh - w * 0.6}Q${x - w * 0.4} ${610 - hh * 0.9} ${x - w - 4} ${600 - hh * 0.35}L${x - w + 6} 612H${x - w - 30}ZM${x + w + 26} ${610 - hh - w * 0.6}Q${x + w * 0.4} ${610 - hh * 0.9} ${x + w + 4} ${600 - hh * 0.35}L${x + w - 6} 612H${x + w + 30}Z`} fill="#8e2f3f" /></g>;
  return <S bg="#10362f"><defs><LG id="wl" s={['#0c2b26', '#1b5547', '#2c7560']} /><LG id="nt" s={['#1a2b55', '#5f6aa0', '#f0b58a']} /><RG id="cg" s={['#ffe9ac', '#ffd980']} o={[0.7, 0]} /><LG id="fl" s={['#d8b57a', '#8a5f35', '#4e331f']} /><LG id="rf" s={['#fff3cc', '#fff3cc']} o={[0.5, 0]} /></defs><R f="url(#wl)" /><path d="M0 0H1920V70Q960 210 0 70Z" fill="#e7cf9b" /><path d="M0 70Q960 210 1920 70" stroke="#b98b35" strokeWidth={14} fill="none" /><path d={arr(25, (i: number) => { const x = i * 80, y = 70 + 280 * (x / 1920) * (1 - x / 1920); return `M${x} ${y}q14 34 40 20t40 -22`; }).join('')} stroke="#d9ac4b" strokeWidth={6} fill="none" />
    {[300, 630, 960, 1290, 1620].map((x, i) => win0(x, 92, 250, i))}{[136, 465, 795, 1125, 1455, 1784].map((x, i) => <g key={i}><rect x={x - 26} y={200} width={52} height={420} fill="#efe0bb" /><path d={`M${x - 14} 230V610M${x} 230V610M${x + 14} 230V610`} stroke="#c9ad74" strokeWidth={4} /><path d={`M${x - 42} 200q6 34 20 34h44q14 0 20 -34Z`} fill="#d9ac4b" /><path d={`M${x - 38} 610h76v20h-76Z`} fill="#d9ac4b" /></g>)}
    <path d={flr(P, -70, -43, 70, 34)} fill="url(#fl)" /><path d={arr(29, (i: number) => pg(P, [[-70 + i * 5, 0, -43], [-70 + i * 5, 0, 34]], false)).join('') + arr(12, (i: number) => pg(P, [[-70, 0, -41 + i * 6.8], [70, 0, -41 + i * 6.8]], false)).join('')} stroke="#5f3e22" strokeWidth={2.5} opacity={0.5} />
    {[300, 630, 960, 1290, 1620].map((x, i) => <path key={i} d={`M${x - 80} 640H${x + 80}L${960 + (x - 960) * 1.7 + 120} 1000H${960 + (x - 960) * 1.7 - 120}Z`} fill="url(#rf)" opacity={0.6} />)}
    <Court P={P} ap="#1b5547" c="#2c7560" k="#a63d48" l="#fff1cf" ax={15} az={27} w={0.24} /><path d={flrR(P)} fill="none" stroke="#e9c366" strokeWidth={5} />
    <ellipse cx={h[0]} cy={h[1]} rx={h[2] * 0.5} ry={h[2] * 0.13} fill="#0a1c17" opacity={0.5} />{z > 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.4} c="#ffe36b" a={t * 20} />}<Net P={P} m="#0f2a24" tape="#fff6df" post="#d9ac4b" />{z <= 0 && <Ball x={b[0]} y={b[1]} r={b[2] * 0.4} c="#ffe36b" a={t * 20} />}
    <Chan x={470} y={230} s={0.66} t={t} ph={0} /><Chan x={1450} y={230} s={0.66} t={t} ph={0.5} /><Vig c="#06140f" o={0.5} /></S>;
};
const flrR = (P: A) => flr(P, -14, -26, 14, 26);
