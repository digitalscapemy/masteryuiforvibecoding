import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {mod, lerp, clamp, ss, mix, rgba, Cv, vig} from './bm';

const NX = 76, NY = 43;
const seg = (x: number, y: number, a: number[], b: number[]) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - a[0] - u * dx, y - a[1] - u * dy); };
export const P0426StadiumBulbWall: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#140b05'; c.fillRect(0, 0, W, H); const n = 2, sw = (d: number) => { const u = mod(t * n + d); return lerp(-62, 48, ss(0.3, 0.52, u)) - lerp(0, 110, ss(0.66, 0.98, u)); };
    const rk = (x: number, y: number, a: number, px: number, py: number) => { const r = (a * TAU) / 360, X = (x - px) * Math.cos(r) + (y - py) * Math.sin(r), Y = -(x - px) * Math.sin(r) + (y - py) * Math.cos(r); const e = Math.hypot(X / 6.4, (Y + 24) / 8.6); if (Math.abs(e - 1) < 0.13) return 2; if (e < 1 && (mod(X, 2.1) < 1 || mod(Y, 2.1) < 1)) return 0.55; if (Math.abs(X) < 0.75 && Y > -16 && Y < -5) return 1.5; if (Math.abs(X) < 1.25 && Y >= -5 && Y < 4) return 2.2; return 0; };
    const u = mod(t * n + 0.06), hit = [47, 11], sh = u > 0.48 ? [lerp(hit[0], 82, (u - 0.48) / 0.3), hit[1] + lerp(0, 10, ((u - 0.48) / 0.3) ** 2)] : [lerp(20, hit[0], u / 0.48), lerp(-8, hit[1], (u / 0.48)) - Math.sin((u / 0.48) * Math.PI) * 2], dr = u > 0.48 ? [0.95, 0.25] : [0.7, 0.7];
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { let v = 0.1 + 0.12 * (0.5 + 0.5 * Math.sin(TAU * (i / 19 + j / 13 - t * 2))); let col = '#ffb347'; let k = 0; for (const d of [0.1, 0.05, 0]) { const w = rk(i, j, sw(-d), 34, 36); if (w) k = Math.max(k, w * (d ? 0.22 : 1)); } if (k) v = Math.max(v, Math.min(1, k)); if (k > 1.9) col = '#fff2cf';
      const dx = i - sh[0], dy = j - sh[1], al = dx * dr[0] + dy * dr[1], ac = Math.abs(-dx * dr[1] + dy * dr[0]); if (al > 0 && al < 2.6 && ac < 1.6) { v = 1; col = '#ff5a3c'; } else if (al <= 0 && al > -6 && ac < 1.3 - al * 0.34) { v = (mod(ac + 0.5, 2) < 1.3) ? 1 : 0.4; col = '#ffffff'; } void seg;
      const x = (i + 0.5) * (W / NX), y = (j + 0.5) * (H / NY); if (v > 0.5) { c.fillStyle = rgba(col, 0.16 * v); c.beginPath(); c.arc(x, y, 21, 0, TAU); c.fill(); } c.fillStyle = mix('#3a2210', col, clamp(v)); c.beginPath(); c.arc(x, y, 8.6, 0, TAU); c.fill(); if (v > 0.5) { c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(x - 2, y - 2, 3.2, 0, TAU); c.fill(); } } vig(c, 0.5);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
