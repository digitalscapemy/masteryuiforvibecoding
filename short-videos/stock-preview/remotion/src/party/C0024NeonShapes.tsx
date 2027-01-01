import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {at, Cv, el, fillAll, lg, mod, put, rg, sm, X} from './C0001TissueSquares';

/** Bentuk tiub neon menyala bergilir dari tengah bawah seperti letusan. */
const C = ['#20e6ff', '#ff3fb4', '#ffd83a', '#7dff6a'], r = mulberry32(241);
const A = Array.from({length: 34}, (_, i) => { const a = -Math.PI * (0.06 + 0.88 * ((i * 0.618) % 1)), d = 330 + 760 * Math.sqrt((i + 1) / 34); return {x: W / 2 + d * Math.cos(a) * 1.08, y: H + 130 + d * Math.sin(a) * 1.12, d, k: i % 4, s: 34 + r() * 26, a: r() * TAU, c: C[i % 4], p: d / 1400}; }).filter((o) => o.x > 60 && o.x < W - 60 && o.y > 50 && !(Math.abs(o.x - W / 2) < 430 && o.y > 300 && o.y < 700));
const pth = (c: X, k: number, s: number) => { c.beginPath(); if (k === 0) c.arc(0, 0, s * 0.8, 0.25, TAU - 0.1); else if (k === 1) { for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i * TAU) / 3; c.lineTo(s * Math.cos(a), s * Math.sin(a)); } c.closePath(); } else if (k === 2) { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? s * 0.45 : s; c.lineTo(q * Math.cos(a), q * Math.sin(a)); } c.closePath(); } else { c.moveTo(-s, 0); for (let i = 0; i <= 20; i++) c.lineTo(-s + (i / 10) * s, s * 0.4 * Math.sin(i * 0.95)); } };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',');
export const C0024NeonShapes: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#0d0a14'); const q = mulberry32(7); for (let j = 0; j < 31; j++) for (let i = -1; i < 20; i++) { const x = i * 104 + (j % 2) * 52, y = j * 36; k.fillStyle = `rgb(${24 + q() * 16},${17 + q() * 11},${30 + q() * 15})`; k.fillRect(x + 2, y + 2, 99, 31); k.fillStyle = 'rgba(255,255,255,.03)'; k.fillRect(x + 2, y + 2, 99, 4); } fillAll(k, lg(k, 0, 0, 0, H, 'rgba(0,0,0,.45)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.3)')); });
  c.globalCompositeOperation = 'lighter';
  for (const o of A) {
    const q = mod(t * 2 - o.p), on = sm(0, 0.03, q) * (1 - 0.86 * sm(0.3, 0.85, q)) * (q < 0.09 ? 0.55 + 0.45 * Math.sign(Math.sin(q * 300)) : 1), v = 0.07 + 0.93 * Math.max(0, on), C1 = rgb(o.c), R = o.s * 5;
    el(c, o.x, o.y, R, R, rg(c, o.x, o.y, R, `rgba(${C1},${0.3 * v})`, `rgba(${C1},${0.1 * v})`, `rgba(${C1},0)`));
    at(c, o.x, o.y, o.a, 1, () => { for (const [w, a] of [[26, 0.1], [17, 0.18], [10, 0.5], [6, 1]]) { pth(c, o.k, o.s); c.lineWidth = w; c.strokeStyle = `rgba(${C1},${a * v})`; c.stroke(); } pth(c, o.k, o.s); c.lineWidth = 2.6; c.strokeStyle = `rgba(255,255,255,${0.9 * v})`; c.stroke(); });
  }
  const b = Math.max(0, wave(t, 2, 0.2)); el(c, W / 2, H + 60, 620, 620, rg(c, W / 2, H + 60, 620, `rgba(255,90,190,${0.16 + 0.2 * b})`, 'rgba(255,90,190,0)'));
  c.globalCompositeOperation = 'source-over';
}} />;
