import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, W, wave} from '../lib';
import {clamp, rgba, arr, shuttleCv, Cv, fillP} from './bm';

export const P0478PressureIsobars: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const X = 1060, Y = 600, S = 5.4, NX = 192, NY = 108, cs = W / NX, LV = 11, pal = ['#0b1f5c', '#123f94', '#1a6bc2', '#1fa0cf', '#2fc9b0', '#7fdc7a', '#d9e24f', '#ffc43a', '#ff8a2f', '#f0502f', '#b51f3a']; const br = 1 + 0.09 * wave(t, 2);
    const F0 = (x: number, y: number) => { const d = x - X - 130, e = y - Y, hi = 1.0 * Math.exp(-((d * d) / (190 * br) ** 2 + (e * e) / (170 * br) ** 2)), sd = (s: number) => -0.5 * Math.exp(-(((x - X + 40) / 250) ** 2 + ((e - s * 185) / 110) ** 2)), wk = -0.42 * Math.exp(-(((x - X + 520) / 300) ** 2 + (e / 150) ** 2)) * (1 + 0.25 * Math.sin(TAU * (x / 260 + t * 2)) * Math.sign(1)); return 0.44 + hi * 0.56 + (sd(1) + sd(-1)) * 0.62 + wk * 0.75 + 0.02 * Math.sin(x / 190 + TAU * t) * Math.cos(y / 150 - TAU * t); };
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const v = F0((i + 0.5) * cs, (j + 0.5) * cs), k = clamp(Math.floor(v * LV), 0, LV - 1); c.fillStyle = pal[k]; c.fillRect(i * cs, j * cs, cs + 0.6, cs + 0.6); }
    // kontur (marching squares)
    c.lineWidth = 3; c.lineCap = 'round'; const G: number[][] = arr(NY + 1, (j) => arr(NX + 1, (i) => F0(i * cs, j * cs) * LV)); for (let L = 1; L < LV; L++) { c.strokeStyle = L % 2 ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.35)'; c.beginPath(); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = G[j][i], b = G[j][i + 1], d = G[j + 1][i + 1], e = G[j + 1][i], m = Math.min(a, b, d, e), M = Math.max(a, b, d, e); if (m >= L || M < L) continue; const p: number[][] = []; const E = (u: number, v: number, x0: number, y0: number, x1: number, y1: number) => { if (u < L !== v < L) { const k = (L - u) / (v - u); p.push([(x0 + (x1 - x0) * k) * cs, (y0 + (y1 - y0) * k) * cs]); } }; E(a, b, i, j, i + 1, j); E(b, d, i + 1, j, i + 1, j + 1); E(d, e, i + 1, j + 1, i, j + 1); E(e, a, i, j + 1, i, j); for (let k = 0; k + 1 < p.length; k += 2) { c.moveTo(p[k][0], p[k][1]); c.lineTo(p[k + 1][0], p[k + 1][1]); } } c.stroke(); }
    shuttleCv(c, X, Y, S, 0, 0.14, TAU * t / 2 * 2, {v: '#ffffff', v2: '#a9b8d6', ln: '#55668f', band: '#b51f3a'}); pal.forEach((p, i) => { c.fillStyle = p; c.fillRect(120, 820 - i * 46, 46, 47); }); c.strokeStyle = '#fff'; c.lineWidth = 5; c.strokeRect(120, 361, 46, 506); const m = 820 - (0.5 + 0.5 * wave(t, 2)) * 60 - 380; fillP(c, `M176 ${m}l34 -18v36Z`, '#fff');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
