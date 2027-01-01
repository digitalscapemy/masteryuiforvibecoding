import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {bit, Cv, el, fillAll, lg, lerp, mk, put, rg, sh, sm, X} from './C0001TissueSquares';

/** Popper tali tarik: komponen terlerai sepanjang satu paksi kemudian bercantum. */
const E = 0.34, tube = (c: X, x: number, L: number, R0: number, R1: number, f: CanvasGradient | string, cap: string | null, inn = false) => { c.beginPath(); c.moveTo(x, -R0); c.lineTo(x + L, -R1); c.ellipse(x + L, 0, R1 * E, R1, 0, -Math.PI / 2, Math.PI / 2); c.lineTo(x, R0); c.ellipse(x, 0, R0 * E, R0, 0, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.fillStyle = f; c.fill(); if (cap) { c.beginPath(); c.ellipse(x + L, 0, R1 * E, R1, 0, 0, TAU); c.fillStyle = cap; c.fill(); if (inn) { c.beginPath(); c.ellipse(x + L, 0, R1 * E * 0.86, R1 * 0.88, 0, 0, TAU); c.fillStyle = 'rgba(0,0,0,.45)'; c.fill(); } } };
const v = (c: X, R: number, col: string) => lg(c, 0, -R, 0, R, sh(col, 0.35), sh(col, 0.08), col, sh(col, -0.35));
const K = ['#ff6b4a', '#ffffff', '#1f8f8a', '#ffd9a0', '#14555a'], BT = mk(90, 521, (r) => ({x: r(), y: (r() - 0.5) * 2, c: K[Math.floor(r() * 5)], a: r() * TAU, k: Math.floor(r() * 4), s: 8 + r() * 7, q: r()}));
export const C0052PopperExploded: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, rg(k, 700, 420, 1500, '#f3b93a', '#e8a524', '#cf8a12')); });
  const e = sm(0, 1, 0.5 + 0.62 * Math.cos(TAU * t)), sp = (n: number) => n * 118 * e;
  c.save(); c.translate(660, 560); c.rotate(-0.5);
  for (const [x, R, L] of [[-470, 90, 120], [-150, 112, 200], [330, 60, 300]]) { c.save(); c.translate(x * (0.6 + 0.4 * e) + 120, 300); c.scale(1, 0.18); el(c, 0, 0, R * 2.6 + L * 0.3, R * 2.2, rg(c, 0, 0, R * 2.6 + L * 0.3, 'rgba(110,60,0,.28)', 'rgba(110,60,0,0)')); c.restore(); }
  c.strokeStyle = 'rgba(90,50,0,.45)'; c.lineWidth = 3; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(-780, 0); c.lineTo(900, 0); c.stroke(); c.setLineDash([]);
  // tali + gelang
  const x0 = -330 - sp(2.1); c.strokeStyle = '#fff6df'; c.lineWidth = 7; c.beginPath(); c.moveTo(x0 + 40, 0); c.bezierCurveTo(x0 - 40, 26 * wave(t, 2), x0 - 70, -26 * wave(t, 2), x0 - 120, 0); c.stroke(); c.lineWidth = 13; c.strokeStyle = '#ff6b4a'; c.beginPath(); c.ellipse(x0 - 158, 0, 24, 40, 0, 0, TAU); c.stroke();
  tube(c, -330 - sp(1.9), 70, 84, 92, v(c, 92, '#ff6b4a'), '#d84c2d');
  // spring
  { const a = -240 - sp(1.05), L = lerp(70, 150, e), n = 6; for (const fr of [false, true]) { c.lineWidth = 11; c.strokeStyle = fr ? '#dfe7ea' : '#7b8a90'; for (let i = 0; i < n * 24; i++) { const g = (i / 24) * TAU, g2 = ((i + 1.2) / 24) * TAU; if (Math.cos(g) > 0 !== fr) continue; c.beginPath(); c.moveTo(a + (i / (n * 24)) * L + 20 * Math.cos(g), 62 * Math.sin(g)); c.lineTo(a + ((i + 1.2) / (n * 24)) * L + 20 * Math.cos(g2), 62 * Math.sin(g2)); c.stroke(); } } }
  tube(c, -150 - sp(0.25), 16, 86, 86, v(c, 86, '#f6ead0'), '#fff8e6');
  tube(c, -128 + sp(0.15), 22, 84, 84, v(c, 84, '#14555a'), '#1f8f8a');
  // cebisan di antara
  BT.forEach((o) => { const x = lerp(-60 + o.x * 120, 60 + o.x * 330, e), R = 70 - 20 * e + 60 * e * o.q; bit(c, x + 8 * wave(t, 2, o.q), o.y * R, o.a + 0.6 * wave(t, 1, o.q), 0.9 * wave(t, 2, o.x), o.s * (0.7 + 0.3 * e), o.c, o.k); });
  // tiub luar berbelang
  { const a = -270 + sp(5.0), L = 420, R0 = 94, R1 = 132; tube(c, a, L, R0, R1, v(c, 130, '#1f8f8a'), '#14555a', true); c.save(); c.beginPath(); c.moveTo(a, -R0); c.lineTo(a + L, -R1); c.ellipse(a + L, 0, R1 * E, R1, 0, -Math.PI / 2, Math.PI / 2); c.lineTo(a, R0); c.ellipse(a, 0, R0 * E, R0, 0, Math.PI / 2, Math.PI * 1.5); c.clip(); for (let i = 0; i < 5; i++) { const u = a + 30 + i * 90, R = lerp(R0, R1, (u - a) / L); c.beginPath(); c.ellipse(u, 0, R * E, R, 0, -Math.PI / 2, Math.PI / 2); c.ellipse(u + 42, 0, (R + 4) * E, R + 4, 0, Math.PI / 2, -Math.PI / 2, true); c.closePath(); c.fillStyle = v(c, 130, '#f6ead0'); c.fill(); } c.restore(); c.beginPath(); c.ellipse(a + L, 0, R1 * E, R1, 0, 0, TAU); c.fillStyle = '#0e4347'; c.fill(); c.lineWidth = 9; c.strokeStyle = '#f6ead0'; c.stroke(); }
  // penutup kertas
  tube(c, 168 + sp(5.9), 9, 128, 128, v(c, 128, '#ffd9a0'), '#fff1cf'); { const x = 177 + sp(5.9); c.strokeStyle = 'rgba(214,120,40,.6)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 128 * E * 0.8 * Math.cos(a), 102 * Math.sin(a)); c.stroke(); } }
  c.restore(); void H; void W;
}} />;
