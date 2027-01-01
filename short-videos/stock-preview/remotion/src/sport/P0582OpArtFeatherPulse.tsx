import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, clamp, ss, pts, Cv} from './bm';

export const P0582OpArtFeatherPulse: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); const br = 0.82 + 0.18 * wave(t, 2), X = 960, Y = 540, a = -0.5, ca = Math.cos(a), sa = Math.sin(a), s = 5.9; const hgt = (px: number, py: number) => { const u = ((px - X) * ca + (py - Y) * sa) / s, v = (-(px - X) * sa + (py - Y) * ca) / s; let z = 0; const R = 13 + Math.max(0, (24 - u) * 0.37); if (u > 24) { const d = 1 - ((u - 24) / 27) ** 2 - (v / 15) ** 2; z = d > 0 ? Math.sqrt(d) * 15 : 0; } else if (u > -68) { const d = 1 - (v / R) ** 2, e = -58 - 8 * Math.abs(Math.sin((v / R) * 9)); if (d > 0 && u > e) z = Math.sqrt(d) * R * 0.62 + (u < 8 ? 2.6 * Math.abs(Math.sin(Math.asin(clamp(v / R, -1, 1)) * 4.5)) * Math.min(1, (8 - u) / 20) : 0); } return z * s * br * (u > 24 ? 1 : ss(-70, -30, u) * 0.75 + 0.25 * ss(-68, -60, u)); };
    const gp = 26, n = Math.ceil(H / gp) + 14; c.fillStyle = '#0a0a0c'; const st = 7; for (let i = -7; i < n; i++) { const y0 = (i + mod(t * 4)) * gp; const top: number[][] = [], bot: number[][] = []; for (let x = -st; x <= W + st; x += st) { const z = hgt(x, y0), dz = hgt(x, y0 + gp * 0.5), am = 9 * Math.sin(TAU * (x / 640 + t)) ; top.push([x, y0 - z * 0.72 + am]); bot.push([x, y0 + gp * 0.5 - dz * 0.72 + am]); } c.fill(new Path2D(pts([...top, ...bot.reverse()]))); }
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
