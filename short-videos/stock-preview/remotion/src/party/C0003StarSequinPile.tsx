import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {cl, Cv, fillAll, flip, grain, lg, mix, mod, put, rg, sh, star, X} from './C0001TissueSquares';

/** Labuci bintang jatuh, melantun dan hilang dalam timbunan. */
const C = ['#8d4bff', '#ff6fc2', '#d9dcf5', '#5b2bd6', '#ffb3df'], r = mulberry32(33);
const top = (x: number) => H - 60 - 190 * Math.exp(-(((x - 430) / 420) ** 2)) - 240 * Math.exp(-(((x - 1420) / 460) ** 2)) - 24 * Math.sin(x / 90);
const seq = (c: X, col: string, l: number) => { star(c, 5, 30, 15); c.fillStyle = lg(c, -26, -26, 26, 26, sh(col, 0.55 * l), sh(col, l - 0.6), sh(col, -0.45 + l * 0.3)); c.fill(); c.lineWidth = 1.5; c.strokeStyle = sh(col, 0.5 * l, 0.8); c.stroke(); c.beginPath(); c.arc(0, 0, 4, 0, TAU); c.fillStyle = 'rgba(25,5,50,.75)'; c.fill(); };
const pile = Array.from({length: 1500}, () => { const x = r() * (W + 80) - 40, d = r(); return {x, y: top(x) + d * (H - top(x) + 30), d, rz: r() * TAU, a: (r() - 0.5) * 2, s: 0.75 + d * 0.5, c: C[Math.floor(r() * 5)], l: r()}; }).sort((a, b) => a.d - b.d);
const spark = Array.from({length: 46}, () => { const p = pile[Math.floor(r() * 1500)]; return {...p, p: r(), k: 2 + Math.floor(r() * 3)}; });
const fall = Array.from({length: 70}, () => { const x = 60 + r() * (W - 120); return {x, p: r(), rz: r() * TAU, k: 2 + Math.floor(r() * 4), vx: (r() - 0.5) * 120, s: 0.7 + r() * 0.5, c: C[Math.floor(r() * 5)]}; });
export const C0003StarSequinPile: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg3', (k) => { fillAll(k, rg(k, W / 2, H * 0.9, 1400, '#5a2a9c', '#2a1060', '#12062e')); grain(k, 0.05); for (const o of pile) { k.fillStyle = 'rgba(15,0,40,.16)'; k.beginPath(); k.arc(o.x + 4, o.y + 9, 24 * o.s, 0, TAU); k.fill(); flip(k, o.x, o.y, o.rz, o.a * 0.9, 0, o.s, () => seq(k, o.c, 0.25 + o.l * 0.6)); } k.fillStyle = lg(k, 0, H - 200, 0, H, 'rgba(18,6,46,0)', 'rgba(18,6,46,.55)'); k.fillRect(0, H - 200, W, 200); });
  for (const o of fall) {
    const q = mod(t * 2 + o.p), y1 = top(o.x + o.vx) + 20, u = q / 0.55; let y, x = o.x + o.vx * cl(u), s = 1;
    if (u < 1) y = -60 + (y1 + 60) * u * u; else { const b = (q - 0.55) / 0.3, b2 = (q - 0.85) / 0.15; y = b < 1 ? y1 - 150 * 4 * b * (1 - b) : y1 - 30 * 4 * b2 * (1 - b2); x = o.x + o.vx * (1 + 0.35 * cl((q - 0.55) / 0.45)); s = 1 - cl((q - 0.9) / 0.1); }
    if (s > 0) flip(c, x, y, o.rz + TAU * q * 0.6, TAU * q * o.k * 0.5, 0, o.s * (0.5 + 0.5 * s), () => { c.globalAlpha = s; seq(c, o.c, 0.35 + 0.6 * Math.abs(Math.cos(TAU * q * o.k * 0.5))); });
  }
  for (const o of spark) { const g = Math.max(0, wave(t, o.k, o.p)) ** 6, R = 44 * g; if (g < 0.02) continue; c.save(); c.translate(o.x, o.y); star(c, 4, R, R * 0.09); c.fillStyle = mix('#ffffff', '#ffd9f4', 0.4, 0.95); c.fill(); c.restore(); }
}} />;
