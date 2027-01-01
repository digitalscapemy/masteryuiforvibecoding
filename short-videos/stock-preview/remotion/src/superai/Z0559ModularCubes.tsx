import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kiub modular berpindah membina bentuk baru; kiub meluncur dan naik. Teknik: isometrik. */
const TG = [[[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0], [3, 1, 0], [0, 2, 0], [1, 2, 0], [2, 2, 0], [3, 2, 0], [0, 3, 0], [1, 3, 0], [2, 3, 0], [3, 3, 0]], [[0, 0, 0], [3, 0, 0], [0, 3, 0], [3, 3, 0], [0, 0, 1], [3, 0, 1], [0, 3, 1], [3, 3, 1], [0, 0, 2], [3, 0, 2], [0, 3, 2], [3, 3, 2], [1, 0, 2], [2, 0, 2], [1, 3, 2], [2, 3, 2]], [[1, 1, 0], [2, 1, 0], [1, 2, 0], [2, 2, 0], [1, 1, 1], [2, 1, 1], [1, 2, 1], [2, 2, 1], [1, 1, 2], [2, 1, 2], [1, 2, 2], [2, 2, 2], [1, 1, 3], [2, 1, 3], [1, 2, 3], [2, 2, 3]], [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [1, 1, 0], [2, 1, 0], [3, 1, 0], [2, 2, 0], [3, 2, 0], [3, 3, 0], [3, 0, 1], [3, 1, 1], [3, 2, 1], [2, 0, 1], [3, 0, 2], [3, 1, 2]]] as number[][][];
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#ffffff', '#dfe3ea')); const I = iso(96, 1060, 420); for (let i = -4; i <= 8; i++) { line(c, [I(i, -4), I(i, 8)], '#dde1e8', 2.5); line(c, [I(-4, i), I(8, i)], '#dde1e8', 2.5); } };
const DR = (c: any, t: number) => {
  const I = iso(96, 1060, 420), q = fr(t + 0.1) * 4, k = Math.floor(q), e = q - k, A = TG[k], B = TG[(k + 1) % 4], C_: any[] = []; A.forEach((a, i) => { const b = B[i], d = (i / 16) * 0.42, u = clamp((e - 0.34 - d) / 0.22), mv = a.some((v, m) => v !== b[m]), h = Math.max(a[2], b[2]) + 0.0, top = mv ? Math.max(a[2], b[2], 3) + 0.9 + (i % 3) * 0.35 : a[2]; let p = a; if (mv) { const u1 = ss(0, 0.3, u), u2 = ss(0.28, 0.72, u), u3 = ss(0.7, 1, u); p = [lerp(a[0], b[0], ss(0, 0.55, u2)), lerp(a[1], b[1], ss(0.45, 1, u2)), u < 0.7 ? lerp(a[2], top, u1) : lerp(top, b[2], u3)]; } void h; C_.push([p, mv && u > 0 && u < 1 ? 1 : 0, i]); }); for (const [p] of C_) { const s = [[0.06, 0.06], [0.94, 0.06], [0.94, 0.94], [0.06, 0.94]].map(([x, y]) => I(p[0] + x + p[2] * 0.12, p[1] + y + p[2] * 0.12, 0)); poly(c, s, al('#3a4258', 0.26 / (1 + p[2] * 0.35))); }
  C_.sort((m, n) => m[0][0] + m[0][1] + m[0][2] * 1.001 - n[0][0] - n[0][1] - n[0][2] * 1.001).forEach(([p, mv, i]) => { const or = i % 5 === 0, K = mv ? '#ff9a4a' : or ? '#ff7a2a' : '#f4f6fa', J = (x: number, y: number, z: number) => I(p[0] + x, p[1] + y, p[2] + z), g = 0.03, f = (P: any[], k2: string) => poly(c, P, k2, mix(k2, '#ffffff', 0.35), 2.5); f([J(g, 1 - g, g), J(1 - g, 1 - g, g), J(1 - g, 1 - g, 1 - g), J(g, 1 - g, 1 - g)], mix(K, '#5a6a90', 0.24)); f([J(1 - g, g, g), J(1 - g, 1 - g, g), J(1 - g, 1 - g, 1 - g), J(1 - g, g, 1 - g)], mix(K, '#4a5880', 0.44)); f([J(g, g, 1 - g), J(1 - g, g, 1 - g), J(1 - g, 1 - g, 1 - g), J(g, 1 - g, 1 - g)], mix(K, '#ffffff', 0.4)); const rg = (a: (u: number, v: number) => number[], k3: string) => { const o = Array.from({length: 20}, (_, m) => a(0.5 + Math.cos((m / 20) * TAU) * 0.23, 0.5 + Math.sin((m / 20) * TAU) * 0.23)); poly(c, o, null, k3, 6); const d = a(0.5, 0.5); circ(c, d[0], d[1], 6, k3); }; const lt = mv ? '#fff6d0' : mix('#8a98b8', '#ff7a2a', pulse(t * 4, i / 16, 0.1) * (or ? 0 : 1)); rg((u, v) => J(u, 1 - g, v), lt); rg((u, v) => J(1 - g, u, v), mix(lt, '#3a4870', 0.25)); rg((u, v) => J(u, v, 1 - g), lt); });
};
export const Z0559ModularCubes: React.FC = () => <Scene bg={BG} draw={DR} />;
