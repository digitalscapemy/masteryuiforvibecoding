import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, W} from '../lib';
import {mod, clamp, shuttleGeo, Cv} from './bm';

export const P0479ImpactSoundRings: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#ffd21f'; c.fillRect(0, 0, W, H); const X = 960, Y = 540, N = 26, gap = 50; for (let i = N; i >= 0; i--) { const r = (i + mod(t * 4)) * gap; if (r < 2) continue; const k = clamp(1 - r / 1250), am = 20 * k * Math.sin(r / 74 - t * TAU * 4), n = 8 + 4 * (Math.floor(((i - Math.floor(t * 4)) % 2 + 2) % 2)); c.beginPath(); for (let j = 0; j <= 180; j++) { const a = (j / 180) * TAU, q = r + am * Math.cos(a * n + t * TAU); c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } c.closePath(); const od = mod(i - Math.floor(t * 4), 2) < 1; c.fillStyle = od ? '#0d0d10' : r > 900 ? '#ffd21f' : '#ffffff'; c.fill(); }
    const hit = pulse(mod(t * 4), 0, 0.12); c.fillStyle = '#ffd21f'; c.beginPath(); for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU + 0.1, r = i % 2 ? 190 : 265 + 46 * hit; c.lineTo(X + Math.cos(a) * r, Y + Math.sin(a) * r); } c.closePath(); c.fill(); c.lineWidth = 11; c.strokeStyle = '#0d0d10'; c.stroke();
    c.save(); c.translate(X, Y); c.rotate(-0.5); c.scale(1 + 0.07 * hit, 1 + 0.07 * hit); c.translate(-20, 0); const g = shuttleGeo(0.3, TAU * t); c.scale(3.3, 3.3); c.lineJoin = 'round'; for (const f of g.fe) { const d = new Path2D(f.d); c.fillStyle = f.z < 0 ? '#d9d9de' : '#fff'; c.fill(d); c.strokeStyle = '#0d0d10'; c.lineWidth = 2.2; c.stroke(d); c.lineWidth = 1.3; c.beginPath(); c.moveTo(f.sh[0], f.sh[1]); c.lineTo(f.sh[2], f.sh[3]); c.stroke(); } c.lineWidth = 2.4; c.stroke(new Path2D(g.r1.front)); c.stroke(new Path2D(g.r2.front)); c.fillStyle = '#fff'; c.fill(new Path2D(g.cork)); c.stroke(new Path2D(g.cork)); c.fillStyle = '#0d0d10'; c.fill(new Path2D(g.band)); c.restore();
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
