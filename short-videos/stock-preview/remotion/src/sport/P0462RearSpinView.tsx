import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {mod, rgba, rnd, Cv, glow, vig, strokeP} from './bm';

export const P0462RearSpinView: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const X = 960, Y = 540, g = c.createRadialGradient(X, Y, 60, X, Y, 1150); g.addColorStop(0, '#3a78d8'); g.addColorStop(0.45, '#143a86'); g.addColorStop(1, '#050d2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) { const q = rnd(i + 2), a = q() * TAU, u = mod(q() + t * (2 + (i % 3))), r0 = 480 + u * u * 800, L = 40 + u * 220; strokeP(c, `M${X + Math.cos(a) * r0} ${Y + Math.sin(a) * r0}L${X + Math.cos(a) * (r0 + L)} ${Y + Math.sin(a) * (r0 + L)}`, `rgba(170,215,255,${0.5 * Math.sin(Math.PI * u)})`, 2 + u * 4); }
    c.save(); c.translate(X, Y); c.rotate((t * TAU) / 4); const R = 455, n = 16;
    for (let L = 0; L < 2; L++) for (let i = 0; i < n; i++) { c.save(); c.rotate((i / n) * TAU); const e = c.createLinearGradient(-80, -R, 90, -R * 0.5); e.addColorStop(0, '#ffffff'); e.addColorStop(0.55, '#dbe7f6'); e.addColorStop(1, '#8ea8cc');
      if (L === 0) { strokeP(c, `M0 ${-R * 0.34}L0 ${-R * 0.97}`, '#a9bedb', 11); } else { c.shadowColor = 'rgba(8,24,66,.0)'; const V = new Path2D(`M4 ${-R * 0.55}C-56 ${-R * 0.64} -78 ${-R * 0.82} -52 ${-R * 0.96}Q-10 ${-R * 1.07} 44 ${-R * 1.0}C106 ${-R * 0.93} 104 ${-R * 0.72} 4 ${-R * 0.55}Z`); c.save(); c.translate(10, 7); c.fillStyle = 'rgba(10,28,74,.3)'; c.fill(V); c.restore(); c.fillStyle = e; c.fill(V); c.strokeStyle = 'rgba(90,120,165,.6)'; c.lineWidth = 2; c.stroke(V); strokeP(c, `M4 ${-R * 0.42}L2 ${-R * 0.99}`, '#f6faff', 9); strokeP(c, `M8 ${-R * 0.42}L6 ${-R * 0.98}`, 'rgba(110,140,185,.55)', 2.5); for (let k = 0; k < 8; k++) { const y = -R * (0.6 + k * 0.047), w = 20 + Math.sin((k / 7) * Math.PI) * 40; strokeP(c, `M2 ${y}l${-w} ${-w * 0.42}M4 ${y}l${w * 1.1} ${-w * 0.42}`, 'rgba(120,150,195,.25)', 1.6); } } c.restore(); }
    for (const [r, w] of [[R * 0.5, 9], [R * 0.4, 8]]) { c.beginPath(); for (let i = 0; i <= 64; i++) { const a = (i / 64) * TAU, q = r + 3 * Math.cos(i * TAU / 4); c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); c.lineWidth = w + 4; c.strokeStyle = 'rgba(12,30,76,.5)'; c.stroke(); c.lineWidth = w; c.strokeStyle = '#eef4fc'; c.stroke(); }
    const k = c.createRadialGradient(-30, -40, 10, 0, 0, 130); k.addColorStop(0, '#fff8ea'); k.addColorStop(1, '#c4ac84'); c.fillStyle = '#0f3a86'; c.beginPath(); c.arc(0, 0, 142, 0, TAU); c.fill(); c.fillStyle = k; c.beginPath(); c.arc(0, 0, 124, 0, TAU); c.fill(); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU - TAU / 4; c.fillStyle = '#7c6640'; c.beginPath(); c.arc(Math.cos(a) * 104, Math.sin(a) * 104, 10, 0, TAU); c.fill(); c.fillStyle = '#f6faff'; c.beginPath(); c.arc(Math.cos(a) * 107, Math.sin(a) * 107, 7, 0, TAU); c.fill(); } for (let i = 0; i < 46; i++) { const q = rnd(i + 70), a = q() * TAU, r = q() * 86; c.fillStyle = 'rgba(120,92,50,.3)'; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r, 1.5 + q() * 3, 0, TAU); c.fill(); } c.restore();
    glow(c, 620, 200, 700, '#cfe4ff', 0.25); vig(c, 0.35, '#020618');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
