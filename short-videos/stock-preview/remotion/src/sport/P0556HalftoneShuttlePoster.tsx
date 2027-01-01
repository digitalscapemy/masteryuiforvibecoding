import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, clamp, Cv, Grain} from './bm';

const SM = (() => { const g = 24, o: {x: number; y: number; v: number}[] = []; const S = 11.5, a = 0.95, ca = Math.cos(a), sa = Math.sin(a); for (let j = -30; j < 60; j++) for (let i = -30; i < 90; i++) { const u = i * g, v = j * g, x = u * 0.866 - v * 0.5 + 300, y = u * 0.5 + v * 0.866 - 300; if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; const X = (x - 1230) * ca + (y - 660) * sa, Y = -(x - 1230) * sa + (y - 660) * ca, p = X / S, q = Y / S; let d = 0; if (p > 0) { const r = 13 * Math.sqrt(Math.max(0, 1 - (Math.max(0, p - 12) / 13) ** 2)); if (Math.abs(q) < r) d = p < 4.5 ? 1 : 0.25 + 0.6 * clamp((q + 9) / 22); } else if (p > -66) { const r = 11 + (-p / 66) * 22.5; if (Math.abs(q) < r) { const th = Math.acos(clamp(q / r, -1, 1)), m = Math.abs(mod((th / Math.PI) * 8 + 0.5) - 0.5) * 2; if (p > -25) d = m < 0.22 || Math.abs(p + 13) < 1.3 || Math.abs(p + 22) < 1.3 ? 0.85 : 0; else d = m < 0.16 ? 0.95 : m > 0.86 ? 0.9 : 0.16 + 0.55 * clamp((q / r + 0.7) / 1.7); } } o.push({x, y, v: d}); } return o; })();
export const P0556HalftoneShuttlePoster: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => { c.fillStyle = '#f4ead4'; c.fillRect(0, 0, W, H); c.fillStyle = '#d9341f'; c.beginPath(); for (const p of SM) { const w = 0.5 + 0.5 * Math.sin(TAU * ((p.x * 0.5 + p.y) / 700 - t * 2)), bg = 0.13 + 0.12 * (0.5 + 0.5 * Math.sin(TAU * ((p.x - p.y) / 1100 + t))) * clamp((p.x - 500) / 900), v = p.v ? p.v * (0.82 + 0.28 * w) : bg, r = Math.sqrt(v) * 14.2; if (r < 0.8) continue; c.moveTo(p.x + r, p.y); c.arc(p.x, p.y, r, 0, TAU); } c.fill(); c.fillStyle = '#16181c'; c.fillRect(90, 900, 420, 22); c.fillRect(90, 944, 250 + 90 * wave(t, 1), 22); c.beginPath(); c.arc(140, 150, 50, 0, TAU); c.fill(); };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.12} dark="#5a2a1a" /></AbsoluteFill>;
};
