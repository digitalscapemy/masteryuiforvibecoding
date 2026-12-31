import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: geiser kubus data meletus dari kawah port di dataran geoterma. */
type P2 = [number, number];
const r0 = mulberry32(156), hx = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
const mix = (a: string, b: string, k: number) => '#' + [0, 1, 2].map((i) => Math.round(hx(a, i) + (hx(b, i) - hx(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join('');
const J = Array.from({length: 600}, () => r0() - 0.5);
const grid = (y0: number, y1: number, nx: number, ny: number, jx: number, o: number) => Array.from({length: (nx + 1) * (ny + 1)}, (_, i) => { const a = i % (nx + 1), b = Math.floor(i / (nx + 1)), e = a === 0 || a === nx, f = b === 0 || b === ny; return [(W * a) / nx + (e ? 0 : J[(i * 2 + o) % 600] * jx), y0 + (y1 - y0) * (b / ny) ** 1.4 + (f ? 0 : J[(i * 3 + o) % 600] * jx * 0.35)] as P2; });
const SKY = grid(0, 640, 11, 5, 120, 0), GND = grid(620, H, 14, 6, 90, 77);
const X = 640, Y = 800, N = 120;
const C = Array.from({length: N}, (_, i) => ({p: i / N + r0() * 0.004, vx: (r0() - 0.5) * 620, h: 380 + r0() * 330, s: 13 + r0() * 25, r: r0() * TAU, k: 2, c: r0()}));
const HILL = [[0, 560], [170, 430], [330, 530], [520, 380], [720, 540], [900, 450], [1100, 560], [1320, 360], [1520, 520], [1720, 410], [1920, 540]];

const Cube: React.FC<{x: number; y: number; s: number; a: number; c: string; o: number}> = ({x, y, s, a, c, o}) => { const q = (k: number): P2 => [Math.cos(a + (k * Math.PI) / 2) * s, Math.sin(a + (k * Math.PI) / 2) * s * 0.55], v = [0, 1, 2, 3].map(q); const vis = [0, 1, 2, 3].filter((k) => (v[k][1] + v[(k + 1) % 4][1]) / 2 > -0.01 * s); return <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={o}>{vis.map((k) => { const m = v[k], n = v[(k + 1) % 4], d = 0.18 + 0.5 * ((m[0] + n[0]) / (2 * s) * 0.5 + 0.5); return <path key={k} d={`M${m[0].toFixed(1)} ${(m[1] - s * 0.6).toFixed(1)}L${n[0].toFixed(1)} ${(n[1] - s * 0.6).toFixed(1)}L${n[0].toFixed(1)} ${(n[1] + s * 0.6).toFixed(1)}L${m[0].toFixed(1)} ${(m[1] + s * 0.6).toFixed(1)}Z`} fill={mix(c, '#0a2150', d)} />; })}<path d={'M' + v.map((p) => `${p[0].toFixed(1)} ${(p[1] - s * 0.6).toFixed(1)}`).join('L') + 'Z'} fill={mix(c, '#ffffff', 0.35)} /></g>; };

export const Y156PacketGeyser: React.FC = () => {
  const t = useT();
  const pw = 1 + 0.16 * wave(t, 2);
  const tri = (a: P2, b: P2, c: P2, f: string, k: string | number) => <path key={k} d={`M${a.map((v) => v.toFixed(1)).join(' ')}L${b.map((v) => v.toFixed(1)).join(' ')}L${c.map((v) => v.toFixed(1)).join(' ')}Z`} fill={f} stroke={f} strokeWidth={1.3} />;
  const mesh = (g: P2[], nx: number, ny: number, col: (x: number, y: number, k: number) => string) => Array.from({length: nx * ny}, (_, i) => { const a = (i % nx) + Math.floor(i / nx) * (nx + 1), p = g[a], q = g[a + 1], r = g[a + nx + 1], s = g[a + nx + 2], f = (u: P2, v: P2, w: P2, k: number) => col((u[0] + v[0] + w[0]) / 3, (u[1] + v[1] + w[1]) / 3, i * 2 + k); return <g key={i}>{tri(p, q, r, f(p, q, r, 0), 0)}{tri(q, s, r, f(q, s, r, 1), 1)}</g>; });
  const cubes = C.map((c, i) => { const u = (t * c.k + c.p) % 1, q = u * 1.0, x = X + c.vx * q * (0.35 + q), y = Y - 40 - c.h * pw * 4 * q * (1 - q) + q * q * 130; return {...c, i, u, x, y}; });
  const ring = (R: number, k: number, y: number) => Array.from({length: k}, (_, i) => { const a = (i / k) * TAU + 0.2; return [X + Math.cos(a) * R, y + Math.sin(a) * R * 0.34] as P2; });
  const A = ring(330, 12, 850), B = ring(170, 12, 770), D = ring(118, 12, 776);
  return (
    <AbsoluteFill style={{background: '#ffc9a8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="jt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fe8ff" stopOpacity="0" /><stop offset=".5" stopColor="#7fdcff" stopOpacity=".55" /><stop offset="1" stopColor="#d6f7ff" stopOpacity=".95" /></linearGradient></defs>
        {mesh(SKY, 11, 5, (x, y, k) => mix(mix('#5a7fd0', '#ffd0a8', y / 560), '#ff9f8a', Math.max(0, 1 - Math.hypot(x - 1320, (y - 520) * 1.5) / 780) * 0.6 + J[k] * 0.12))}
        {HILL.slice(0, -1).map((h, i) => { const n = HILL[i + 1], m: P2 = [(h[0] + n[0]) / 2 + 20, 640]; return <g key={i}>{tri([h[0], h[1]], [n[0], n[1]], m, mix('#6a6fb8', '#f0a0a0', 0.25 + (i % 2) * 0.25), 0)}{tri([h[0], h[1]], m, [h[0] - 30, 640], mix('#4d5aa3', '#e08f98', 0.2 + (i % 3) * 0.1), 1)}{tri([n[0], n[1]], m, [n[0] + 30, 640], mix('#4d5aa3', '#e08f98', 0.35 - (i % 3) * 0.1), 2)}</g>; })}
        {mesh(GND, 14, 6, (x, y, k) => mix(mix('#e8a890', '#8a4f6a', (y - 620) / 460), '#5fc8f0', Math.max(0, 1 - Math.hypot(x - X, (y - 830) * 2.4) / 560) * (0.45 + 0.15 * wave(t, 2)) + J[(k * 5) % 600] * 0.14))}
        {[[1230, 860, 130], [1560, 760, 90], [1730, 960, 150], [170, 960, 110]].map(([x, y, R], i) => <g key={i}>{Array.from({length: 9}, (_, k) => { const a = (k / 9) * TAU, b = ((k + 1) / 9) * TAU; return tri([x, y], [x + Math.cos(a) * R, y + Math.sin(a) * R * 0.3], [x + Math.cos(b) * R, y + Math.sin(b) * R * 0.3], mix('#3fc4e6', '#dffaff', 0.3 + 0.3 * wave(t, 2, k / 9 + i * 0.2)), k); })}<polygon points={Array.from({length: 9}, (_, k) => `${x + Math.cos((k / 9) * TAU) * R},${y + Math.sin((k / 9) * TAU) * R * 0.3}`).join(' ')} fill="none" stroke="#ffd9c0" strokeWidth={9} strokeLinejoin="round" />{[0, 1].map((k) => { const u = (t * 2 + k / 2 + i * 0.2) % 1; return <path key={k} d={`M${x - 20 + k * 30} ${y - 10 - u * 150}l20 -26l22 24l-20 26Z`} fill="#fff" opacity={0.5 * Math.sin(Math.PI * u)} />; })}</g>)}
        {/* belakang kawah, jet, kubus belakang */}
        {A.map((p, i) => { const n = (i + 1) % 12; return p[1] < 850 || A[n][1] < 850 ? <g key={i}>{tri(p, A[n], B[i], mix('#c98a86', '#7a4a6a', 0.2 + (i % 3) * 0.2), 0)}{tri(A[n], B[n], B[i], mix('#d99a90', '#7a4a6a', 0.1 + (i % 2) * 0.25), 1)}</g> : null; })}
        <polygon points={D.map((p) => p.join(',')).join(' ')} fill="#0a2a6a" />
        {[1, 0.66, 0.34].map((k, i) => <path key={k} d={`M${X - 88 * k} 780L${X - (130 + wave(t, 6, i * 0.2) * 14) * k} ${790 - 420 * pw}L${X - 50 * k} ${790 - (610 + wave(t, 4, i * 0.3) * 40) * pw}L${X + 40 * k} ${790 - (650 + wave(t, 5, i * 0.2) * 40) * pw}L${X + (134 + wave(t, 6, 0.5 + i * 0.2) * 14) * k} ${790 - 400 * pw}L${X + 88 * k} 780Z`} fill="url(#jt)" />)}
        {cubes.filter((c) => c.u < 0.55).map((c) => <Cube key={c.i} x={c.x} y={c.y} s={c.s} a={c.r + t * TAU * (c.i % 2 ? 2 : -2)} c={c.c > 0.8 ? '#ff8a6a' : c.c > 0.4 ? '#2f8cff' : '#46d0ff'} o={Math.min(1, c.u * 14)} />)}
        {B.map((p, i) => { const n = (i + 1) % 12; return <g key={i}>{tri(p, B[n], D[i], i > 6 && i < 11 ? '#6a4066' : '#ffc4a8', 0)}{tri(B[n], D[n], D[i], i > 6 && i < 11 ? '#5a365c' : '#ffb498', 1)}</g>; })}
        {A.map((p, i) => { const n = (i + 1) % 12; return !(p[1] < 850 || A[n][1] < 850) ? <g key={i}>{tri(p, A[n], B[i], mix('#e8a290', '#7a4668', 0.15 + i * 0.1), 0)}{tri(A[n], B[n], B[i], mix('#f4b49c', '#7a4668', 0.05 + i * 0.11), 1)}</g> : null; })}
        {cubes.filter((c) => c.u >= 0.55).map((c) => <Cube key={c.i} x={c.x} y={c.y} s={c.s} a={c.r + t * TAU * (c.i % 2 ? 2 : -2)} c={c.c > 0.8 ? '#ff8a6a' : c.c > 0.4 ? '#2f8cff' : '#46d0ff'} o={Math.min(1, (1 - c.u) * 9)} />)}
      </svg>
    </AbsoluteFill>
  );
};
