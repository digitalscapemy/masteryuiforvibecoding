import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {cl, Cv, el, fillAll, lg, mod, put, rg, rr, sm, X} from './C0001TissueSquares';

/** Papan neon kek atas jubin hitam: tiub menyala dari bawah ke atas, api berkelip, pantulan jubin. */
const CX = 690, TB: [string, number, (c: X) => void][] = [
  ['90,210,255', 0, (c) => { c.moveTo(CX - 330, 850); c.lineTo(CX + 330, 850); c.moveTo(CX - 250, 885); c.lineTo(CX + 250, 885); }],
  ['255,80,170', 1, (c) => { c.moveTo(CX - 270, 820); c.lineTo(CX - 270, 620); c.quadraticCurveTo(CX - 270, 590, CX - 240, 590); c.lineTo(CX + 240, 590); c.quadraticCurveTo(CX + 270, 590, CX + 270, 620); c.lineTo(CX + 270, 820); }],
  ['255,225,90', 2, (c) => { c.moveTo(CX - 262, 660); for (let i = 0; i < 5; i++) { const x = CX - 262 + i * 105; c.bezierCurveTo(x + 8, 740, x + 96, 740, x + 105, 660); } }],
  ['150,110,255', 3, (c) => { c.moveTo(CX - 185, 570); c.lineTo(CX - 185, 410); c.quadraticCurveTo(CX - 185, 382, CX - 157, 382); c.lineTo(CX + 157, 382); c.quadraticCurveTo(CX + 185, 382, CX + 185, 410); c.lineTo(CX + 185, 570); }],
  ['110,255,190', 4, (c) => { for (let i = 0; i < 3; i++) { const x = CX - 110 + i * 110; c.moveTo(x + 22, 490); c.arc(x, 490, 22, 0, TAU); } }],
  ['255,80,170', 5, (c) => { for (const x of [-100, 0, 100]) { c.moveTo(CX + x - 13, 366); c.lineTo(CX + x - 13, 262); c.lineTo(CX + x + 13, 262); c.lineTo(CX + x + 13, 366); } }],
  ['255,170,60', 6, (c) => { for (const x of [-100, 0, 100]) { c.moveTo(CX + x, 240); c.bezierCurveTo(CX + x - 40, 212, CX + x - 16, 172, CX + x + 2, 146); c.bezierCurveTo(CX + x + 26, 178, CX + x + 36, 212, CX + x, 240); } }]];
export const C0136NeonCakeSign: React.FC = () => <Cv d={(c, tt) => {
  const t = mod(tt + 0.55);
  put(c, 'b', (k) => { fillAll(k, '#08080d'); const q = mulberry32(3); for (let j = 0; j < 16; j++) for (let i = -1; i < 14; i++) { const x = i * 150 + (j % 2) * 75, y = j * 70, v = q(); rr(k, x + 3, y + 3, 144, 64, 5, lg(k, x, y, x, y + 64, `rgb(${30 + v * 10},${30 + v * 9},${42 + v * 14})`, `rgb(${15 + v * 6},${15 + v * 5},${24 + v * 8})`)); k.fillStyle = 'rgba(255,255,255,.05)'; k.fillRect(x + 8, y + 7, 132, 5); } });
  const on = TB.map(([, n]) => { const s = 0.06 + n * 0.07, q = t - s; const fk = q > 0 && q < 0.05 ? (Math.sin(q * 900) > -0.2 ? 0.85 : 0.15) : 1; return (q > 0 ? fk : 0) * (1 - sm(0.93, 0.975, t)); }), dm = TB.map((_, i) => 0.06 + 0.94 * on[i] * (i === 6 ? 0.72 + 0.28 * Math.sign(wave(t, 9)) * wave(t, 9) : 1));
  c.globalCompositeOperation = 'lighter'; const PG = [[CX, 860, 620], [CX, 720, 560], [CX, 700, 430], [CX, 470, 470], [CX, 490, 300], [CX, 310, 330], [CX, 200, 380]]; TB.forEach(([f], i) => { const [x, y, R] = PG[i]; el(c, x, y, R, R, rg(c, x, y, R, `rgba(${f},${0.3 * (dm[i] - 0.06)})`, `rgba(${f},${0.1 * (dm[i] - 0.06)})`, `rgba(${f},0)`)); });
  // pantulan jubin: salinan lembut beralih
  TB.forEach(([f, , d], i) => { c.save(); c.translate(26, 34); c.beginPath(); d(c); c.lineWidth = 22; c.strokeStyle = `rgba(${f},${0.1 * dm[i]})`; c.stroke(); c.restore(); });
  TB.forEach(([f, , d], i) => { const v = dm[i]; for (const [w, a] of [[40, 0.07], [26, 0.13], [15, 0.38], [9, 0.9]]) { c.beginPath(); d(c); c.lineWidth = w; c.strokeStyle = `rgba(${f},${a * v})`; c.stroke(); } c.beginPath(); d(c); c.lineWidth = 3.6; c.strokeStyle = `rgba(255,255,255,${0.92 * v})`; c.stroke(); }); c.globalCompositeOperation = 'source-over';
  put(c, 'w', (k) => { k.strokeStyle = '#1b1b26'; k.lineWidth = 7; k.beginPath(); k.moveTo(CX + 330, 850); k.bezierCurveTo(1180, 860, 1060, 1000, 1240, 1090); k.stroke(); for (const [x, y] of [[CX - 270, 700], [CX + 270, 700], [CX - 185, 480], [CX + 185, 480], [CX - 150, 850], [CX + 150, 850]]) { rr(k, x - 9, y - 6, 18, 12, 3, 'rgba(210,210,230,.4)'); } }); void cl; void H;
}} />;
