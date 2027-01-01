import React from 'react';
import {H, mulberry32, W} from '../lib';
import {Cv, edge, fillAll, mod, put} from './C0001TissueSquares';

/** Hujan blok piksel 8-bit, langkah 12 fps. */
const S = 12, GX = W / S, GY = H / S, r = mulberry32(191), C = ['#ff3ea5', '#ffd93b', '#35e0ff', '#ffffff', '#8b5cff'];
const SH = [['11', '11'], ['010', '111', '010'], ['111', '010'], ['1001', '0110'], ['01', '11', '10'], ['01010', '11111', '01110', '00100'], ['00100', '11111', '01110', '01010']];
const A = Array.from({length: 120}, () => ({x: Math.floor(edge(r(), 0.5) * GX), y: r(), k: 1 + Math.floor(r() * 3), s: Math.floor(r() * 7), c: C[Math.floor(r() * 5)], b: Math.floor(r() * 12), p: r()}));
export const C0019PixelRain: React.FC = () => <Cv d={(c, tt) => {
  const fr = Math.floor(tt * 120 + 1e-6), t = fr / 120;
  put(c, 'b', (k) => { fillAll(k, '#141138'); for (let j = 0; j < GY; j++) { k.fillStyle = j < 30 ? '#141138' : j < 56 ? '#1c1750' : '#2a1d6b'; k.fillRect(0, j * S, W, S); } for (let j of [29, 31, 33, 55, 57, 59]) for (let i = 0; i < GX; i += 2) { k.fillStyle = j < 40 ? '#1c1750' : '#2a1d6b'; k.fillRect((i + (j % 4 === 1 ? 1 : 0)) * S, (j - 2) * S, S, S); }
    const q = mulberry32(3); for (let i = 0; i < GX; ) { const w = 6 + Math.floor(q() * 9), h = 7 + Math.floor(q() * 17); k.fillStyle = '#0c0a26'; k.fillRect(i * S, H - h * S, w * S, h * S); i += w; } });
  const q = mulberry32(3), w2 = mulberry32(8); for (let i = 0; i < GX; ) { const w = 6 + Math.floor(q() * 9), h = 7 + Math.floor(q() * 17); for (let a = 1; a < w - 1; a += 2) for (let b = 2; b < h; b += 3) { const v = w2(); if (v < 0.5 && (Math.floor(t * 20 + v * 40) % 10) < 8) { c.fillStyle = v < 0.25 ? '#ffd93b' : '#ff8a5c'; c.fillRect((i + a) * S, H - (h - b) * S, S, S); } } i += w; }
  for (const o of A) {
    const y = Math.floor(mod(o.y + o.k * t) * (GY + 14)) - 7, x = o.x + Math.round(2 * Math.sin(Math.PI * 2 * (2 * t + o.p))), m = SH[(o.s < 5 && Math.floor(fr / 10 + o.b) % 2) ? (o.s + 1) % 5 : o.s], wht = (fr + o.b * 10) % 60 < 3;
    m.forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') { c.fillStyle = wht ? '#ffffff' : o.c; c.fillRect((x + i) * S, (y + j) * S, S, S); } }));
  }
}} />;
