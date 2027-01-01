import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {al, arr, bike3, cam, Ctx, Cv, draw3, lg, poly, P2, P3, rg, rnd, sh} from './kit1720';

/** Barisan basikal di bawah gantri mula kosong, lampu merah bertukar hijau. */
const COL = ['#e4572e', '#f2b134', '#2a9d8f', '#f4f1de', '#3d7dca', '#c44569', '#8ac926'];
const SKY = rnd(4, 46, (r, i) => ({x: i * 46 - 60 + r() * 20, w: 40 + r() * 60, h: 60 + r() * 210, l: r()}));
const draw = (c: Ctx, t: number) => {
  const cm = cam([0, 0, 190], 0.42 + 0.1 * wave(t, 1), 0.1 + 0.02 * wave(t, 1, 0.25), 1180, 1250, 960, 600), g = (p: P3[]) => p.map((q) => cm(q).slice(0, 2) as P2);
  c.fillStyle = lg(c, 0, 0, 0, 640, [[0, '#16244d'], [0.45, '#55538c'], [0.75, '#e58a6a'], [1, '#ffd9a0']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rg(c, 1260, 560, 620, [[0, '#fff1c8'], [0.18, '#ffd489cc'], [1, '#ff9a5a00']]); c.fillRect(0, 0, W, 700);
  const sx = -70 * wave(t, 1); SKY.forEach((b) => { c.fillStyle = sh('#3f3f73', b.l * 0.16); c.fillRect(b.x + sx, 600 - b.h, b.w, b.h + 20); c.fillStyle = '#ffdf9a66'; for (let i = 0; i < 4; i++) if ((b.l * 9 + i) % 2 > 1) c.fillRect(b.x + sx + 9 + i * 9, 615 - b.h + i * 22, 5, 8); });
  c.fillStyle = lg(c, 0, 570, 0, H, [[0, '#6d5f79'], [0.25, '#4a4661'], [1, '#262838']]); c.fillRect(0, 585, W, 500);
  for (let i = -6; i <= 6; i++) poly(c, g([[-4200, i * 190 - 3, 0], [560, i * 190 - 3, 0], [560, i * 190 + 3, 0], [-4200, i * 190 + 3, 0]]), i % 3 ? '#ffffff14' : '#ffffff40');
  for (let i = 0; i < 26; i++) for (let j = 0; j < 2; j++) poly(c, g([[210 + j * 34, -650 + i * 50, 0], [244 + j * 34, -650 + i * 50, 0], [244 + j * 34, -600 + i * 50, 0], [210 + j * 34, -600 + i * 50, 0]]), (i + j) % 2 ? '#f5f2ea' : '#23232e');
  // gantri
  const X = -330, bx = (y0: number, y1: number, z0: number, z1: number, d: number, f: string) => { poly(c, g([[X, y0, z1], [X, y1, z1], [X - d, y1, z1], [X - d, y0, z1]]), sh(f, 0.25)); poly(c, g([[X, y1, z0], [X, y1, z1], [X - d, y1, z1], [X - d, y1, z0]]), sh(f, 0.1)); poly(c, g([[X, y0, z0], [X, y1, z0], [X, y1, z1], [X, y0, z1]]), f); };
  for (const y of [-690, 620]) { bx(y, y + 70, 0, 620, 70, '#2c3357'); for (let i = 0; i < 7; i++) poly(c, g([[X + 1, y + 8, 20 + i * 84], [X + 1, y + 62, 90 + i * 84]]), undefined, '#8b93c9', 4, false); }
  bx(-760, 760, 540, 760, 90, '#f4efe2'); poly(c, g([[X + 1, -760, 540], [X + 1, 760, 540], [X + 1, 760, 560], [X + 1, -760, 560]]), '#e4572e');
  const ph = t * 8; arr(5, (i) => { const on = ph > 1 + i * 0.8 && ph < 5.6, go = ph >= 5.6 && ph < 7.6, q = cm([X + 4, -240 + i * 120, 650]), col = on ? '#ff3b30' : go ? '#3ddc84' : '#4d5066', R = 40 * q[2]; c.fillStyle = '#20243c'; c.beginPath(); c.arc(q[0], q[1], R * 1.25, 0, TAU); c.fill(); if (on || go) { c.fillStyle = rg(c, q[0], q[1], R * 4, [[0, al(col, 0.6)], [1, al(col, 0)]]); c.fillRect(q[0] - R * 4, q[1] - R * 4, R * 8, R * 8); } c.fillStyle = col; c.beginPath(); c.arc(q[0], q[1], R, 0, TAU); c.fill(); c.fillStyle = '#ffffff55'; c.beginPath(); c.arc(q[0] - R * 0.3, q[1] - R * 0.35, R * 0.3, 0, TAU); c.fill(); });
  for (let row = 1; row >= 0; row--) { const segs = arr(6, (i) => { const y = (i - 2.6) * 215 + (row % 2 ? 108 : 0), x = -row * 360; poly(c, g([[x - 230, y - 20 - 60, 0], [x + 260, y - 20 - 60, 0], [x + 260, y + 20, 0], [x - 230, y + 20, 0]]), '#14162266'); return bike3({x, y, c: {f: COL[(i + row * 3) % 7], rim: '#3a4150', sp: '#dfe4f2'}, a: 14 * i + 40 * wave(t, 1, i * 0.13), k: 35 + 8 * wave(t, 1, i * 0.13), lean: 0.02 * wave(t, 2, i * 0.2), n: 12}); }).flat(); draw3(c, segs, cm, {hi: 0.5}); }
  c.fillStyle = lg(c, 0, 820, 0, H, [[0, '#1a1c2a00'], [1, '#1a1c2acc']]); c.fillRect(0, 820, W, 260);
};
export const P0801StartGantry: React.FC = () => { useT(); return <Cv draw={draw} />; };
