import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {clamp, Cv, fr, seq} from './P0601StartCorral';

const r = mulberry32(1151), BR = seq(190, (i) => ({d: (i / 190 - 0.5) * 2, w: 1.2 + r() * 3.4, o: 0.35 + r() * 0.65, a: r() * 0.16, e: r(), g: r(), j: r() * TAU})), SP = seq(70, () => [r(), r(), r() ** 3 * 17 + 2, r()]), FB = seq(700, () => [r() * 1920, r() * 1080, r() * TAU, 8 + r() * 34]);
/** Bulatan berus dakwat = balapan; hujung basah berputar dengan percikan. */
export const P0782BrushCircleTrack: React.FC = () => <Cv draw={(c, t) => {
  c.fillStyle = '#f4efe4'; c.fillRect(0, 0, 1920, 1080); FB.forEach(([x, y, a, l], i) => { c.strokeStyle = i % 2 ? 'rgba(150,130,100,.1)' : 'rgba(255,255,255,.5)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); });
  const CX = 960, CY = 540, R = 350, hd = TAU * t - Math.PI / 2, LEN = TAU * 0.93, N = 130;
  const P = (a: number, d: number, j = 0) => { const q = R * (1 + 0.012 * Math.sin(a * 2 + 1)) + d * (72 + 7 * Math.sin(a * 3 + j)); return [CX + Math.cos(a) * q * 1.06, CY + Math.sin(a) * q]; };
  // helai berus: setiap helai bermula/berakhir tak sekata; kering di ekor
  c.lineCap = 'round'; BR.forEach((b) => { const a1 = hd - b.a * (0.4 + Math.abs(b.d)), L = LEN * (0.72 + 0.28 * b.e) - b.a; for (let i = 0; i < N; i += 1) { const u = i / N, a = a1 - u * L, e = a1 - ((i + 1.15) / N) * L, dry = u > 0.45 + b.g * 0.5 ? 0.16 + 0.5 * (0.5 + 0.5 * Math.sin(u * 60 * (0.5 + b.g) + b.j)) : 1, o = b.o * dry * clamp((1 - u) * 7); if (o < 0.04) continue; const [x0, y0] = P(a, b.d, b.j), [x1, y1] = P(e, b.d, b.j); c.strokeStyle = `rgba(22,19,24,${o})`; c.lineWidth = b.w * (1.25 - u * 0.5); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } });
  // garis lorong: putih negatif
  [-0.5, 0, 0.5].forEach((d) => { c.strokeStyle = 'rgba(244,239,228,.85)'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 120; i++) { const [x, y] = P(hd - 0.1 - (i / 120) * (LEN - 0.3), d); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); });
  // titik merah di hujung + percik
  const [hx, hy] = P(hd + 0.11, 0); c.save(); c.translate(hx, hy); c.rotate(hd); c.fillStyle = '#d3231f'; c.beginPath(); for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU, q = 54 * (1 + 0.07 * Math.sin(a * 5 + 1) + 0.05 * Math.sin(a * 9)); c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.fillStyle = 'rgba(120,8,10,.28)'; c.beginPath(); c.ellipse(8, 10, 34, 30, 0, 0, TAU); c.fill(); c.restore();
  SP.forEach(([p, q, s, k], i) => { const u = fr(t * 2 + p), a = hd - TAU * u / 2 + 0.06, sg = q > 0.5 ? 1 : -1, d = sg * (1.05 + (0.5 + k) * 1.5 * Math.min(1, u * 5)), [x, y] = P(a, d), o = clamp(u * 12) * clamp((1 - u) * 1.6); c.fillStyle = i % 5 ? `rgba(22,19,24,${0.8 * o})` : `rgba(211,35,31,${o})`; c.beginPath(); c.ellipse(x, y, s * (0.5 + 0.6 * o), s * 0.8 * (0.5 + 0.6 * o), a, 0, TAU); c.fill(); });
  c.fillStyle = '#c9221d'; c.beginPath(); c.roundRect(1560, 860, 92, 92, 10); c.fill(); c.strokeStyle = '#f4efe4'; c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); c.ellipse(1606, 906, 31, 20, 0, 0, TAU); c.moveTo(1622, 906); c.ellipse(1606, 906, 16, 7, 0, 0, TAU); c.stroke();
}} />;
