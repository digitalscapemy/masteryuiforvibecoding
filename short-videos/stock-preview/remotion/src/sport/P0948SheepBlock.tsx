import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {al, Ctx, Cv, lerp, mix, mod, rnd, topBike} from './kit1720';

/** Tegak atas: kawanan biri-biri gebu mengalir di jalan luar bandar mengelilingi basikal yang berhenti. */
const bx = 960, by = 560;
const sheep = (c: Ctx, x: number, y: number, a: number, s: number, t: number, p: number, blk: boolean) => {
  const w = wave(t, 10, p), R = (u: number, v: number): [number, number] => [x + s * (u * Math.cos(a) - v * Math.sin(a)), y + s * (u * Math.sin(a) + v * Math.cos(a))], W0 = blk ? '#4a4048' : '#fffaf0', W2 = blk ? '#362e35' : '#e4dccb', F = blk ? '#201a20' : '#4a3d42';
  c.fillStyle = 'rgba(40,50,30,0.3)'; c.beginPath(); c.ellipse(x + 15, y + 21, 62 * s, 43 * s, a, 0, TAU); c.fill();
  c.fillStyle = F; for (const [u, v, q] of [[34, 31, 1], [34, -31, -1], [-34, 31, -1], [-34, -31, 1]] as const) { const e = R(u + 11 * w * q, v); c.beginPath(); c.ellipse(e[0], e[1], 12 * s, 7 * s, a, 0, TAU); c.fill(); }
  c.fillStyle = W2; for (let i = 0; i < 12; i++) { const b = (i / 12) * TAU, e = R(50 * Math.cos(b), 33 * Math.sin(b)); c.beginPath(); c.arc(e[0], e[1], 17 * s, 0, TAU); c.fill(); }
  c.fillStyle = W0; for (let i = 0; i < 10; i++) { const b = (i / 10) * TAU + 0.3, e = R(39 * Math.cos(b) - 2, 23 * Math.sin(b) - 2); c.beginPath(); c.arc(e[0] - 2, e[1] - 3, 17 * s, 0, TAU); c.fill(); } const m = R(0, 0); c.beginPath(); c.ellipse(m[0] - 2, m[1] - 3, 36 * s, 22 * s, a, 0, TAU); c.fill();
  c.strokeStyle = W2; c.lineWidth = 2.6 * s; for (let i = 0; i < 6; i++) { const e = R(-30 + (i % 3) * 26, i < 3 ? -12 : 12); c.beginPath(); c.arc(e[0], e[1], 7 * s, a, a + 4); c.stroke(); }
  const hx = 62 + 4 * w, hy = 5 * wave(t, 5, p * 1.7), h = R(hx, hy); c.fillStyle = F; for (const v of [-1, 1]) { const e = R(hx - 7, hy + v * 18); c.beginPath(); c.ellipse(e[0], e[1], 12 * s, 6 * s, a + v * 1.1, 0, TAU); c.fill(); } c.beginPath(); c.ellipse(h[0], h[1], 21 * s, 13.5 * s, a, 0, TAU); c.fill(); c.fillStyle = W0; const k = R(hx - 12, hy); c.beginPath(); c.arc(k[0], k[1], 11 * s, 0, TAU); c.fill(); };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#7fb552'; c.fillRect(0, 0, 1920, 1080);
  rnd(3, 520, (r, i) => { const x = r() * 1920, y = r() * 1080; c.strokeStyle = ['#6aa043', '#9acc6a', '#5c9139'][i % 3]; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5 + 4 * wave(t, 2, x / 1900), y - 15); c.moveTo(x + 5, y); c.lineTo(x + 10 + 4 * wave(t, 2, x / 1900), y - 12); c.stroke(); });
  rnd(4, 46, (r, i) => { const x = r() * 1920, y = i % 2 ? r() * 200 : 890 + r() * 190; c.fillStyle = i % 3 ? '#fff' : '#ffd84a'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(x + 7 * Math.cos(k * 1.257), y + 7 * Math.sin(k * 1.257), 5, 0, TAU); c.fill(); } c.fillStyle = '#f2a93c'; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); });
  /* jalan dan pagar batu */
  c.fillStyle = '#b9ad98'; c.fillRect(0, 262, 1920, 596); c.fillStyle = '#8f8a86'; c.fillRect(0, 280, 1920, 560); c.strokeStyle = '#f2ead8'; c.lineWidth = 9; c.setLineDash([70, 56]); c.beginPath(); c.moveTo(0, 560); c.lineTo(1920, 560); c.stroke(); c.setLineDash([]); rnd(6, 260, (r) => { c.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'; c.beginPath(); c.arc(r() * 1920, 284 + r() * 552, 2 + r() * 3, 0, TAU); c.fill(); });
  for (const y of [222, 900]) { c.fillStyle = 'rgba(40,50,30,0.3)'; c.fillRect(0, y - 8, 1920, 42); rnd(Math.round(y), 84, (r, i) => { const x = (i % 42) * 47 + r() * 10 - 10, yy = y - 13 + Math.floor(i / 42) * 21; c.fillStyle = mix('#8d8a84', '#cfc9bd', r()); c.beginPath(); c.roundRect(x, yy, 40 + r() * 8, 20, 8); c.fill(); }); }
  /* aliran biri-biri */
  const L: {x: number; y: number; a: number; s: number; p: number; b: boolean}[] = [];
  const pos = (lane: number, q: number): [number, number] => { const x = lerp(-240, 2160, q), y0 = 330 + lane * 77, d = y0 - by, near = Math.exp(-(((x - bx) / 330) ** 2)), side = d < 0 ? -1 : 1, want = Math.max(Math.abs(d), 128 + Math.abs(d) * 0.52); return [x, by + side * lerp(Math.abs(d), want, near)]; };
  rnd(8, 7, (r, l) => { const off = r(), n = 11; for (let i = 0; i < n; i++) { const j = mod(i * 0.618 + l * 0.37), u = (i + off + 0.35 * j) / n, q = mod(u + t + 0.006 * wave(t, 3, j)), A = pos(l, q), B = pos(l, q + 0.006); L.push({x: A[0], y: A[1] + 9 * wave(t, 2, j), a: Math.atan2(B[1] - A[1], B[0] - A[0]) + 0.07 * wave(t, 5, j), s: 0.92 + 0.16 * j, p: j, b: (i * 3 + l * 5) % 17 === 0}); } });
  topBike(c, bx, by, 0.05, 0.92, {f: '#e8472f', tire: '#26282f', seat: '#26282f', bar: '#26282f', shadow: 'rgba(30,30,30,0.35)', sd: [15, 22]});
  c.strokeStyle = al('#ffffff', 0.9); c.lineWidth = 5; for (let i = 0; i < 2; i++) { const q = mod(t * 6 + i / 2); c.globalAlpha = (1 - q) * 0.8; c.beginPath(); c.arc(bx + 112, by, 24 + q * 60, -0.9, 0.9); c.stroke(); } c.globalAlpha = 1;
  L.sort((a, b) => a.y - b.y).forEach((o) => sheep(c, o.x, o.y, o.a, o.s, t, o.p, o.b));
};
export const P0948SheepBlock: React.FC = () => <AbsoluteFill><Cv draw={draw} s={1.5} /></AbsoluteFill>;
