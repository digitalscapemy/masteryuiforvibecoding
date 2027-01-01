import React from 'react';
import {useT} from '../lib';
import {BM, cl, Cv, ez, fr, glow} from './N0401Kit';

/** Papan pin bercahaya 48x27: bentuk 3, 2, 1, 2028 dengan warna bergelombang; pin lain jadi bingkai reben. */
const NX = 46, NY = 25, S = 40, OX = (1920 - (NX - 1) * S) / 2, OY = (1080 - (NY - 1) * S) / 2, HUE = ['#ff3a5c', '#ff8a2a', '#ffe03a', '#3ae07a', '#2ac4ff', '#9a6aff'];
const mask = (s: string) => { const m = new Set<number>(), k = s.length > 1 ? 2 : 3, w = s.length * 5 * k + (s.length - 1) * 1, h = 7 * k, x0 = Math.round((NX - w) / 2), y0 = Math.round((NY - h) / 2); [...s].forEach((c, n) => BM[c].forEach((r, j) => [...r].forEach((b, i) => { if (b === '1') for (let a = 0; a < k; a++) for (let e = 0; e < k; e++) m.add((y0 + j * k + e) * NX + x0 + n * (5 * k + 1) + i * k + a); }))); return m; };
const MS = ['3', '2', '1', '2028'].map(mask);
export const N0459PegLightCount: React.FC = () => {
  const t = fr(useT() + 0.7);
  return <Cv draw={(c) => {
    c.fillStyle = '#0d0c12'; c.fillRect(0, 0, 1920, 1080); const g = c.createRadialGradient(960, 540, 100, 960, 540, 1100); g.addColorStop(0, '#23202e'); g.addColorStop(1, '#09080d'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    const ph = t < 0.15 ? 0 : t < 0.3 ? 1 : t < 0.45 ? 2 : 3, st = [0, 0.15, 0.3, 0.45][ph], prev = (ph + 3) % 4;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const id = j * NX + i, x = OX + i * S, y = OY + j * S, d = Math.hypot(i - NX / 2, j - NY / 2) / 27, k = ez(t, st + d * 0.05, st + d * 0.05 + 0.025), a = MS[prev].has(id) ? 1 - k : 0, b = MS[ph].has(id) ? k : 0, edge = i < 2 || j < 2 || i >= NX - 2 || j >= NY - 2, rim = edge ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(6.283 * (4 * t - (Math.atan2(j - NY / 2, i - NX / 2) / 6.283) * 6))) : 0, v = Math.max(a, b, rim), col = edge ? HUE[Math.floor(fr((i + j) / 12 + t) * 6)] : ph === 3 && b > 0 ? HUE[Math.floor(fr(i / 46 + j / 60 - 2 * t) * 6)] : HUE[[0, 2, 3, 4][b > 0 ? ph : prev]];
      c.fillStyle = '#05040a'; c.beginPath(); c.arc(x, y, 11, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 11.5, 0.3, 2.6); c.stroke();
      if (v > 0.03) { c.globalAlpha = cl(v); c.fillStyle = col; c.beginPath(); for (let q = 0; q < 6; q++) c.lineTo(x + 16 * Math.cos((q * Math.PI) / 3), y + 16 * Math.sin((q * Math.PI) / 3)); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(x - 3, y - 4, 6, 0, 7); c.fill(); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(x + 16, y); c.lineTo(x + 8, y + 13.9); c.lineTo(x - 8, y + 13.9); c.lineTo(x, y); c.fill(); c.globalAlpha = 1; } }
    c.globalCompositeOperation = 'lighter'; const cc = ph === 3 ? HUE : [HUE[[0, 2, 3][ph]]]; if (ph < 3) glow(c, 960, 540, 620, cc[0], 0.35); else for (let q = 0; q < 6; q++) glow(c, 260 + q * 280, 540, 380, HUE[Math.floor(fr(q / 6 - 2 * t) * 6)], 0.26);
  }} />;
};
