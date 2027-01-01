import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, el, fillAll, flip, grain, lg, mod, put, sh, sm} from './C0001TissueSquares';

/** Tiupan angin sisi, buku cerita: helai kertas condong mengikut alur angin, rumput tunduk. */
const C = ['#e4473a', '#ffffff', '#f7c437', '#3b6fb5', '#f08a5d'], r = mulberry32(311);
const A = Array.from({length: 190}, () => ({p: r(), l: Math.floor(r() * 5), o: (r() - 0.5) * 120, k: 1 + Math.floor(r() * 2), s: 9 + r() * 13, c: C[Math.floor(r() * 5)], a: r() * TAU, f: 2 + Math.floor(r() * 4)}));
const ln = (l: number, u: number, t: number) => 180 + l * 150 + 70 * Math.sin(u * 5.2 + l * 1.3 - TAU * t) + 26 * Math.sin(u * 11 + l + TAU * t);
const GR = Array.from({length: 520}, () => [r() * (W + 80) - 40, r(), 30 + r() * 60, r()]);
export const C0031GustStripes: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#7fb9e6', '#bfe0f2', '#f3f4dc')); [[1500, 210, 1], [420, 150, 0.7]].forEach(([x, y, s]) => { [[0, 0, 90], [90, 20, 70], [-95, 24, 66], [170, 40, 44], [-165, 44, 40]].forEach(([a, b, q]) => el(k, x + a * s, y + b * s, q * s, q * s * 0.8, 'rgba(255,255,255,.8)')); }); el(k, 300, 1260, 1100, 420, '#9fcb78'); el(k, 1500, 1290, 1200, 430, '#86bb62'); grain(k, 0.08); });
  for (let j = 0; j < 9; j++) { const l = j % 5, q = mod(t + j * 0.113), a = q * 1.5 - 0.3; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4; c.beginPath(); for (let i = 0; i <= 30; i++) { const u = a + (i / 30) * 0.24; c.lineTo(u * W, ln(l, u, t) + (j % 3) * 36 - 30); } if (j % 3 === 0) { const u = a + 0.24, x = u * W, y = ln(l, u, t) - 30; for (let i = 0; i < 16; i++) { const g = Math.PI / 2 - i * 0.36; c.lineTo(x + (34 - i) * Math.cos(g), y - 34 + (34 - i) * Math.sin(g)); } } c.stroke(); }
  for (const o of A) { const u = mod(o.p + o.k * t) * 1.2 - 0.1, e = 0.004, x = u * W, y = ln(o.l, u, t) + o.o, sl = Math.atan2(ln(o.l, u + e, t) - ln(o.l, u - e, t), 2 * e * W), a = TAU * (o.f * t) + o.a; flip(c, x, y, sl + 0.25, a, 0.15, 1, () => { c.fillStyle = sh(o.c, -0.14 + 0.16 * Math.abs(Math.cos(a))); c.beginPath(); c.moveTo(-o.s * 1.3, -o.s * 0.6); c.quadraticCurveTo(0, -o.s, o.s * 1.3, -o.s * 0.5); c.lineTo(o.s * 1.2, o.s * 0.6); c.quadraticCurveTo(0, o.s * 0.2, -o.s * 1.3, o.s * 0.6); c.fill(); }); }
  for (const [x, d, h, q] of GR) { const y = 930 + d * 170 + 40 * Math.abs(x / W - 0.45), b = h * (0.75 + 0.4 * wave(t, 2, -x / 900 + q * 0.1)); c.strokeStyle = ['#5f9a45', '#76ad52', '#4d8638', '#8fc067'][Math.floor(q * 4)]; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + b * 0.2, y - h * 0.8, x + b, y - h * 0.9); c.stroke(); }
  void sm;
}} />;
