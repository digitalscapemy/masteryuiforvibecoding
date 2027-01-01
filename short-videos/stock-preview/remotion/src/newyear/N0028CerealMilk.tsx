import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {rgba, Cv, clamp, put, sprite, word} from './kit0104';
/** Pop art: gelung bijirin terapung membentuk 2028 dalam susu. */
const G = word({y: 300, h: 440, font: 'geo', gap: 40}), P = G.flatMap((g) => { const a = g.pts(69); return (g.ch === '2' ? a : a.slice(0, -1)).map((p, i) => ({...p, k: (i * 2 + g.i) % 5})); });
const r0 = mulberry32(28), EX = Array.from({length: 24}, (_, i) => ({x: 60 + (i * 1800) / 23, y: (i % 2 ? 110 : 985) + (r0() - 0.5) * 90, k: i % 5})), C = ['#ff3d5a', '#ffc400', '#19b36b', '#ff7a00', '#a04be8'];
const loop = (k: number) => sprite('cl' + k, 96, 96, (c) => { c.translate(48, 48); c.fillStyle = C[k]; c.strokeStyle = '#111b3c'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 36, 0, TAU); c.fill(); c.stroke(); c.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < 40; i++) { const a = (i / 40) * 2.4 + 0.1, d = 23 + (i % 3) * 5; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, 2, 0, TAU); c.fill(); } c.fillStyle = '#eaf6ff'; c.beginPath(); c.arc(0, 0, 13, 0, TAU); c.fill(); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 26, 3.4, 4.5); c.stroke(); });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#f5fbff'; c.fillRect(0, 0, W, H); c.fillStyle = '#9fd2ff';
  for (let j = 0; j < 49; j++) for (let i = 0; i < 86; i++) { const x = i * 23 + (j % 2) * 11.5, y = j * 23, d = Math.hypot((x - 960) * 0.72, y - 540), q = 0.42 + 0.38 * Math.sin(d * 0.018 - TAU * t * 2) * clamp(d / 300) + (d - 400) / 900; if (q > 0.08) { c.beginPath(); c.arc(x, y, Math.min(13, q * 11), 0, TAU); c.fill(); } }
  for (const p of [...EX.map((e) => ({...e, u: e.x})), ...P]) { const b = wave(t, 2, -Math.hypot(p.x - 960, p.y - 540) / 700), y = p.y + b * 9; c.strokeStyle = '#111b3c'; c.lineWidth = 4; c.beginPath(); c.ellipse(p.x, y + 12, 46 + b * 5, 44 + b * 5, 0, 0.35, 2.8); c.stroke(); c.fillStyle = '#4ba4ee'; c.beginPath(); c.arc(p.x + 7, y + 10, 38, 0, TAU); c.fill(); put(c, loop(p.k), p.x, y, 0.2 * wave(t, 1, p.u) + p.u * 3, 1 + b * 0.04); }
};
export const N0028CerealMilk: React.FC = () => <Cv draw={draw} />;
