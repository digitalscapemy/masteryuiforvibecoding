import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mix, rgba, arr, camera, Cv, confetti, render3, lathe, shuttleMesh, xf, glow, vgrad, V3} from './bm';

const cam = camera([0, -9.4, 4.1], [0, 0, 1.45], 46);
export const P0440EmptyPlinthRing: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#ffd9c7'], [0.55, '#ffe9dd'], [1, '#f6bfa9']]); c.fillRect(0, 0, W, H); glow(c, 960, 420, 900, '#ffffff', 0.7);
    const o = {amb: 0.7, sky: '#b0566a', light: [-0.5, -0.6, 1] as V3};
    render3(c, cam, lathe([[0.01, 0], [4.1, 0], [4.2, -0.08], [4.2, -0.4]], (j) => (j ? '#ff9c86' : '#ffe4d8'), 90), o);
    const P = arr(7, (i) => { const a = TAU * (i / 7 + t), h = 0.75 + 0.55 * (0.5 + 0.5 * wave(t, 2, i / 7)); return {x: Math.cos(a) * 2.9, y: Math.sin(a) * 2.9, h, i}; }).sort((a, b) => b.y - a.y);
    const C = ['#ffb59e', '#fff6f0', '#ffc9d6', '#ffdf9e'];
    for (const p of P) { const s = cam.p([p.x, p.y, 0]), r = cam.px([p.x, p.y, 0]); glow(c, s[0] + r * 0.25, s[1] + r * 0.06, r * 1.15, '#a8485a', 0.4, 0.34); }
    const mid = () => { const s = cam.p([0, 0, 0]), r = cam.px([0, 0, 0]); glow(c, s[0], s[1], r * 1.5, '#a8485a', 0.35, 0.34); render3(c, cam, [...lathe([[0.85, 0], [0.85, 1.05], [0.9, 1.08], [0.9, 1.16], [0.01, 1.16]], '#fff7f2', 48), ...lathe([[0.91, 0.5], [0.87, 0.5], [0.87, 0.62], [0.91, 0.62]], '#f0b04a', 48, 1)], o); const M = xf([0, 0, 2.15 + 0.1 * wave(t, 1)], 0.0135, t * TAU, 1.57, 0); render3(c, cam, shuttleMesh(M, 0, {band: '#ff7d6b', v2: '#ffd8cc', ln: '#e8a898'}), {...o, amb: 0.78}); };
    let done = false; for (const p of P) { if (!done && p.y < 0) { done = true; mid(); } render3(c, cam, lathe([[0.62, 0], [0.62, p.h - 0.06], [0.58, p.h], [0.01, p.h]], (j) => (j > 1 ? mix(C[p.i % 4], '#ffffff', 0.35) : C[p.i % 4]), 40, 0, [p.x, p.y, 0]), o); const s = cam.p([p.x, p.y, p.h + 0.01]), r = cam.px([p.x, p.y, p.h]) * 0.42; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 3; c.beginPath(); c.ellipse(s[0], s[1], r, r * 0.38, 0, 0, TAU); c.stroke(); }
    confetti(c, t, 46, ['#ff8f7a', '#ffd06b', '#ffffff', '#ffb3c6'], 3, {s: 0.8, a: 0.9});
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
