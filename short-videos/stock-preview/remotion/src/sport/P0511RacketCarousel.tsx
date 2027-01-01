import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mix, arr, camera, Cv, render3, lathe, xf, racketMesh, glow, vgrad, V3} from './bm';

const cam = camera([0, -9.6, 3.3], [0, 0, 1.75], 42);
export const P0511RacketCarousel: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#f3e6ff'], [0.6, '#ffe6ef'], [1, '#e0cdf5']]); c.fillRect(0, 0, W, H); glow(c, 960, 430, 900, '#ffffff', 0.8); const o = {amb: 0.68, sky: '#7a5a9a', light: [-0.5, -0.7, 1] as V3}, C = ['#ff8f8f', '#ffb86b', '#ffe07a', '#8fe0a5', '#7fd6e8', '#8fa8ff', '#c79bff', '#ff9fd6'], N = 8; const s0 = cam.p([0, 0, 0]); glow(c, s0[0], s0[1] + 40, 760, '#7a5a9a', 0.35, 0.3); render3(c, cam, lathe([[0.01, 0.34], [2.9, 0.34], [3.0, 0.3], [3.0, 0.08], [3.3, 0.04], [3.3, -0.1]], (j) => (j < 1 ? '#fff6fb' : j < 3 ? '#ffc2d6' : '#ffffff'), 64, 0, [0, 0, 0], t * TAU / 8), o);
    const ps = arr(N, (i) => { const a = TAU * (i / N + t) - 0.9; return {i, a, x: Math.cos(a) * 2.25, y: Math.sin(a) * 2.25}; }).sort((p, q) => q.y - p.y); let m = false; const mid = () => { render3(c, cam, [...lathe([[0.35, 0.34], [0.3, 0.5], [0.12, 0.7], [0.1, 3.3], [0.22, 3.45], [0.01, 3.7]], '#ffffff', 24, 2), ...lathe([[1.5, 3.05], [1.55, 3.1], [1.5, 3.15], [0.1, 3.2]], '#ffd6e4', 48, 0)], o); };
    for (const p of ps) { if (!m && p.y < 0) { m = true; mid(); } const K = 0.0044, M = xf([p.x, p.y, 2.86 + 0.05 * wave(t, 2, p.i / N)], K, p.a + Math.PI / 2, 0, 0.1); render3(c, cam, [...lathe([[0.3, 0.34], [0.28, 0.46], [0.12, 0.5], [0.07, 0.56], [0.07, 0.62]], '#ffffff', 16, 2, [p.x, p.y, 0]), ...racketMesh(M, {fr: C[p.i], fr2: '#ffffff', sh: '#ffffff', gr: mix(C[p.i], '#3a2a5a', 0.45), gr2: mix(C[p.i], '#3a2a5a', 0.3), st: '#ffffff'}, 11)], o); }
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
