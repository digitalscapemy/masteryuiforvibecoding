import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Cv, clamp, distTo, mix, word} from './kit0104';
/** Ukiran pena: roti masam dikelar 2028, garisan tebal ikut cahaya, kelar terbuka. */
const G = word({y: 430, h: 265, font: 'round', gap: 40}), D = distTo(G, 5), ST = 6;
const F = (() => { const a: number[] = []; for (let j = 0; j < 180; j++) for (let i = 0; i <= 320; i++) a.push(D(i * ST, j * ST)); return a; })();
const d = (x: number, y: number) => F[clamp(Math.round(y / ST), 0, 179) * 321 + clamp(Math.round(x / ST), 0, 320)] ?? 999;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#f4e9d3'; c.fillRect(0, 0, W, H); c.fillStyle = '#4a2410'; const op = 20 + 7 * wave(t, 1, -0.25), L = [-0.5, -0.66, 0.56];
  for (let k = 0; k < 92; k++) { const y0 = 20 + k * 12; let pr = 0; for (let i = 0; i < 320; i++) { const x = i * ST, u = (x - 960) / 840, v = (y0 - 580) / 372, in2 = u * u + v * v; let w: number, y = y0;
    if (in2 < 1) { const z = Math.sqrt(1 - in2); y = y0 - 30 * z * (1 - Math.abs(u)) + 12 * z; const s = clamp(u * L[0] + v * L[1] + z * L[2]), q = d(x, y); const cr = 0.5 + 0.5 * Math.sin(x * 0.021 + k * 0.6) * Math.sin(k * 0.37 + x * 0.005); w = 9.6 * (1 - s * 1.05) + cr * 1.6; if (q < op) w = q < op * 0.45 ? 0.4 : 1.2 + 1.4 * Math.sin(x * 0.2); else if (q < op + 16) w = mix(11.5, w, (q - op) / 16); else if (q < op + 27) w *= 0.45; }
    else { const sh = ((x - 1000) / 900) ** 2 + ((y0 - 880) / 120) ** 2; const a = Math.atan2(y0 - 580, x - 960); w = y0 > 850 ? (sh < 1 ? 8.5 * (1 - sh) + 1.6 : 1.5) : 1.3 + 1.3 * Math.max(0, Math.sin(a * 24 + TAU * t * 2)) * clamp((in2 - 1) * 1.4); }
    if (i) { c.beginPath(); c.moveTo(x - ST, y - (w + pr) / 4); c.lineTo(x, y - w / 2); c.lineTo(x + 0.6, y + w / 2); c.lineTo(x - ST, y + (w + pr) / 4); c.fill(); } pr = w; } }
  c.strokeStyle = '#4a2410'; c.lineWidth = 7; c.beginPath(); c.ellipse(960, 572, 842, 378, 0, 0, TAU); c.stroke();
  c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const X = 420 + i * 360; for (const o of [0, 16, 32]) { c.lineWidth = 5 - o / 12; c.strokeStyle = '#a5501f'; c.beginPath(); for (let j = 0; j <= 30; j++) { const q = j / 30, x = X + o + Math.sin(j * 0.3 - TAU * (t * 2 + i * 0.21)) * (8 + 26 * q), y = 205 - j * 6.5; if (j) c.lineTo(x, y); else c.moveTo(x, y); } c.setLineDash([60, 14]); c.stroke(); c.setLineDash([]); } }
};
export const N0020SourdoughScore: React.FC = () => <Cv draw={draw} />;
