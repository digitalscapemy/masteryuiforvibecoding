import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx} from '../ramadan/M201CompassConstruct';
import {E, glow, rad, Scene} from './K201ParcelFold';

/** Medan aliran garis: ribuan serat serunding keemasan berpusar mengelilingi kuali gelap. */
const CX = 960, CY = 540, r0 = mulberry32(73), N = 1150, F = Array.from({length: N}, (_, i) => ({q: 0.16 + 0.84 * Math.sqrt((i + 0.5) / N), a: r0() * TAU, l: 0.2 + r0() * 0.4, k: 1, c: r0(), w: 1.6 + r0() * 3.2, p: r0(), d: r0() < 0.15}));
const COL = ['#5a2a0e', '#8a4a18', '#b8702a', '#dc9a3e', '#f3c266', '#ffe3a0'];
const pos = (q: number, a: number, t: number): [number, number] => { const R0 = 60 + q * 900, n = 0.06 * Math.sin(3 * a + 5 * q + TAU * t) + 0.03 * Math.sin(5 * a - 4 * q - TAU * t) + 0.02 * Math.sin(2 * a + 6 * q + TAU * 2 * t), r = R0 * (1 + n); return [CX + Math.cos(a + q * 2.2) * r * 1.12, CY + Math.sin(a + q * 2.2) * r * 0.86]; };
const st = (g: Ctx) => { g.fillStyle = rad(g, CX, CY, 1150, '#2a160a', '#1b0d06', '#0b0503'); g.fillRect(0, 0, W, H); };
const dr = (g: Ctx, t: number) => {
  glow(g, CX, CY, 900, '255,160,60', 0.24 + 0.04 * wave(t, 2)); g.lineCap = 'round'; for (let pass = 0; pass < 2; pass++) for (const f of F) { const a0 = f.a - t * TAU * f.k * (f.d ? -1 : 1) , sh = 0.5 + 0.5 * Math.sin(3 * a0 + 5 * f.q + 1.2 + TAU * t), ix = Math.max(0, Math.min(5, Math.floor(f.c * 2.4 + sh * 3.6))); g.strokeStyle = pass ? COL[ix] : 'rgba(10,3,0,0.55)'; g.lineWidth = pass ? f.w : f.w + 3; g.beginPath(); for (let i = 0; i <= 9; i++) { const u = i / 9, cu = 0.007 * Math.sin(u * 4 + f.p * 9), [x, y] = pos(f.q + cu, a0 + u * f.l * (1.7 - f.q), t); i ? g.lineTo(x + (pass ? 0 : 3), y + (pass ? 0 : 5)) : g.moveTo(x + (pass ? 0 : 3), y + (pass ? 0 : 5)); } g.stroke(); }
  g.fillStyle = rad(g, CX, CY, 330, 'rgba(20,9,3,0.94)', [0.55, 'rgba(20,9,3,0.8)'], 'rgba(20,9,3,0)'); g.fillRect(CX - 330, CY - 330, 660, 660); for (let i = 0; i < 60; i++) { const f = F[i * 17], a = f.a - t * TAU, [x, y] = pos(f.q * 0.9 + 0.08, a, t), k = 0.5 + 0.5 * wave(t, 2 + (i % 3), f.p); glow(g, x, y, 24, '255,220,140', 0.7 * k); E(g, x, y, 2.6 * k + 1, 2.6 * k + 1, '#fff2cc'); } g.fillStyle = rad(g, CX, CY, 1200, 'rgba(8,3,0,0)', [0.62, 'rgba(8,3,0,0)'], 'rgba(8,3,0,0.75)'); g.fillRect(0, 0, W, H);
};
export const K282SerundingThreads: React.FC = () => <Scene st={st} dr={dr} grain={0.05} />;
