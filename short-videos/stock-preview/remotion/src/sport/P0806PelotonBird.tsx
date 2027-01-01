import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {arr, Ctx, Cv, lerp, mod, P2, rnd, sh, sm, topBike} from './kit1720';

/** Peloton dari atas: berlian -> anak panah -> dua barisan, di antara ladang kanola. */
const dia: P2[] = [], row = [1, 2, 3, 4, 3, 2, 1]; row.forEach((n, r) => arr(n, (i) => dia.push([(3 - r) * 118, (i - (n - 1) / 2) * 92])));
const arrow: P2[] = arr(16, (i) => (i < 9 ? [330 - Math.abs(Math.ceil(i / 2)) * 92, (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 50] : [210 - (i - 8) * 92, 0]) as P2), two: P2[] = arr(16, (i) => [(3.5 - Math.floor(i / 2)) * 118, i % 2 ? 62 : -62] as P2);
const COL = ['#e63946', '#ffffff', '#1d6fb8', '#ff8c42', '#22a06b', '#7b4bb7', '#f25c9a', '#111827'];
const FL = rnd(5, 900, (r) => ({x: r() * 2400, y: r(), s: 3 + r() * 6, c: r()}));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#e9b91f'; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 540); c.rotate(-0.16); c.translate(-960, -540); const P = 2400, sc = t * P * 2;
  for (let i = 0; i < 2; i++) for (const k of [0, 1]) { const y = k ? 760 : -260; for (let j = 0; j < 12; j++) { c.fillStyle = j % 2 ? '#f2c832' : '#e3ae16'; c.fillRect(-400, y + j * 48, 2900, 48); } }
  for (const f of FL) { const x = mod(f.x - sc, P) - 240, y = f.y < 0.5 ? -250 + f.y * 2 * 560 : 770 + (f.y - 0.5) * 2 * 560; c.fillStyle = f.c > 0.7 ? '#8fae2b' : f.c > 0.35 ? '#ffe374' : '#d79d0e'; c.beginPath(); c.arc(x, y, f.s, 0, TAU); c.fill(); }
  for (let i = 0; i < 9; i++) { const x = mod(i * 800 - sc, P) - 300 + (i % 3) * 20; if (i < 3) { for (const s of [0, 1]) { c.fillStyle = '#00000030'; c.beginPath(); c.arc(x + 300 * s + 26, (s ? 850 : 226) + 30, 62, 0, TAU); c.fill(); for (let q = 0; q < 7; q++) { const a = (q / 7) * TAU; c.fillStyle = q % 2 ? '#4f8a3a' : '#3d7230'; c.beginPath(); c.arc(x + 300 * s + Math.cos(a) * 30, (s ? 850 : 226) + Math.sin(a) * 30, 36, 0, TAU); c.fill(); } c.fillStyle = '#6aa84f'; c.beginPath(); c.arc(x + 300 * s - 10, (s ? 850 : 226) - 12, 30, 0, TAU); c.fill(); } } }
  c.fillStyle = '#7ea23c'; c.fillRect(-400, 300, 2900, 480); c.fillStyle = '#555c68'; c.fillRect(-400, 326, 2900, 428); c.fillStyle = '#4c535e'; c.fillRect(-400, 326, 2900, 60);
  c.fillStyle = '#f4f4f0'; c.fillRect(-400, 338, 2900, 6); c.fillRect(-400, 736, 2900, 6); for (let i = 0; i < 16; i++) { c.fillRect(mod(i * 200 - sc, 3200) - 400, 536, 96, 8); }
  const p = t * 3, k = [sm(0.45, 0.95, p) , sm(1.45, 1.95, p), sm(2.45, 2.95, p)];
  const pos = dia.map((d, i) => { const a = arrow[i], b = two[i]; let q: P2 = [lerp(d[0], a[0], k[0]), lerp(d[1], a[1], k[0])]; q = [lerp(q[0], b[0], k[1]), lerp(q[1], b[1], k[1])]; return [lerp(q[0], d[0], k[2]), lerp(q[1], d[1], k[2])] as P2; });
  const pv = (i: number) => 960 + pos[i][0] * 1.72 + 14 * wave(t, 2, i * 0.137), ph = (i: number) => 540 + pos[i][1] * 1.0 + 5 * wave(t, 3, i * 0.21);
  pos.forEach((_, i) => topBike(c, pv(i), ph(i), 0.02 * wave(t, 3, i * 0.21 + 0.25), 0.42, {f: COL[i % 8], shadow: '#1c202866', sd: [14, 20], seat: sh(COL[i % 8], -0.6)}));
  c.restore();
};
export const P0806PelotonBird: React.FC = () => <Cv draw={draw} />;
