import React from 'react';
import {H, W, wave} from '../lib';
import {al, arr, Ctx, Cv, iso, lerp, lg, mod, P2, poly, rg, rnd, sh} from './kit1720';

/** Kriterium malam isometrik: jejak cahaya mengelilingi blok bandar. */
const B = rnd(12, 64, (r, i) => ({i: i % 8, j: Math.floor(i / 8), h: 60 + r() * 210, k: r(), w: r()}));
const ring = (q: number, o: number): P2 => { const a = 250 + o, b = 410 + o, rr = 60 + o * 0.5, seg = [2 * (b - rr), (Math.PI / 2) * rr, 2 * (a - rr), (Math.PI / 2) * rr], T = 2 * (seg[0] + seg[1] + seg[2] + seg[3]); let s = mod(q) * T; const C4: [number, number, number][] = [[-b + rr, -a, 0], [b, -a + rr, 1], [b - rr, a, 2], [-b, a - rr, 3]];
  for (let e = 0; e < 4; e++) { const l = e % 2 ? seg[2] : seg[0], [x, y] = C4[e], d = [[1, 0], [0, 1], [-1, 0], [0, -1]][e]; if (s < l) return [x + d[0] * s, y + d[1] * s]; s -= l; if (s < seg[1]) { const th = s / rr, cx = [b - rr, b - rr, -b + rr, -b + rr][e], cy = [-a + rr, a - rr, a - rr, -a + rr][e], a0 = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][e]; return [cx + rr * Math.cos(a0 + th), cy + rr * Math.sin(a0 + th)]; } s -= seg[1]; } return [0, 0]; };
const COL = ['#ffcf5c', '#ff5d8f', '#6ef3ff', '#b78bff', '#ffffff'];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#120c2b'], [1, '#2b1a4f']]); c.fillRect(0, 0, W, H); const P = iso(1040, 560, 1.32);
  const box = (x: number, y: number, w: number, d: number, h: number, col: string, k: number) => { const p = (a: number, b: number, z: number) => P(a, b, z); poly(c, [p(x, y + d, 0), p(x + w, y + d, 0), p(x + w, y + d, h), p(x, y + d, h)], sh(col, -0.12)); poly(c, [p(x + w, y, 0), p(x + w, y + d, 0), p(x + w, y + d, h), p(x + w, y, h)], sh(col, -0.42)); poly(c, [p(x, y, h), p(x + w, y, h), p(x + w, y + d, h), p(x, y + d, h)], sh(col, 0.16));
    const n = Math.floor(h / 24), m = Math.max(2, Math.floor(w / 20)); for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) { const s = Math.sin(a * 12.9 + b * 78.2 + k * 99); if (s > 0.05) { const z = 10 + a * 24, e = x + 7 + b * ((w - 8) / m); poly(c, [p(e, y + d, z), p(e + 8, y + d, z), p(e + 8, y + d, z + 12), p(e, y + d, z + 12)], al('#ffd58a', 0.5 + 0.5 * wave(t, 1, s))); } if (s < -0.2) { const z = 10 + a * 24, e = y + 7 + b * ((d - 8) / m); poly(c, [p(x + w, e, z), p(x + w, e + 8, z), p(x + w, e + 8, z + 12), p(x + w, e, z + 12)], '#ff9a6a88'); } } };
  // blok luar belakang, jalan, blok tengah, blok depan
  for (let g = -900; g <= 900; g += 60) { poly(c, [P(g, -900), P(g, 900)], undefined, '#3a276333', 2, false); poly(c, [P(-900, g), P(900, g)], undefined, '#3a276333', 2, false); }
  const city = (f: (x: number, y: number) => boolean) => B.forEach((b) => { const x = -680 + b.i * 172, y = -620 + b.j * 158; if (f(x, y)) box(x, y, 104, 96, b.h * (y > 300 || x > 440 ? 0.35 : 0.9), b.k > 0.66 ? '#6a4bb0' : b.k > 0.33 ? '#4c3a92' : '#8a4a9e', b.w); });
  city((x, y) => y < -360 || x < -540);
  const road = arr(121, (i) => P(...ring(i / 120, 62))), inn = arr(121, (i) => P(...ring(i / 120, -48))); poly(c, road, '#2c2745', '#6f63a8', 3); poly(c, inn, '#221a44', '#6f63a8', 3);
  const mid = arr(61, (i) => ring(i / 60, 7)); for (let i = 0; i < 60; i += 2) poly(c, [P(...mid[i]), P(...mid[i + 1])], undefined, '#ffffff38', 2, false);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const a = ring(0.155 + j * 0.006, -44 + i * 17.5), b = ring(0.161 + j * 0.006, -44 + i * 17.5), d = ring(0.161 + j * 0.006, -44 + (i + 1) * 17.5), e = ring(0.155 + j * 0.006, -44 + (i + 1) * 17.5); poly(c, [P(...a), P(...b), P(...d), P(...e)], (i + j) % 2 ? '#fff' : '#171226'); }
  const trail = (back: boolean) => { for (let i = 0; i < 20; i++) { const o = -34 + ((i * 37) % 80), lap = 2 + (i % 2), h = i / 20 + t * lap + 0.006 * wave(t, 3, i * 0.13), len = 0.075, col = COL[i % 5]; for (let s = 0; s < 22; s++) { const a = P(...ring(h - (s / 22) * len, o), 10), b = P(...ring(h - ((s + 1) / 22) * len, o), 10); c.strokeStyle = al(col, (1 - s / 22) ** 1.6); c.lineWidth = lerp(5.5, 1.5, s / 22); c.lineCap = 'round'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } const p = P(...ring(h, o), 10); c.fillStyle = rg(c, p[0], p[1], 26, [[0, '#ffffff'], [0.2, al(col, 0.9)], [1, al(col, 0)]]); c.fillRect(p[0] - 26, p[1] - 26, 52, 52); } };
  trail(true); city((x, y) => x > -240 && x < 200 && y > -190 && y < 130); 
  // lampu jalan
  for (let i = 0; i < 24; i++) { const q = ring(i / 24, 84), a = P(q[0], q[1], 0), b = P(q[0], q[1], 52); poly(c, [a, b], undefined, '#a99be0', 3, false); c.fillStyle = rg(c, b[0], b[1], 44, [[0, '#fff1c4'], [0.12, '#ffd27acc'], [1, '#ffb34700']]); c.fillRect(b[0] - 44, b[1] - 44, 88, 88); }
  city((x, y) => !(y < -360 || x < -540) && (y > 320 || x > 500));
};
export const P0809CriteriumNight: React.FC = () => <Cv draw={draw} />;
