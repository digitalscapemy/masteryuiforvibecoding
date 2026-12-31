import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {clamp, Px, smooth} from './M201CompassConstruct';

/** Emas cair: titisan metaball simetri lapan bercantum jadi roset dan terpisah, atas kolam hitam. Dikira per piksel. */
const CX = 720, CY = 540, SEC = TAU / 8;
let cache = -1; let B: number[][] = [];
const balls = (t: number) => { // dalam baji lipatan [-SEC/2, SEC/2]
  const a = 0.5 + 0.5 * wave(t, 1, 0.25), b = 0.5 + 0.5 * wave(t, 2, 0.1);
  const o: number[][] = [[0, 0, 74 + 16 * wave(t, 2)]]; const add = (r: number, an: number, s: number) => { for (const q of [-1, 0, 1]) o.push([r * Math.cos(an + q * SEC), r * Math.sin(an + q * SEC), s]); };
  add(170 + 60 * (1 - a), 0, 48 - 6 * b); add(300 + 34 * wave(t, 1, 0.6), 0, 40 + 8 * a); add(395 + 42 * (1 - a), SEC / 2, 26 + 7 * b); add(250 + 40 * (1 - a), SEC / 2, 25 + 6 * a); add(440 + 30 * wave(t, 2, 0.4), 0, 15);
  return o;
};
const f = (x: number, y: number, t: number, o: Float32Array) => {
  if (cache !== t) { cache = t; B = balls(t); }
  const dx = x - CX, dy = y - CY, r = Math.hypot(dx, dy), th = Math.atan2(dy, dx) + (t * TAU) / 8, k = Math.round(th / SEC), fa = th - k * SEC, px = r * Math.cos(fa), py = r * Math.sin(fa);
  const pool = 9 + 15 * Math.exp(-(((r - 560) / 420) ** 2)) + 5 * Math.sin(r / 26 - t * TAU * 3) * Math.exp(-r / 700); let R = pool * 0.95, G = pool * 0.78, U = pool * 0.86 + 4;
  let F = 0, gx = 0, gy = 0;
  if (r < 640) for (const b of B) { const ex = px - b[0], ey = py - b[1], d2 = ex * ex + ey * ey + 1, v = (b[2] * b[2]) / d2, w = v * v; F += w; const q = (-4 * w) / d2; gx += q * ex; gy += q * ey; }
  // pantulan lembut di keliling
  const gl = clamp(F * 2.2); R += 46 * gl; G += 27 * gl; U += 6 * gl;
  if (F > 0.3) {
    const gm = Math.hypot(gx, gy) + 1e-6, e = clamp(((F - 0.42) / gm) * 1.1 + 0.5), sl = Math.min(1, (F / 0.42) ** -0.25) ** 1.25; // kecerunan permukaan
    const a2 = k * SEC - (t * TAU) / 8, c = Math.cos(a2), s = Math.sin(a2), ux = -gx / gm, uy = -gy / gm, nx = (ux * c - uy * s) * sl, ny = (ux * s + uy * c) * sl, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
    const d = clamp(-nx * 0.5 - ny * 0.62 + nz * 0.6), ry = 2 * nz * ny, rx = 2 * nz * nx, env = 0.5 + 0.5 * Math.sin(ry * 5.2 + rx * 2.4 + 0.9), sp = clamp(-nx * 0.42 - ny * 0.52 + nz * 0.74) ** 46, rim = (1 - nz) ** 2.4;
    const m = clamp(0.12 + 0.55 * d + 0.42 * env * env), q = smooth(m); let r1 = 74 + 186 * q, g1 = 36 + 166 * q * q ** 0.2, b1 = 6 + 96 * q ** 2.6;
    r1 += 255 * sp + 70 * rim; g1 += 250 * sp + 44 * rim; b1 += 220 * sp + 14 * rim; R += (r1 - R) * e; G += (g1 - G) * e; U += (b1 - U) * e;
  }
  o[0] = R; o[1] = G; o[2] = U;
};
export const M220LiquidGold: React.FC = () => <AbsoluteFill style={{background: '#0a0a0c'}}><Px f={f} res={1.5} /><AbsoluteFill style={{background: 'radial-gradient(circle at 37% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 100%)'}} /></AbsoluteFill>;
