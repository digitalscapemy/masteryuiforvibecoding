import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {cl, Cv, el, fillAll, grain, lg, poly, put, rg} from './C0001TissueSquares';

/** Tingkap bulat kaca warna: serpihan keluar dari pusat dan kembali. */
const CX = 1180, CY = 540, r = mulberry32(391), C = [[214, 30, 62], [24, 78, 190], [245, 168, 32], [18, 150, 128], [150, 60, 170], [250, 225, 190]];
const A: {p: number[][]; c: number[]; cx: number; cy: number; d: number; a: number; n: number}[] = [];
const RI = [70, 165, 270, 385, 500]; for (let j = 0; j < 4; j++) { const n = [8, 14, 20, 26][j], of = j * 0.2; for (let i = 0; i < n; i++) { const a0 = ((i + of) / n) * TAU, a1 = ((i + 1 + of) / n) * TAU, w = (r() - 0.5) * 0.16, k = r(); const pt = (R: number, a: number) => [R * Math.cos(a), R * Math.sin(a)]; const q = k < 0.55 ? [[pt(RI[j], a0), pt(RI[j + 1], a0 + w), pt(RI[j + 1], a1)], [pt(RI[j], a0), pt(RI[j + 1], a1), pt(RI[j], a1)]] : [[pt(RI[j], a0), pt(RI[j + 1], a0), pt(RI[j + 1], a1), pt(RI[j], a1)]]; q.forEach((p) => { const cx = p.reduce((s, e) => s + e[0], 0) / p.length, cy = p.reduce((s, e) => s + e[1], 0) / p.length; A.push({p, c: C[Math.floor(r() * 6)], cx, cy, d: Math.hypot(cx, cy), a: Math.atan2(cy, cx), n: (r() - 0.5) * 1.1}); }); } }
export const C0039StainedShards: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, W, H, '#3d3a44', '#26232d', '#17151c')); const q = mulberry32(4); for (let j = 0; j < 12; j++) for (let i = -1; i < 12; i++) { k.fillStyle = `rgba(255,255,255,${q() * 0.045})`; k.fillRect(i * 190 + (j % 2) * 95 + 3, j * 94 + 3, 184, 88); } grain(k, 0.1); el(k, CX, CY, 566, 566, '#0d0c11'); });
  const gx = CX + 250 * wave(t, 1), gy = CY - 120 + 110 * wave(t, 1, 0.25);
  el(c, CX, CY, 540, 540, rg(c, gx, gy, 980, '#fffbe8', '#f6d9a0', '#8a6a7a'));
  for (const o of A) {
    const e = (0.5 - 0.5 * Math.cos(TAU * (t - o.d / 2600))) ** 1.5, k = e * (28 + o.d * 0.1), rot = o.n * e * 0.5, cs = Math.cos(rot), sn = Math.sin(rot), sc = 0.985 - 0.12 * e, lx = CX + o.cx + k * Math.cos(o.a), ly = CY + o.cy + k * Math.sin(o.a), l = cl(1.12 - Math.hypot(lx - gx, ly - gy) / 900, 0.25, 1.1);
    const Q = o.p.map(([x, y]) => { const u = (x - o.cx) * sc, v = (y - o.cy) * sc; return [lx + u * cs - v * sn, ly + u * sn + v * cs]; }), f = (m: number, a: number) => `rgba(${o.c.map((v) => Math.round(Math.min(255, v * l * m + 50 * Math.max(0, l - 0.8)))).join(',')},${a})`;
    poly(c, Q, lg(c, Q[0][0], Q[0][1], Q[2][0], Q[2][1], f(1.25, 0.9), f(0.95, 0.95), f(0.75, 0.95))); c.lineWidth = 8; c.strokeStyle = '#15131a'; c.stroke(); c.lineWidth = 1.6; c.strokeStyle = 'rgba(190,190,210,.4)'; c.stroke();
  }
  el(c, CX, CY, 62, 62, rg(c, CX - 14, CY - 16, 74, '#fff3c4', '#ffb52e', '#b85f10')); c.lineWidth = 9; c.strokeStyle = '#15131a'; c.stroke();
  for (const [R, w, s] of [[548, 34, '#23202a'], [548, 20, '#4d4855'], [532, 3, '#8d8798']] as const) { c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.lineWidth = w; c.strokeStyle = s; c.stroke(); }
  // pantulan warna di dinding kiri
  C.slice(0, 5).forEach((q, i) => { const x = 90 + i * 110 + 30 * wave(t, 1, i * 0.1), y = 820 + 60 * Math.sin(i * 2) + 20 * wave(t, 1, 0.3), R = 190; el(c, x, y, R, R, rg(c, x, y, R, `rgba(${q.join(',')},.3)`, `rgba(${q.join(',')},0)`)); });
}} />;
