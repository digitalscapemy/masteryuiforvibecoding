// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const K = (w, v) => { const u = w * 2, r = 4 * (1 - Math.cos(u) / 2), b = 6 * Math.cos(u) * (1 + Math.sin(u)); return u < Math.PI ? [b + r * Math.cos(u) * Math.cos(v), 16 * Math.sin(u) + r * Math.sin(u) * Math.cos(v), r * Math.sin(v)] : [b + r * Math.cos(v + Math.PI), 16 * Math.sin(u), r * Math.sin(v)]; };
const NU = 64, NV = 26, r = mulberry32(4), PT = rg(150, () => [r(), r() * TAU]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, W, H, [[0, '#ffffff'], [1, '#d5e4f6']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rgr(c, 1290, 960, 10, 430, [[0, 'rgba(40,80,150,.3)'], [1, 'rgba(40,80,150,0)']]); c.save(); c.translate(0, 960 * 0.84); c.scale(1, 0.16); c.fillRect(800, 500, 1000, 900); c.restore();
  const a = t * TAU, sc = 21, pr = (u, v) => { const p = K(u, v), q = R3([p[0], -p[1], p[2]], a, 0.3); return [1290 + q[0] * sc, 540 + (q[1]) * sc, q[2]]; };
  const G = rg(NU + 1, (i) => rg(NV + 1, (j) => pr(Math.PI * i / NU, TAU * j / NV))), Q = [];
  let my = 0, n = 0; G.forEach((g) => g.forEach((p) => { my += p[1]; n++; })); const dy = 540 - my / n;
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const A = G[i][j], B = G[i + 1][j], C = G[i + 1][j + 1], D = G[i][j + 1]; const ux = B[0] - A[0], uy = B[1] - A[1], uz = (B[2] - A[2]) * sc, vx = D[0] - A[0], vy = D[1] - A[1], vz = (D[2] - A[2]) * sc, nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1; Q.push([(A[2] + C[2]) / 2, A, B, C, D, Math.abs(nz / l), Math.abs((nx * -0.5 + ny * -0.7 + nz * 0.5) / l)]); }
  Q.sort((p, q) => p[0] - q[0]); c.translate(0, dy); c.lineJoin = 'round';
  for (const q of Q) { const e = 1 - q[5], L = q[6]; pth(c, [q[1], q[2], q[3], q[4]]); c.fillStyle = `rgba(${Math.round(60 + 150 * L)},${Math.round(130 + 110 * L)},${Math.round(215 + 40 * L)},${0.16 + 0.34 * e})`; c.fill(); c.strokeStyle = `rgba(20,70,170,${0.1 + 0.2 * e})`; c.lineWidth = 1; c.stroke(); if (L > 0.93) { c.fillStyle = `rgba(255,255,255,${(L - 0.93) * 9})`; c.fill(); } }
  for (const [u0, v] of PT) { for (let k = 0; k < 7; k++) { const u = fr(u0 + t * 2 - k * 0.005), p = pr(u * Math.PI, u0 * 7 % 1 > 0.5 ? v : v); c.fillStyle = `rgba(255,${120 - k * 6},40,${(0.95 - k * 0.13) * Math.min(1, 12 * u, 12 * (1 - u))})`; c.beginPath(); c.arc(p[0], p[1], 4.6 - k * 0.5, 0, TAU); c.fill(); } }
};

/** botol Klein kaca berdawai: permukaan berputar, aliran masuk ke diri. */
export const Z0808KleinBottle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
