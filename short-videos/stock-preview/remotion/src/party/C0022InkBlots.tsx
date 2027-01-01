import React from 'react';
import {H, mulberry32, TAU} from '../lib';
import {W} from '../lib';
import {Cv, edge, el, fillAll, grain, mod, put, sm, X} from './C0001TissueSquares';

/** Titisan cat air mekar atas kertas, kering dan pudar; campuran multiply. */
const C = ['22,160,214', '226,44,130', '250,196,30', '110,84,190'], r = mulberry32(221);
const blot = (k: X, rgb: string, sd: number) => { const q = mulberry32(sd), f = [3, 5, 7, 11].map((n) => [n, q() * 9, 0.1 / Math.sqrt(n) * (0.5 + q())]); const ed = (R: number) => { k.beginPath(); for (let i = 0; i <= 160; i++) { const a = (i / 160) * TAU, d = R * (1 + f.reduce((s, [n, p, m]) => s + m * Math.sin(n * a + p), 0)); k.lineTo(200 + d * Math.cos(a), 200 + d * Math.sin(a)); } k.closePath(); }; for (let i = 0; i < 7; i++) { ed(160 - i * 3); k.fillStyle = `rgba(${rgb},.075)`; k.fill(); } ed(160); const g = k.createRadialGradient(170, 170, 20, 200, 200, 175); g.addColorStop(0, `rgba(${rgb},.02)`); g.addColorStop(0.75, `rgba(${rgb},.16)`); g.addColorStop(1, `rgba(${rgb},.42)`); k.fillStyle = g; k.fill(); k.strokeStyle = `rgba(${rgb},.35)`; k.lineWidth = 2.5; k.stroke(); for (let i = 0; i < 16; i++) { const a = q() * TAU, d = 172 + q() * 24, s = 1.5 + q() * 6; el(k, 200 + d * Math.cos(a), 200 + d * Math.sin(a), s, s, `rgba(${rgb},.45)`); } };
const A = Array.from({length: 64}, (_, i) => ({x: edge(((i * 0.618034) % 1), 0.42), y: ((i * 0.7548) % 1), p: r(), s: 0.25 + r() ** 1.6 * 1.05, c: i % 4, a: r() * TAU, v: i % 3}));
export const C0022InkBlots: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#fffdf8'); const q = mulberry32(12); for (let i = 0; i < 9000; i++) { const x = q() * W, y = q() * H, s = 1 + q() * 5; k.fillStyle = q() < 0.5 ? 'rgba(120,110,90,.05)' : 'rgba(255,255,255,.5)'; k.fillRect(x, y, s, s * 0.6); } grain(k, 0.05); });
  c.globalCompositeOperation = 'multiply';
  for (const o of A) { const q = mod(t + o.p), g = sm(0, 0.16, q) * 0.75 + 0.25 * sm(0, 0.6, q), al = sm(0, 0.03, q) * (1 - sm(0.62, 1, q)); if (al < 0.01) continue; c.save(); c.globalAlpha = al; c.translate(o.x * W, o.y * (H + 100) - 50); c.rotate(o.a); c.scale(o.s * (0.12 + 0.88 * g), o.s * (0.12 + 0.88 * g)); put(c, 'bl' + o.c + o.v, (k) => blot(k, C[o.c], o.c * 10 + o.v), -200, -200, 400, 400); c.restore(); }
  c.globalCompositeOperation = 'source-over';
  for (const o of A) { const q = mod(t + o.p + 0.045) / 0.045; if (q < 1) { const s = 20 * (1 - q) * o.s + 5; el(c, o.x * W, o.y * (H + 100) - 50 - 260 * (1 - q) ** 1.5, s, s * (1.5 - q * 0.5), `rgba(${C[o.c]},.8)`); } }
}} />;
