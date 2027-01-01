import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {cl, Ctx, Cv} from './kit1720';

/** Halftone dinamik: piring engkol berputar terbentuk hanya daripada titik membesar dan mengecil. */
const shade = (x: number, y: number, t: number) => { const dx = x - 1000, dy = y - 540, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx) - t * TAU, T = 44, tooth = Math.cos(a * T), R = 400 + 20 * Math.max(-0.5, Math.min(0.6, tooth * 1.6)); let v = 0;
  if (r < R && r > 312) v = 0.9 - 0.25 * Math.cos(Math.atan2(dy, dx) * 2 + 0.8); const arm = Math.cos(a * 5); if (r <= 316 && r > 96 && arm > 0.72 + 0.16 * (r / 316)) v = 0.8; if (r < 140) v = Math.max(v, 0.85); if (r < 62) v = 0.16; const pa = ((a % TAU) + TAU) % TAU, cr = Math.abs(Math.sin(pa)) * r, along = Math.cos(pa) * r; if (along > 0 && along < 620 && cr < 52 - along * 0.03) v = 1; if (Math.hypot(along - 620, Math.sin(pa) * r) < 78) v = 1; if (Math.hypot(along - 620, Math.sin(pa) * r) < 30) v = 0.15; for (let k = 0; k < 5; k++) { const b = (k / 5) * TAU; if (Math.hypot(r * Math.cos(a) - 290 * Math.cos(b), r * Math.sin(a) - 290 * Math.sin(b)) < 24) v = 0.12; } return v; };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#f6f6f1'; c.fillRect(0, 0, 1920, 1080); const g = 21, A = 0.32; c.fillStyle = '#c6f31d';
  c.beginPath(); for (let i = -60; i < 60; i++) for (let j = -60; j < 60; j++) { const u = i * 30, v = j * 30, x = 980 + u * Math.cos(0.8) - v * Math.sin(0.8), y = 570 + u * Math.sin(0.8) + v * Math.cos(0.8); if (x < -20 || x > 1940 || y < -20 || y > 1100) continue; const d = Math.hypot(x - 1000, y - 540), z = cl(0.5 + 0.5 * Math.cos(d / 105 - TAU * t * 3)) * cl(1.25 - d / 1100), s = 17 * z; if (s < 1) continue; c.moveTo(x + s, y); c.arc(x, y, s, 0, TAU); } c.fill();
  c.fillStyle = '#121212'; c.beginPath(); for (let i = -60; i < 60; i++) for (let j = -60; j < 60; j++) { const u = i * g, v = j * g, x = 1000 + u * Math.cos(A) - v * Math.sin(A), y = 540 + u * Math.sin(A) + v * Math.cos(A); if (x < -20 || x > 1940 || y < -20 || y > 1100) continue; let s = 0; for (const [e, f] of [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7]]) s += shade(x + e, y + f, t); s = (s / 5) * g * 0.64; if (s < 0.9) continue; c.moveTo(x + s, y); c.arc(x, y, s, 0, TAU); } c.fill();
};
export const P0958ChainringDots: React.FC = () => <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
