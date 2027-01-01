import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {cl, Cv, ez, fr, glow, row} from './N0401Kit';

/** Roda api: 3 pancutan tangen pada roda berputar (18 pusingan, simetri 3) membentuk pusaran percik balistik; papan bulat 2028 kekal di tengah; lantai batu berpercik. */
const P = (() => { const r = mulberry32(3); return Array.from({length: 3000}, () => [r(), r(), r(), r()]); })(), X = 1190, Y = 500, R = 205;
export const N0524CatherineWheel: React.FC = () => {
  const t = fr(useT() + 0.3);
  return <Cv draw={(c) => {
    const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#0a0708'); g.addColorStop(1, '#1d100a'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    // rumah kampung siluet
    c.fillStyle = '#120a08'; for (const [x, w, h] of [[-30, 300, 260], [290, 240, 200], [1660, 320, 250]]) { c.fillRect(x, 860 - h, w, h); c.beginPath(); c.moveTo(x - 26, 862 - h); c.lineTo(x + w / 2, 862 - h - 130); c.lineTo(x + w + 26, 862 - h); c.fill(); c.fillStyle = '#c87a2c'; c.globalAlpha = 0.75; c.fillRect(x + w * 0.3, 860 - h + 60, 44, 54); c.fillRect(x + w * 0.62, 860 - h + 60, 44, 54); c.globalAlpha = 1; c.fillStyle = '#120a08'; c.fillRect(x + w * 0.3 + 20, 860 - h + 60, 5, 54); c.fillRect(x + w * 0.62 + 20, 860 - h + 60, 5, 54); }
    const fl = c.createRadialGradient(X, 960, 20, X, 960, 900); fl.addColorStop(0, '#6b3a14'); fl.addColorStop(0.4, '#2e190c'); fl.addColorStop(1, '#100906'); c.fillStyle = fl; c.fillRect(0, 860, 1920, 220); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 3; for (let r = 0; r < 6; r++) { const y = 866 + r * r * 7 + r * 6; c.beginPath(); c.moveTo(0, y); c.lineTo(1920, y); c.stroke(); for (let i = 0; i < 26; i++) { const x = 960 + (i - 13 + (r % 2) * 0.5) * (74 + r * 22); c.beginPath(); c.moveTo(x, y); c.lineTo(960 + (x - 960) * 1.1, y + 13 + r * 14); c.stroke(); } }
    c.fillStyle = '#3a2212'; c.fillRect(X - 15, Y, 30, 480); c.fillStyle = '#5c381d'; c.fillRect(X - 15, Y, 9, 480); c.fillStyle = '#2a170c'; c.beginPath(); c.moveTo(X - 100, 990); c.lineTo(X, 900); c.lineTo(X + 100, 990); c.lineTo(X + 70, 990); c.lineTo(X, 934); c.lineTo(X - 70, 990); c.fill();
    c.globalCompositeOperation = 'lighter'; glow(c, X, Y, 760, '#ff8a2a', 0.5); glow(c, X, Y, 360, '#ffc25a', 0.4);
    for (let i = 0; i < 12; i++) { const u = fr(2 * t + i / 12); glow(c, X + 340 * Math.cos(i * 2.4) * (0.6 + u), Y + 260 * Math.sin(i * 2.4) * (0.6 + u) - 160 * u, 130 + 130 * u, '#8a5a3a', 0.14 * Math.sin(Math.PI * u)); }
    P.forEach(([a, b, d, e], i) => { const n = 5 + Math.floor(d * 4), age = fr(n * t + a), life = (1 / n) * 10, em = t - age / n, th = TAU * 18 * em + ((i % 3) * TAU) / 3, sp = 460 + 560 * b, s = age * life, k = 0.72, dr = (1 - Math.exp(-k * s * 1.6)) / (k * 1.6), th2 = th + Math.PI / 2 + (e - 0.5) * 0.5, x = X + R * Math.cos(th) + sp * Math.cos(th2) * dr, y = Y + R * Math.sin(th) + sp * Math.sin(th2) * dr + 120 * s * s; const f = (1 - age) ** 1.4; let yy = y; if (y > 975) yy = 975 - Math.min(60, (y - 975) * 0.25) * Math.abs(Math.sin(y * 0.02)); const vx = sp * Math.cos(th2) * Math.exp(-k * s * 1.6), vy = sp * Math.sin(th2) * Math.exp(-k * s * 1.6) + 240 * s, L = 0.06; c.strokeStyle = e > 0.75 ? `rgba(255,246,214,${f})` : e > 0.35 ? `rgba(255,190,86,${f * 0.9})` : `rgba(255,122,40,${f * 0.8})`; c.lineWidth = 2 + 2.4 * d * f; c.beginPath(); c.moveTo(x, yy); c.lineTo(x - vx * L, yy - vy * L); c.stroke(); });
    c.globalCompositeOperation = 'source-over';
    // roda
    const a0 = TAU * 18 * t; c.save(); c.translate(X, Y); c.rotate(a0); c.strokeStyle = '#7a4a22'; c.lineWidth = 13; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke(); for (let i = 0; i < 3; i++) { c.rotate(TAU / 3); c.fillStyle = '#c8442a'; c.fillRect(R - 15, -46, 30, 62); c.fillStyle = '#ffe2a0'; c.fillRect(R - 15, -30, 30, 8); } c.restore();
    c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const q = a0 + (i * TAU) / 3 + 0.1; glow(c, X + R * Math.cos(q), Y + R * Math.sin(q), 90, '#ffd88a', 1); } c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#20110a'; c.beginPath(); c.arc(X, Y, 166, 0, TAU); c.fill(); c.strokeStyle = '#d99a3a'; c.lineWidth = 7; c.stroke(); c.lineCap = 'round'; c.lineJoin = 'round'; for (const g2 of row('R', '2028', X, Y - 46, 50, 92, 20)) { const p = new Path2D(g2.d); c.strokeStyle = '#ff8a2a'; c.shadowColor = '#ff8a2a'; c.shadowBlur = 40; c.lineWidth = 15; c.stroke(p); c.shadowBlur = 0; c.strokeStyle = `rgba(255,244,210,${0.9 + 0.1 * Math.sin(TAU * (7 * t + g2.i * 0.3))})`; c.lineWidth = 8; c.stroke(p); } c.lineCap = 'butt'; void cl; void ez;
  }} />;
};
