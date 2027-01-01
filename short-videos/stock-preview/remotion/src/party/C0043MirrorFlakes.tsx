import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, edge, el, fillAll, flip, lg, mix, mod, put, rg} from './C0001TissueSquares';

/** Kepingan cermin memantulkan dua lampu warna; tompok cahaya bergerak di dinding. */
const r = mulberry32(431), A = Array.from({length: 62}, (_, i) => { const z = i / 62; return {z, x: edge(((i * 0.618) % 1), 0.45), y: r(), s: 20 + z * z * 74, h: 0.55 + r() * 0.5, v: 1 + (z > 0.72 ? 1 : 0), f: 1 + Math.floor(r() * 2), q: r(), a: r() * TAU, n: r() < 0.5 ? 1 : -1}; });
const SP = Array.from({length: 46}, () => ({x: r(), y: r(), s: 26 + r() * 60, a: r() * TAU, q: r(), k: 1 + Math.floor(r() * 2), b: r() < 0.5}));
export const C0043MirrorFlakes: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#1b2233'); fillAll(k, rg(k, 120, 120, 1300, 'rgba(60,140,255,.75)', 'rgba(40,90,200,.25)', 'rgba(20,30,70,0)')); fillAll(k, rg(k, W - 80, H - 60, 1300, 'rgba(255,140,50,.75)', 'rgba(220,90,40,.25)', 'rgba(60,20,20,0)')); });
  c.globalCompositeOperation = 'lighter';
  for (const o of SP) { const x = mod(o.x + (o.b ? 1 : -1) * t) * (W + 300) - 150, y = o.y * H + 90 * wave(t, o.k, o.q), g = 0.5 + 0.5 * wave(t, o.k + 1, o.q); c.save(); c.translate(x, y); c.rotate(o.a); c.transform(1, 0.25, -0.3, 1, 0, 0); c.fillStyle = o.b ? `rgba(120,190,255,${0.1 * g + 0.03})` : `rgba(255,180,110,${0.1 * g + 0.03})`; for (const e of [1, 0.84, 0.68]) c.fillRect(-o.s * e, -o.s * 0.7 * e, o.s * 2 * e, o.s * 1.4 * e); c.restore(); }
  c.globalCompositeOperation = 'source-over';
  for (const o of A) { const x = o.x * W + 46 * wave(t, 1, o.q), y = mod(o.y + o.v * t) * (H + 280) - 140, a = TAU * (o.f * t + o.q), b = o.a + 0.5 * wave(t, 1, o.q + 0.3) * o.n, nx = Math.sin(a) * Math.sin(b), ny = -Math.sin(a) * Math.cos(b), blu = Math.max(0, -0.7 * nx - 0.7 * ny) ** 2, org = Math.max(0, 0.7 * nx + 0.7 * ny) ** 2, fl = Math.abs(Math.cos(a)) ** 30;
    flip(c, x, y, b, a, 0, o.s, () => { const sl = Math.sin(a) * 2.2, base = mix('#39445c', '#dfe8f5', 0.25 + 0.5 * Math.abs(Math.cos(a))); c.fillStyle = base; c.fillRect(-1, -o.h, 2, o.h * 2); c.save(); c.beginPath(); c.rect(-1, -o.h, 2, o.h * 2); c.clip(); c.fillStyle = lg(c, -1 + sl, -1, 1 + sl, 1, `rgba(70,160,255,${0.25 + blu})`, 'rgba(240,248,255,.9)', 'rgba(50,62,88,.75)', `rgba(255,150,60,${0.3 + org})`); c.fillRect(-1, -o.h, 2, o.h * 2); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-0.7 + sl * 0.4, -o.h); c.lineTo(-0.35 + sl * 0.4, -o.h); c.lineTo(-0.85 + sl * 0.4, o.h); c.lineTo(-1.2 + sl * 0.4, o.h); c.fill(); if (fl > 0.1) { c.fillStyle = `rgba(255,255,255,${0.85 * fl})`; c.fillRect(-1, -o.h, 2, o.h * 2); } c.restore(); c.lineWidth = 0.035; c.strokeStyle = 'rgba(255,255,255,.85)'; c.strokeRect(-1, -o.h, 2, o.h * 2); });
    if (fl > 0.5 && o.z > 0.35) { const R = o.s * 2.6 * fl; el(c, x, y, R, R, rg(c, x, y, R, `rgba(255,255,255,${0.35 * fl})`, 'rgba(255,255,255,0)')); } }
}} />;
