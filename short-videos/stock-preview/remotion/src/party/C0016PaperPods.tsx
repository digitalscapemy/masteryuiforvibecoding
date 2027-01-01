import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {at, Cv, el, fillAll, flip, lg, mod, put, rg, sh, sm} from './C0001TissueSquares';

/** Buah kertas bergantung pada dahan, kelopaknya merekah melepaskan isi warna. */
const D = [[230, 330, 1.15, '#b79be8', 0], [520, 470, 0.9, '#9fd18b', 0.2], [960, 250, 0.72, '#ffd36b', 0.6], [1390, 440, 0.95, '#b79be8', 0.4], [1700, 350, 1.2, '#9fd18b', 0.8]] as const;
const K = ['#ff8fb1', '#ffd34f', '#7ad0c0', '#a98bf0', '#ffffff'], r = mulberry32(161), F = D.flatMap((_, i) => Array.from({length: 46}, () => ({i, vx: (r() - 0.5) * 300, vy: -60 + r() * 120, dl: r() * 0.1, c: K[Math.floor(r() * 5)], a: r() * TAU, k: 2 + Math.floor(r() * 4), s: 7 + r() * 9, sh: r() < 0.5})));
export const C0016PaperPods: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#dfeee4', '#f5f1de', '#f2e2ec')); const q = mulberry32(2); for (let i = 0; i < 40; i++) { const x = q() * W, y = q() * H, R = 60 + q() * 170, f = ['190,225,180', '250,225,160', '215,190,240'][i % 3]; el(k, x, y, R, R, rg(k, x, y, R, `rgba(${f},.5)`, `rgba(${f},.35)`, `rgba(${f},0)`)); }
    k.strokeStyle = '#8b6a55'; k.lineWidth = 20; k.beginPath(); k.moveTo(-30, 130); k.bezierCurveTo(400, 210, 700, 30, 1050, 90); k.bezierCurveTo(1400, 150, 1600, 40, 1960, 110); k.stroke(); k.strokeStyle = '#b08d74'; k.lineWidth = 7; k.stroke(); });
  for (const f of F) { const [x, y, s, , p] = D[f.i], q = mod(t + p - 0.3 - f.dl), u = q / 0.55; if (u > 1) continue; const px = x + f.vx * u * s * 1.1 + 24 * Math.sin(TAU * 2 * u + f.a), py = y + 60 * s + f.vy * u + 900 * u * u * 0.9 + 60 * u, al = sm(0, 0.05, u) * (1 - sm(0.8, 1, u)); c.globalAlpha = al; flip(c, px, py, f.a, TAU * f.k * u, 0, 1, () => { if (f.sh) el(c, 0, 0, f.s, f.s, f.c); else { c.fillStyle = f.c; c.fillRect(-f.s, -f.s * 0.7, f.s * 2, f.s * 1.4); } }); c.globalAlpha = 1; }
  for (const [x, y, s, col, p] of D) {
    const q = mod(t + p), op = sm(0.2, 0.34, q) * (1 - sm(0.72, 0.95, q)), sw = 0.05 * wave(t, 2, p);
    c.strokeStyle = '#8fae74'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, 110); c.quadraticCurveTo(x + 14 * wave(t, 2, p), (y + 110) / 2, x, y - 95 * s); c.stroke();
    at(c, x, y, sw, s, () => {
      const pet = (a: number, f: number) => { const o2 = a * op; c.save(); c.translate(0, -96); c.rotate(o2 * 0.9); c.beginPath(); c.moveTo(0, 0); const wd = 46 - Math.abs(a) * 8, ox = a * 52; c.bezierCurveTo(ox - wd, 30, ox - wd * 0.9, 150, ox * 0.15, 196); c.bezierCurveTo(ox + wd * 0.9, 150, ox + wd, 30, 0, 0); c.fillStyle = lg(c, ox - 46, 0, ox + 46, 60, sh(col, 0.42 + f), sh(col, f), sh(col, -0.22 + f)); c.fill(); c.strokeStyle = sh(col, 0.6, 0.7); c.lineWidth = 2; c.stroke(); c.restore(); };
      if (op > 0.02) el(c, 0, 20, 46, 60, rg(c, 0, 30, 70, `rgba(255,240,180,${0.9 * op})`, 'rgba(255,220,150,0)'));
      pet(-1, -0.18); pet(1, -0.2); pet(-0.55, -0.05); pet(0.55, -0.08); if (op < 0.98) pet(0, 0.08 - op * 0.1); el(c, 0, -94, 17, 11, '#7b9a62');
    });
  }
}} />;
