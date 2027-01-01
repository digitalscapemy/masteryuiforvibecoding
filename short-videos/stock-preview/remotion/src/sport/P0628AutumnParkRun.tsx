import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {clamp, Cv, fr, lerp, mix, seq} from './P0601StartCorral';

type D = {x: number; y: number; l: number; w: number; a: number; c: string; m: number; p: number};
const r = mulberry32(131), A: D[] = [], pick = (a: string[]) => mix(a[Math.floor(r() * a.length)], r() > 0.5 ? '#fff2cf' : '#2b1a2a', r() * 0.2);
const put = (x: number, y: number, l: number, w: number, a: number, c: string[], m = 0) => A.push({x, y, l, w, a, c: pick(c), m, p: r()});
for (let i = 0; i < 900; i++) { const y = r() * 620; put(r() * 1920, y, 60 + r() * 50, 20, r() * 0.5 - 0.25, y < 260 ? ['#a8cbd8', '#c3d9da', '#8fb9cc'] : ['#f3e3b4', '#f7d79a', '#e9e0c0'], 2); }
for (let i = 0; i < 700; i++) { const y = 560 + r() ** 0.8 * 540; put(r() * 1920, y, 30 + (y - 540) * 0.12, 9 + (y - 540) * 0.03, r() * 0.4 - 0.2, ['#8c8a3e', '#b59a3c', '#d6a13b', '#73793b']); }
const hw = (y: number) => 26 + ((y - 575) / 505) * 560;
for (let i = 0; i < 900; i++) { const y = 576 + r() ** 0.7 * 520, x = 960 + (r() * 2 - 1) * hw(y); put(x, y, 26 + (y - 560) * 0.15, 8 + (y - 560) * 0.034, (r() - 0.5) * 0.3, Math.abs(x - 960) > hw(y) * 0.86 ? ['#7c5a45', '#64493f'] : ['#c9a382', '#b98d70', '#dcbd98', '#a87c68']); }
// pokok berpasangan
for (let k = 0; k < 6; k++) for (const d of [-1, 1]) { const s = 0.2 + k * k * 0.055 + k * 0.06, by = 576 + k * k * 15 + k * 12, x = 960 + d * (hw(by) + 60 * s + 30); for (let i = 0; i < 26 + k * 8; i++) put(x + (r() - 0.5) * 42 * s, by - r() * 330 * s, 60 * s, 16 * s, 1.57 + (r() - 0.5) * 0.3, ['#4b2f2c', '#6d4636', '#33222a']); for (let i = 0; i < 120 + k * 42; i++) { const a = r() * TAU, q = Math.sqrt(r()); put(x + Math.cos(a) * q * 250 * s - d * 30 * s, by - 430 * s + Math.sin(a) * q * 200 * s, 62 * s * (0.6 + r() * 0.6), 24 * s, r() * 3, Math.sin(a) < -0.1 ? ['#f6b73c', '#f9d06a', '#ef8f2e'] : ['#c9462a', '#a8332a', '#e0702b'], 1); } }
for (let i = 0; i < 260; i++) { const y = 620 + r() * 450; put(960 + (r() < 0.5 ? -1 : 1) * hw(y) * (0.75 + r() * 0.5), y, 20 + (y - 600) * 0.06, 9 + (y - 600) * 0.02, r() * 3, ['#f09a2e', '#d2502b', '#f6c353']); }
const LF = seq(70, () => ({x: r() * 2000 - 40, s: 9 + r() * 20, p: r(), k: 1 + Math.floor(r() * 2), c: pick(['#f6b73c', '#e0702b', '#c9462a', '#f9d06a']), q: r()}));
/** Laluan taman musim luruh, sapuan impasto; daun gugur. */
export const P0628AutumnParkRun: React.FC = () => <Cv draw={(c, t) => {
  c.fillStyle = '#ecd9ac'; c.fillRect(0, 0, 1920, 1080); c.lineCap = 'round';
  const sun = c.createRadialGradient(960, 470, 10, 960, 470, 420);
  A.forEach((d, i) => {
    const s = d.m === 1 ? 7 * Math.sin(TAU * (2 * t + d.x / 900 + d.p * 0.2)) * (d.w / 24) : d.m === 2 ? 14 * Math.sin(TAU * (t + d.p)) : 0, a = d.a + (d.m === 1 ? 0.16 * Math.sin(TAU * (2 * t + d.p)) : 0), x = d.x + s, y = d.y, ca = Math.cos(a) * d.l * 0.5, sa = Math.sin(a) * d.l * 0.5;
    if (i === 900) { sun.addColorStop(0, 'rgba(255,248,214,.95)'); sun.addColorStop(0.3, 'rgba(255,226,150,.6)'); sun.addColorStop(1, 'rgba(255,214,130,0)'); c.fillStyle = sun; c.fillRect(0, 0, 1920, 1080); }
    c.strokeStyle = d.c; c.lineWidth = d.w; c.beginPath(); c.moveTo(x - ca, y - sa); c.lineTo(x + ca, y + sa); c.stroke();
    if (d.w > 8 && d.m !== 2) { const nx = -Math.sin(a) * d.w * 0.28, ny = Math.cos(a) * d.w * 0.28; c.strokeStyle = 'rgba(255,245,220,.24)'; c.lineWidth = d.w * 0.14; c.beginPath(); c.moveTo(x - ca - nx, y - sa - ny); c.lineTo(x + ca - nx, y + sa - ny); c.stroke(); c.strokeStyle = 'rgba(40,15,20,.16)'; c.beginPath(); c.moveTo(x - ca + nx, y - sa + ny); c.lineTo(x + ca + nx, y + sa + ny); c.stroke(); }
  });
  // palang mula dua tiang + kain
  const y0 = 760, h = hw(y0) + 20; for (const d of [-1, 1]) { c.strokeStyle = '#4b2f2c'; c.lineWidth = 22; c.beginPath(); c.moveTo(960 + d * h, y0 + 10); c.lineTo(960 + d * h, 470); c.stroke(); c.strokeStyle = '#a8735a'; c.lineWidth = 6; c.beginPath(); c.moveTo(960 + d * h - 5, y0 + 6); c.lineTo(960 + d * h - 5, 474); c.stroke(); }
  for (let i = 0; i < 46; i++) { const u = i / 45, x = lerp(960 - h, 960 + h, u), yy = 486 + 26 * Math.sin(Math.PI * u) + 5 * Math.sin(TAU * (2 * t - u * 2)); c.strokeStyle = mix(i % 9 < 3 ? '#fdf3dc' : '#c5362f', '#2b1a2a', clamp(0.16 + 0.16 * Math.sin(TAU * (2 * t - u * 2)))); c.lineWidth = 13; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 2, yy + 62); c.stroke(); }
  LF.forEach((l) => { const u = fr(l.p + t * l.k), x = l.x + 70 * Math.sin(TAU * (u * 2 + l.q)), y = u * 1180 - 50, a = TAU * (u * 2 + l.q), w = Math.abs(Math.cos(TAU * (u * 3 + l.q))) * 0.8 + 0.2; c.save(); c.translate(x, y); c.rotate(a); c.scale(1, w); c.fillStyle = l.c; c.beginPath(); c.moveTo(-l.s, 0); c.quadraticCurveTo(0, -l.s * 0.9, l.s, 0); c.quadraticCurveTo(0, l.s * 0.9, -l.s, 0); c.fill(); c.strokeStyle = 'rgba(90,30,20,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-l.s * 1.3, 0); c.lineTo(l.s * 0.8, 0); c.stroke(); c.restore(); });
}} />;
