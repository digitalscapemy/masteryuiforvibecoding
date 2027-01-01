import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {rgba, Cv, mod, put, sm, sprite, word} from './kit0104';
/** Buih soda ceri melekat jadi 2028, membesar dan terlepas naik. */
const G = word({y: 300, h: 450, font: 'round', gap: 44}), r0 = mulberry32(21);
const B = G.flatMap((g) => g.pts(12).flatMap((p) => [0, 1, 2].map(() => { const k = (r0() - 0.5) * 66; return {x: p.x - Math.sin(p.a) * k, y: p.y + Math.cos(p.a) * k, r: 7 + r0() ** 2 * 15, ph: r0(), sw: (r0() - 0.5) * 60}; }))), F = Array.from({length: 170}, () => ({x: r0() * W, r: 4 + r0() ** 3 * 34, ph: r0(), k: 1 + Math.floor(r0() * 3), w: r0()}));
const bub = (k: number) => sprite('sb' + k, 84, 84, (c) => { c.translate(42, 42); const g = c.createRadialGradient(-6, -6, 4, 0, 0, 38); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(0.7, `rgba(255,200,205,${k ? 0.4 : 0.14})`); g.addColorStop(0.93, 'rgba(255,245,245,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 38, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-15, -16, 8, 5, -0.8, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(15, 17, 4, 0, TAU); c.fill(); });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f2405a'); g.addColorStop(0.45, '#c3122f'); g.addColorStop(1, '#5d0214'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { const x = 180 + i * 330 + 50 * wave(t, 1, i * 0.17), q = c.createLinearGradient(x - 130, 0, x + 130, 0); q.addColorStop(0, 'rgba(255,170,160,0)'); q.addColorStop(0.5, 'rgba(255,170,160,.16)'); q.addColorStop(1, 'rgba(255,170,160,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(x - 60, 0); c.lineTo(x + 60, 0); c.lineTo(x + 190, H); c.lineTo(x - 190, H); c.fill(); }
  for (const f of F) { const q = mod(t * f.k + f.ph), y = H + 50 - q * (H + 100); put(c, bub(0), f.x + 16 * Math.sin(TAU * (q * 3 + f.w)), y, 0, (f.r / 38) * (0.7 + 0.5 * q)); }
  for (const b of B) { const q = mod(t + b.ph), gr = sm(0, 0.5, q), up = sm(0.8, 1, q); put(c, bub(1), b.x + b.sw * up * Math.sin(up * 4) * 0.5, b.y - up * up * 240, 0, (b.r / 38) * (0.35 + 0.75 * gr) * (1 - sm(0.9, 1, q))); put(c, bub(1), b.x, b.y, 0, ((b.r + 5) / 38) * 0.68 * (0.9 + 0.2 * Math.sin(TAU * q))); }
  const f = c.createLinearGradient(0, 0, 0, 70); f.addColorStop(0, 'rgba(255,235,235,.9)'); f.addColorStop(1, 'rgba(255,200,205,0)'); c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); for (let i = 0; i <= 48; i++) c.lineTo(i * 40, 46 + 9 * Math.sin(i * 0.52 - TAU * t) + 5 * Math.sin(i * 1.05 + TAU * t * 2)); c.lineTo(W, 0); c.fill();
};
export const N0021SodaBubbles: React.FC = () => <Cv draw={draw} />;
