import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, edge, el, fillAll, flip, lg, mod, put, rg} from './C0001TissueSquares';

/** Putih atas putih: hanya bayang dan ketinggian yang memisahkan kepingan. */
const r = mulberry32(461), A = Array.from({length: 74}, (_, i) => ({x: edge(((i * 0.618034) % 1), 0.55), y: r(), s: 36 + r() ** 1.5 * 66, k: i % 3, q: r(), a: r() * TAU, z: r(), v: 1}));
export const C0046WhiteOnWhite: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, W, H, '#fcfbf9', '#f1eeea', '#e4e0da')); });
  const L = A.map((o) => { const h = 0.5 + 0.5 * wave(t, 1, o.q); return {...o, h, zz: o.z * 0.6 + h * 0.4}; }).sort((a, b) => a.z - b.z);
  for (const o of L) {
    const x = o.x * W + 26 * wave(t, 1, o.q + 0.1), y = mod(o.y + o.v * t) * (H + 260) - 130, H1 = 10 + 62 * o.h, a = 0.55 * wave(t, 2, o.q + 0.25), rz = o.a + 0.35 * wave(t, 1, o.q);
    const pth = () => { c.beginPath(); if (o.k === 0) c.arc(0, 0, o.s, 0, TAU); else if (o.k === 1) c.rect(-o.s * 1.7, -o.s * 0.3, o.s * 3.4, o.s * 0.6); else { c.moveTo(0, -o.s * 1.1); c.lineTo(o.s, o.s * 0.75); c.lineTo(-o.s, o.s * 0.75); c.closePath(); } };
    for (let j = 0; j < 5; j++) { const sp = 1 + (j - 2) * 0.055 * (0.4 + o.h); flip(c, x + H1 * 0.75, y + H1, rz, a * 0.8, 0, sp, () => { pth(); c.fillStyle = `rgba(92,82,76,${0.062 - 0.026 * o.h})`; c.fill(); }); }
    flip(c, x, y, rz, a, 0, 1, () => { pth(); const d = Math.cos(rz) * o.s, e = Math.sin(rz) * o.s; c.fillStyle = lg(c, -d - e, e - d, d + e, d - e, '#ffffff', a > 0 ? '#fbf9f6' : '#f7f4f0', a > 0 ? '#eeeae4' : '#f9f7f4'); c.fill(); c.lineWidth = 1.4; c.strokeStyle = 'rgba(255,255,255,.95)'; c.stroke(); });
  }
  void el; void rg;
}} />;
