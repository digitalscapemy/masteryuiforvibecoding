import React from 'react';
import {H, TAU, W} from '../lib';
import {Cv, el, fillAll, lerp, mk, mod, poly, put, rr, sh, sm, X} from './C0001TissueSquares';

/** Bauhaus: spring gergasi termampat, lalu melontar bentuk dari pinggan. */
const C = ['#e0342b', '#1f55b5', '#f5bd1f', '#161616', '#ffffff'], GX = 640, FL = 950;
const A = mk(46, 911, (r, i) => ({x: (i / 45 - 0.5) * 440, h: 520 + r() * 400, dx: (r() - 0.5) * 420, k: i % 4, s: 22 + r() * 26, c: C[i % 5], n: Math.floor(r() * 3) - 1 || 1, l: Math.floor(r() * 3)}));
const shp = (c: X, k: number, s: number, f: string) => { c.beginPath(); if (k === 0) c.arc(0, 0, s, 0, TAU); else if (k === 1) c.rect(-s, -s, s * 2, s * 2); else if (k === 2) { c.moveTo(0, -s * 1.1); c.lineTo(s * 1.1, s * 0.8); c.lineTo(-s * 1.1, s * 0.8); c.closePath(); } else { c.arc(0, -s * 0.4, s * 1.1, 0, Math.PI); c.closePath(); } c.fillStyle = f; c.fill(); if (f === '#ffffff') { c.lineWidth = 4; c.strokeStyle = '#161616'; c.stroke(); } };
export const C0091CoilSpring: React.FC = () => <Cv d={(c, tt) => {
  const q = mod(tt * 2 + 0.62);
  put(c, 'b', (k) => { fillAll(k, '#f4efe4'); k.fillStyle = '#e0342b'; k.beginPath(); k.arc(1440, 380, 230, 0, TAU); k.fill(); k.fillStyle = '#f4efe4'; k.fillRect(1440, 150, 240, 460); k.fillStyle = '#1f55b5'; k.fillRect(1470, 150, 46, 460); k.fillStyle = '#161616'; k.fillRect(1546, 150, 22, 460); k.fillStyle = '#f5bd1f'; k.fillRect(1598, 150, 12, 460); k.fillStyle = '#161616'; k.fillRect(0, FL, W, 14); k.fillStyle = '#f5bd1f'; k.fillRect(0, FL + 14, W, 120); k.fillStyle = '#e9ad0c'; for (let i = 0; i < 24; i++) poly(k, [[i * 90, FL + 14], [i * 90 + 45, FL + 14], [i * 90 - 30, H], [i * 90 - 75, H]], '#eeb210'); });
  // tinggi spring: mampat 0.1–0.48, lepas 0.5, getaran teredam
  const sq = sm(0.16, 0.48, q), rl = sm(0.5, 0.56, q), dm = q > 0.5 ? Math.exp(-(q - 0.5) * 9) * Math.sin((q - 0.5) * 62) : q < 0.16 ? Math.exp(-(q + 0.5) * 9) * Math.sin((q + 0.5) * 62) * (1 - q / 0.16) : 0, h = 360 - 215 * sq * (1 - rl) + 120 * dm, top = FL - 30 - h;
  rr(c, GX - 220, FL - 30, 440, 30, 4, '#161616');
  const n = 6, N = 240, pt = (i: number) => { const u = i / N, a = TAU * n * u; return [GX + 150 * Math.cos(a), FL - 34 - u * (h - 26) - 22 * Math.sin(a), Math.sin(a)]; }; for (const fr of [false, true]) for (let i = 0; i < N; i++) { const a = pt(i), b = pt(i + 1.1); if (a[2] > 0 !== !fr) continue; c.lineWidth = 27; c.strokeStyle = fr ? '#1f55b5' : sh('#1f55b5', -0.42); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (fr) { c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(a[0], a[1] - 7); c.lineTo(b[0], b[1] - 7); c.stroke(); } }
  const PY = top - 6; for (const o of A) { const u = (q >= 0.53 ? q - 0.53 : q + 0.47) / 0.72; let x, y, rt; const ry = PY - 30 - o.s - o.l * 50; if (u < 1) { const e = u; x = GX + o.x + o.dx * Math.sin(e * Math.PI) * 1; y = lerp(FL - 420 - o.s - 30 - o.l * 50, ry, sm(0.8, 1, e)) - o.h * 4 * e * (1 - e); rt = o.n * TAU * e * 0.5 * 2; } else { x = GX + o.x; y = ry; rt = 0; } c.save(); c.translate(x, y); c.rotate(rt); if (u < 1 && u > 0) { const v = Math.abs(1 - 2 * u) * 0.14; c.scale(1 - v * 0.5, 1 + v * 0.5); } shp(c, o.k, o.s, o.c); c.restore(); }
  poly(c, [[GX - 290, PY - 34], [GX + 290, PY - 34], [GX + 210, PY + 10], [GX - 210, PY + 10]], '#e0342b'); rr(c, GX - 306, PY - 48, 612, 20, 10, '#161616');
  if (q > 0.5 && q < 0.68) { const v = (q - 0.5) / 0.18; for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.1 * i), r0 = 330 + 190 * v, L = 70 * (1 - v); c.lineWidth = 11; c.strokeStyle = '#161616'; c.beginPath(); c.moveTo(GX + r0 * Math.cos(a) * 1.1, PY + r0 * Math.sin(a) * 0.5); c.lineTo(GX + (r0 + L) * Math.cos(a) * 1.1, PY + (r0 + L) * Math.sin(a) * 0.5); c.stroke(); } } void el;
}} />;
