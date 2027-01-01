import React from 'react';
import {H, TAU, W} from '../lib';
import {bit, Cv, el, fillAll, lg, mk, mod, poly, put, rg, rr, sm} from './C0001TissueSquares';

/** Penebuk kertas meja: tuas menekan, bulatan kecil gugur ke timbunan. */
const K = ['#e63a3a', '#ffffff', '#2f6fd0', '#ffcf3f'], N = 4;
const PL = mk(330, 551, (r) => { const a = (r() + r() - 1); return {x: 640 + a * 330, y: 0, h: r(), c: K[Math.floor(r() * 4)], a: r() * 1.2 - 0.6, q: r()}; }).map((o) => ({...o, y: 962 - o.h * 118 * Math.max(0, 1 - ((o.x - 640) / 335) ** 2)})).sort((a, b) => a.y - b.y);
const F = mk(150, 552, (r, i) => ({n: i % N, d: 0.02 + r() * 0.16, x: (i % 2 ? 578 : 742) + (r() - 0.5) * 60, vx: (r() - 0.5) * 240, c: K[Math.floor(r() * 4)], a: r() * TAU, f: 1 + Math.floor(r() * 3), y1: 850 + r() * 110}));
export const C0055HolePunch: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, W, 0, '#9fd0e8', '#b9def0')); k.fillStyle = '#8cc4e0'; for (let i = 0; i < 5; i++) { k.save(); k.translate(1500, 330); k.rotate(i * 0.5); k.restore(); } el(k, 1480, 420, 330, 330, '#b9e0f1'); el(k, 1480, 420, 230, 230, '#c9e9f6'); k.fillStyle = '#f5efe4'; k.fillRect(0, 880, W, 200); k.fillStyle = '#e2d8c6'; k.fillRect(0, 880, W, 8); k.save(); k.translate(660, 965); k.scale(1, 0.1); el(k, 0, 0, 640, 640, rg(k, 0, 0, 640, 'rgba(80,60,40,.45)', 'rgba(80,60,40,0)')); k.restore(); });
  PL.forEach((o) => { bit(c, o.x, o.y + 3, 0, 1.0 + o.a * 0.3, 17, '#6b5a48', 1, 0.3); bit(c, o.x, o.y, 0, 1.0 + o.a * 0.35, 17, o.c, 1); });
  const pr = (q: number) => sm(0.28, 0.42, q) * (1 - sm(0.5, 0.78, q)), q0 = mod(t * N), p = pr(q0), sheet = ['#e63a3a', '#2f6fd0', '#ffcf3f', '#ffffff'];
  for (const o of F) { const s = (mod(t * N - o.n - 0.4 + 0, N)) / N - o.d * 0.25, u = s / 0.42; if (u < 0 || u > 1) continue; const y = 742 + (o.y1 - 742) * Math.min(1, (u / 0.55) ** 2) - (u > 0.55 ? 26 * Math.sin(Math.min(1, (u - 0.55) / 0.2) * Math.PI) : 0); bit(c, o.x + o.vx * Math.min(u, 0.75), y, o.a * (1 - Math.min(1, u / 0.75)), 1.05 + TAU * o.f * (1 - Math.min(1, u / 0.75)), 17, sheet[(o.n) % 4], 1, 1 - sm(0.85, 1, u)); }
  // tapak
  rr(c, 300, 690, 760, 54, 16, lg(c, 0, 690, 0, 744, '#4b5563', '#1f2937')); c.fillStyle = '#111827'; c.fillRect(548, 690, 62, 54); c.fillRect(712, 690, 62, 54);
  // helaian kertas masuk, berganti setiap tebukan
  for (const k of [0, 1]) { const i = mod(Math.floor(t * N) + k, N), m = k ? sm(0.8, 1, q0) : 0, x = k ? -900 + 900 * m : 940 * sm(0.8, 1, q0) * 1.6; if (k && m === 0) continue; const pc = !k && q0 > 0.42; c.fillStyle = sheet[i]; c.fillRect(190 + x, 664, 640, 10); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(190 + x, 671, 640, 3); if (pc) { c.fillStyle = '#0b1220'; c.fillRect(562 + x, 663, 34, 12); c.fillRect(726 + x, 663, 34, 12); } }
  // penebuk menegak
  for (const x of [579, 743]) { rr(c, x - 17, 556 + p * 92, 34, 112, 4, lg(c, x - 17, 0, x + 17, 0, '#8d99a6', '#f5f8fa', '#7c8794')); c.strokeStyle = '#5a6673'; c.lineWidth = 6; for (let i = 0; i < 5; i++) { const y = 572 + p * 92 + (i * (86 - p * 52)) / 5; c.beginPath(); c.moveTo(x - 27, y); c.lineTo(x + 27, y + 8); c.stroke(); } }
  poly(c, [[430, 744], [430, 520], [486, 470], [520, 470], [520, 744]], '#2b3544'); rr(c, 500, 604, 320, 34, 8, '#374253');
  // tuas
  c.save(); c.translate(478, 510); c.rotate(-0.34 + p * 0.3); c.beginPath(); c.moveTo(-34, -34); c.quadraticCurveTo(0, -62, 60, -58); c.lineTo(640, -30); c.quadraticCurveTo(690, -22, 690, 6); c.quadraticCurveTo(690, 34, 640, 34); c.lineTo(40, 40); c.quadraticCurveTo(-34, 40, -34, -34); c.fillStyle = lg(c, 0, -60, 0, 42, '#ff7a6e', '#e63a3a', '#a81f24'); c.fill(); rr(c, 420, -25, 240, 16, 8, 'rgba(255,255,255,.4)'); el(c, 0, 0, 22, 22, '#dfe5ea'); el(c, 0, 0, 9, 9, '#7c8794'); c.restore();
}} />;
