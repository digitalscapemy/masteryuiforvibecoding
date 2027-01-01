// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const PH = (1 + Math.sqrt(5)) / 2, edges = (V) => { let m = 9; V.forEach((a, i) => V.forEach((b, j) => { if (i < j) m = Math.min(m, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])); })); const E = []; V.forEach((a, i) => V.forEach((b, j) => { if (i < j && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < m * 1.02) E.push([i, j]); })); return E; };
const pm = [-1, 1], cyc = (f) => pm.flatMap((a) => pm.flatMap((b) => [f(a, b), [f(a, b)[2], f(a, b)[0], f(a, b)[1]], [f(a, b)[1], f(a, b)[2], f(a, b)[0]]]));
const SO = [cyc((a, b) => [0, a / PH, b * PH]).concat(pm.flatMap((a) => pm.flatMap((b) => pm.map((d) => [a, b, d])))), cyc((a, b) => [0, a, b * PH]), pm.flatMap((a) => pm.flatMap((b) => pm.map((d) => [a, b, d]))), [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]].map((V, k) => { const l = Math.hypot(...V[0]), R = [430, 322, 236, 166, 104][k]; return {V: V.map((v) => v.map((q) => q / l * R)), E: edges(V.map((v) => v.map((q) => q / l))), w: [15, 12, 10, 8, 7][k]}; });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 1240, 500, 60, 1350, [[0, '#7a1f33'], [0.5, '#4a0f20'], [1, '#1c050d']]); c.fillRect(0, 0, W, H); c.lineCap = 'round';
  const L = []; SO.forEach((s, k) => { const a = (k % 2 ? -1 : 1) * TAU * t + k * 0.6, P = s.V.map((v) => { const p = R3(R3(v, a, 0.35 + k * 0.3), 0.3, 0.3), f = 1500 / (1500 - p[2]); return [1240 + p[0] * f, 540 + p[1] * f, p[2], f]; }); s.E.forEach(([i, j]) => L.push([(P[i][2] + P[j][2]) / 2, 0, P[i], P[j], s.w, k])); P.forEach((p) => L.push([p[2] + 2, 1, p, null, s.w, k])); }); L.push([0, 2]);
  L.sort((a, b) => a[0] - b[0]);
  c.fillStyle = 'rgba(15,2,6,.35)'; c.beginPath(); c.ellipse(1240, 1030, 380, 32, 0, 0, TAU); c.fill();
  for (const [z, ty, p, q, w, k] of L) { const d = cl(0.5 + z / 860), A = mix('#4d2c10', '#b57a2c', d), B = mix('#9a6a2c', '#ffe7a6', d);
    if (ty === 0) { const ww = w * (p[3] + q[3]) / 2; c.strokeStyle = 'rgba(25,4,8,.55)'; c.lineWidth = ww + 5; pth(c, [p, q], false); c.stroke(); c.strokeStyle = A; c.lineWidth = ww; c.stroke(); const nx = -(q[1] - p[1]), ny = q[0] - p[0], l = Math.hypot(nx, ny) || 1, s = (nx * -0.6 + ny * -0.8 > 0 ? 1 : -1) * ww * 0.2; c.strokeStyle = B; c.lineWidth = ww * 0.36; pth(c, [[p[0] + nx / l * s, p[1] + ny / l * s], [q[0] + nx / l * s, q[1] + ny / l * s]], false); c.stroke(); }
    else if (ty === 1) { const R = w * 1.25 * p[3]; c.fillStyle = rgr(c, p[0], p[1], 1, R, [[0, B], [0.5, A], [1, '#3a1d0a']], p[0] - R * 0.3, p[1] - R * 0.35); c.beginPath(); c.arc(p[0], p[1], R, 0, TAU); c.fill(); }
    else { glow(c, 1240, 540, 330, '255,178,90', 0.75 + 0.12 * Math.sin(TAU * 3 * t)); c.fillStyle = rgr(c, 1240, 540, 2, 46, [[0, '#fff'], [0.5, '#ffe3a0'], [1, '#ff9a3c']], 1228, 526); c.beginPath(); c.arc(1240, 540, 44 + 3 * Math.sin(TAU * 3 * t), 0, TAU); c.fill(); } }
};

/** pepejal Plato bersarang berputar lawan arah: lima polihedron berputar. */
export const Z0833NestedSolids: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
