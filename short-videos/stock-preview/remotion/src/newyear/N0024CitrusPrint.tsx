import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {rgba, Cv, clamp, put, sprite, word} from './kit0104';
/** Cetakan risograf: hirisan sitrus berputar membentuk 2028. */
const G = word({y: 265, h: 510, font: 'geo', gap: 24}), P = G.flatMap((g) => { const a = g.pts(95); return (g.ch === '2' ? a : a.slice(0, -1)).map((p, i) => ({...p, k: (i + g.i) % 3, d: i % 2 ? 1 : -1})); });
const C = [['#ff7a1a', '#ffb347'], ['#7cc520', '#c8e85a'], ['#ff4f6d', '#ff9f8c']];
const sl = (k: number) => sprite('ct' + k, 124, 124, (c) => { c.translate(62, 62); const r = mulberry32(k); c.fillStyle = C[k][0]; c.beginPath(); c.arc(0, 0, 50, 0, TAU); c.fill(); c.fillStyle = '#fbf4e4'; c.beginPath(); c.arc(0, 0, 43, 0, TAU); c.fill(); c.translate(3, 2); for (let i = 0; i < 9; i++) { c.save(); c.rotate((i / 9) * TAU); c.fillStyle = C[k][1]; c.beginPath(); c.moveTo(7, 0); c.lineTo(36, -11); c.quadraticCurveTo(42, 0, 36, 11); c.fill(); c.fillStyle = C[k][0]; c.beginPath(); c.ellipse(28, 0, 8, 3.4, 0, 0, TAU); c.fill(); c.restore(); } for (let i = 0; i < 260; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 50; c.fillStyle = 'rgba(251,244,228,.55)'; c.fillRect(Math.cos(a) * d, Math.sin(a) * d, 1.6, 1.6); } });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#fbf4e4'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#ffd9a0'; for (let j = 0; j < 46; j++) for (let i = 0; i < 82; i++) { const x = i * 24 + (j % 2) * 12, y = j * 24, v = (x - W * 0.5 - 500 * wave(t, 1)) / 900, q = clamp(1 - v * v - ((y - 560) / 640) ** 2); if (q > 0.05) { c.beginPath(); c.arc(x, y, q * 10, 0, TAU); c.fill(); } }
  for (const [x, y, s, k] of [[120, 110, 2.6, 0], [1820, 990, 3, 1], [1790, 90, 1.7, 2], [90, 1010, 1.9, 1]]) { c.globalAlpha = 0.35; put(c, sl(k), x, y, TAU * t * (k === 1 ? -1 : 1), s); c.globalAlpha = 1; }
  c.globalCompositeOperation = 'multiply'; for (const p of P) { c.fillStyle = '#63c7c0'; c.beginPath(); c.arc(p.x + 11, p.y + 9, 47, 0, TAU); c.fill(); } c.globalCompositeOperation = 'source-over';
  for (const p of P) put(c, sl(p.k), p.x, p.y, TAU * t * p.d + p.u * 5, 0.95 + 0.06 * wave(t, 2, -p.x / 1500));
};
export const N0024CitrusPrint: React.FC = () => <Cv draw={draw} />;
