// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const N = 61;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#eef0f2'], [0.66, '#d9dde2'], [0.67, '#c6ccd3'], [1, '#aab2bc']]); c.fillRect(0, 0, W, H); const L = 210, pj = (x, y, z) => { const q = R3([x, y, z], -0.5, 0.36), f = 2300 / (2300 - q[2]); return [960 + q[0] * f, 560 + q[1] * f, q[2], f]; }, an = (i) => { const u = i / (N - 1); return 0.62 * Math.sin(TAU * (u * 2 - 2 * t)) + 0.5 * Math.exp(-(((fr(u - t + 0.5) - 0.5) / 0.09) ** 2)) * Math.sin(Math.PI * u) ** 0.5; };
  const X = (i) => (i - (N - 1) / 2) * 23; c.lineCap = 'round'; for (let i = 0; i < N; i++) { const a = an(i), d = [0, Math.sin(a) * L, Math.cos(a) * L], A = pj(X(i), 300, d[2]), B = pj(X(i), 300, -d[2]); c.strokeStyle = 'rgba(50,62,80,.07)'; c.lineWidth = 13; pth(c, [A, B], false); c.stroke(); }
  const st = (x) => { const A = pj(x, 0, 0), B = pj(x, 300, 0), P = [pj(x - 46, 300, -130), pj(x + 46, 300, -130), pj(x + 46, 300, 130), pj(x - 46, 300, 130)]; pth(c, P); c.fillStyle = '#3f4854'; c.fill(); c.strokeStyle = '#2b323c'; c.lineWidth = 34; pth(c, [A, B], false); c.stroke(); c.strokeStyle = '#6d7988'; c.lineWidth = 11; pth(c, [[A[0] - 7, A[1]], [B[0] - 7, B[1]]], false); c.stroke(); }; st(X(N - 1) + 70);
  const O = []; for (let i = 0; i < N; i++) { const a = an(i); for (const s of [1, -1]) O.push([i, s, a]); } const dr = (i, s, a) => { const A = pj(X(i), 0, 0), B = pj(X(i), s * Math.sin(a) * L, s * Math.cos(a) * L), l = cl(0.62 - s * Math.sin(a) * 0.5 + (s > 0 ? 0.1 : -0.12)); c.strokeStyle = mix('#5a6470', '#f8fafc', l); c.lineWidth = 7.5 * B[3]; pth(c, [A, B], false); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; pth(c, [[A[0] - 1.5, A[1] - 2], [B[0] - 1.5, B[1] - 2]], false); c.stroke(); const q = 13.5 * B[3]; c.fillStyle = rgr(c, B[0], B[1], 1, q, [[0, '#fff7c9'], [0.4, '#ffc81f'], [1, '#b87400']], B[0] - q * 0.35, B[1] - q * 0.4); c.beginPath(); c.arc(B[0], B[1], q, 0, TAU); c.fill(); };
  for (let i = N - 1; i >= 0; i--) { dr(i, -1, an(i)); const A = pj(X(i), 0, 0), B = pj(X(i) + 23, 0, 0); c.strokeStyle = '#3f4854'; c.lineWidth = 13; pth(c, [A, B], false); c.stroke(); c.strokeStyle = '#aeb9c6'; c.lineWidth = 4; pth(c, [[A[0], A[1] - 3], [B[0], B[1] - 3]], false); c.stroke(); dr(i, 1, an(i)); } st(X(0) - 70);
};

/** mesin gelombang kilasan berbatang: batang berayun merambat. */
export const Z0928TorsionWaveMachine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
