import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** rumah memasang dirinya dari bahagian | meletup, bercantum */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Unjuran isometrik: x ke kanan bawah, y ke kiri bawah, z ke atas. */
const ISO = {x: W / 2, y: H / 2, s: 1};
const iso = (x: number, y: number, z = 0) => [ISO.x + (x - y) * 0.866 * ISO.s, ISO.y + ((x + y) * 0.5 - z) * ISO.s];
const ip = (p: number[][]) => pl(p.map((a) => iso(a[0], a[1], a[2] ?? 0)));
/** Kotak isometrik: sudut belakang (x,y,z), saiz w (x) d (y) h (z). */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; l?: string; r?: string; o?: number}> = ({x, y, z = 0, w, d, h, c, l, r, o}) => (
  <g opacity={o}>
    <path d={ip([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={l ?? sh(c, -0.16)} />
    <path d={ip([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={r ?? sh(c, -0.34)} />
    <path d={ip([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c} />
  </g>
);

ISO.x = 1260; ISO.y = 640; ISO.s = 1;
const S0: React.FC = () => {
  const t = useT();
const e = (o: number) => { const u = mod(t + 0.0 - o * 0.05); return (1 - trap(u, 0.06, 0.34, 0.6, 0.9)); }, Wd = '#f6efe2', WN = '#8fd3ea';
const wall = (ax: 'x' | 'y', x: number, y: number, z: number, L: number, h: number, c: string, wins: number[][]) => <g><Bx x={x} y={y} z={z} w={ax === 'x' ? L : 16} d={ax === 'x' ? 16 : L} h={h} c={c} />{wins.map(([a, b, w, k, q], i) => { const P = ax === 'x' ? [[x + a, y + 16.5, z + b], [x + a + w, y + 16.5, z + b], [x + a + w, y + 16.5, z + b + k], [x + a, y + 16.5, z + b + k]] : [[x + 16.5, y + a + w, z + b], [x + 16.5, y + a, z + b], [x + 16.5, y + a, z + b + k], [x + 16.5, y + a + w, z + b + k]]; return <g key={i}><path d={ip(P)} fill={q ? '#c9743a' : WN} stroke="#5b4636" strokeWidth={7} strokeLinejoin="round" />{!q && <path d={ip([[(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2, P[0][2]], [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2, P[2][2]]])} stroke="#5b4636" strokeWidth={5} />}</g>; })}</g>;
const a = e(0), b = e(1), d = e(2), f = e(3), g = e(4), s = e(5);
return <>
  <Bg c={['#e3f3ea', '#c3e2d2', '#a5cfba']} /><Sd x={1260} y={760} rx={650} ry={300} c="#1f4a3a" o={0.35} />
  <Bx x={-330} y={-330} z={-40} w={660} d={660} h={36} c="#8ccf8a" l="#9a7350" r="#7f5b3c" /><path d={ip([[-250, -250, -3], [250, -250, -3], [250, 250, -3], [-250, 250, -3]])} fill="none" stroke="#f4fff4" strokeWidth={5} strokeDasharray="16 14" opacity={0.9} /><path d={ip([[40, 210, -3], [120, 210, -3], [120, 330, -3], [40, 330, -3]])} fill="#e9dfc9" />
  {[[-290, 270, 1], [280, -280, 0.9], [-280, -260, 1.1]].map(([x, y, q], i) => { const p = iso(x, y, 0); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${q})`}><rect x={-7} y={-40} width={14} height={46} fill="#8a5f3c" /><path d={blob(2 * wave(t, 2, i * 0.3), -92, 48, 62, 7 + i, 0.08, t)} fill="#4f9a62" /><path d={blob(-10 + 2 * wave(t, 2, i * 0.3), -104, 28, 36, 9 + i, 0.08, t)} fill="#73b87c" /></g>; })}
  <Bx x={-200} y={-200} z={-2 - 0 * a} w={400} d={400} h={18} c="#d9c3a0" />
  <g transform={`translate(0 0)`}>{wall('x', -200, -200 - 190 * b, 16 + 60 * b, 400, 190, Wd, [])}{wall('y', -200 - 190 * d, -184, 16 + 60 * d, 368, 190, sh(Wd, -0.05), [])}</g>
  <Bx x={-120} y={-90} z={16 + 120 * a} w={120} d={60} h={44} c="#ff9a6b" /><Bx x={-120} y={-90} z={60 + 120 * a} w={120} d={16} h={34} c="#ff8450" /><Bx x={40} y={-60} z={16 + 190 * a} w={70} d={70} h={50} c="#7fb6e0" />
  {wall('y', 184 + 200 * d, -184, 16 + 50 * d, 368, 190, Wd, [[50, 60, 110, 80, 0], [210, 60, 110, 80, 0]])}{wall('x', -200, 184 + 200 * b, 16 + 50 * b, 400, 190, Wd, [[44, 60, 130, 80, 0], [244, 0, 78, 140, 1]])}
  {(() => { const z = 206 + 190 * f, R0 = 230, h = 150, q = 236 + 0, p = (x: number, y: number, k: number) => [x, y, z + k]; return <g><path d={ip([p(-R0, R0, 0), p(-R0, 0, h), p(-R0, -R0, 0)])} fill="#b9542f" /><path d={ip([p(-R0, -R0, 0), p(R0, -R0, 0), p(R0, 0, h), p(-R0, 0, h)])} fill="#b9542f" /><path d={ip([p(R0, R0, 0), p(R0, 0, h), p(R0, -R0, 0)])} fill={sh(Wd, -0.28)} stroke="#a3452a" strokeWidth={13} strokeLinejoin="round" /><path d={ip([p(-R0, R0, 0), p(R0, R0, 0), p(R0, 0, h), p(-R0, 0, h)])} fill="#e8704a" />{N(5).map((i) => <path key={i} d={ip([p(-R0, R0 - (i + 1) * 38, (i + 1) * 38 / R0 * h), p(R0, R0 - (i + 1) * 38, (i + 1) * 38 / R0 * h)])} stroke="#c9562f" strokeWidth={5} />)}<circle cx={iso(R0, 0, z + 62)[0]} cy={iso(R0, 0, z + 62)[1]} r={22} fill={WN} stroke="#5b4636" strokeWidth={6} />
    {N(6).map((i) => { const u = -170 + (i % 3) * 116, v = Math.floor(i / 3) * 84 + 34, zz = 12 + 130 * g + 26 * (i % 3) * g, P = [[u, v], [u + 104, v], [u + 104, v + 76], [u, v + 76]].map(([x, y]) => [x, R0 - y, z + (y / R0) * h + zz]); return <g key={i}><path d={ip(P)} fill="#244a7c" stroke="#dfe9f4" strokeWidth={5} /><path d={ip([[P[0][0] + 52, P[0][1], P[0][2]], [P[3][0] + 52, P[3][1], P[3][2]]]) + ip([[P[0][0], (P[0][1] + P[3][1]) / 2, (P[0][2] + P[3][2]) / 2], [P[1][0], (P[1][1] + P[2][1]) / 2, (P[1][2] + P[2][2]) / 2]])} stroke="#6f9ad0" strokeWidth={3} />{g < 0.05 && <path d={ip([[u + 10, R0 - v - 8, z + (v + 8) / R0 * h + zz], [u + 30, R0 - v - 8, z + (v + 8) / R0 * h + zz], [u + 30, R0 - v - 68, z + (v + 68) / R0 * h + zz], [u + 10, R0 - v - 68, z + (v + 68) / R0 * h + zz]])} fill="#fff" opacity={0.5 * pulse(mod(t * 2 + i * 0.06), 0.9, 0.1)} />}</g>; })}
    <Bx x={-150} y={-90} z={z + 84 + 230 * s} w={44} d={44} h={96} c="#c98a66" /></g>; void q; })()}
  {s < 0.05 && N(4).map((i) => { const u = mod(t * 4 + i / 4), p = iso(-128, -68, 206 + 190); return <circle key={i} cx={p[0] + Math.sin(u * 5) * 14} cy={p[1] - 20 - u * 120} r={10 + u * 20} fill="#fff" opacity={0.7 * (1 - u) * Math.min(1, u * 6)} />; })}
  {[a, b, d, f, g].map((q, i) => { const p = iso(-60 + i * 40, 60, 0); return q > 0.1 ? <path key={i} d={`M${p[0]} ${p[1] - 30}v${-120 * q}`} stroke="#fff" strokeWidth={3} strokeDasharray="6 12" opacity={0.0} /> : null; })}
</>;
};

export const Z0680AssemblingHouse: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
