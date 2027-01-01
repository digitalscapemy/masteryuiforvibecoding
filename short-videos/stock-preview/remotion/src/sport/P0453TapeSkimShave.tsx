import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, W, wave} from '../lib';
import {mod, lerp, rgba, rnd, arr, pts, shuttleCv, Cv, vig, vgrad, fillP, strokeP} from './bm';

export const P0453TapeSkimShave: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#0f5a5c'], [0.55, '#1c8480'], [1, '#07302f']]); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 30; i++) { const q = rnd(i + 8), x = q() * W, y = q() * 640, r = 30 + q() * 110; c.fillStyle = rgba(['#a9f0e4', '#fff1c4', '#58c9bb'][i % 3], 0.08 + 0.05 * wave(t, 1, q())); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = rgba('#e9fffa', 0.08); c.lineWidth = 3; c.stroke(); }
    const u = mod(t + 0.5), dip = (x: number) => 9 * Math.exp(-(((x - 960) / 190) ** 2)) * pulse(u, 0.5, 0.14) + 5 * Math.sin((x / 420) * TAU - t * TAU * 3) * pulse(u, 0.62, 0.16), ty = 690;
    c.lineCap = 'round'; for (let pass = 0; pass < 2; pass++) { for (let i = -1; i < 24; i++) { const x = i * 88; strokeP(c, `M${x} ${ty + 130 + dip(x)}Q${x + 7} ${ty + 260} ${x + dip(x)} ${H + 20}`, pass ? '#dff1ec' : 'rgba(3,26,26,.6)', pass ? 9 : 16); } for (let j = 0; j < 4; j++) { const y = ty + 196 + j * 88; strokeP(c, pts(arr(25, (i) => [i * 80, y + 5 * Math.sin(i * 1.1) + dip(i * 80) * 0.6]), false), pass ? '#dff1ec' : 'rgba(3,26,26,.6)', pass ? 9 : 16); } } for (let i = -1; i < 24; i++) for (let j = 0; j < 4; j++) { c.fillStyle = '#f7fffc'; c.beginPath(); c.arc(i * 88 + 4, ty + 198 + j * 88 + 5 * Math.sin(i * 1.2) + dip(i * 88) * 0.6, 11, 0, TAU); c.fill(); }
    const top = arr(49, (i) => [i * 40, ty + dip(i * 40)]), bot = arr(49, (i) => [W - i * 40, ty + 138 + dip(W - i * 40) * 0.9]); const g = c.createLinearGradient(0, ty, 0, ty + 138); g.addColorStop(0, '#ffffff'); g.addColorStop(0.16, '#f4f8f6'); g.addColorStop(1, '#a5bcb7'); fillP(c, pts([...top, ...bot]), g); c.setLineDash([24, 15]); strokeP(c, pts(top.map((p) => [p[0], p[1] + 20]), false), 'rgba(120,150,145,.9)', 4.5); strokeP(c, pts(top.map((p) => [p[0], p[1] + 114]), false), 'rgba(110,140,135,.9)', 4.5); c.setLineDash([]); c.strokeStyle = 'rgba(130,160,154,.16)'; c.lineWidth = 2; for (let i = 0; i < 190; i++) { c.beginPath(); c.moveTo(i * 10.2, ty + dip(i * 10.2)); c.lineTo(i * 10.2, ty + 138 + dip(i * 10.2)); c.stroke(); }
    const X = lerp(-420, 2340, u), Y = 560 + 150 * (((X - 960) / 1380) ** 2) * -1.6 - 6 + 0 * X, rot = 9 * ((960 - X) / 1380) * -1.4; c.fillStyle = `rgba(20,70,66,${0.34 * pulse(u, 0.5, 0.2)})`; c.beginPath(); c.ellipse(X - 70, ty + 16, 230, 12, 0, 0, TAU); c.fill(); shuttleCv(c, X, Y + 8, 4.1, rot, 0.14, TAU * t * 2, {v2: '#a5c2bf', ln: '#7f9f9b', band: '#16807a'});
    for (let i = 0; i < 12; i++) { const q = rnd(i + 30), s = mod(u - 0.47 - q() * 0.06), l = 0.34 + q() * 0.16; if (s > l) continue; const k = s / l, x = 860 + (q() - 0.4) * 260 + k * (120 + q() * 330) + 30 * Math.sin(k * 9 + i), y = ty - 30 - Math.sin(k * Math.PI * 0.8) * (60 + q() * 130) + k * k * 190, a = k * 8 + i; c.save(); c.translate(x, y); c.rotate(a); c.scale(1, Math.cos(k * 11 + i) * 0.7 + 0.3); c.globalAlpha = Math.min(1, (1 - k) * 3); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(0, -12, 26, 0); c.quadraticCurveTo(0, 9, -26, 0); c.fill(); strokeP(c, 'M-26 0H26', '#b9d0cb', 1.6); c.restore(); }
    vig(c, 0.45, '#021a1a');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
