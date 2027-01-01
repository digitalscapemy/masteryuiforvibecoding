import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, el, fillAll, flip, lg, mod, put, rg, sh, sm} from './C0001TissueSquares';

/** Puting beliung kertas: helaian mengorbit paksi yang meliuk. */
const C = ['#ff8a2a', '#ffc928', '#2f7fe0', '#ffffff', '#f2513f'], r = mulberry32(261);
const A = Array.from({length: 1250}, () => ({u: r(), a: r() * TAU, k: 2 + Math.floor(r() * 3), w: 0.72 + r() * 0.5, c: C[Math.floor(r() * 5)], s: 6 + r() * 9, t: 2 + Math.floor(r() * 5), q: r(), sq: r() < 0.6}));
const G = Array.from({length: 120}, () => ({a: r() * TAU, d: 90 + r() * 560, p: r(), c: C[Math.floor(r() * 5)], s: 6 + r() * 8}));
export const C0026TornadoFunnel: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#3a6ea8', '#8fbbd8', '#f6e3bd')); k.fillStyle = lg(k, 0, 850, 0, H, '#e9c98f', '#cf9f5c'); k.fillRect(0, 850, W, H); for (let i = 0; i < 70; i++) { k.fillStyle = `rgba(150,100,50,${0.05 + 0.1 * (i / 70)})`; k.fillRect(0, 852 + i * i * 0.05, W, 1.5 + i * 0.03); } el(k, 1500, 260, 700, 700, rg(k, 1500, 260, 700, 'rgba(255,255,255,.35)', 'rgba(255,255,255,0)')); });
  const ax = (u: number) => 600 + 150 * u * Math.sin(u * 3.4 - TAU * t) + 70 * wave(t, 1, 0.2) * (1 - u), yy = (u: number) => 965 - u * 1040, R = (u: number) => 26 + 350 * u ** 1.55;
  c.save(); c.translate(ax(0), 972); c.scale(1, 0.2); el(c, 0, 0, 430, 430, rg(c, 0, 0, 430, 'rgba(110,60,20,.5)', 'rgba(110,60,20,0)')); c.restore();
  for (const g of G) { const a = g.a - TAU * (t + 0), q = mod(g.p + t), d = g.d * (1 - q * 0.9); flip(c, ax(0) + d * Math.cos(a - q * 4), 975 + d * 0.2 * Math.sin(a - q * 4) - 50 * sm(0.7, 1, q), g.a, TAU * 2 * q, 0, sm(0, 0.1, q) * (1 - sm(0.9, 1, q)), () => { c.fillStyle = g.c; c.fillRect(-g.s, -g.s * 0.7, g.s * 2, g.s * 1.4); }); }
  const L = A.map((o) => { const u = mod(o.u + t), a = o.a + TAU * (o.k + 2) * t * 1 + u * 7; return {o, u, a, d: Math.sin(a)}; }).sort((p, q) => p.d - q.d);
  let mid = false; for (const {o, u, a, d} of L) { if (!mid && d > 0) { mid = true; for (let i = 0; i < 24; i++) { const v = i / 24; c.save(); c.translate(ax(v), yy(v)); c.scale(1, 0.24); el(c, 0, 0, R(v) * 0.85, R(v) * 0.85, 'rgba(255,240,215,.05)'); c.restore(); } } const x = ax(u) + R(u) * o.w * Math.cos(a), y = yy(u) + R(u) * o.w * 0.24 * d, al = sm(0, 0.05, u) * (1 - sm(0.93, 1, u)); c.globalAlpha = al; flip(c, x, y, a + o.q * 6, TAU * (o.t * t + o.q), 0, 0.75 + 0.3 * d + 0.35 * u, () => { c.fillStyle = sh(o.c, d * 0.12 - 0.16 * (1 - (d + 1) / 2)); if (o.sq) c.fillRect(-o.s, -o.s * 0.65, o.s * 2, o.s * 1.3); else { c.beginPath(); c.arc(0, 0, o.s * 0.8, 0, TAU); c.fill(); } }); }
  c.globalAlpha = 1;
}} />;
