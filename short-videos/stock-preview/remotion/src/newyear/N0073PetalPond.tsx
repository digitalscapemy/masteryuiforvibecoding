import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {rgba, Cv, clamp, mod, put, sprite, word} from './kit0104';
/** Kelopak pucat mengalir sepanjang garisan 2028 atas air hitam berpantulan bulan. */
const G = word({y: 275, h: 480, font: 'script', gap: 34}), A = G.map((g) => g.pts(5)), r0 = mulberry32(73);
const P = A.flatMap((a, i) => Array.from({length: Math.round(a.length * 1.25)}, () => ({i, u: r0(), k: (r0() - 0.5) * 62, s: 0.55 + r0() * 0.6, a: r0() * TAU, v: Math.floor(r0() * 3), ph: r0()}))), F = Array.from({length: 120}, () => ({x: r0() * W, y: r0() * H, s: 0.4 + r0() * 0.5, a: r0() * 6, v: Math.floor(r0() * 3), ph: r0(), R: 20 + r0() * 50}));
const pet = (v: number) => sprite('pt' + v, 60, 60, (c) => { c.translate(30, 30); c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(3, 5, 13, 20, 0, 0, TAU); c.fill(); const g = c.createLinearGradient(-8, 22, 6, -22); g.addColorStop(0, ['#f2668f', '#f79ab5', '#e84f7c'][v]); g.addColorStop(0.5, ['#ffd0dd', '#ffe8ee', '#ffb3c8'][v]); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 22); c.bezierCurveTo(-20, 6, -15, -20, -4, -20); c.lineTo(0, -15); c.lineTo(4, -20); c.bezierCurveTo(15, -20, 20, 6, 0, 22); c.fill(); });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createRadialGradient(960, 420, 60, 960, 540, 1180); g.addColorStop(0, '#123044'); g.addColorStop(0.6, '#081824'); g.addColorStop(1, '#02070c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let j = 0; j < 54; j++) { const y = 20 + j * 20, d = Math.abs(y - 540) / 540, w = (210 + 60 * Math.sin(j * 1.7)) * (1 - d * 0.55), x = 960 + 30 * Math.sin(j * 0.9 + TAU * t * (j % 2 ? 1 : -1)); c.strokeStyle = `rgba(214,232,255,${0.11 * (1 - d * 0.7)})`; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y + 7 * Math.sin(TAU * t + j), x + w, y); c.stroke(); }
  for (let i = 0; i < 7; i++) { const q = mod(t + i / 7), x = 200 + ((i * 557) % 1560), y = 120 + ((i * 331) % 840); for (const o of [0, 0.2]) { const u = clamp(q * 1.2 - o); if (u > 0 && u < 1) { c.strokeStyle = `rgba(190,220,245,${0.34 * (1 - u)})`; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, 240 * u, 170 * u, 0, 0, TAU); c.stroke(); } } }
  for (const f of F) put(c, pet(f.v), f.x + f.R * Math.cos(TAU * (t + f.ph)), f.y + f.R * 0.6 * Math.sin(TAU * (t + f.ph)), f.a + TAU * t, f.s);
  for (const p of P) { const a = A[p.i], u = mod(p.u + t * (p.i === 1 || p.i === 3 ? 1 : 1)), q = a[Math.min(a.length - 1, Math.floor(u * a.length))], e = p.i === 1 || p.i === 3 ? 1 : Math.min(1, u * 14, (1 - u) * 14), k = p.k * (0.8 + 0.3 * Math.sin(TAU * (t * 2 + p.ph))); put(c, pet(p.v), q.x - Math.sin(q.a) * k, q.y + Math.cos(q.a) * k, p.a + TAU * t * (p.ph > 0.5 ? 1 : -1), p.s * e + 0.001); }
};
export const N0073PetalPond: React.FC = () => <Cv draw={draw} />;
