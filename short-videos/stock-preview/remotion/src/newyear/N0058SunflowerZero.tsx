import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {paint, Cv, word} from './kit0104';
/** Sapuan berus tebal: bunga matahari jadi sifar dalam 2028, langit berpusar. */
const G = word({y: 270, h: 400, font: 'round', gap: 64}), F = {x: G[1].x + 50 * G[1].s, y: 470};
const scene = (x: CanvasRenderingContext2D, t: number) => {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d4f9c'); g.addColorStop(0.6, '#5aa0cf'); g.addColorStop(0.78, '#f0d27a'); g.addColorStop(0.8, '#c9a53a'); g.addColorStop(1, '#4f7a2a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (const [a, b, r] of [[1560, 130, 120], [210, 160, 90], [1130, 90, 70]]) for (let i = 4; i >= 0; i--) { x.fillStyle = ['#fff3b8', '#ffe07a', '#9cc8e0', '#4c8cc8', '#7fb8dc'][i]; x.beginPath(); x.arc(a, b, r * (0.28 + i * 0.2) * (1 + 0.05 * wave(t, 2, i * 0.2)), 0, TAU); x.fill(); }
  for (let j = 0; j < 5; j++) { x.fillStyle = ['#d9b23c', '#8a9a34', '#c9962e', '#5f8a2e', '#3f6a24'][j]; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= 24; i++) x.lineTo(i * 80, 800 + j * 58 + 22 * Math.sin(i * 0.5 + j * 1.7 + TAU * t)); x.lineTo(W, H); x.fill(); }
  x.lineCap = x.lineJoin = 'round'; for (const q of G) if (q.i !== 1) { const p = new Path2D(q.d); x.save(); x.translate(q.x, q.y); x.scale(q.s, q.s); for (const [w, c] of [[36, '#0f2f66'], [29, '#c9560f'], [23, '#f59a14'], [13, '#ffd23c']] as [number, string][]) { x.strokeStyle = c; x.lineWidth = w; x.stroke(p); } x.restore(); }
  x.strokeStyle = '#2f5a1c'; x.lineWidth = 30; x.beginPath(); x.moveTo(F.x, F.y + 60); x.quadraticCurveTo(F.x + 20, 850, F.x - 10, H); x.stroke(); x.fillStyle = '#4f8a2e'; x.beginPath(); x.ellipse(F.x + 84, 850, 88, 34, -0.45, 0, TAU); x.fill(); x.beginPath(); x.ellipse(F.x - 84, 900, 88, 34, 0.45, 0, TAU); x.fill();
  const ro = 0.14 * wave(t, 1); for (let k = 0; k < 2; k++) for (let i = 0; i < 20; i++) { x.save(); x.translate(F.x, F.y); x.scale(0.84, 1.06); x.rotate((i / 20) * TAU + k * 0.157 + ro); x.fillStyle = k ? '#ffc81e' : '#e8860f'; x.beginPath(); x.ellipse(176, 0, 82, 25, 0, 0, TAU); x.fill(); x.restore(); }
  for (const [r, c] of [[120, '#5a2c0c'], [92, '#8a4a14'], [58, '#3a1c08']] as [number, string][]) { x.fillStyle = c; x.beginPath(); x.ellipse(F.x, F.y, r * 0.84, r * 1.06, 0, 0, TAU); x.fill(); }
};
const SK = G.flatMap((g) => (g.i === 1 ? [] : g.pts(12)));
export const N0058SunflowerZero: React.FC = () => <Cv draw={(c, t) => paint(c, t, {scene, n: 8200, len: 42, w: 13, seed: 58, jit: 24, ang: (x, y) => { const dx = x - F.x, dy = y - F.y, d = Math.hypot(dx / 0.84, dy / 1.06); if (d < 120) return Math.atan2(dy, dx) + 1.57; if (d < 262) return Math.atan2(dy, dx); let m = 3000, a = 0; for (const p of SK) { const q = (p.x - x) ** 2 + (p.y - y) ** 2; if (q < m) { m = q; a = p.a; } } if (m < 2900) return a; if (y > 790) return 0.25 * Math.sin(x * 0.006 + TAU * t); let s = 0.5 * Math.sin(x * 0.005 + y * 0.008 + TAU * t); for (const [u, v, r] of [[1560, 130, 260], [210, 160, 220], [1130, 90, 180]]) { const w = Math.hypot(x - u, y - v); if (w < r) s = Math.atan2(y - v, x - u) + 1.57; } return s; }})} />;
