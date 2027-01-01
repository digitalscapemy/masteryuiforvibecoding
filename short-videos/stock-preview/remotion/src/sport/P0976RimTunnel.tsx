import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {Ctx, Cv, gear, mix, mod, rnd} from './kit1720';

/** Terowong synthwave: rim roda bergerigi mengembang ke kamera sambil berpusing, cahaya ungu ke jingga. */
const N = 15; const GP = gear(36, 1000, 965, 0.5);
const draw = (c: Ctx, t: number) => {
  const bg = c.createRadialGradient(960, 540, 10, 960, 540, 1150); bg.addColorStop(0, '#ffdf9a'); bg.addColorStop(0.06, '#ff8a4a'); bg.addColorStop(0.2, '#b8287e'); bg.addColorStop(0.5, '#3a0f5e'); bg.addColorStop(1, '#100524'); c.fillStyle = bg; c.fillRect(0, 0, 1920, 1080);
  rnd(4, 90, (r, i) => { const a = r() * TAU, q = mod(r() + t * (2 + (i % 2))), R = 30 * (1300 / 30) ** q, l = R * 0.11; c.strokeStyle = i % 3 ? '#ffb36b' : '#7ff0ff'; c.globalAlpha = Math.min(1, q * 3) * 0.8; c.lineWidth = 1 + 4 * q; c.beginPath(); c.moveTo(960 + R * Math.cos(a), 540 + R * Math.sin(a)); c.lineTo(960 + (R + l) * Math.cos(a), 540 + (R + l) * Math.sin(a)); c.stroke(); }); c.globalAlpha = 1;
  const g = new Path2D(GP);
  for (let i = N - 1; i >= 0; i--) { const q = (N - 1 - i + mod(t * 3)) / N, id = mod(i + Math.floor(t * 3), 3), R = 26 * (1700 / 26) ** q, a = q * 2.2 + (t * TAU) / 3, x = 960 + 26 * wave(t, 1, q * 0.5) * (1 - q), y = 540 + 20 * wave(t, 1, q * 0.5 + 0.25) * (1 - q), al = Math.min(1, q * 5) * Math.min(1, (1 - q) * 6), col = mix('#ffb45c', mix('#ff3f9f', '#7a3cff', Math.max(0, q * 2 - 1)), Math.min(1, q * 1.8)); c.globalAlpha = al; c.save(); c.translate(x, y); c.rotate(a);
    c.save(); c.scale(R * 0.001045, R * 0.001045); c.lineWidth = 12; c.strokeStyle = mix(col, '#ffffff', 0.25); c.stroke(g); c.restore();
    c.strokeStyle = 'rgba(16,5,36,0.55)'; c.lineWidth = R * 0.115; c.beginPath(); c.arc(0, 0, R * 0.925, 0, TAU); c.stroke(); c.strokeStyle = col; c.lineWidth = R * 0.026; for (const k of [0.985, 0.865]) { c.beginPath(); c.arc(0, 0, R * k, 0, TAU); c.stroke(); } c.globalAlpha = al * 0.25; c.lineWidth = R * 0.07; for (const k of [0.985, 0.865]) { c.beginPath(); c.arc(0, 0, R * k, 0, TAU); c.stroke(); } c.globalAlpha = al;
    for (let k = 0; k < 18; k++) { const b = (k / 18) * TAU, on = (k + id * 2) % 6 < 2; c.fillStyle = on ? '#7ff0ff' : mix(col, '#1b0838', 0.45); c.beginPath(); c.arc(0, 0, R * 0.955, b + 0.05, b + 0.3); c.arc(0, 0, R * 0.895, b + 0.3, b + 0.05, true); c.fill(); }
    for (let k = 0; k < 36; k++) { const b = (k / 36) * TAU, e = b + (k % 2 ? 0.1 : -0.1); c.strokeStyle = mix(col, '#ffffff', 0.35); c.lineWidth = Math.max(0.8, R * 0.005); c.beginPath(); c.moveTo(R * 0.852 * Math.cos(b), R * 0.852 * Math.sin(b)); c.lineTo(R * 0.72 * Math.cos(e), R * 0.72 * Math.sin(e)); c.stroke(); } c.restore(); }
  c.globalAlpha = 1; const gl = c.createRadialGradient(960, 540, 0, 960, 540, 150 + 12 * wave(t, 3)); gl.addColorStop(0, 'rgba(255,246,214,1)'); gl.addColorStop(0.3, 'rgba(255,210,130,0.75)'); gl.addColorStop(1, 'rgba(255,140,80,0)'); c.fillStyle = gl; c.fillRect(760, 340, 400, 400);
};
export const P0976RimTunnel: React.FC = () => <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
