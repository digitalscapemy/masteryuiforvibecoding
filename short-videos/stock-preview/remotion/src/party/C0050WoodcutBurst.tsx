import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {at, Cv, el, fillAll, grain, mod, poly, put, sm, star} from './C0001TissueSquares';

/** Cukilan kayu: garis ukiran memancar, bentuk berputar, cetakan hitam + merah. */
const CX = 960, CY = 560, K = '#1b1714', R1 = '#c9281e', PA = '#f2e7cf', r = mulberry32(501);
const RY = Array.from({length: 120}, (_, i) => ({a: ((i + r() * 0.5) / 120) * TAU, w: 0.006 + r() * 0.012, r0: 330 + r() * 150, p: r(), n: r() < 0.5 ? 6 : 8, rd: r() < 0.45}));
const A = Array.from({length: 42}, (_, i) => ({a: ((i * 0.618034) % 1) * TAU, p: r(), k: i % 4, s: 30 + r() * 28, n: r() < 0.5 ? 1 : -1, red: i % 3 === 0}));
const hatch = (c: CanvasRenderingContext2D, s: number, col: string) => { c.save(); c.clip(); c.strokeStyle = col; for (let i = -6; i < 7; i++) { c.lineWidth = 3.4 - Math.abs(i) * 0.3; c.beginPath(); c.moveTo(-s * 1.3, i * 9 + 3); c.quadraticCurveTo(0, i * 9 - 5, s * 1.3, i * 9 + 4); c.stroke(); } c.restore(); };
export const C0050WoodcutBurst: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, PA); grain(k, 0.1); k.fillStyle = K; k.fillRect(34, 34, W - 68, H - 68); });
  c.save(); c.beginPath(); c.rect(34, 34, W - 68, H - 68); c.clip();
  for (const o of RY) for (let j = 0; j < o.n; j++) { const u = mod((j + t * 2) / o.n + o.p), R = o.r0 + u * 1000, L = (70 + 110 * u) * sm(0, 0.12, u), w = (4 + 17 * u) * (0.6 + o.w * 40), a = o.a, ca = Math.cos(a), sa = Math.sin(a), x = CX + R * ca, y = CY + R * sa * 0.86; poly(c, [[x - L * ca, y - L * sa], [x - sa * w * 0.5, y + ca * w * 0.5], [x + L * ca * 0.5, y + L * sa * 0.5], [x + sa * w * 0.5, y - ca * w * 0.5]], o.rd && j % 2 ? R1 : PA); }
  for (const o of A) { const u = mod(o.p + t), R = 300 + 860 * u ** 0.9, x = CX + R * Math.cos(o.a) * 1.12, y = CY + R * Math.sin(o.a) * 0.86, s = o.s * (0.5 + 1.1 * u), e = sm(0, 0.1, u) * (1 - sm(0.92, 1, u)); at(c, x, y, o.a + o.n * TAU * u, e, () => { const P = (q: number, f: string) => { if (o.k === 0) { star(c, 5, s * q, s * 0.5 * q); } else if (o.k === 1) { c.beginPath(); c.arc(0, 0, s * 0.8 * q, 0, TAU); } else if (o.k === 2) { c.beginPath(); c.rect(-s * q, -s * 0.55 * q, s * 2 * q, s * 1.1 * q); } else { c.beginPath(); c.moveTo(0, -s * q); c.lineTo(s * 0.95 * q, s * 0.75 * q); c.lineTo(-s * 0.95 * q, s * 0.75 * q); c.closePath(); } c.fillStyle = f; c.fill(); }; P(1.32, K); P(1, o.red ? R1 : PA); hatch(c, s, o.red ? PA : K); }); }
  c.restore();
  // cakera tengah kosong untuk teks
  const n = 44; c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + (TAU * t) / n, R = (i % 2 ? 335 : 372) ; c.lineTo(CX + R * 1.18 * Math.cos(a), CY - 20 + R * 0.86 * Math.sin(a)); } c.closePath(); c.fillStyle = R1; c.fill(); el(c, CX, CY - 20, 376, 272, K); el(c, CX, CY - 20, 362, 260, PA);
  put(c, 'ov', (k) => { const q = mulberry32(9); for (let i = 0; i < 2600; i++) { k.fillStyle = q() < 0.5 ? 'rgba(242,231,207,.5)' : 'rgba(27,23,20,.1)'; k.fillRect(q() * W, q() * H, 2 + q() * 16, 1.2); } });
}} />;
