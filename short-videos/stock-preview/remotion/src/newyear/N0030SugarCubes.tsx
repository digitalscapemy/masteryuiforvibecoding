import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {pix, rgba, Cv} from './kit0104';
/** Kiub gula serong: digit 2028 naik turun seperti ekualizer atas meja teal. */
const P = pix('sq'), CW = 68, RH = 50, SK = 20;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#1fb0a5'); g.addColorStop(1, '#0d7f83'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = -4; i < 26; i++) { c.beginPath(); c.moveTo(i * 150, 0); c.lineTo(i * 150 + 75, 0); c.lineTo(i * 150 - 360, H); c.lineTo(i * 150 - 435, H); c.fill(); }
  const shd = (x: number, y: number, h: number, w = CW - 4, d = RH - 3, s = SK) => { c.fillStyle = 'rgba(2,60,66,.35)'; c.beginPath(); c.moveTo(x, y + d); c.lineTo(x + w, y + d); c.lineTo(x + w + 34 + h * 0.3, y + d + 20 + h * 0.1); c.lineTo(x + w + s + 34 + h * 0.3, y + 18); c.lineTo(x + w + s, y); c.fill(); };
  const cube = (x: number, y: number, h: number, w = CW - 4, d = RH - 3, s = SK) => {
    const Y = y - h; c.fillStyle = '#b9c9d2'; c.fillRect(x, Y + d, w, h); c.fillStyle = '#93aab7'; c.beginPath(); c.moveTo(x + w, Y + d); c.lineTo(x + w + s, Y); c.lineTo(x + w + s, y); c.lineTo(x + w, y + d); c.fill(); c.fillStyle = '#fbfdff'; c.beginPath(); c.moveTo(x, Y + d); c.lineTo(x + w, Y + d); c.lineTo(x + w + s, Y); c.lineTo(x + s, Y); c.fill();
    const r = mulberry32(Math.round(x * 7 + y)); for (let i = 0; i < 12; i++) { const u = r() * w, v = r(); c.fillStyle = i % 2 ? '#dbe6ec' : '#fff'; c.fillRect(x + u + s * (1 - v), Y + d * v, 4, 3); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(x + r() * (w - 4), Y + d + r() * Math.max(1, h - 4), 3.4, 3.4); } };
  const X0 = (W - P.cols * CW) / 2 + 40, Y0 = 395;
  for (let r = 0; r < 7; r++) for (let i = 0; i < P.cols; i++) if (P.on(i, r)) shd(X0 + i * CW - r * SK, Y0 + r * RH, 48 + 46 * (0.5 + 0.5 * wave(t, 2, -(i + r * 0.6) / 23)));
  for (let r = 0; r < 7; r++) for (let i = P.cols - 1; i >= 0; i--) if (P.on(i, r)) cube(X0 + i * CW - r * SK, Y0 + r * RH, 48 + 46 * (0.5 + 0.5 * wave(t, 2, -(i + r * 0.6) / 23)));
  const e = (x: number, y: number, a: number, b: number, f: string) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fill(); };
  e(330, 236, 210, 70, 'rgba(2,60,66,.35)'); e(310, 205, 205, 68, '#e9eef0'); e(310, 198, 200, 64, '#ffffff'); e(310, 196, 120, 34, '#cfdadd'); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(180, 70); c.bezierCurveTo(186, 180, 240, 210, 310, 210); c.bezierCurveTo(380, 210, 434, 180, 440, 70); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 20; c.beginPath(); c.ellipse(450, 118, 44, 36, 0, -1.9, 1.9); c.stroke(); e(310, 70, 130, 36, '#dbe4e7'); e(310, 74, 116, 29, '#b5651d'); e(290 + 6 * wave(t, 1), 72, 70, 14, '#d98b3a');
  shd(1448, 925, 46, 190, 46, 16);
  for (let i = 0; i < 9; i++) cube(1480 + (i % 3) * 66 - Math.floor(i / 3) * 16, 820 + Math.floor(i / 3) * 52, 46, 58, 46, 16); cube(1555, 800, 46, 58, 46, 16); shd(330, 900, 44, 58, 46, 16); cube(330, 900, 44, 58, 46, 16);
};
export const N0030SugarCubes: React.FC = () => <Cv draw={draw} />;
