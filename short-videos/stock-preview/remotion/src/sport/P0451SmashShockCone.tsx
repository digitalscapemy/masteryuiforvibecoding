import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, rgba, rnd, shuttleCv, Cv, glow, vig} from './bm';

export const P0451SmashShockCone: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#080302'; c.fillRect(0, 0, W, H); glow(c, 1300, 640, 1100, '#7a2206', 0.5); const n = 2, u = mod(t * n + 0.55), a = 0.62, ca = Math.cos(a), sa = Math.sin(a), sh = 10 * Math.sin(TAU * t * 30) * 0.25;
    c.save(); c.translate(1330 + sh + 26 * wave(t, 2), 690 + 16 * wave(t, 2)); c.rotate(a); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 46; i++) { const q = rnd(i + 3), y = (q() - 0.5) * 900, k = 2 + Math.floor(q() * 3), v = mod(q() + t * k * 2), x = 700 - v * 2700, L = 160 + q() * 420; const g = c.createLinearGradient(x, 0, x + L, 0); g.addColorStop(0, 'rgba(255,120,40,0)'); g.addColorStop(1, `rgba(255,190,110,${0.28 * q() + 0.08})`); c.fillStyle = g; c.fillRect(x, y, L, 2 + q() * 3); }
    const ex = c.createLinearGradient(-1500, 0, 20, 0); ex.addColorStop(0, 'rgba(255,60,0,0)'); ex.addColorStop(0.75, 'rgba(255,110,20,.35)'); ex.addColorStop(1, 'rgba(255,210,130,.75)'); c.fillStyle = ex; c.beginPath(); c.moveTo(20, -50); c.quadraticCurveTo(-500, -120, -1500, -10); c.lineTo(-1500, 10); c.quadraticCurveTo(-500, 120, 20, 50); c.fill();
    for (let i = 0; i < 7; i++) { const v = mod(t * 4 + i / 7), x = 90 - v * 880, r = 40 + (v ** 0.85) * 420, al = (1 - v) ** 1.4; for (const [w, b] of [[26, 0.1], [11, 0.25], [3.5, 0.95]]) { c.strokeStyle = `rgba(255,${Math.round(210 - v * 120)},${Math.round(150 - v * 130)},${al * b})`; c.lineWidth = w; c.beginPath(); c.ellipse(x, 0, r * 0.26, r, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); } }
    for (const s of [-1, 1]) for (const [w, b] of [[20, 0.12], [4, 0.8]]) { const g = c.createLinearGradient(120, 0, -800, 0); g.addColorStop(0, `rgba(255,240,210,${b})`); g.addColorStop(1, 'rgba(255,90,20,0)'); c.strokeStyle = g; c.lineWidth = w; c.beginPath(); c.moveTo(128, 0); c.quadraticCurveTo(60, s * 60, -800, s * 440); c.stroke(); }
    const r = rnd(5); for (let i = 0; i < 150; i++) { const v = mod(r() + t * (3 + Math.floor(r() * 3))), y = (r() - 0.5) * 2, x = 40 - v * 1300, Y = y * (36 + v * 300) + 14 * wave(t, 4, r()); c.fillStyle = `rgba(255,${120 + Math.floor(r() * 120)},60,${(1 - v) * 0.9})`; c.beginPath(); c.arc(x, Y, 1.4 + r() * 3.6 * (1 - v), 0, TAU); c.fill(); }
    c.globalCompositeOperation = 'source-over'; shuttleCv(c, 20, 0, 3.5, 0, 0.16, TAU * t * 4, {v: '#fff4e2', v2: '#d58a4a', ln: '#a8541c', cork: '#ffffff', cork2: '#ff9a4a', band: '#ff5a1a', th: '#ffe0b0'}); c.globalCompositeOperation = 'lighter'; glow(c, 110, 0, 190 + 20 * wave(t, 6), '#ffd08a', 0.75); c.restore(); void ca; void sa; void u; vig(c, 0.55);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
