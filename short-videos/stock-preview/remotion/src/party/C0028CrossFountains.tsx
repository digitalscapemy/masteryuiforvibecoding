import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, flip, lg, mod, put, rg, sh, sm} from './C0001TissueSquares';

/** Dua pancutan parabola bersilang di puncak dewan gelap. */
const C = ['#ffcf55', '#ffffff', '#3f8cff', '#ffe9a8', '#1b55c9'], r = mulberry32(281);
const A = Array.from({length: 1150}, (_, i) => ({d: i % 2 ? 1 : -1, p: r(), k: 2 + (r() < 0.35 ? 1 : 0), v: 0.88 + r() * 0.24, an: (r() + r() - 1) * 0.16, c: C[Math.floor(r() * 5)], s: 5 + r() * 9, a: r() * TAU, f: 2 + Math.floor(r() * 6)}));
export const C0028CrossFountains: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, rg(k, W / 2, H * 1.05, 1400, '#1a2c5e', '#0b1535', '#040817')); for (let i = 0; i < 7; i++) { const x = W / 2 + (i - 3) * 290; k.fillStyle = lg(k, 0, 100, 0, H, 'rgba(110,150,240,.0)', 'rgba(110,150,240,.07)'); k.fillRect(x - 90, 120, 180, H); } k.fillStyle = lg(k, 0, 960, 0, H, 'rgba(60,100,210,.25)', 'rgba(5,10,30,.9)'); k.fillRect(0, 970, W, 110); });
  for (const s of [-1, 1]) { const x0 = W / 2 - s * 1000, g = c.createLinearGradient(x0, H, x0 + s * 800, 250); g.addColorStop(0, 'rgba(255,215,130,.38)'); g.addColorStop(1, 'rgba(255,215,130,0)'); c.beginPath(); c.moveTo(x0, H + 20); c.lineTo(x0 + s * 620, 60); c.lineTo(x0 + s * 960, 240); c.closePath(); c.fillStyle = g; c.fill(); el(c, x0 + s * 30, H - 10, 300, 300, rg(c, x0 + s * 30, H - 10, 300, 'rgba(255,225,150,.55)', 'rgba(255,200,90,0)')); }
  for (const o of A) { const q = mod(t * o.k + o.p), T = q * 1.9, an = 1.03 + o.an, V = 1420 * o.v, x = W / 2 - o.d * 985 + o.d * V * Math.cos(an) * T * 0.98, y = H + 10 - V * Math.sin(an) * T + 760 * T * T, al = sm(0, 0.03, q) * (1 - sm(0.9, 1, q)); if (y > H + 30) continue; const fa = TAU * (o.f * q) + o.a; c.globalAlpha = al; flip(c, x, y, o.a + T, fa, 0, 1 + 0.35 * q, () => { c.fillStyle = sh(o.c, Math.abs(Math.cos(fa)) * 0.5 - 0.32); c.fillRect(-o.s, -o.s * 0.62, o.s * 2, o.s * 1.24); }); }
  c.globalAlpha = 1;
}} />;
