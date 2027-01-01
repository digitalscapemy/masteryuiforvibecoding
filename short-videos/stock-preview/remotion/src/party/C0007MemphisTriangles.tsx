import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, edge, fillAll, mod, put, sm, X} from './C0001TissueSquares';

/** Bentuk Memphis jatuh bergilir ikut rentak. */
const r = mulberry32(71), C = ['#ff5d52', '#ffd23f', '#1b1b1b', '#ffffff', '#3557ff', '#ff9ec7'];
const A = Array.from({length: 34}, (_, i) => ({x: edge((i + 0.5) / 34 + 0, 0.62), y: r(), s: 42 + r() * 62, c: C[i % 6], f: Math.floor(r() * 4), k: i % 5, a: Math.floor(r() * 4) * (TAU / 4), d: r() < 0.5 ? 1 : -1, ph: (i % 8) / 8}));
const B = 8, beat = (t: number, ph: number) => { const q = t * B + ph, f = Math.floor(q); return (f + sm(0.25, 0.75, q - f) - ph) / B; };
const pat = (c: X, f: number, ink: string, pth: Path2D) => { c.save(); c.clip(pth); c.fillStyle = ink; c.strokeStyle = ink; c.lineWidth = 7; if (f === 0) for (let i = -6; i < 7; i++) for (let j = -6; j < 7; j++) { c.beginPath(); c.arc(i * 24 + (j % 2) * 12, j * 20, 4.5, 0, TAU); c.fill(); } if (f === 1) for (let i = -9; i < 10; i++) { c.beginPath(); c.moveTo(i * 24 - 120, -120); c.lineTo(i * 24 + 120, 120); c.stroke(); } c.restore(); };
const zig = (c: X, s: number) => { c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo((i - 2.5) * s * 0.55, i % 2 ? s * 0.32 : -s * 0.32); };
export const C0007MemphisTriangles: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg7', (k) => { fillAll(k, '#a8ead5'); const q = mulberry32(4); for (let i = 0; i < 260; i++) { k.save(); k.translate(q() * W, q() * H); k.rotate(q() * TAU); k.fillStyle = '#8fdcc4'; k.fillRect(-9, -3, 18, 6); k.restore(); } });
  for (const o of A) {
    const y = mod(o.y + beat(t, o.ph)) * (H + 280) - 140, x = o.x * W, rot = o.a + o.d * beat(t, o.ph) * TAU;
    for (const sd of [1, 0]) {
      c.save(); c.translate(x + sd * 13, y + sd * 13); c.rotate(rot);
      const f = sd ? '#1b1b1b' : o.c, s = o.s;
      if (o.k === 3) { c.lineJoin = 'miter'; c.lineCap = 'butt'; zig(c, s); c.lineWidth = 24; c.strokeStyle = '#1b1b1b'; c.stroke(); if (!sd) { zig(c, s * 0.97); c.lineWidth = 14; c.strokeStyle = o.c === '#1b1b1b' ? '#ffd23f' : o.c; c.stroke(); } }
      else { const p = new Path2D(); if (o.k === 1) { p.arc(0, -s * 0.3, s, 0, Math.PI); p.closePath(); } else if (o.k === 4) { p.arc(0, 0, s * 0.8, 0, TAU); p.moveTo(s * 0.38, 0); p.arc(0, 0, s * 0.38, 0, TAU, true); } else { p.moveTo(0, -s); p.lineTo(s * 0.95, s * 0.7); p.lineTo(-s * 0.95, s * 0.7); p.closePath(); } c.fillStyle = f; c.fill(p, 'evenodd');
        if (!sd) { if (o.k !== 4) pat(c, o.f, o.c === '#1b1b1b' ? '#ffffff' : '#1b1b1b', p); c.lineWidth = 6; c.strokeStyle = '#1b1b1b'; c.stroke(p); } }
      c.restore();
    }
  }
}} />;
