import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const Sh = ({x, y, rx, ry = rx * 0.25, o = 0.5, c = '#000'}: A) => <><RG id={`sh${c.slice(1)}`} s={[[0.1, c, 1], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#sh${c.slice(1)})`} opacity={o} /></>;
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

const PLK = (() => { const r = mulberry32(51); return arr(90, (i: number) => [r(), (i % 15) - 7, 8 + r() * 10, r()]); })();
export const P0209TapeRoll = () => {
  const t = useT(), P = cam({eye: [0, 4.2, -10], at: [0, 1.1, 4], f: 1500, cy: 620}), sc = t * 48, roll = (sc / 2.1) * (180 / Math.PI), R0 = 250, cx = 1180, cy = 560, [s, u] = [0, 0];
  const gr: A = []; PLK.forEach((q: A) => { for (const k of [0, 48, 96]) { const x = fr(q[0]) * 48 - 48 + k - sc + 0; if (x < -34 || x > 40) continue; gr.push([x, q[1], q[2], q[3]]); } });
  const fx = (x: number, z: number) => P(x, 0, z);
  return <S bg="#3b2415"><defs><LG id="wl" s={['#23160f', '#6b4526', '#c98e4f']} /><LG id="fl" s={['#d79c57', '#e9b56e', '#b97a3c']} /><RG id="tp" s={[[0, '#1a4f9c'], [0.5, '#2f74cf'], [0.97, '#2b6ac4'], [1, '#7fb2f5']]} /><LG id="hl" s={['#ffffff', '#ffffff']} o={[0.55, 0]} /></defs>
    <R f="url(#wl)" height={470} />{arr(6, (i: number) => <g key={i}><rect x={80 + i * 330} y={60} width={220} height={250} fill="#ffe7b6" opacity={0.3} /><path d={`M${190 + i * 330} 60v250M${80 + i * 330} 185h220`} stroke="#5a3820" strokeWidth={9} /></g>)}<rect y={380} width={W} height={60} fill="#4b2d1a" />
    <path d={flr(P, -60, -9.4, 60, 60)} fill="url(#fl)" />
    {arr(6, (i: number) => <path key={i} d={`M${100 + i * 330} 440L${60 + i * 352 - 60} 760H${300 + i * 352 - 60}L${280 + i * 330} 440Z`} fill="url(#hl)" opacity={0.4} />)}
    {arr(16, (j: number) => { const z = -9 + j * 1.5 + 0; return <path key={j} d={pg(P, [[-60, 0, z], [60, 0, z]], false)} stroke="#8f5a2a" strokeWidth={Math.min(5, fx(0, z)[2] * 0.02)} opacity={0.75} />; })}
    {arr(4, (k: number) => arr(16, (j: number) => { const z = -9 + j * 1.5, x = fr(j * 0.37 + k / 4) * 48 * 2 - 48 - (sc % 48); return <path key={`${k}${j}`} d={[x, x + 24].map((v) => pg(P, [[v, 0, z], [v, 0, z + 1.5]], false)).join('')} stroke="#8f5a2a" strokeWidth={2.5} opacity={0.8} />; }))}
    {arr(4, (k: number) => { const x = k * 24 - 36 - (sc % 24); return <path key={k} d={flr(P, x, 3, x + 0.5, 40)} fill="#fdf7ea" opacity={0.9} />; })}
    <path d={flr(P, -60, -2.2, 1.95, -0.6, 0)} fill="#2a69c2" /><path d={flr(P, -60, -2.2, 1.95, -2.05, 0)} fill="#7fb2f5" /><path d={arr(24, (i: number) => { const x = i * 2.6 - 58 - (sc % 2.6); return x < 1.6 ? pg(P, [[x, 0, -2], [x + 0.5, 0, -0.7]], false) : ''; }).join('')} stroke="#4f8fe2" strokeWidth={4} opacity={0.5} />
    <Sh x={cx + 30} y={fx(0, -1.4)[1] + 14} rx={330} ry={46} o={0.55} />
    <g transform={`translate(${cx} ${fx(0, -2)[1] - R0 + 6})`}><ellipse cx={92} cy={-26} rx={R0 - 6} ry={R0 - 4} fill="#184684" /><path d={`M0 ${-R0}L92 ${-R0 - 22}M0 ${R0}L92 ${R0 - 30}`} stroke="#3c82dc" strokeWidth={6} /><path d={`M0 ${-R0}C180 ${-R0} 300 -160 ${R0 + 92} -26`} fill="none" />
      <circle r={R0} fill="url(#tp)" /><g transform={`rotate(${roll})`}>{arr(13, (i: number) => <circle key={i} r={R0 - 8 - i * 7} fill="none" stroke={i % 2 ? '#1d569f' : '#5a9bec'} strokeWidth={2} strokeDasharray={`${300 + i * 41} ${40 + i * 9}`} opacity={0.6} />)}<circle r={150} fill="#c79a63" /><circle r={138} fill="#e6c08a" />{arr(3, (i: number) => <path key={i} d="M0 -144A144 144 0 0 1 60 -131" stroke="#a87a45" strokeWidth={10} fill="none" transform={`rotate(${i * 120})`} />)}</g>
      <circle r={118} fill="#5b3a1f" /><path d="M-118 0A118 118 0 0 1 60 -101A150 150 0 0 0 -118 0Z" fill="#2f1c0e" opacity={0.7} /><path d="M-190 -140A236 236 0 0 1 40 -232" stroke="#d6e8ff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.6} /></g>
    <Vig c="#1a0d05" o={0.45} /></S>;
};
