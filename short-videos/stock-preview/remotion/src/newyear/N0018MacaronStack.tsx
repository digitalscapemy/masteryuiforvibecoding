import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {pix, rgba, Cv, put, sprite} from './kit0104';
/** Macaron isometrik bertimbun membentuk 2028, beralun macam piano. */
const P = pix(false), C = [['#f7a8c4', '#e27aa0'], ['#b9dca0', '#8dbd70'], ['#c9b3ea', '#a185d2'], ['#ffe08f', '#ecbd50']];
const mac = (k: number) => sprite('mc' + k, 132, 110, (c) => {
  c.translate(66, 52); const half = (y: number, up: boolean) => { const [a, b] = C[k]; c.fillStyle = b; c.beginPath(); c.ellipse(0, y, 58, 29, 0, 0, Math.PI); c.lineTo(-58, y - 15); if (up) c.ellipse(0, y - 15, 58, 29, 0, Math.PI, 0, true); else c.ellipse(0, y - 15, 58, 29, 0, Math.PI, 0); c.fill(); const g = c.createLinearGradient(-58, 0, 58, 0); g.addColorStop(0, rgba('#ffffff', 0.35)); g.addColorStop(0.5, rgba('#ffffff', 0)); g.addColorStop(1, rgba('#5a1a40', 0.25)); c.fillStyle = g; c.fill(); if (up) { c.fillStyle = a; c.beginPath(); c.ellipse(0, y - 15, 58, 29, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-16, y - 23, 24, 8, -0.15, 0, TAU); c.fill(); } for (let i = 0; i < 17; i++) { const q = (i / 16) * Math.PI; c.fillStyle = a; c.beginPath(); c.arc(Math.cos(q) * 57, y + Math.sin(q) * 28, 5, 0, TAU); c.fill(); } };
  half(26, false); c.fillStyle = '#fff6ea'; c.beginPath(); c.ellipse(0, 16, 53, 26, 0, 0, Math.PI); c.lineTo(-53, 6); c.ellipse(0, 6, 53, 26, 0, Math.PI, 0, true); c.fill(); half(4, true);
});
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e9def8'); g.addColorStop(1, '#cfc0ee'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.transform(1, 0.25, -1, 0.5, 0, 0); for (let i = -14; i < 24; i++) for (let j = -12; j < 30; j++) if ((i + j) % 2 === 0) { c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(i * 130, j * 130, 130, 130); } c.restore();
  const px = (i: number) => 212 + i * 107, py = (i: number, j: number) => 700 + i * 20 - j * 74;
  for (let i = 0; i < P.cols; i++) if (P.on(i, 4)) { c.fillStyle = 'rgba(90,60,150,.22)'; c.beginPath(); c.ellipse(px(i) - 26, py(i, 0) + 62, 74, 32, 0.2, 0, TAU); c.fill(); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < P.cols; i++) if (P.on(i, 4 - j)) { const b = Math.max(0, wave(t, 2, -i / 15)) ** 2, n = Math.floor(i / 4); put(c, mac(n), px(i), py(i, j) - b * (10 + j * 15), 0, 1, 1 + b * 0.05); }
  for (let k = 0; k < 9; k++) { const x = [130, 1700, 1820, 420, 1500, 300, 1160, 1380, 90][k], y = [930, 150, 230, 980, 90, 120, 130, 1040, 180][k]; c.fillStyle = 'rgba(90,60,150,.2)'; c.beginPath(); c.ellipse(x - 14, y + 36, 50, 20, 0, 0, TAU); c.fill(); put(c, mac(k % 4), x, y - Math.max(0, wave(t, 2, k * 0.21)) * 20, 0, 0.72); }
};
export const N0018MacaronStack: React.FC = () => <Cv draw={draw} />;
