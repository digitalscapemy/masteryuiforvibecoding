import React from 'react';
import {H, TAU, W} from '../lib';
import {bit, Cv, el, fillAll, mk, mod, put, rg, sm} from './C0001TissueSquares';

/** Bola kaca gergasi bergolek atas lantai kayu, meninggalkan laluan bersih. */
const R = 118, P = (u: number) => [640 + 440 * Math.sin(TAU * u), 540 + 330 * Math.sin(TAU * 2 * u + 0.5)], PT = Array.from({length: 240}, (_, i) => P(i / 240));
const K = ['#f0485c', '#ffc53a', '#3ea7e0', '#4fc28a', '#ffffff', '#a070e0'];
const A = mk(1500, 531, (r) => { const x = r() * 1330 - 20, y = r() * (H + 40) - 20; let b = 1e9, bi = 0; PT.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < b) { b = d; bi = i; } }); const q = PT[bi], d = Math.max(b, 1), hit = b < R * 1.02; return {x, y, hit, ph: bi / 240, ux: (x - q[0]) / d, uy: (y - q[1]) / d, ps: (R * 1.06 - b) * (0.85 + r() * 0.5), c: K[Math.floor(r() * 6)], a: r() * TAU, f: (r() - 0.5) * 1.6, s: 8 + r() * 8, k: Math.floor(r() * 4)}; }).filter((o) => o.x < 1120 || Math.sin(o.a * 7) > (o.x - 1120) / 110 - 0.4);
export const C0053RollingMarble: React.FC = () => <Cv d={(c, tt) => {
  const t = tt + 0.08;
  put(c, 'b', (k) => { fillAll(k, '#c8935a'); const q = mk(200, 5, (r) => r()); for (let j = 0; j < 12; j++) { const y = j * 92; for (let i = -1; i < 5; i++) { const x = i * 560 + ((j * 211) % 560), v = q[j * 6 + i + 1]; k.fillStyle = `rgb(${190 + v * 24},${134 + v * 22},${80 + v * 20})`; k.fillRect(x, y, 557, 89); for (let m = 0; m < 9; m++) { k.strokeStyle = `rgba(110,62,24,${0.1 + 0.12 * q[(m * 7 + j) % 200]})`; k.lineWidth = 1.6; k.beginPath(); const yy = y + 8 + m * 9; k.moveTo(x, yy); k.bezierCurveTo(x + 180, yy + 9 * q[(m + j * 3) % 200], x + 380, yy - 9 * q[(m * 5 + i + 1) % 200], x + 557, yy + 3); k.stroke(); } } k.fillStyle = 'rgba(70,34,10,.55)'; k.fillRect(0, y + 89, W, 3); } fillAll(k, rg(k, 1400, 200, 1700, 'rgba(255,240,205,.34)', 'rgba(255,230,190,0)', 'rgba(60,25,5,.35)')); });
  const dr = (o: (typeof A)[0]) => { let x = o.x, y = o.y, al = 1, h = 0; if (o.hit) { const g = mod(t - o.ph + 0.02); const m = sm(0, 0.045, g); x += o.ux * o.ps * m; y += o.uy * o.ps * m; if (g > 0.72 && g < 0.86) al = 1 - sm(0.72, 0.84, g); if (g >= 0.84) { const q = (g - 0.84) / 0.12; x = o.x; y = o.y; h = Math.max(0, 1 - q); al = sm(0, 0.25, q); } } if (h > 0) { bit(c, x + h * 70, y + h * 90, o.a, 0.4, o.s, '#3a1c08', o.k, 0.2 * al); } else bit(c, x + 3, y + 5, o.a, o.f * 0.5, o.s, '#4a2408', o.k, 0.34 * al); bit(c, x, y - h * 120, o.a + h * 3, o.f + h * 9, o.s * (1 + h * 0.5), o.c, o.k, al); };
  A.forEach(dr);
  const p = P(t), q = P(t + 0.001), dx = (q[0] - p[0]) * 1000, dy = (q[1] - p[1]) * 1000; void dx; void dy;
  c.save(); c.translate(p[0] + 46, p[1] + 62); el(c, 0, 0, R * 1.25, R * 1.25, rg(c, 0, 0, R * 1.25, 'rgba(50,20,0,.6)', 'rgba(50,20,0,.35)', 'rgba(50,20,0,0)')); c.restore(); el(c, p[0] + 44, p[1] + 58, 52, 52, rg(c, p[0] + 44, p[1] + 58, 52, 'rgba(190,255,240,.75)', 'rgba(160,240,230,0)'));
  c.save(); c.beginPath(); c.arc(p[0], p[1], R, 0, TAU); c.clip(); el(c, p[0], p[1], R, R, rg(c, p[0] - 30, p[1] - 30, R * 1.35, '#eafffb', '#a8e5e6', '#3b8fa6', '#12485e'));
  // pilinan warna dalam kaca berputar ikut guling
  const ro = TAU * 9 * t; for (let m = 0; m < 3; m++) { c.beginPath(); for (let i = 0; i <= 30; i++) { const v = (i / 30) * 2 - 1, w = Math.sqrt(1 - v * v) * 46, a = ro + v * 3.2 + (m * TAU) / 3; c.lineTo(p[0] + v * R * 0.86 * Math.cos(0.6) - w * Math.sin(a) * Math.sin(0.6), p[1] + v * R * 0.86 * Math.sin(0.6) + w * Math.sin(a) * Math.cos(0.6)); } c.strokeStyle = ['#ff5a6e', '#ffd04a', '#ffffff'][m]; c.globalAlpha = 0.5 + 0.35 * Math.cos(ro + (m * TAU) / 3); c.lineWidth = 17; c.stroke(); } c.globalAlpha = 1; c.restore();
  el(c, p[0] - 42, p[1] - 50, 34, 22, 'rgba(255,255,255,.85)', -0.7); el(c, p[0] - 74, p[1] - 12, 7, 7, 'rgba(255,255,255,.8)'); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(p[0], p[1], R - 6, 0.3, 1.5); c.stroke();
}} />;
