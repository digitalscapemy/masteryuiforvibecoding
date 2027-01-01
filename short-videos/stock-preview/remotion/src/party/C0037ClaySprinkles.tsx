import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, edge, el, fillAll, grain, lg, mod, put, rg, sh, X} from './C0001TissueSquares';

/** Batang dan bola plastisin bergolek atas meja, langkah 12 fps. */
const C = ['#ff7d8c', '#ffc457', '#6fcf97', '#63a8f0', '#b48cf2', '#fff4e6'], r = mulberry32(371);
const A = Array.from({length: 66}, (_, i) => ({x: r() * 1.2 - 0.1, y: edge(((i + 0.5) / 66), 0.5), k: i % 3 ? 1 : 0, s: 22 + r() * 12, l: 70 + r() * 60, c: C[i % 6], p: r(), d: i % 2 ? 1 : -1, j: 3 + Math.floor(r() * 3), a: (r() - 0.5) * 0.9, sd: i})).sort((a, b) => a.y - b.y);
const dent = (c: X, sd: number, st: number, w: number, h: number) => { const q = mulberry32(sd * 31 + (st % 4)); c.save(); c.clip(); for (let i = 0; i < 6; i++) { const x = (q() - 0.5) * 2 * w, y = (q() - 0.5) * 2 * h; el(c, x, y, 12 + q() * 14, 8 + q() * 7, i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(80,20,40,.08)', q() * 3); } c.restore(); };
export const C0037ClaySprinkles: React.FC = () => <Cv d={(c, tt) => {
  const fr = Math.floor(tt * 120 + 1e-6), t = fr / 120;
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#ffe0cd', '#ffcdb3', '#f9b797')); el(k, 620, 260, 1200, 1200, rg(k, 620, 260, 1200, 'rgba(255,248,238,.8)', 'rgba(255,240,225,0)')); grain(k, 0.06); });
  for (const o of A) {
    const X0 = mod(o.x + o.d * t * 1 + 0) * (W + 360) - 180, y0 = 70 + o.y * 940, z = 0.72 + 0.5 * o.y, hp = Math.abs(Math.sin(Math.PI * (o.j * 2 * t + o.p))), y = y0 - hp * 62 * z, sq = 1 - 0.2 * Math.max(0, 1 - hp * 4), s = o.s * z;
    c.save(); c.translate(X0 + 16, y0 + s * 0.9); c.scale(1, 0.36); const R = (o.k ? o.l * 0.9 : s * 1.5) * z * (1 - hp * 0.25); el(c, 0, 0, R, R, rg(c, 0, 0, R, `rgba(140,60,40,${0.42 - 0.2 * hp})`, 'rgba(140,60,40,0)')); c.restore();
    c.save(); c.translate(X0, y); c.scale(2 - sq, sq);
    if (o.k) { c.rotate(o.a + 0.1 * Math.sin(TAU * (o.j * t + o.p))); const L = o.l * z; c.beginPath(); c.roundRect(-L, -s, L * 2, s * 2, s); c.fillStyle = lg(c, 0, -s, 0, s, sh(o.c, 0.45), sh(o.c, 0.08), sh(o.c, -0.08), sh(o.c, -0.3)); c.fill(); dent(c, o.sd, fr, L, s); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = s * 0.16; c.beginPath(); c.moveTo(-L * 0.72, -s * 0.6); c.lineTo(L * 0.3, -s * 0.62); c.stroke(); }
    else { const R2 = s * 1.35; c.beginPath(); c.arc(0, 0, R2, 0, TAU); const g = c.createRadialGradient(-R2 * 0.35, -R2 * 0.45, 2, 0, 0, R2); g.addColorStop(0, sh(o.c, 0.55)); g.addColorStop(0.5, sh(o.c, 0.04)); g.addColorStop(1, sh(o.c, -0.3)); c.fillStyle = g; c.fill(); dent(c, o.sd, fr, R2, R2); }
    c.restore();
  }
}} />;
