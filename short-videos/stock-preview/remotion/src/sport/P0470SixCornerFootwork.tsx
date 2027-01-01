import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {mod, lerp, ss, rgba, rnd, pts, Cv, glow, vig, strokeP} from './bm';

const CN = [[-1, -1], [1, 0], [-1, 1], [1, -1], [-1, 0], [1, 1]].map(([a, b]) => [700 + b * 430 + (a < 0 ? -0 : 0), 540 + a * 340]);
export const P0470SixCornerFootwork: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#030706'; c.fillRect(0, 0, W, H); glow(c, 700, 540, 900, '#0d4a2c', 0.45); c.globalCompositeOperation = 'lighter'; const X = 200, Y = 110, w = 1000, h = 860; const line = (d: string, a = 1) => { strokeP(c, d, `rgba(80,255,150,${0.1 * a})`, 16); strokeP(c, d, `rgba(190,255,215,${0.5 * a})`, 3); }; line(`M${X} ${Y}H${X + w}V${Y + h}H${X}ZM${X + 80} ${Y}V${Y + h}M${X + w - 80} ${Y}V${Y + h}M${X} ${Y + 200}H${X + w}M${X} ${Y + h - 90}H${X + w}M${X + w / 2} ${Y + 200}V${Y + h}`, 0.55); strokeP(c, `M${X - 40} ${Y}H${X + w + 40}`, 'rgba(230,255,240,.8)', 9);
    const C0 = [700, 600], n = 6, P = (q: number) => { const i = Math.floor(mod(q, n)), u = mod(q), a = CN[i], e = u < 0.5 ? ss(0, 0.46, u) : 1 - ss(0.54, 1, u), s = i % 2 ? 1 : -1, nx = -(a[1] - C0[1]), ny = a[0] - C0[0], l = Math.hypot(nx, ny), b = Math.sin(Math.PI * e) * 62 * s * (u < 0.5 ? 1 : -1); return [lerp(C0[0], a[0], e) + (nx / l) * b, lerp(C0[1], a[1], e) + (ny / l) * b]; };
    const q = mod(t) * n, M = 260; for (let i = 0; i < M; i++) { const a = P(q - i * 0.0155), b = P(q - (i + 1) * 0.0155), k = (1 - i / M) ** 1.6; strokeP(c, pts([a, b], false), `rgba(40,255,130,${0.16 * k})`, 30 * k + 4); strokeP(c, pts([a, b], false), `rgba(${Math.round(120 + 135 * k)},255,${Math.round(150 + 90 * k)},${0.95 * k})`, 3 + 8 * k); }
    CN.forEach((p, i) => { const d = mod(q - i - 0.5, n), a = Math.exp(-d * 1.7); c.strokeStyle = `rgba(190,255,90,${0.25 + 0.75 * a})`; c.lineWidth = 4; c.beginPath(); c.arc(p[0], p[1], 40, 0, TAU); c.stroke(); if (d < 1.6) { c.strokeStyle = `rgba(210,255,120,${0.8 * (1 - d / 1.6)})`; c.lineWidth = 6; c.beginPath(); c.arc(p[0], p[1], 40 + d * 75, 0, TAU); c.stroke(); } glow(c, p[0], p[1], 130, '#b9ff5a', 0.12 + 0.6 * a); for (const s of [-1, 1]) { c.save(); c.translate(p[0] + s * 13, p[1]); c.rotate(s * 0.16); c.fillStyle = `rgba(215,255,170,${0.2 + 0.8 * a})`; c.beginPath(); c.ellipse(0, -6, 7.5, 12, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(0, 14, 6, 7, 0, 0, TAU); c.fill(); c.restore(); } });
    glow(c, C0[0], C0[1], 150, '#7dffb0', 0.5); const hd = P(q); glow(c, hd[0], hd[1], 120, '#eaffdf', 1); for (let i = 0; i < 40; i++) { const r = rnd(i + 3), k = r() * 1.3, p = P(q - k), u = k / 1.3; c.fillStyle = `rgba(190,255,200,${0.7 * (1 - u)})`; c.beginPath(); c.arc(p[0] + (r() - 0.5) * 90 * u, p[1] + (r() - 0.5) * 90 * u, 1 + r() * 2.5, 0, TAU); c.fill(); } c.globalCompositeOperation = 'source-over'; vig(c, 0.5);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
