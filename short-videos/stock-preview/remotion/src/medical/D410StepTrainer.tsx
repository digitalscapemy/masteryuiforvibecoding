import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: tangga latihan fisioterapi dengan pemegang, bola segi berputar melompat naik dan turun. Unjuran 3D dikira sendiri. */
type V = [number, number, number];
const A = 0.62, CA = Math.cos(A), SA = Math.sin(A), E = 0.36, CE = Math.cos(E), SE = Math.sin(E), D = 15;
const cam = ([x, y, z]: V): V => { const a = x * CA - z * SA, b = x * SA + z * CA; return [a, y * CE + b * SE, b * CE - y * SE + D]; };
const P = (v: V) => { const [a, b, c] = cam(v), s = 1500 / c; return [760 + a * s, 700 - b * s] as const; };
const L: V = [-0.45, 0.8, -0.4];
const shade = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), f = (q: number) => Math.max(0, Math.min(255, Math.round(k < 1 ? q * k : q + (255 - q) * (k - 1)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
type F = {p: V[]; c: string; z: number};
const nrm = (p: V[]): V => { const u = p[1].map((v, i) => v - p[0][i]), w = p[2].map((v, i) => v - p[0][i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1; return n.map((v) => v / l) as V; };
const quad = (a: V, b: V, c: V, d: V, col: string, n: V, m: number, r: () => number, out: F[]) => { const k = 0.66 + 0.5 * Math.max(-0.3, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]), q = (u: number, v: number): V => [0, 1, 2].map((i) => a[i] * (1 - u) * (1 - v) + b[i] * u * (1 - v) + c[i] * u * v + d[i] * (1 - u) * v) as V; for (let i = 0; i < m; i++) for (let j = 0; j < 1; j++) { const T = [[q(i / m, 0), q((i + 1) / m, 0), q((i + 1) / m, 1)], [q(i / m, 0), q((i + 1) / m, 1), q(i / m, 1)]]; for (const p of T) out.push({p, c: shade(col, k + (r() - 0.5) * 0.1), z: 0}); } };
const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string, sd: number, m = 3) => { const r = mulberry32(sd), o: F[] = []; quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], c, [0, 1, 0], m, r, o); quad([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], c, [0, 0, -1], m, r, o); quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], c, [-1, 0, 0], m, r, o); return o; };
const HS = [0.7, 1.4, 2.1, 2.1, 1.4, 0.7], X0 = -3.6, DX = 1.2;
const STEPS = HS.map((h, i) => box(X0 + i * DX, X0 + (i + 1) * DX, 0, h, -1.3, 1.3, i % 2 ? '#3f7fd6' : '#5b9cf0', i + 3)).reverse();
const EDGE = HS.map((h, i) => box(X0 + i * DX, X0 + i * DX + 0.16, h, h + 0.05, -1.3, 1.3, '#ffd23f', i + 30, 4)).reverse();
const FLOOR = (() => { const r = mulberry32(2), o: F[] = []; for (let i = -9; i < 11; i++) for (let j = -5; j < 9; j++) { const a: V = [i, 0, j], b: V = [i + 1, 0, j], c: V = [i + 1, 0, j + 1], d: V = [i, 0, j + 1], base = 0.96 + r() * 0.1; o.push({p: [a, b, c], c: shade('#ffc93d', base), z: 0}, {p: [a, c, d], c: shade('#ffc93d', base - 0.05), z: 0}); } return o; })();
const ico = (() => { const g = (1 + Math.sqrt(5)) / 2, v: V[] = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map((q) => { const l = Math.hypot(...q); return q.map((x) => x / l) as V; }), f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]], o: V[][] = []; const mid = (a: V, b: V) => { const m = a.map((x, i) => x + b[i]), l = Math.hypot(...m); return m.map((x) => x / l) as V; }; for (const [a, b, c] of f) { const A1 = v[a], B = v[b], C = v[c], ab = mid(A1, B), bc = mid(B, C), ca = mid(C, A1); o.push([A1, ab, ca], [B, bc, ab], [C, ca, bc], [ab, bc, ca]); } return o; })();
const Tri: React.FC<{f: F}> = ({f}) => { const d = 'M' + f.p.map((q) => P(q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z'; return <path d={d} fill={f.c} stroke={f.c} strokeWidth={1.2} strokeLinejoin="round" />; };
const rail = (z: number, c1: string, c2: string) => { const y = (x: number) => { const u = Math.min(1, Math.max(0, (Math.abs(x) - 1.2) / 2.4)); return 3.9 - u * 1.4; }, pts = [-3.5, -1.2, 1.2, 3.5].map((x) => P([x, y(x), z])), ps = 'M' + pts.map((p) => p.join(' ')).join('L'); return <g strokeLinejoin="round" strokeLinecap="round">{[-3.5, -1.2, 1.2, 3.5].map((x) => { const i = Math.min(5, Math.max(0, Math.floor((x - X0) / DX))), a = P([x, HS[i], z]), b = P([x, y(x), z]); return <g key={x}><path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c2} strokeWidth={17} /><path d={`M${a[0] - 4} ${a[1]}L${b[0] - 4} ${b[1]}`} stroke={c1} strokeWidth={6} /></g>; })}<path d={ps} fill="none" stroke={c2} strokeWidth={24} /><path d={ps} fill="none" stroke={c1} strokeWidth={9} transform="translate(-3 -5)" /></g>; };
const Ball: React.FC<{c: V; r: number; a: number; col: string; col2: string}> = ({c, r, a, col, col2}) => { const ca = Math.cos(a), sa = Math.sin(a); return <g>{ico.map((tr, i) => { const p = tr.map(([x, y, z]) => [c[0] + r * (x * ca + y * sa), c[1] + r * (-x * sa + y * ca), c[2] + r * z] as V), n = p.map((q) => q.map((v, k) => v - c[k])).reduce((m, q) => m.map((v, k) => v + q[k]) as V, [0, 0, 0] as V), l = Math.hypot(...n), nn = n.map((v) => v / l) as V, cn = cam(nn); if (cn[2] - D > 0.12) return null; const k = 0.62 + 0.62 * Math.max(-0.2, nn[0] * L[0] + nn[1] * L[1] + nn[2] * L[2]); return <Tri key={i} f={{p, c: shade(i % 8 < 4 ? col : col2, k), z: 0}} />; })}</g>; };
export const D410StepTrainer: React.FC = () => {
  const t = useT(), N = 8, u = t * N, i = Math.floor(u) % N, f = u - Math.floor(u), gx = (k: number) => X0 + (k - 0.5) * DX, gy = (k: number) => (k < 1 || k > 6 ? 0 : HS[k - 1]);
  // naik dari kiri (0) ke kanan (7), lompatan ke-8 kembali jauh di belakang -> guna ulang-alik: 0..3 naik, 4..7 turun balik
  const seq = [0, 2, 3, 4, 5, 7, 5, 3, 0], a = seq[i], b = seq[i + 1], x = gx(a) + (gx(b) - gx(a)) * f, r = 0.52, y = gy(a) + (gy(b) - gy(a)) * f + 1.7 * 4 * f * (1 - f) + r, gnd = gy(Math.round(a + (b - a) * f)), sh = P([x, gnd + 0.02, 0]);
  return (
    <AbsoluteFill style={{background: '#ffd86b'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a6" /><stop offset="1" stopColor="#ffcf4d" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" />
      {[...FLOOR].reverse().map((q, k) => <Tri key={k} f={q} />)}
      <path d={'M' + ([[-3.6, 0, -1.3], [3.6, 0, -1.3], [4.7, 0, 0.4], [4.7, 0, 1.9], [-2, 0, 2]] as V[]).map((q) => P(q).join(' ')).join('L') + 'Z'} fill="#c98a12" opacity={0.45} />
      {rail(1.3, '#ffffff', '#b8c6dc')}
      {STEPS.map((s, k) => <g key={k}>{s.map((q, j) => <Tri key={j} f={q} />)}{EDGE[k].map((q, j) => <Tri key={`e${j}`} f={q} />)}</g>)}
      <ellipse cx={sh[0]} cy={sh[1]} rx={62 - 26 * 4 * f * (1 - f)} ry={24 - 10 * 4 * f * (1 - f)} fill="#173a78" opacity={0.42} />
      <Ball c={[x, y, 0]} r={r} a={TAU * t * 3} col="#ff6b4a" col2="#fff3dc" />
      {rail(-1.3, '#ffffff', '#cdd8ea')}
      <Ball c={[-0.6, 0.7, -3.9]} r={0.7} a={wave(t, 1) * 0.5} col="#2ec4a6" col2="#23a88d" /><Ball c={[5.4, 0.55, -0.6]} r={0.55} a={wave(t, 1, 0.3) * 0.7} col="#8f6bf2" col2="#7a55e0" />
    </svg></AbsoluteFill>
  );
};
