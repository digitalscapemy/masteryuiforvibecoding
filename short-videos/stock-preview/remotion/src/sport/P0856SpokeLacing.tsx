import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, Ctx, Cv, lg, mod, P2, rg, rnd, sm} from './kit1720';

/** String art: roda dijalin jejari silang tiga satu demi satu, kemudian dilonggarkan semula. */
const CX = 1120, CY = 540, RR = 420, HR = 62, N = 36;
const ht = (i: number): P2 => { const g = Math.floor(i / 2), s = i % 2 ? 1 : -1, hub = (g / 18) * TAU; return [hub, hub + s * ((7.5 / 36) * TAU)]; };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#111214'; c.fillRect(0, 0, W, H); rnd(3, 1400, (r) => { c.fillStyle = al(r() > 0.5 ? '#ffffff' : '#000000', 0.05); c.fillRect(r() * W, r() * H, 2 + r() * 40, 1); });
  c.fillStyle = rg(c, CX, CY, 900, [[0, '#2b2d3299'], [1, '#00000000']]); c.fillRect(0, 0, W, H);
  const rot = t * TAU, u0 = mod(t + 0.4), pr = u0 < 0.5 ? sm(0.02, 0.46, u0) : 1 - sm(0.56, 0.98, u0), un = pr * N;
  c.save(); c.translate(CX, CY); c.rotate(rot);
  // paku rim dan pinggir
  c.strokeStyle = '#3a3c42'; c.lineWidth = 26; c.beginPath(); c.arc(0, 0, RR + 22, 0, TAU); c.stroke(); c.strokeStyle = '#d9dade'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, RR + 36, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, 0, RR + 8, 0, TAU); c.stroke();
  for (let i = 0; i < N; i++) { const o = (i * 7) % N, k = Math.min(1, Math.max(0, un - i)); const [h, r] = ht(o), a: P2 = [HR * Math.cos(h), HR * Math.sin(h)], b: P2 = [(RR + 8) * Math.cos(r), (RR + 8) * Math.sin(r)], tip: P2 = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; if (k <= 0) continue; const red = o % 4 === 1; c.strokeStyle = '#00000088'; c.lineWidth = 5; c.beginPath(); c.moveTo(a[0] + 4, a[1] + 6); c.lineTo(tip[0] + 4, tip[1] + 6); c.stroke(); for (let w = -1; w <= 1; w++) { const nx = -(b[1] - a[1]) / RR, ny = (b[0] - a[0]) / RR; c.strokeStyle = red ? ['#8f1f22', '#ff5a52', '#d8343a'][w + 1] : ['#a9abb2', '#ffffff', '#d3d5da'][w + 1]; c.lineWidth = 1.7; c.beginPath(); c.moveTo(a[0] + nx * w * 2, a[1] + ny * w * 2); c.lineTo(tip[0] + nx * w * 2, tip[1] + ny * w * 2); c.stroke(); } if (k < 1) { c.fillStyle = rg(c, tip[0], tip[1], 34, [[0, '#ffffff'], [0.2, '#ff8a80cc'], [1, '#ff5a5200']]); c.fillRect(tip[0] - 34, tip[1] - 34, 68, 68); } }
  for (let i = 0; i < N; i++) { const a = (i / N) * TAU + ((7.5 / 36) * TAU), x = (RR + 8) * Math.cos(a), y = (RR + 8) * Math.sin(a); c.fillStyle = '#00000099'; c.beginPath(); c.arc(x + 4, y + 6, 8, 0, TAU); c.fill(); c.fillStyle = '#c9a24a'; c.beginPath(); c.arc(x, y, 7.5, 0, TAU); c.fill(); c.fillStyle = '#fff0c2'; c.beginPath(); c.arc(x - 2, y - 2.5, 2.6, 0, TAU); c.fill(); }
  c.fillStyle = lg(c, -70, -70, 70, 70, [[0, '#f2f3f5'], [0.5, '#8b8e96'], [1, '#45484f']]); c.beginPath(); c.arc(0, 0, HR + 12, 0, TAU); c.fill(); for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; c.fillStyle = '#1a1b1e'; c.beginPath(); c.arc(HR * Math.cos(a), HR * Math.sin(a), 5, 0, TAU); c.fill(); } c.fillStyle = '#1a1b1e'; c.beginPath(); c.arc(0, 0, 36, 0, TAU); c.fill(); c.fillStyle = '#d8343a'; c.beginPath(); c.arc(0, 0, 22, 0, TAU); c.fill(); c.fillStyle = '#1a1b1e'; c.beginPath(); c.arc(0, 0, 9, 0, TAU); c.fill(); c.restore();
  // gulung benang
  for (const [x, y, col, d] of [[250, 400, '#f2f3f5', 1], [330, 720, '#e0453f', -1]] as const) { c.save(); c.translate(x, y); c.fillStyle = '#00000066'; c.beginPath(); c.ellipse(12, 18, 96, 96, 0, 0, TAU); c.fill(); c.fillStyle = '#a9783f'; c.beginPath(); c.arc(0, 0, 92, 0, TAU); c.fill(); c.rotate(TAU * d * 3 * pr); for (let i = 0; i < 18; i++) { c.strokeStyle = i % 2 ? col : al(col, 0.65); c.lineWidth = 3.4; c.beginPath(); c.arc(2 * Math.cos(i * 2), 2 * Math.sin(i * 2), 26 + i * 3, 0, TAU); c.stroke(); } c.fillStyle = '#6b4722'; c.beginPath(); c.arc(0, 0, 22, 0, TAU); c.fill(); c.fillStyle = '#e9c48c'; c.beginPath(); c.arc(0, -60, 7, 0, TAU); c.fill(); c.restore(); }
  arr(20, (i) => { const q = mod(i * 0.618), x = q * W, y = mod(i * 0.377 + t) * H; c.fillStyle = al('#ffffff', 0.1 + 0.08 * wave(t, 2, q)); c.beginPath(); c.arc(x, y, 2, 0, TAU); c.fill(); });
};
export const P0856SpokeLacing: React.FC = () => <Cv draw={draw} />;
