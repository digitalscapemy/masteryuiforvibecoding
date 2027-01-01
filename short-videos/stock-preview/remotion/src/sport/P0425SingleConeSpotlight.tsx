import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, rgba, rnd, shuttleCv, Cv, glow, vig, vgrad, strokeP} from './bm';

export const P0425SingleConeSpotlight: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const w = 390 + 50 * wave(t, 1), X = 1240, fy = 860; c.fillStyle = '#04070f'; c.fillRect(0, 0, W, H); glow(c, X, 560, 1100, '#123a7a', 0.45);
    c.fillStyle = vgrad(c, [[0, '#060c1c'], [1, '#0a1730']], 720, H); c.fillRect(0, 720, W, 360); glow(c, X, fy, w * 2.3, '#2f78d6', 0.5, 0.28);
    for (const k of [1.12, 1, 0.8, 0.5]) { const g = c.createLinearGradient(0, -40, 0, fy); g.addColorStop(0, 'rgba(210,232,255,.34)'); g.addColorStop(0.7, 'rgba(140,190,255,.13)'); g.addColorStop(1, 'rgba(140,190,255,.06)'); c.fillStyle = g; c.beginPath(); c.moveTo(X - 30 * k, -40); c.lineTo(X + 30 * k, -40); c.lineTo(X + w * k, fy); c.ellipse(X, fy, w * k, w * 0.2 * k, 0, 0, Math.PI); c.closePath(); c.fill(); }
    c.save(); c.translate(X, fy); c.scale(1, 0.2); const e = c.createRadialGradient(0, 0, w * 0.1, 0, 0, w); e.addColorStop(0, 'rgba(240,248,255,.95)'); e.addColorStop(0.8, 'rgba(150,200,255,.6)'); e.addColorStop(1, 'rgba(110,170,255,.12)'); c.fillStyle = e; c.beginPath(); c.arc(0, 0, w, 0, TAU); c.fill(); c.restore();
    strokeP(c, `M${X - w * 0.97} ${fy + 20}L${X + w * 0.97} ${fy + 20}`, 'rgba(255,255,255,.85)', 9);
    const q = rnd(14); for (let i = 0; i < 190; i++) { const y = mod(q() + t * (q() > 0.5 ? 1 : -1)), r = Math.sqrt(q()) * 0.95, a = TAU * (q() + t * (1 + (i % 2))), R = lerp(30, w, y) * r, x = X + Math.cos(a) * R, z = Math.sin(a); c.globalAlpha = Math.sin(Math.PI * y) * (0.45 + 0.4 * z); c.fillStyle = '#eaf4ff'; c.beginPath(); c.arc(x, lerp(-40, fy, y) + z * R * 0.18, (1.4 + q() * 2.6) * (1 + 0.35 * z), 0, TAU); c.fill(); } c.globalAlpha = 1;
    const by = 820; glow(c, X + 10, by + 62, 200, '#0a1e42', 0.95, 0.16); shuttleCv(c, X, by - 4 + 0, 3.3, 90, 0.16, TAU * t, {v: '#ffffff', v2: '#7f9cc4', ln: '#6f8ab0', band: '#2f78d6', th: '#dfeaff'}); vig(c, 0.45);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
