// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const PH = (1 + Math.sqrt(5)) / 2, nm = (v) => { const l = Math.hypot(...v); return v.map((q) => q / l); }, V0 = [[-1, PH, 0], [1, PH, 0], [-1, -PH, 0], [1, -PH, 0], [0, -1, PH], [0, 1, PH], [0, -1, -PH], [0, 1, -PH], [PH, 0, -1], [PH, 0, 1], [-PH, 0, -1], [-PH, 0, 1]].map(nm);
const F0 = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]].map((f) => f.map((i) => V0[i]));
const jit = (v) => { const k = Math.round(v[0] * 97) * 31 + Math.round(v[1] * 89) * 17 + Math.round(v[2] * 83); return nm(v.map((q, i) => q + (hs(k, i) - 0.5) * 0.2)); };
const FC = F0.flatMap(([a, b, d]) => { const x = nm(a.map((q, i) => q + b[i])), y = nm(b.map((q, i) => q + d[i])), z = nm(a.map((q, i) => q + d[i])); return [[a, x, z], [x, b, y], [z, y, d], [x, y, z]]; }).map((f) => f.map(jit));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 1240, 540, 60, 1350, [[0, '#4a4a52'], [0.5, '#2b2b31'], [1, '#111114']]); c.fillRect(0, 0, W, H); const o = 0.5 - 0.5 * Math.cos(TAU * (t + 0.1)), R = 285, Q = [], a = TAU * t, b = 0.35;
  c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(1240, 1010, 330, 30, 0, 0, TAU); c.fill(); glow(c, 1240, 540, 420 + 420 * o, '255,120,30', 0.25 + 0.6 * o);
  FC.forEach((f, n) => { const ce = [0, 1, 2].map((i) => (f[0][i] + f[1][i] + f[2][i]) / 3), u = hs(n, 5), e = 8 + 165 * ss(0.1 + 0.35 * u, 0.65 + 0.35 * u, o) * (0.5 + 0.6 * hs(n, 9)), sh = 0.965, pj = (v, rr) => { const q = R3(v.map((w, i) => (ce[i] + (w - ce[i]) * sh) * rr + ce[i] * e), a, b), g = 1700 / (1700 - q[2]); return [1240 + q[0] * g, 540 + q[1] * g, q[2]]; }; const A = f.map((v) => pj(v, R)), B = f.map((v) => pj(v, R * 0.86)), N = R3(nm(ce), a, b); const z = (A[0][2] + A[1][2] + A[2][2]) / 3;
    if (N[2] > -0.12) Q.push([z + 12, A, N, 0]); else Q.push([z, B, N, 1]); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, cr = (A[j][0] - A[i][0]) * (B[i][1] - A[i][1]) - (A[j][1] - A[i][1]) * (B[i][0] - A[i][0]); Q.push([(A[i][2] + B[j][2]) / 2 - (N[2] > 0 ? 6 : 0), [A[i], A[j], B[j], B[i]], N, 2]); } });
  Q.push([0, null, null, 3]); Q.sort((p, q) => p[0] - q[0]);
  for (const [z, P, N, k] of Q) { if (k === 3) { const rr = 178 + 8 * Math.sin(TAU * 4 * t); glow(c, 1240, 540, rr * 2.2, '255,150,50', 0.9); c.fillStyle = rgr(c, 1240, 540, 10, rr, [[0, '#fffbe0'], [0.5, '#ffd35c'], [0.85, '#ff7a1c'], [1, '#d9430c']]); c.beginPath(); c.arc(1240, 540, rr, 0, TAU); c.fill(); continue; }
    pth(c, P); if (k === 0) { const L = Math.max(0, N[0] * -0.5 + N[1] * -0.62 + N[2] * 0.6), s = Math.pow(L, 12), d = Math.pow(Math.max(0, N[0] * 0.8 + N[1] * 0.1 + N[2] * 0.35), 4); c.fillStyle = `rgb(${Math.round(14 + 46 * L + 190 * s + 60 * d)},${Math.round(14 + 46 * L + 190 * s + 30 * d)},${Math.round(20 + 56 * L + 195 * s + 24 * d)})`; c.fill(); c.strokeStyle = `rgba(150,150,170,${0.15 + 0.4 * L})`; c.lineWidth = 1.5; c.stroke(); } else if (k === 1) { c.fillStyle = mix('#3a1206', '#ff8a2c', 0.35 + 0.5 * o); c.fill(); } else { c.fillStyle = mix('#ff8a2c', '#2a0d05', 0.25 + 0.3 * (1 - o)); c.fill(); } }
};

/** sfera obsidian retak bercahaya dari dalam: kepingan terbuka dan rapat. */
export const Z0859ObsidianSphere: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
