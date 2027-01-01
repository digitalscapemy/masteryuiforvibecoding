import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, ss, rgba, rnd, shuttleGeo, Cv, glow, vig, vgrad} from './bm';

const PP = (() => { const q = rnd(41), o: {x: number; y: number; c: number; p: number; d: number; s: number; w: number}[] = []; const g = shuttleGeo(0.3, 0.2); let n = 0; while (o.length < 7200 && n++ < 90000) { const a = -66 + q() * 92, r = (q() - 0.5) * 70; let k = -1; if (a > 0) { if (Math.abs(r) < 13 * Math.sqrt(Math.max(0, 1 - (Math.max(0, a - 12) / 13) ** 2))) k = a < 4.5 ? 2 : 1; } else { const R = 11 + (-a / 66) * 22.5; if (Math.abs(r) < R) { const th = Math.acos(r / R), m = Math.abs(mod(th * 8 / Math.PI + 0.5) - 0.5) * 2; if (a > -24 ? m < 0.16 || Math.abs(a + 13) < 0.8 || Math.abs(a + 22) < 0.8 : m < 0.86 || q() > 0.9) k = m < 0.12 ? 3 : 0; } } if (k >= 0) o.push({x: a, y: r, c: k, p: q(), d: q(), s: q(), w: q()}); } void g; return o; })();
export const P0496ParticleDissolve: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#030816'], [1, '#071a3a']]); c.fillRect(0, 0, W, H); glow(c, 760, 540, 900, '#0f4fb0', 0.45); c.globalCompositeOperation = 'lighter'; const u = mod(t + 0.02), ca = Math.cos(-0.5), sa = Math.sin(-0.5), S = 9; for (const p of PP) { const or = (66 + p.x) / 92, st = 0.1 + or * 0.22 + p.d * 0.1, en = 0.62 + (1 - or) * 0.16 + p.d * 0.1, e = ss(st, st + 0.24, u) * (1 - ss(en, en + 0.16, u)); const x0 = 820 + S * (p.x * ca - p.y * sa), y0 = 540 + S * (p.x * sa + p.y * ca), a = TAU * (p.p + t), x = x0 + e * (260 + p.s * 860 + 90 * Math.sin(a * 2)) * (0.6 + 0.4 * p.w), y = y0 + e * ((p.p - 0.5) * 620 + 120 * Math.sin(TAU * (x0 / 500 + t * 2)) * p.s) - e * 60, r = lerp(2.5, 1.2 + p.s * 2.2, e), al = lerp(0.85, 0.5 + 0.4 * Math.sin(a * 3), e); c.fillStyle = rgba(['#a9d4ff', '#ffffff', '#ffb54a', '#ffffff'][p.c], al); c.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 90; i++) { const q = rnd(i + 2); c.fillStyle = `rgba(140,195,255,${0.25 + 0.25 * wave(t, 1 + (i % 2), q())})`; c.beginPath(); c.arc(q() * W, q() * H, 1 + q() * 2, 0, TAU); c.fill(); } c.globalCompositeOperation = 'source-over'; vig(c, 0.5);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
