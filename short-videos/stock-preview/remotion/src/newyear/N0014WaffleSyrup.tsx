import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {pix, rgba, Cv, hold, sprite} from './kit0104';
/** Grid wafel: petak berisi sirap maple membentuk 2028. */
const P = pix('sq'), CX = P.cols + 2, CY = P.rows + 4, S = 76, X0 = (W - CX * S) / 2, Y0 = (H - CY * S) / 2 + 6;
const waffle = () => sprite('wf14', W, H, (c) => {
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#f5f1e8'); g.addColorStop(1, '#d9e5e6'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(70,40,10,.3)'; c.beginPath(); c.roundRect(X0 - 24, Y0 - 12, CX * S + 64, CY * S + 50, 70); c.fill();
  c.fillStyle = '#b9701f'; c.beginPath(); c.roundRect(X0 - 32, Y0 - 32, CX * S + 64, CY * S + 64, 64); c.fill(); const q = c.createLinearGradient(0, Y0, W * 0.4, H); q.addColorStop(0, '#f3c069'); q.addColorStop(1, '#dd9637'); c.fillStyle = q; c.beginPath(); c.roundRect(X0 - 26, Y0 - 28, CX * S + 52, CY * S + 50, 58); c.fill();
  const r = mulberry32(6); for (let i = 0; i < 2600; i++) { c.fillStyle = r() > 0.5 ? 'rgba(255,232,170,.35)' : 'rgba(150,80,15,.22)'; c.beginPath(); c.arc(X0 - 20 + r() * (CX * S + 40), Y0 - 20 + r() * (CY * S + 40), 1 + r() * 2.6, 0, TAU); c.fill(); }
  for (let j = 0; j < CY; j++) for (let i = 0; i < CX; i++) { const x = X0 + i * S + 9, y = Y0 + j * S + 9, w = S - 18; c.fillStyle = '#8e4f12'; c.beginPath(); c.roundRect(x, y, w, w, 9); c.fill(); c.fillStyle = '#ffdd94'; c.beginPath(); c.moveTo(x + 4, y + w); c.lineTo(x + w, y + w); c.lineTo(x + w, y + 4); c.lineTo(x + w - 9, y + 12); c.lineTo(x + w - 9, y + w - 9); c.lineTo(x + 12, y + w - 9); c.fill(); const f = c.createLinearGradient(x, y, x + w, y + w); f.addColorStop(0, '#a9631b'); f.addColorStop(1, '#d08c33'); c.fillStyle = f; c.beginPath(); c.roundRect(x + 9, y + 10, w - 18, w - 19, 5); c.fill(); }
});
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.drawImage(waffle(), 0, 0, W, H);
  for (let j = 0; j < CY; j++) for (let i = 0; i < CX; i++) {
    if (!P.on(i - 1, j - 2)) continue; const f = 1 - hold(t, 0.28 + i * 0.006, 0.42 + i * 0.006, 0.5 + (j + i * 0.6) * 0.012, 0.64 + (j + i * 0.6) * 0.012); if (f < 0.02) continue;
    const x = X0 + i * S + S / 2, y = Y0 + j * S + S / 2, w = (S - 20) * (0.35 + 0.65 * f), b = Math.sin(TAU * (t * 2 - (i + j) * 0.06));
    c.fillStyle = rgba('#3d1602', 0.35); c.beginPath(); c.roundRect(x - w / 2 - 2, y - w / 2, w + 4, w + 4, 16); c.fill(); const g = c.createRadialGradient(x - 8 + b * 6, y - 10, 2, x, y, w * 0.72); g.addColorStop(0, '#c65a0e'); g.addColorStop(0.6, '#8a2f05'); g.addColorStop(1, '#5a1a02'); c.fillStyle = g; c.beginPath(); c.roundRect(x - w / 2, y - w / 2, w, w, 15); c.fill();
    for (const [dx, dy] of [[1, 0], [0, 1]]) if (P.on(i - 1 + dx, j - 2 + dy) && f > 0.9) { c.fillStyle = '#7a2804'; c.beginPath(); c.roundRect(x + dx * S * 0.28 - (dx ? 0 : 13), y + dy * S * 0.28 - (dy ? 0 : 13), dx ? S * 0.44 : 26, dy ? S * 0.44 : 26, 8); c.fill(); c.fillStyle = 'rgba(255,190,110,.5)'; c.fillRect(x + dx * S * 0.34 - (dx ? 0 : 7), y + dy * S * 0.34 - (dy ? 0 : 7), dx ? S * 0.3 : 3, dy ? S * 0.3 : 3); }
    c.fillStyle = 'rgba(255,214,150,.85)'; c.beginPath(); c.ellipse(x - w * 0.18 + b * 3, y - w * 0.26, w * 0.2 * f, w * 0.07, -0.3, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,160,70,.45)'; c.beginPath(); c.ellipse(x + w * 0.16, y + w * 0.28, w * 0.2, w * 0.05, 0, 0, TAU); c.fill();
  }
  for (const [x, y, k] of [[130, 120, 1], [1800, 950, 0.9], [1790, 140, 0.7]]) { c.save(); c.translate(x, y); c.rotate(wave(t, 1, x) * 0.08); c.scale(k, k); c.fillStyle = 'rgba(70,20,20,.25)'; c.beginPath(); c.ellipse(8, 16, 66, 76, 0, 0, TAU); c.fill(); c.fillStyle = '#e02f3c'; c.beginPath(); c.moveTo(0, 84); c.bezierCurveTo(-90, 20, -76, -62, 0, -50); c.bezierCurveTo(76, -62, 90, 20, 0, 84); c.fill(); c.fillStyle = '#ffd36b'; for (let i = 0; i < 16; i++) { c.beginPath(); c.ellipse(-36 + (i % 5) * 18 + (i > 9 ? 9 : 0), -26 + Math.floor(i / 5) * 24, 2.6, 4.4, 0, 0, TAU); c.fill(); } c.fillStyle = '#3fa34d'; for (let i = 0; i < 6; i++) { c.save(); c.translate(0, -48); c.rotate(i * 1.05); c.beginPath(); c.ellipse(24, 0, 26, 9, 0, 0, TAU); c.fill(); c.restore(); } c.restore(); }
};
export const N0014WaffleSyrup: React.FC = () => <Cv draw={draw} />;
