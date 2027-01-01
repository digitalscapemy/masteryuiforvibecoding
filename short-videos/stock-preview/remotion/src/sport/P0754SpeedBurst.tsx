import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {Cv, seq} from './P0601StartCorral';

const F = seq(8, (k) => { const q = mulberry32(900 + k); return seq(190, (i) => ({a: ((i + q() * 0.9) / 190) * TAU, w: 0.004 + q() * 0.014, d: 0.62 + q() * 0.55, r: q() > 0.93})); });
const SK = seq(8, (k) => { const q = mulberry32(950 + k); return seq(22, () => [q() * TAU, 0.8 + q() * 0.9, 4 + q() * 13]); });
/** Garis laju manga: panel radial, dilukis semula setiap beberapa bingkai. */
export const P0754SpeedBurst: React.FC = () => <Cv draw={(c, t) => {
  const f = Math.floor(t * 80) % 8, s = Math.floor(t * 80), CX = 960 + 7 * Math.sin(s * 2.4), CY = 540 + 6 * Math.cos(s * 1.9), K = '#0b0b0d';
  c.fillStyle = '#fff'; c.fillRect(0, 0, 1920, 1080);
  // tona titik di tepi
  c.fillStyle = '#c9c9cf'; c.beginPath(); for (let y = 0; y < 1100; y += 13) for (let x = (y / 13) % 2 ? 6.5 : 0; x < 1930; x += 13) { const d = Math.hypot((x - 960) / 960, (y - 540) / 540); if (d > 0.82) { const r = Math.min(5.6, (d - 0.82) * 15); c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } } c.fill();
  const pulse = 1 + 0.05 * Math.sin(TAU * 4 * t);
  F[f].forEach(({a, w, d, r}) => { const D = d * pulse, x0 = CX + Math.cos(a) * 560 * D, y0 = CY + Math.sin(a) * 330 * D, R = 1500; c.fillStyle = r ? '#e11d2a' : K; c.beginPath(); c.moveTo(x0, y0); c.lineTo(CX + Math.cos(a - w) * R, CY + Math.sin(a - w) * R); c.lineTo(CX + Math.cos(a + w) * R, CY + Math.sin(a + w) * R); c.fill(); });
  SK[f].forEach(([a, d, r]) => { const x = CX + Math.cos(a) * 620 * d, y = CY + Math.sin(a) * 370 * d; c.fillStyle = K; c.beginPath(); c.ellipse(x, y, r * 2.4, r * 0.55, a, 0, TAU); c.fill(); });
  // cincin gerigi merah berdenyut keluar
  for (let k = 0; k < 2; k++) { const u = (t * 4 + k / 2) % 1, R = 0.5 + u * 1.5; c.strokeStyle = `rgba(225,29,42,${(1 - u) * 0.85})`; c.lineWidth = 26 * (1 - u) + 4; c.lineJoin = 'miter'; c.beginPath(); for (let i = 0; i <= 72; i++) { const a = (i / 72) * TAU, q = R * (i % 2 ? 0.93 : 1.05); const x = CX + Math.cos(a) * 480 * q, y = CY + Math.sin(a) * 280 * q; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
  // bingkai panel
  c.strokeStyle = '#fff'; c.lineWidth = 60; c.strokeRect(10, 10, 1900, 1060); c.strokeStyle = K; c.lineWidth = 9; c.strokeRect(42, 42, 1836, 996);
}} />;
