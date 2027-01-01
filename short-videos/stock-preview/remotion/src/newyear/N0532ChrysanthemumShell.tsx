import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {Cv, cl, fr, glow, sph} from './N0401Kit';

/** Satu letupan kekwa emas gergasi, fizik rintangan + graviti, ekor panjang berkelip jatuh seperti willow; asap tipis; roket baru naik di hujung. */
const S = sph(300), Q = (() => { const r = mulberry32(2); return S.map(() => [r(), r(), r()]); })(), CX = 1180, CY = 400, K = 1.5;
const pos = (i: number, s: number): [number, number, number] => { const [a, b, z] = S[i], V = 780 * (0.94 + 0.12 * Q[i][0]), e = (1 - Math.exp(-K * s)) / K, g = 62 * (s - e); return [CX + a * V * e * (1 + 0.14 * z), CY + b * V * e * (1 + 0.14 * z) + g, z]; };
export const N0532ChrysanthemumShell: React.FC = () => {
  const t = fr(useT() + 0.3), s = (t - 0.1) * 8.6;
  return <Cv draw={(c) => {
    const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#04050c'); g.addColorStop(1, '#120c12'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(200,210,255,${0.25 + 0.2 * Math.sin(TAU * (3 * t + i * 0.17))})`; c.fillRect((i * 463) % 1920, (i * 197) % 1000, 2.2, 2.2); }
    c.globalCompositeOperation = 'lighter';
    if (s < 0.05) { const u = cl(t / 0.1), y = 1090 - (1090 - CY) * (1 - (1 - u) ** 1.9), y2 = 1090 - (1090 - CY) * (1 - (1 - Math.max(0, u - 0.14)) ** 1.9), q = c.createLinearGradient(0, y2, 0, y); q.addColorStop(0, 'rgba(255,170,70,0)'); q.addColorStop(1, 'rgba(255,240,200,1)'); c.strokeStyle = q; c.lineWidth = 5; c.beginPath(); c.moveTo(CX - 26 * (1 - u) ** 2, y2); c.lineTo(CX, y); c.stroke(); glow(c, CX, y, 46, '#ffd890', 0.9); for (let i = 0; i < 26; i++) { const v = i / 26, uu = Math.max(0, u - v * 0.3); if (uu <= 0) break; c.fillStyle = `rgba(255,190,100,${0.7 * (1 - v)})`; c.fillRect(CX + (Q[i][0] - 0.5) * 34 * v, 1090 - (1090 - CY) * (1 - (1 - uu) ** 1.9) + 20 * v, 3, 3); } }
    if (s > 0) { const fl = Math.exp(-s * 5); glow(c, CX, CY, 900, '#ffcf80', 0.95 * fl + 0.3 * Math.exp(-s * 0.55)); if (fl > 0.02) glow(c, CX, CY, 260, '#ffffff', fl);
      for (let i = 0; i < 10; i++) { const a = i * 2.4, r = 130 * (1 - Math.exp(-s)) + 14 * s, al = 0.1 * cl(s * 1.5) * cl((7.2 - s) / 3); glow(c, CX + r * Math.cos(a) + 15 * s, CY + r * 0.8 * Math.sin(a) + 22 * s, 210 + 30 * s, '#8f6a4a', al); }
      S.forEach((_, i) => { const life = 5.9 + 1.7 * Q[i][1]; if (s > life) return; const f = (1 - s / life) ** 0.36, tl = 0.42 + s * 0.3, n = 12; let [lx, ly] = pos(i, Math.max(0, s - tl)); for (let k = 1; k <= n; k++) { const q = Math.max(0, s - tl * (1 - k / n)), [x, y] = pos(i, q), w = (k / n) ** 1.5, tw = s > 2.2 ? 0.55 + 0.45 * Math.sin(TAU * (Q[i][2] * 9 + k * 0.37 + 26 * t)) : 1; c.strokeStyle = `rgba(255,${Math.round(150 + 78 * w)},${Math.round(50 + 110 * w)},${Math.min(1, w * f * tw * 1.25)})`; c.lineWidth = 1.8 + 3.4 * w; c.beginPath(); c.moveTo(lx, ly); c.lineTo(x, y); c.stroke(); lx = x; ly = y; } glow(c, lx, ly, 22, '#ffe0a0', 0.6 * f); c.fillStyle = `rgba(255,250,226,${f})`; c.beginPath(); c.arc(lx, ly, 3.4, 0, TAU); c.fill(); if (s > 1.4) for (let k = 0; k < 3; k++) { const v = fr(s * 1.7 + Q[i][k] + k * 0.33), [x, y] = pos(i, Math.max(0, s - v * 1.1)); c.fillStyle = `rgba(255,196,110,${0.75 * (1 - v) * f})`; c.fillRect(x + (Q[i][k] - 0.5) * 20 * v, y + 34 * v * v, 2.4, 2.4); } }); }
    c.globalCompositeOperation = 'source-over'; c.fillStyle = '#020308'; c.beginPath(); c.moveTo(0, 1080); for (let x = 0; x <= 1920; x += 16) c.lineTo(x, 1020 - 26 * Math.abs(Math.sin(x * 0.004 + 0.6)) - 9 * Math.abs(Math.sin(x * 0.045)) - 5 * Math.abs(Math.sin(x * 0.11))); c.lineTo(1920, 1080); c.fill();
  }} />;
};
