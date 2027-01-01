import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, clamp, rnd, shuttleGeo, Cv} from './bm';

export const P0464MangaSmashFrame: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); const X = 1010, Y = 560, fr = Math.floor(mod(t) * 120), z = 1 + 0.07 * wave(t, 3), K = '#0b0b0d';
    c.fillStyle = K; for (let i = 0; i < 200; i++) { const q = rnd(i + (fr % 5) * 211), a = ((i + q() * 0.9) / 200) * TAU, r = 400 + q() * 280, w = 0.0035 + q() * 0.014; c.beginPath(); c.moveTo(X + Math.cos(a) * r * 1.35, Y + Math.sin(a) * r * 0.9); c.lineTo(X + Math.cos(a - w) * 1700, Y + Math.sin(a - w) * 1700); c.lineTo(X + Math.cos(a + w) * 1700, Y + Math.sin(a + w) * 1700); c.fill(); }
    c.save(); c.beginPath(); for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU, q = rnd(i + (fr % 4) * 50)(), r = (i % 2 ? 300 : 430 + q * 90) * z; c.lineTo(X + Math.cos(a) * r * 1.3, Y + Math.sin(a) * r * 0.86); } c.closePath(); c.fillStyle = '#e8262c'; c.fill(); c.lineWidth = 12; c.strokeStyle = K; c.stroke(); c.clip(); for (let j = -30; j < 30; j++) for (let i = -40; i < 40; i++) { const x = X + i * 22 + (j % 2) * 11, y = Y + j * 19, d = Math.hypot((x - X) / 1.3, (y - Y) / 0.86), r = clamp((d - 150) / 300) * 9; if (r > 1) { c.fillStyle = '#a80f16'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } } c.restore();
    const jx = 7 * Math.sin(TAU * t * 20), jy = 6 * Math.cos(TAU * t * 15), T = 0.92, g = shuttleGeo(T, t * TAU), S = 7.4 * z; c.save(); c.translate(X - 60 + jx, Y - 40 + jy); c.rotate(0.6); c.scale(S, S); c.lineJoin = 'round';
    for (const f of g.fe) { c.fillStyle = f.z < 0 ? '#c9c9cf' : '#ffffff'; const d = new Path2D(f.d); c.fill(d); c.lineWidth = 1.5; c.strokeStyle = K; c.stroke(d); c.lineWidth = 0.9; c.beginPath(); c.moveTo(f.sh[0], f.sh[1]); c.lineTo(f.sh[2], f.sh[3]); c.stroke(); if (f.z > 0) for (let k = 0; k < 3; k++) { const a = 0.62 + k * 0.11; c.lineWidth = 0.5; c.beginPath(); c.moveTo(lerp(f.sh[0], f.sh[2], a), lerp(f.sh[1], f.sh[3], a)); c.lineTo(lerp(f.sh[0], f.sh[2], a + 0.1) + 3, lerp(f.sh[1], f.sh[3], a + 0.1) + 3); c.stroke(); } }
    c.lineWidth = 1.8; c.stroke(new Path2D(g.r1.front)); c.stroke(new Path2D(g.r2.front)); const ck = new Path2D(g.cork); c.fillStyle = '#fff'; c.fill(ck); c.lineWidth = 1.9; c.stroke(ck); c.fillStyle = K; c.fill(new Path2D(g.band)); c.beginPath(); c.ellipse(g.x1 + 3, 5, 8, 4, -0.6, 0, TAU); c.fillStyle = '#c9c9cf'; c.fill(); c.restore();
    c.fillStyle = K; for (const q of [[[0, 0], [W, 0], [W, 30], [0, 54]], [[0, H], [W, H], [W, H - 58], [0, H - 28]], [[0, 0], [34, 0], [26, H], [0, H]], [[W, 0], [W - 26, 0], [W - 36, H], [W, H]]]) { c.beginPath(); q.forEach((p) => c.lineTo(p[0], p[1])); c.fill(); }
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
