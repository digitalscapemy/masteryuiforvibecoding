import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, W, wave} from '../lib';
import {mod, lerp, ss, mix, rgba, rnd, camera, Cv, confetti, render3, lathe, shuttleMesh, xf, glow, vig, fillP, V3} from './bm';

const cam = camera([-0.9, -7.4, 1.7], [1.35, 0, 1.3], 42);
export const P0513GoldenShuttleTrophy: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#070503'; c.fillRect(0, 0, W, H); glow(c, 720, 400, 900, '#7a4a10', 0.6); for (let i = 0; i < 40; i++) { const q = rnd(i + 3), r = 8 + q() * 50; c.fillStyle = rgba('#ffc860', 0.06 + 0.07 * (0.5 + 0.5 * wave(t, 1 + (i % 3), q()))); c.beginPath(); c.arc(q() * W, q() * 700, r, 0, TAU); c.fill(); } for (let k = 0; k < 2; k++) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(255,214,130,.32)'); g.addColorStop(1, 'rgba(255,214,130,0)'); c.fillStyle = g; const x = 360 + k * 620, d = 90 * wave(t, 1, k / 2); c.beginPath(); c.moveTo(x - 16, -10); c.lineTo(x + 16, -10); c.lineTo(740 + d + 220, 950); c.lineTo(740 + d - 220, 950); c.fill(); }
    fillP(c, `M0 930H${W}V${H}H0Z`, '#0c0805'); glow(c, 680, 980, 620, '#ffb84a', 0.3, 0.16); const a = t * TAU, o = {amb: 0.35, sky: '#120a02', light: [-0.5, -0.6, 1] as V3}; const mar = lathe([[1.02, -0.05], [1.02, 0.1], [0.94, 0.14], [0.94, 0.5], [0.86, 0.55], [0.5, 0.58]], (j, i) => (j === 2 ? mix('#1c1a1e', '#4a4650', ((i * 7 + 3) % 11) / 30) : '#26232a'), 56, 2), gold = [...lathe([[0.52, 0.58], [0.5, 0.66], [0.3, 0.72], [0.14, 0.86], [0.1, 1.0], [0.16, 1.06], [0.1, 1.12], [0.2, 1.2]], '#e8a92c', 48, 1), ...lathe([[0.945, 0.24], [0.96, 0.26], [0.96, 0.4], [0.945, 0.42]], '#e8a92c', 56, 1)];
    render3(c, cam, [...mar, ...gold], o); const M = xf([0, 0, 1.52], 0.0165, a, 1.5708, 0); const sm = shuttleMesh(M, 0, {v: '#f2b93a', v2: '#c98a1a', ln: '#a86a10', cork: '#ffcf5a', band: '#b5781a', th: '#ffe08a'}, 1); render3(c, cam, sm, o);
    const u = mod(t * 2), y = lerp(1000, 120, ss(0.1, 0.75, u)); void y; for (const [x, y0, p] of [[560, 260, 0.1], [860, 300, 0.45], [690, 610, 0.8], [780, 180, 0.62]]) { const k = pulse(u, p, 0.07); if (k > 0.02) { glow(c, x, y0, 120 * k, '#fff3cf', k); c.save(); c.translate(x, y0); c.rotate(t * TAU); fillP(c, `M0 ${-60 * k}L6 -6L${60 * k} 0L6 6L0 ${60 * k}L-6 6L${-60 * k} 0L-6 -6Z`, '#fffbe8'); c.restore(); } } confetti(c, t, 34, ['#ffd36b', '#b57a1a', '#fff0c0'], 7, {s: 0.7, a: 0.75}); vig(c, 0.5);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
