import React from 'react';
import {TAU, useT} from '../lib';
import {cam, clamp, Cv, mix} from './P0601StartCorral';

/** Pita penamat merah bergelung dalam ruang; pita mengalir melalui gelungnya. */
export const P0786TapeLoops: React.FC = () => <Cv draw={(c, t) => {
  const bg = c.createRadialGradient(1120, 470, 60, 1000, 540, 1250); bg.addColorStop(0, '#fff6e4'); bg.addColorStop(0.6, '#f6e2c0'); bg.addColorStop(1, '#e6c492'); c.fillStyle = bg; c.fillRect(0, 0, 1920, 1080);
  const a0 = 0.16 * Math.sin(TAU * t), P = cam({x: 0, y: 0.35, z: -11, yaw: 0, pitch: 0.03, f: 1400, cx: 1080, cy: 540}), rot = (x: number, y: number, z: number): [number, number, number] => { const q = 0.34 + a0, X = x * Math.cos(q) - z * Math.sin(q), Z = x * Math.sin(q) + z * Math.cos(q); return [X, y, Z]; };
  // pusat garisan: gegelung mendatar yang masuk dari kiri dan keluar ke kanan
  const N = 460, CT = (s: number): [number, number, number] => { const u = s * 2 - 1, th = TAU * 3.5 * s + 0.5 * Math.sin(TAU * (s - t)), e = clamp((1 - Math.abs(u)) * 2.6), k = e * e * (3 - 2 * e), R = 2.15 * k * (0.86 + 0.14 * Math.sin(TAU * (s * 2 - t))); return [u * 9.2 - Math.sin(th) * R * 0.95, -Math.cos(th) * R + 0.3 * Math.sin(TAU * (s * 2 - t)) * (1 - k), Math.sin(th * 0.5 + 0.8) * 0.9 * k + u * 0.7]; }, WD = 0.6;
  const pts = Array.from({length: N + 1}, (_, i) => CT(i / N)); const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(...[0, 1, 2].map((m) => pts[i][m] - pts[i - 1][m])));
  const qs: {z: number; p: number[][]; c: string; w: boolean; i: number}[] = []; const T = L[N], flow = (Math.round(T / 0.92) * 0.92) / 1; void flow;
  for (let i = 0; i < N; i++) { const a = pts[i], b = pts[i + 1], tg = [0, 1, 2].map((m) => b[m] - a[m]), l = Math.hypot(...tg), nx = -tg[1] / l, ny = tg[0] / l; const c0 = (p: number[], s: number) => P(...rot(p[0], p[1], p[2] + s * WD)), A = c0(a, -1), B = c0(b, -1), C = c0(b, 1), D = c0(a, 1), nn = rot(nx, ny, 0), vis = nn[2] < 0 ? 1 : -1, li = 0.5 + 0.5 * clamp((nn[0] * -0.4 + nn[1] * 0.85) * 1, -1, 1); const d = L[i] - 0.92 * 6 * t, seg = ((d / 0.92) % 1 + 1) % 1, st = seg < 0.36, ins = nn[2] * vis > 0; void ins; const base = st ? '#fff4de' : '#df2f26', col = li > 0.5 ? mix(base, '#ffffff', (li - 0.5) * 0.5) : mix(base, '#5a0c14', (0.5 - li) * 0.85); qs.push({z: (A[3] + C[3]) / 2, p: [A, B, C, D], c: col, w: st, i}); }
  // bayang lembut di dinding belakang
  c.fillStyle = 'rgba(140,80,30,.05)'; for (let k = 0; k < 3; k++) { c.beginPath(); qs.forEach((q) => { q.p.forEach(([x, y], j) => (j ? c.lineTo(x + 60 + k * 9, y + 84 + k * 9) : c.moveTo(x + 60 + k * 9, y + 84 + k * 9))); }); c.fill('nonzero'); }
  qs.sort((a, b) => b.z - a.z).forEach((q) => { c.fillStyle = q.c; c.strokeStyle = q.c; c.lineWidth = 1.6; c.beginPath(); q.p.forEach(([x, y], j) => (j ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(90,10,18,.35)'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(q.p[3][0], q.p[3][1]); c.lineTo(q.p[2][0], q.p[2][1]); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(q.p[0][0], q.p[0][1]); c.lineTo(q.p[1][0], q.p[1][1]); c.stroke(); });
  for (let i = 0; i < 26; i++) { const u = (t + i * 0.618) % 1, x = ((i * 0.377) % 1) * 1920 + 46 * Math.sin(TAU * (u + i * 0.2)), y = u * 1180 - 50; c.save(); c.translate(x, y); c.rotate(u * 9.42 * 2 + i); c.scale(1, Math.cos(TAU * (u * 3 + i * 0.1))); c.fillStyle = ['#df2f26', '#fffaf0', '#f2b04a'][i % 3]; c.fillRect(-13, -8, 26, 16); c.restore(); }
}} />;
