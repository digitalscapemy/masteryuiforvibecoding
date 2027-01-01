import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {rgba, Cv, hold, mix, sprite, word} from './kit0104';
/** Manik gula atas aising merah jambu: berselerak lalu berkumpul jadi 2028. */
const G = word({y: 300, h: 430, font: 'round', gap: 44}), r0 = mulberry32(11), C = ['#ffffff', '#ffd23f', '#3bceac', '#4d6bff', '#ff5d3b', '#9b5de5'];
const S = G.flatMap((g) => g.pts(9).flatMap((p) => [0, 1, 2].map(() => { const k = (r0() - 0.5) * 92; return {x: p.x - Math.sin(p.a) * k, y: p.y + Math.cos(p.a) * k, a: r0() * TAU, c: C[Math.floor(r0() * 6)], X: r0() * W, Y: r0() * H, d: r0() * 0.1, sp: Math.floor(r0() * 3) - 1}; })));
const BGS = Array.from({length: 130}, () => ({x: r0() * W, y: r0() * H, a: r0() * 6, c: C[Math.floor(r0() * 6)]})).filter((p) => p.y < 190 || p.y > 850);
const cap = (c: CanvasRenderingContext2D, x: number, y: number, a: number, col: string, z = 0) => { const dx = Math.cos(a) * 9, dy = Math.sin(a) * 9; c.strokeStyle = 'rgba(150,20,80,.35)'; c.lineWidth = 10; c.beginPath(); c.moveTo(x - dx + 3 + z, y - dy + 5 + z); c.lineTo(x + dx + 3 + z, y + dy + 5 + z); c.stroke(); c.strokeStyle = col; c.beginPath(); c.moveTo(x - dx, y - dy); c.lineTo(x + dx, y + dy); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - dx - 1, y - dy - 2.5); c.lineTo(x + dx - 1, y + dy - 2.5); c.stroke(); };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.drawImage(sprite('ic11', W, H, (x) => { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#ff9dc4'); g.addColorStop(1, '#ff6fa8'); x.fillStyle = g; x.fillRect(0, 0, W, H); for (let i = 0; i < 15; i++) { const y = i * 82 - 30; const q = x.createLinearGradient(0, y - 40, 0, y + 60); q.addColorStop(0, 'rgba(255,255,255,.34)'); q.addColorStop(0.35, 'rgba(255,255,255,.04)'); q.addColorStop(1, 'rgba(190,30,100,.25)'); x.fillStyle = q; x.beginPath(); x.moveTo(0, y); for (let k = 0; k <= 48; k++) x.lineTo(k * 40, y + 20 * Math.sin(k * 0.33 + i * 1.3)); for (let k = 48; k >= 0; k--) x.lineTo(k * 40, y + 84 + 20 * Math.sin(k * 0.33 + (i + 1) * 1.3)); x.fill(); } }), 0, 0, W, H);
  c.lineCap = 'round'; for (const b of BGS) cap(c, b.x, b.y, b.a + wave(t, 1, b.x / 900) * 0.25, b.c);
  for (const s of S) { const k = hold(t, 0.2 + s.d, 0.38 + s.d, 0.58 + s.d, 0.84 + s.d), sw = k * Math.sin(k * Math.PI) * 160; cap(c, mix(s.x, s.X, k) + Math.cos(s.a + t * TAU) * sw, mix(s.y, s.Y, k) + Math.sin(s.a + t * TAU) * sw, s.a + k * 5 * s.sp + 0.12 * wave(t, 2, s.d * 8), s.c, k * 6); }
};
export const N0011SprinkleIcing: React.FC = () => <Cv draw={draw} />;
