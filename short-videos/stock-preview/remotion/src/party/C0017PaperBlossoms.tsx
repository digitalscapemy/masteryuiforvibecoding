import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, el, fillAll, mod, put, rg, sh, sm, X} from './C0001TissueSquares';

/** Bunga kertas lima kelopak terbang ke arah kamera dari titik lenyap. */
const C = ['#e0218a', '#ff7a2f', '#ffffff', '#ff5fa8', '#ffb03b'], r = mulberry32(171);
const A = Array.from({length: 120}, () => { const a = r() * TAU, d = 0.34 + r() * 1.25; return {x: Math.cos(a) * d * 1.5, y: Math.sin(a) * d, z: r(), a: r() * TAU, k: r() < 0.5 ? 1 : -1, c: C[Math.floor(r() * 5)], s: 0.75 + r() * 0.6, t: r()}; });
const fl = (c: X, col: string, l: number) => { for (let i = 0; i < 5; i++) { c.save(); c.rotate((i * TAU) / 5); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-38, -28, -36, -84, -9, -88); c.lineTo(0, -78); c.lineTo(9, -88); c.bezierCurveTo(36, -84, 38, -28, 0, 0); c.fillStyle = sh(col, l * (i % 2 ? 0.16 : 0) - (i % 2 ? 0 : 0.05)); c.fill(); c.strokeStyle = sh(col, -0.2, 0.6); c.lineWidth = 2; c.beginPath(); c.moveTo(0, -12); c.lineTo(0, -60); c.stroke(); c.restore(); } el(c, 0, 0, 15, 15, '#ffd94a'); el(c, 2, 2, 8, 8, '#e9a416'); };
export const C0017PaperBlossoms: React.FC = () => <Cv d={(c, t) => {
  const vx = W / 2 + 30 * wave(t, 1), vy = H / 2 + 20 * wave(t, 1, 0.25);
  put(c, 'b', (k) => fillAll(k, '#fff7f8'));
  for (let i = 0; i < 9; i++) { const z = mod((i + 8 * t) / 9), f = 0.16 / (1.06 - z), R = 560 * f * 3.2; c.beginPath(); for (let j = 0; j <= 40; j++) { const a = (j / 40) * TAU, q = R * (1 + 0.06 * Math.cos(a * 10)); c.lineTo(vx + q * 1.35 * Math.cos(a), vy + q * Math.sin(a)); } c.closePath(); c.lineWidth = 46 * f * 2.4; c.strokeStyle = `rgba(247,205,220,${0.75 * sm(0, 0.25, z) * (1 - sm(0.85, 1, z))})`; c.stroke(); }
  el(c, vx, vy, 420, 300, rg(c, vx, vy, 420, 'rgba(255,255,255,1)', 'rgba(255,255,255,0)'));
  const L = A.map((o) => ({...o, q: mod(o.z + t)})).sort((a, b) => a.q - b.q);
  for (const o of L) { const f = 0.15 / (1.04 - o.q), x = vx + o.x * f * 1150, y = vy + o.y * f * 1150, s = f * 1.25 * o.s, al = sm(0.02, 0.3, o.q) * (1 - sm(0.9, 0.985, o.q)); if (x < -400 || x > W + 400 || y < -400 || y > H + 400) continue; for (const sd of [1, 0]) { c.save(); c.translate(x + sd * 26 * s, y + sd * 34 * s); c.rotate(o.a + o.k * TAU * t); c.scale(s, s * (0.72 + 0.28 * Math.cos(TAU * (t + o.t)))); if (sd) { c.globalAlpha = 0.13 * al; for (let i = 0; i < 5; i++) { c.save(); c.rotate((i * TAU) / 5); el(c, 0, -50, 30, 42, '#8a2050'); c.restore(); } } else { c.globalAlpha = al; fl(c, o.c, 1); } c.restore(); } }
  c.globalAlpha = 1;
}} />;
