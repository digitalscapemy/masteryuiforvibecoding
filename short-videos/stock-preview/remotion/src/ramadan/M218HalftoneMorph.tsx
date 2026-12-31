import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {clamp, Ctx, Cv, Grain, smooth} from './M201CompassConstruct';

/** Separa ton: titik merah membesar mengecil, bintang lapan berpusing keluar dari gelombang. */
const C = [1260, 540];
const dS = (x: number, y: number) => Math.min(Math.max(Math.abs(x), Math.abs(y)), (Math.abs(x) + Math.abs(y)) / Math.SQRT2);
const tone = (x: number, y: number, t: number) => {
  const dx = x - C[0], dy = y - C[1], a = (t * TAU) / 8, X = dx * Math.cos(a) - dy * Math.sin(a), Y = dx * Math.sin(a) + dy * Math.cos(a), b = -a, X2 = dx * Math.cos(b) - dy * Math.sin(b), Y2 = dx * Math.sin(b) + dy * Math.cos(b);
  const d = dS(X, Y), e = dS(X2, Y2), r1 = 330 + 26 * wave(t, 2), inn = 176 + 20 * wave(t, 2, 0.3);
  const body = smooth((r1 - d) / 46), hole = smooth((inn - e) / 34), core = smooth((84 - d) / 30);
  const bg = 0.3 + 0.26 * Math.sin(TAU * (Math.hypot(dx, dy) / 230 - t * 2));
  return clamp((body * (0.98 - 0.26 * (d / r1)) * (1 - hole * 0.94) + core * 0.95) + (1 - body) * bg * clamp(1.5 - Math.hypot(dx, dy) / 1000)) * smooth((x - 330 + 90 * Math.sin(y / 240)) / 620);
};
const plate = (g: Ctx, t: number, ang: number, P: number, col: string, k: number) => {
  g.fillStyle = col; g.beginPath(); const co = Math.cos(ang), si = Math.sin(ang), N = Math.ceil(1160 / P);
  for (let j = -N; j <= N; j++) for (let i = -N; i <= N; i++) { const x = W / 2 + (i * co - j * si) * P, y = H / 2 + (i * si + j * co) * P; if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; const v = k ? clamp(tone(x + 10, y + 10, t) * 1.5 - 0.72) : tone(x, y, t); const r = Math.sqrt(v) * P * 0.68; if (r < 0.7) continue; g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); }
  g.fill();
};
export const M218HalftoneMorph: React.FC = () => (
  <AbsoluteFill style={{background: '#f6ead2'}}>
    <Cv draw={(g, t) => plate(g, t, Math.PI / 4, 21, '#ee3d36', 0)} style={{mixBlendMode: 'multiply'}} />
    <Cv draw={(g, t) => plate(g, t, Math.PI / 12, 21, '#3b2a78', 1)} style={{mixBlendMode: 'multiply'}} />
    <Grain o={0.24} size={1.3} seed={8} /><Grain o={0.2} size={2.4} seed={18} blend="screen" />
  </AbsoluteFill>
);
