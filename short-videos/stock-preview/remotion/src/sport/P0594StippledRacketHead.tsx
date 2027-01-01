import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {clamp, rnd, stringSegs, Cv, Grain} from './bm';

const DT = (() => { const q = rnd(94), o: number[][] = []; const CX = 640, CY = 470, A = 0.42, S = 3.35, seg = stringSegs(13); const tone = (x: number, y: number) => { const dx = x - CX, dy = y - CY, u = (dx * Math.cos(A) + dy * Math.sin(A)) / S, v = (-dx * Math.sin(A) + dy * Math.cos(A)) / S; const r = Math.sqrt((u / 92) ** 2 + ((v + (v < 0 ? 4 : -4)) / 118) ** 2), fd = Math.abs(r - 1) * 100; let k = 0; if (fd < 8) k = 0.5 + 0.5 * clamp((u + v * 0.4) / 120 + 0.45) * (1 - (fd / 8) ** 4 * 0.3); else if (r < 1) { k = 0.05; for (const s of seg) { const d = s[0] === s[2] ? Math.abs(u - s[0]) : Math.abs(v - s[1]); if (d < 1.9) k = Math.max(k, 0.72); else if (d < 3.6) k = Math.max(k, 0.16); } } else if (v > 110 && Math.abs(u) < 7) k = 0.5 + 0.08 * u; else { const su = u - 24, sv = v - 26, sr = Math.sqrt((su / 92) ** 2 + (sv / 118) ** 2); k = Math.abs(sr - 1) < 0.1 ? 0.24 : 0.012; } return k; }; for (let y = 6; y < H; y += 7.2) for (let x = 6; x < W; x += 7.2) { const X = x + (q() - 0.5) * 5, Y = y + (q() - 0.5) * 5, k = tone(X, Y), p = q(); if (k > 0.03 || p < 0.1) o.push([X, Y, k > 0.03 ? 0.7 + k * 3.7 : 1.1, q(), q()]); } return o; })();
export const P0594StippledRacketHead: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => { c.fillStyle = '#f6eedb'; c.fillRect(0, 0, W, H); c.fillStyle = '#1c2f7a'; c.beginPath(); for (const [x, y, r, a, b] of DT) { const w = Math.sin(TAU * (t * 2 - Math.hypot(x - 640, y - 470) / 620)), R = r * (1 + 0.3 * w + 0.12 * Math.sin(TAU * (t * 2 + a))), e = 3.4 * Math.max(0, w) * (r > 1.2 ? 1 : 3), X = x + Math.cos(b * TAU) * e, Y = y + Math.sin(b * TAU) * e; if (R < 0.2) continue; c.moveTo(X + R, Y); c.arc(X, Y, R, 0, TAU); } c.fill(); };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.08} fib={300} dark="#8a7a50" /></AbsoluteFill>;
};
