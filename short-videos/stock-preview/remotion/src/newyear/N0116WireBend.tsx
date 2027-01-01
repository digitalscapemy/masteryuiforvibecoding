import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {rgba, Cv, clamp, hold, mix, mod, poly, sm} from './kit0104';
/** Sehelai dawai perak lurus membengkok sendiri menjadi 2028 bersambung, kemudian lurus semula. */
const S0 = poly('M232 480C250 330 470 300 470 450C470 590 300 640 240 760C330 720 420 790 540 752C640 730 590 560 640 440C700 320 850 360 840 540C830 720 720 800 660 700C600 560 700 400 840 420C960 440 930 560 1010 480C1020 330 1230 300 1230 450C1230 590 1060 640 1000 760C1090 720 1180 790 1300 752C1420 700 1390 640 1500 560C1620 480 1640 330 1540 330C1430 330 1430 460 1540 540C1660 620 1640 760 1540 760C1420 760 1420 640 1520 560C1600 500 1700 560 1830 470', 6), N = S0.length;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createRadialGradient(800, 380, 60, 960, 540, 1200); g.addColorStop(0, '#f04a3e'); g.addColorStop(1, '#a8141c'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.055)'; for (let j = 0; j < 19; j++) for (let i = 0; i < 33; i++) { c.beginPath(); c.arc(i * 60 + (j % 2) * 30, j * 60, 3.5, 0, TAU); c.fill(); }
  const P = S0.map((p, i) => { const u = i / (N - 1), k = sm(0, 1, clamp((hold(t, 0.22, 0.46, 0.54, 0.78)) * 2.2 - (1 - u) * 1.2)), lx = mix(-60, W + 60, u), ly = 560 + 26 * Math.sin(u * 9 + TAU * t) * 0.5, b = Math.sin(k * Math.PI) * 60 * Math.sin(u * 30); return {x: mix(p.x, lx, k), y: mix(p.y, ly, k) + b + 3 * wave(t, 2, u * 3)}; });
  c.lineCap = c.lineJoin = 'round'; const L = (w: number, f: string, dx: number, dy: number, a = 0, b = N) => { c.lineCap = w > 13 && b - a < 20 ? 'butt' : 'round'; c.strokeStyle = f; c.lineWidth = w; c.beginPath(); for (let i = a; i < b; i++) c.lineTo(P[i].x + dx, P[i].y + dy); c.stroke(); };
  L(26, 'rgba(70,0,8,.28)', 26, 40); L(20, 'rgba(70,0,8,.3)', 16, 25); for (let s = 0; s < N - 1; s += 12) { const e = Math.min(N, s + 14); L(25, '#3b3f48', 0, 0, s, e); L(20, '#8f97a4', -0.5, -1, s, e); L(13, '#d3d9e2', -2, -3, s, e); L(5, '#ffffff', -4, -5.5, s, e); }
  for (let i = 0; i < N; i += 1) { const u = i / N, d = mod(u - t * 2 + 0.5) - 0.5, k = Math.exp(-(d * d) / 0.0004); if (k < 0.1) continue; c.fillStyle = `rgba(255,255,255,${k})`; c.beginPath(); c.arc(P[i].x - 3, P[i].y - 4, 9 * k, 0, TAU); c.fill(); }
};
export const N0116WireBend: React.FC = () => <Cv draw={draw} />;
