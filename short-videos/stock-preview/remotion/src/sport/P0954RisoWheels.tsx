import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {Ctx, Cv, mix, rnd} from './kit1720';

/** Risograf: tiga roda dakwat berlainan bertindih tak sejajar; titik separa tona dan warna campur. */
const INK = ['#0a5bd6', '#ff4f8b', '#ffd400'];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#f7f2e6'; c.fillRect(0, 0, 1920, 1080); c.globalCompositeOperation = 'multiply';
  const W3 = [[650, 560, 400], [1270, 560, 400], [960, 480, 430]];
  W3.forEach(([x0, y0, R], i) => { const x = x0 + 70 * wave(t, 1, i / 3) + 9, y = y0 + 46 * wave(t, 1, i / 3 + 0.25) - 5 * i, a = t * TAU * (i % 2 ? -1 : 1), k = INK[i]; c.strokeStyle = k; c.fillStyle = k;
    c.lineWidth = 44; c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke(); c.lineWidth = 9; c.beginPath(); c.arc(x, y, R - 46, 0, TAU); c.stroke(); for (let j = 0; j < 56; j++) { const q = a + (j / 56) * TAU; c.lineWidth = 15; c.beginPath(); c.moveTo(x + (R + 20) * Math.cos(q), y + (R + 20) * Math.sin(q)); c.lineTo(x + (R + 34) * Math.cos(q), y + (R + 34) * Math.sin(q)); c.stroke(); }
    for (let j = 0; j < 24; j++) { const q = a + (j / 24) * TAU, s = j % 2 ? 0.34 : -0.34; c.lineWidth = 7; c.beginPath(); c.moveTo(x + 46 * Math.cos(q + s * 2), y + 46 * Math.sin(q + s * 2)); c.lineTo(x + (R - 48) * Math.cos(q), y + (R - 48) * Math.sin(q)); c.stroke(); }
    c.beginPath(); c.arc(x, y, 52, 0, TAU); c.fill();
    /* separa tona di dalam roda: sektor */ const g = 21; for (let u = -R; u < R; u += g) for (let v = -R; v < R; v += g) { const an = [0.26, 1.05, 0.0][i], px = u * Math.cos(an) - v * Math.sin(an), py = u * Math.sin(an) + v * Math.cos(an), d = Math.hypot(px, py); if (d > R - 62 || d < 64) continue; const z = 0.5 + 0.5 * Math.cos(Math.atan2(py, px) * 2 - a * 2 + i), rr = g * 0.56 * z * (0.45 + 0.55 * d / R); if (rr < 1.3) continue; c.beginPath(); c.arc(x + px, y + py, rr, 0, TAU); c.fill(); } });
  c.fillStyle = INK[0]; c.fillRect(0, 1000, 1920, 80); c.fillStyle = INK[1]; c.fillRect(0, 984, 1920, 34); c.fillStyle = INK[2]; c.fillRect(0, 1030, 1920, 50);
  c.globalCompositeOperation = 'source-over'; rnd(5, 900, (r) => { c.fillStyle = mix('#f7f2e6', '#ffffff', r()); c.globalAlpha = 0.5; c.fillRect(r() * 1920, r() * 1080, 1.5 + r() * 3, 1.5 + r() * 2); }); rnd(6, 300, (r, i) => { c.fillStyle = INK[i % 3]; c.globalAlpha = 0.3; c.fillRect(r() * 1920, r() * 1080, 2, 2); }); c.globalAlpha = 1;
  c.strokeStyle = '#2a2a33'; c.lineWidth = 3; for (const [x, y] of [[60, 60], [1860, 60], [60, 930], [1860, 930]]) { c.beginPath(); c.arc(x, y, 15, 0, TAU); c.moveTo(x - 26, y); c.lineTo(x + 26, y); c.moveTo(x, y - 26); c.lineTo(x, y + 26); c.stroke(); }
};
export const P0954RisoWheels: React.FC = () => <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
