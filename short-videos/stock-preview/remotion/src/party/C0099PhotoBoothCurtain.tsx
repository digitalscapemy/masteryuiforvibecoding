import React from 'react';
import {H, mulberry32, W} from '../lib';
import {Cv, fillAll, mk, mod, put} from './C0001TissueSquares';

/** Pixel art 8-bit: pondok foto, tirai beralun, kilat, jalur gambar kosong keluar; 12 fps. */
const S = 12, GX = 160, GY = 90, C = ['#ff4d6d', '#ffd23f', '#3bceac', '#ffffff', '#8f7bff'];
const F = mk(90, 991, (r) => ({x: Math.floor(r() * GX), y: r(), k: 1 + Math.floor(r() * 2), c: C[Math.floor(r() * 5)], s: r() < 0.3 ? 2 : 1, b: Math.floor(r() * 10)}));
export const C0099PhotoBoothCurtain: React.FC = () => <Cv d={(c, tt) => {
  const fr = Math.floor(tt * 120 + 1e-6) % 120, t = fr / 120, px = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * S, Math.round(y) * S, w * S, h * S); };
  put(c, 'b', (k) => { fillAll(k, '#2a1b4a'); const q = mulberry32(2), p = (x: number, y: number, w: number, h: number, f: string) => { k.fillStyle = f; k.fillRect(x * S, y * S, w * S, h * S); }; for (let j = 0; j < 72; j += 6) for (let i = -1; i < 28; i++) p(i * 6 + (Math.floor(j / 6) % 2) * 3, j, 5, 5, q() < 0.16 ? '#3b2763' : '#33225a'); p(0, 72, GX, 18, '#1a1033'); for (let i = 0; i < 20; i++) for (let j = 0; j < 3; j++) p(i * 8 + (j % 2) * 4, 72 + j * 6, 4, 6, '#3bceac'); for (let i = 0; i < 20; i++) for (let j = 0; j < 3; j++) p(i * 8 + 4 - (j % 2) * 4, 72 + j * 6, 4, 6, '#1f8f80'); p(0, 72, GX, 1, '#0f0924');
    // badan pondok
    p(80, 14, 66, 64, '#0f0924'); p(81, 15, 64, 62, '#d7263d'); p(81, 15, 64, 2, '#ff6b7d'); p(81, 15, 2, 62, '#ff6b7d'); p(143, 15, 2, 62, '#9c1a2d'); p(84, 24, 30, 50, '#0f0924'); p(85, 25, 28, 49, '#fff1c9'); p(118, 26, 23, 48, '#b51f34'); p(119, 27, 21, 20, '#0f0924'); p(120, 28, 19, 18, '#3bceac'); p(122, 52, 15, 3, '#0f0924'); p(126, 52, 7, 2, '#ffd23f'); p(78, 78, 70, 3, '#0f0924'); p(79, 78, 68, 2, '#6b4a8f'); p(87, 62, 24, 3, '#8f5a2b'); p(97, 65, 4, 9, '#6b3f1c'); });
  // papan lampu atas
  px(78, 6, 70, 11, '#0f0924'); px(79, 7, 68, 9, '#ffd23f'); px(81, 9, 64, 5, '#d7263d'); for (let i = 0; i < 17; i++) { const on = (i + Math.floor(fr / 5)) % 3 === 0; px(80 + i * 4, 7, 1, 1, on ? '#ffffff' : '#c48a12'); px(80 + i * 4, 15, 1, 1, on ? '#ffffff' : '#c48a12'); } for (let i = 0; i < 5; i++) { const x = 92 + i * 10, b = (Math.floor(fr / 6) + i) % 5 === 0 ? 1 : 0; px(x + 1, 9 - b + 0, 1, 1, '#ffd23f'); px(x, 10 - b, 3, 1, '#ffd23f'); px(x + 1, 11 - b, 1, 1, '#ffd23f'); px(x, 12 - b, 1, 1, '#ffd23f'); px(x + 2, 12 - b, 1, 1, '#ffd23f'); }
  // kilat: 4 kali, kemudian jalur keluar
  const fl = [20, 28, 36, 44].some((f) => fr >= f && fr < f + 3); if (fl) { px(85, 25, 28, 49, '#ffffff'); px(119, 27, 21, 20, '#ffffff'); }
  // tirai: lajur beralun
  for (let i = 0; i < 28; i++) { const sw = Math.round(1.6 * Math.sin(i * 0.55 - t * Math.PI * 2 * 4)), f = (i + Math.round(1.5 * Math.sin(i * 0.3 + t * Math.PI * 4))) % 6, h = 36 + sw; px(85 + i, 25, 1, h, f < 1 ? '#137a6b' : f < 2 ? '#1f9c88' : f < 4 ? '#3bceac' : f < 5 ? '#7ff0d4' : '#3bceac'); px(85 + i, 25 + h - 1, 1, 1, '#ffd23f'); } px(84, 24, 30, 1, '#c9c9d9'); for (let i = 0; i < 7; i++) px(86 + i * 4, 24, 1, 2, '#ffffff');
  // skrin: bintang berkelip / undur bar
  if (!fl) { const n = fr < 20 ? 4 - Math.floor(fr / 5) : 0; if (n > 0) for (let i = 0; i < n; i++) px(122 + i * 4, 35, 3, 5, '#0f0924'); else if (fr < 48) { px(128, 31, 3, 12, '#ffd23f'); px(123, 35, 13, 3, '#ffd23f'); px(125, 33, 9, 7, '#ffd23f'); } else for (let j = 0; j < 4; j++) { px(122 + j * 4, 31, 3, 4, '#ffffff'); px(122 + j * 4, 38, 3, 4, '#ffffff'); px(123 + j * 4, 32, 1, 1, C[j]); px(123 + j * 4, 39, 1, 1, C[3 - j > 2 ? 4 : 3 - j]); } }
  const out = Math.max(0, Math.min(17, Math.floor((fr - 52) / 2))), dp = fr > 100 ? Math.floor((fr - 100) ** 2 / 14) : 0; if (out > 0) { c.save(); c.beginPath(); c.rect(0, 53 * S, W, H); c.clip(); const y = 53 - 17 + out + dp; px(126, y, 7, 17, '#0f0924'); px(127, y, 5, 16, '#ffffff'); for (let j = 0; j < 4; j++) { px(128, y + 1 + j * 4, 3, 3, ['#ff9fb0', '#ffe28a', '#a7efdd', '#c9bfff'][j]); px(129, y + 2 + j * 4, 1, 1, '#ffffff'); } c.restore(); }
  // tindanan lantai supaya jalur hilang di bawah
  for (const o of F) { const y = Math.floor(mod(o.y + o.k * t) * 98) - 4, x = o.x + Math.round(2 * Math.sin(Math.PI * 2 * (2 * t + o.y))); const fp = (Math.floor(fr / 6) + o.b) % 2; if (x > 78 && x < 148 && y > 5 && o.b % 3) continue; if (o.s > 1) px(x, y, fp ? 2 : 1, fp ? 1 : 2, o.c); else px(x, y, 1, 1, o.c); }
  if (fl) { c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, 0, W, H); }
}} />;
