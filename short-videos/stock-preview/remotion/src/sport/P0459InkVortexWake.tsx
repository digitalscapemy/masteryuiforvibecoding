import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, clamp, rgba, rnd, arr, pts, shuttleCv, Cv, Grain, strokeP} from './bm';

export const P0459InkVortexWake: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#f8f7f3'; c.fillRect(0, 0, W, H); const X0 = 520, Y0 = 600, D = 330; c.save(); c.translate(0, 0);
    const spiral = (cx: number, cy: number, R: number, s: number, a: number, rot: number) => { for (let b = 0; b < 3; b++) { const col = ['#1f2a7a', '#3f5fd0', '#8fa4ea'][b]; c.beginPath(); const N = 90; const q: number[][] = [], p: number[][] = []; for (let i = 0; i <= N; i++) { const k = i / N, th = rot + s * (k * 4.3 * Math.PI) + b * 0.55, r = R * (1 - k) ** 1.15 + 3, w = (R * 0.13 * (1 - k) + 2) * (b === 0 ? 1 : 0.75); p.push([cx + Math.cos(th) * (r + w), cy + Math.sin(th) * (r + w) * 0.92]); q.push([cx + Math.cos(th) * (r - w), cy + Math.sin(th) * (r - w) * 0.92]); } [...p, ...q.reverse()].forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fillStyle = rgba(col, a * (b === 0 ? 0.85 : 0.5)); c.fill(); } };
    const wv = (x: number) => 80 * clamp((x - X0) / 500) * Math.sin(TAU * ((x - X0) / D - t * 2)); for (let b = -7; b <= 7; b++) { const P = arr(100, (i) => { const x = X0 - 80 + i * 16; const k = clamp((x - X0) / 900); return [x, Y0 + wv(x) * (1 - Math.abs(b) * 0.05) + b * (10 + k * 18) + 8 * Math.sin(x / 90 + b - t * TAU * 2)]; }); strokeP(c, pts(P, false), rgba(['#1f2a7a', '#3f5fd0', '#9fb0ee'][Math.abs(b) % 3], 0.5 - Math.abs(b) * 0.045), 6 + Math.abs(b) * 1.3); }
    for (let i = -7; i < 11; i++) { const s = mod(i, 2) ? 1 : -1, x = X0 + 160 + (i + 2 * 2 * mod(t)) * (D / 2), k = clamp((x - X0 - 60) / 560); if (k <= 0) continue; spiral(x, Y0 - s * (74 + k * 46), 36 + k * 104, s, Math.min(1, k * 2.4), s * TAU * t * 2 + 0.6); }
    for (let i = 0; i < 9; i++) { const q = rnd(i + 2), s = i % 2 ? 1 : -1, y = Y0 + s * (230 + q() * 240), v = 1; void v; strokeP(c, pts(arr(60, (k) => [k * 34 - 20, y + 16 * Math.sin(k / 6 + i - t * TAU * 1)]), false), rgba('#8fa4ea', 0.2), 5 + q() * 12); }
    for (let i = 0; i < 60; i++) { const q = rnd(i + 90), u = mod(q() + t * 1), x = X0 + u * 1500, y = Y0 + (q() - 0.5) * 520 * clamp(u * 3) + wv(x) * 0.5; c.fillStyle = rgba('#1f2a7a', 0.65 * Math.sin(Math.PI * u)); c.beginPath(); c.arc(x, y, 2 + q() * 8, 0, TAU); c.fill(); }
    c.restore(); shuttleCv(c, X0 - 90, Y0 + 7 * wave(t, 2), 4.2, 180, 0.16, TAU * t, {v: '#ffffff', v2: '#b9c3ea', ln: '#1f2a7a', cork: '#1f2a7a', cork2: '#0f1650', band: '#3f5fd0', th: '#1f2a7a'});
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.08} k={0.5} fib={600} dark="#55608f" /></AbsoluteFill>;
};
