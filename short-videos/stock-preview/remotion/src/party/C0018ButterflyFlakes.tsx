import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, grain, mix, mod, put, rg, sh, sm, X} from './C0001TissueSquares';

/** Rama-rama kertas cat air keluar berpusar dari satu titik bawah. */
const C = ['#3f7fd6', '#8a5cc9', '#f58a3c', '#4db6c9', '#e0689c'], r = mulberry32(181);
const wing = (k: X, col: string, sd: number) => { const q = mulberry32(sd); k.translate(10, 130); const P = new Path2D('M0 0C20 -70 90 -125 140 -100C170 -70 120 -10 60 6C110 16 120 80 80 100C40 110 8 50 0 0Z'); k.save(); k.clip(P); k.fillStyle = mix(col, '#ffffff', 0.45); k.fillRect(0, -130, 180, 260); for (let i = 0; i < 26; i++) { const x = q() * 150, y = q() * 220 - 115, R = 20 + q() * 45; el(k, x, y, R, R, rg(k, x, y, R, mix(col, C[(sd + 1) % 5], q() * 0.5, 0.5), mix(col, col, 0, 0.1))); } for (let i = 0; i < 7; i++) { k.strokeStyle = sh(col, -0.4, 0.45); k.lineWidth = 1.6; k.beginPath(); k.moveTo(0, 0); k.quadraticCurveTo(50, -60 + i * 26, 130, -110 + i * 36); k.stroke(); } for (let i = 0; i < 6; i++) el(k, 118 - i * 7, -92 + i * 15, 5, 5, 'rgba(255,255,255,.8)'); k.restore(); k.strokeStyle = sh(col, -0.35, 0.75); k.lineWidth = 4; k.stroke(P); };
const A = Array.from({length: 62}, (_, i) => ({p: i / 62 + r() * 0.01, a: r() * TAU, c: i % 5, f: 14 + Math.floor(r() * 8), q: r(), s: 0.35 + r() * 0.4, w: 0.6 + r() * 0.7}));
export const C0018ButterflyFlakes: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#fdf6e8'); const q = mulberry32(6); for (let i = 0; i < 36; i++) { const x = q() * W, y = H * 0.55 + q() * H * 0.6, R = 120 + q() * 260, f = C[i % 5]; el(k, x, y, R, R, rg(k, x, y, R, mix(f, '#ffffff', 0.5, 0.13), mix(f, '#ffffff', 0.5, 0.08), mix(f, '#ffffff', 0.5, 0))); } grain(k, 0.06); });
  const L = A.map((o) => ({...o, u: mod(o.p + t)})).map((o) => { const a = o.a + TAU * 1.6 * o.u, R = (40 + 900 * o.u ** 1.1) * o.w; return {...o, x: W / 2 + R * Math.cos(a), y: H + 60 - (H + 60) * o.u ** 0.85 * 0.95 + R * 0.16 * Math.sin(a), h: a, d: Math.sin(a)}; }).sort((a, b) => a.d - b.d);
  for (const o of L) { const fl = 0.18 + 0.82 * Math.abs(Math.sin(TAU * (o.f * t * 0.5 + o.q))), al = sm(0, 0.05, o.u) * (1 - sm(0.82, 1, o.u)), s = o.s * (0.55 + 0.75 * o.u) * (1 + 0.25 * o.d), rot = 0.5 * Math.cos(o.h) - 0.1; c.globalAlpha = al;
    for (const m of [-1, 1]) { c.save(); c.translate(o.x, o.y); c.rotate(rot); c.scale(m * fl * s, s); c.transform(1, -0.25 * (1 - fl), 0, 1, 0, 0); put(c, 'w18' + o.c, (k) => wing(k, C[o.c], o.c), -10, -130, 180, 260); c.restore(); }
    c.save(); c.translate(o.x, o.y); c.rotate(rot); c.scale(s, s); el(c, 0, 10, 7, 42, '#3b2a3d'); c.strokeStyle = '#3b2a3d'; c.lineWidth = 2.5; for (const m of [-1, 1]) { c.beginPath(); c.moveTo(0, -28); c.quadraticCurveTo(m * 8, -60, m * 26, -70); c.stroke(); } c.restore(); }
  c.globalAlpha = 1;
}} />;
