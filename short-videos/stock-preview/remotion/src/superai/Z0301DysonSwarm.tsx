// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
/** Matematik 3D ringkas: putaran, unjuran perspektif, muka disusun ikut kedalaman. */
const rX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const pj = ([x, y, z], f = 1800, cx = W / 2, cy = H / 2) => { const s = f / (f + z); return [cx + x * s, cy + y * s, s]; };
const nrm = (a, b, c) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; return n.map((q) => q / l); };
const box3 = (x, y, z, w, h, d) => { const v = [[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [x, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x, y + h, z + d]]; return [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [4, 5, 1, 0], [3, 2, 6, 7]].map((f) => f.map((i) => v[i])); };
const lathe = (pr, n = 24) => { const o = []; for (let i = 0; i < pr.length - 1; i++) for (let j = 0; j < n; j++) { const a = (j / n) * TAU, b = ((j + 1) / n) * TAU, [r, y] = pr[i], [q, v] = pr[i + 1]; o.push([[r * Math.cos(a), y, r * Math.sin(a)], [r * Math.cos(b), y, r * Math.sin(b)], [q * Math.cos(b), v, q * Math.sin(b)], [q * Math.cos(a), v, q * Math.sin(a)]]); } return o; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const r = mulberry32(301), OR = Array.from({length: 17}, (_, i) => ({R: 300 + i * 27 + r() * 12, a: r() * TAU, b: -1.15 + (i % 5) * 0.34 + r() * 0.2 + (i > 11 ? 1.5 : 0), n: 62 + i * 5, k: i % 3 === 0 ? 2 : 1, d: i % 2 ? 1 : -1, s: 8 + r() * 5})), ST = Array.from({length: 420}, () => [r() * W, r() * H, r() * 1.8 + 0.4, r()]);
const draw = (g, t) => {
  let b = g.createRadialGradient(1120, 530, 60, 1120, 530, 1300); b.addColorStop(0, '#3a1c06'); b.addColorStop(0.4, '#120a10'); b.addColorStop(1, '#020208'); g.fillStyle = b; g.fillRect(0, 0, W, H); const CX = 1120, CY = 530;
  for (const [x, y, q, p] of ST) { g.fillStyle = `rgba(255,240,220,${0.25 + 0.6 * p * (0.6 + 0.4 * Math.sin(TAU * (t * 2 + p)))})`; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); }
  const P = []; for (const o of OR) { const rot = (p) => rZ(rX(p, 1.2 + o.b * 0.5), o.a * 0.35 + o.b * 0.5); for (let i = 0; i < o.n; i++) { const th = o.d * (i / o.n) * TAU + o.d * t * TAU * o.k / o.n * Math.round(o.n * 0.16), c = rot([o.R * Math.cos(th), 0, o.R * Math.sin(th)]), u = rot([-Math.sin(th), 0, Math.cos(th)]), v = rot([0, 1, 0]); P.push([c[2], c, u, v, o.s * 1.35, th, o]); } }
  P.sort((a, c) => c[0] - a[0]); let star = false; const drawStar = () => { star = true; const pu = 1 + 0.02 * Math.sin(TAU * t * 3); g.globalCompositeOperation = 'lighter'; let q = g.createRadialGradient(CX, CY, 0, CX, CY, 560 * pu); q.addColorStop(0, 'rgba(255,220,150,.95)'); q.addColorStop(0.25, 'rgba(255,160,50,.45)'); q.addColorStop(1, 'rgba(255,90,10,0)'); g.fillStyle = q; g.fillRect(CX - 600, CY - 600, 1200, 1200); g.globalCompositeOperation = 'source-over'; q = g.createRadialGradient(CX - 30, CY - 30, 10, CX, CY, 165); q.addColorStop(0, '#fffdf0'); q.addColorStop(0.55, '#ffe9a8'); q.addColorStop(0.88, '#ffb648'); q.addColorStop(1, '#ff8a1e'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, 165, 0, TAU); g.fill(); };
  for (const [z, c, u, v, s, th, o] of P) { if (!star && z < 0) drawStar(); const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = Math.hypot(...c), toS = c.map((q) => -q / L), q = [[-1, -0.6], [1, -0.6], [1, 0.6], [-1, 0.6]].map(([a, d]) => pj([c[0] + (u[0] * a + v[0] * d) * s, c[1] + (u[1] * a + v[1] * d) * s, c[2] + (u[2] * a + v[2] * d) * s], 1500, CX, CY)); const back = z > 0, gl = Math.pow(0.5 + 0.5 * Math.sin(TAU * t * 3 + 9 * th + o.a * 7), 14), lit = back ? 0.85 : 0.22, f = Math.min(1, 420 / L); g.fillStyle = back ? `rgb(${255 * lit | 0},${(190 * lit * f + 40) | 0},${(90 * lit * f + 20) | 0})` : `rgb(${(70 + 185 * gl) | 0},${(44 + 180 * gl) | 0},${(34 + 120 * gl) | 0})`; g.beginPath(); q.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill(); if (!back) { g.strokeStyle = `rgba(255,170,70,${0.55 * f})`; g.lineWidth = 1; g.stroke(); } }
};
/** Ribuan panel mengorbit bintang dalam lapisan condong dan berkilau. */
export const Z0301DysonSwarm: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
