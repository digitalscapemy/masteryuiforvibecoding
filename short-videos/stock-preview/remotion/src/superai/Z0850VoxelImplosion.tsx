// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const M = 7, r = mulberry32(15), V = rg(M ** 3, (i) => { const g = [i % M, Math.floor(i / M) % M, Math.floor(i / M / M)].map((v) => v - (M - 1) / 2), u = r() * 2 - 1, a = r() * TAU, q = 330 + 330 * r(), s = Math.sqrt(1 - u * u); return {g, c: [q * 1.5 * s * Math.cos(a), q * 0.72 * u, q * 1.1 * s * Math.sin(a)], d: r(), e: r(), h: r()}; });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 960, 540, 40, 1100, [[0, '#15210c'], [0.6, '#080d06'], [1, '#020302']]); c.fillRect(0, 0, W, H); const o = 0.5 - 0.5 * Math.cos(TAU * (t + 0.12)), Q = [], sp = 50;
  for (const v of V) { const k = ss(0.1 + 0.28 * v.d, 0.62 + 0.28 * v.d, o), sw = (1 - k) * (2.6 + 1.5 * v.e), ca = Math.cos(sw), sa = Math.sin(sw), C = [v.c[0] * ca - v.c[2] * sa, v.c[1] + 16 * Math.sin(TAU * (t * 2 + v.h)), v.c[0] * sa + v.c[2] * ca], p = [0, 1, 2].map((i) => lp(C[i], v.g[i] * sp, k)), z = lp(9 + 15 * v.h, sp / 2 - 1.5, k), rot = (1 - k) * v.e * 5;
    const a = TAU * t * 0.25 * 4 * 0.25 * 4 + 0.6, P = R3(p, a, -0.5), ct = (x, y, w) => { const q = R3([x, y, w], rot + a, -0.5), f = 1500 / (1500 - P[2] - q[2]); return [960 + (P[0] + q[0]) * f, 540 + (P[1] + q[1]) * f, P[2] + q[2]]; };
    const e = [ct(-z, -z, -z), ct(z, -z, -z), ct(z, z, -z), ct(-z, z, -z), ct(-z, -z, z), ct(z, -z, z), ct(z, z, z), ct(-z, z, z)]; for (const [i, j, l, m, n] of [[0, 1, 5, 4, 0], [0, 3, 2, 1, 1], [4, 5, 6, 7, 1], [0, 4, 7, 3, 2], [1, 2, 6, 5, 2]]) { const A = e[i], B = e[j], D = e[l], cr = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]); if (cr <= 0) continue; Q.push([(A[2] + D[2]) / 2, [A, B, D, e[m]], n, k, v.h, P[2]]); } }
  glow(c, 960, 540, 620, '170,255,70', 0.1 + 0.28 * ss(0.6, 1, o)); Q.sort((a, b) => a[0] - b[0]);
  for (const [, P, n, k, h, z] of Q) { const d = cl(0.55 + z / 1100), b = [1, 0.62, 0.4][n] * d, hot = h > 0.86 ? 1 : 0, pu = ss(0.8, 1, o) * (0.5 + 0.5 * Math.sin(TAU * (t * 4 + z * 0.002))); pth(c, P); c.fillStyle = mix(mix('#0c1f08', hot ? '#f4ffd0' : '#a8f03c', b), '#f4ffd0', pu * 0.35 * b); c.fill(); c.strokeStyle = 'rgba(5,14,2,.8)'; c.lineWidth = 1.4; c.stroke(); }
};

/** voksel berpusar runtuh ke satu titik lalu mengembang: sedut dan letup perlahan. */
export const Z0850VoxelImplosion: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
