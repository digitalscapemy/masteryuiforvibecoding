import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {css, Ctx, Cv, mixc, P2, P3, pol, rgb, starPts} from './M201CompassConstruct';

/** Terowong bingkai bintang lapan: kamera maju tepat 4 bingkai setiap loop. */
const N = 22, STEP = 4, F = 760;
const COL: P3[] = ['#a3274c', '#cf4a5c', '#e76f6a', '#f7a98b', '#fcd6b8', '#fff4e2'].map(rgb);
const ramp = (x: number) => { const s = Math.min(4.999, Math.max(0, x * 5)), i = Math.floor(s); return mixc(COL[i], COL[i + 1], s - i); };
const draw = (g: Ctx, t: number) => {
  const cx = W / 2 + 46 * wave(t, 1), cy = H / 2 + 26 * wave(t, 1, 0.25);
  g.fillStyle = '#fff6e8'; g.fillRect(0, 0, W, H);
  const off = (t * STEP) % 1, base = Math.floor(t * STEP);
  for (let i = N; i >= -1; i--) {
    const d = i - off + 1.05; if (d < 0.32) continue;
    const id = i + base, s = F / (d * 330), s2 = F / ((d + 0.42) * 330), k = Math.min(1, d / N), px = W / 2 + (cx - W / 2) * (1 - 1 / d) * 2.4, py = H / 2 + (cy - H / 2) * (1 - 1 / d) * 2.4;
    const px2 = W / 2 + (cx - W / 2) * (1 - 1 / (d + 0.42)) * 2.4, py2 = H / 2 + (cy - H / 2) * (1 - 1 / (d + 0.42)) * 2.4;
    const rot = ((id % 2) * Math.PI) / 8 + 0.12 * wave(t, 1), hole = starPts(8, 268, 205, rot);
    const A = hole.map(([x, y]) => [px + x * s, py + y * s] as P2), B = hole.map(([x, y]) => [px2 + x * s2, py2 + y * s2] as P2);
    const tone = 1 - (1 - k) ** 2.1, c = ramp(tone);
    // dinding dalam (ketebalan)
    for (let q = 0; q < 16; q++) {
      const q2 = (q + 1) % 16, m = pol(1, rot + ((q + 0.5) * TAU) / 16), l = 0.5 + 0.5 * (m[0] * 0.45 + m[1] * 0.9);
      g.beginPath(); g.moveTo(...A[q]); g.lineTo(...A[q2]); g.lineTo(...B[q2]); g.lineTo(...B[q]); g.closePath(); g.fillStyle = css(mixc(mixc(c, [90, 10, 60], 0.3 * (1 - tone)), [255, 206, 160], 0.05 + 0.8 * l)); g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 1; g.stroke();
    }
    // muka hadapan
    g.beginPath(); g.rect(-10, -10, W + 20, H + 20); A.forEach(([x, y], q) => (q ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
    const gr = g.createLinearGradient(0, 0, W * 0.4, H); gr.addColorStop(0, css(mixc(c, [255, 255, 255], 0.16))); gr.addColorStop(1, css(mixc(c, [60, 0, 50], 0.2))); g.fillStyle = gr; g.fill('evenodd');
    // garis hias berlapis
    for (const [r, w, o] of [[1.07, 5, 0.75], [1.16, 2, 0.5]]) { g.beginPath(); hole.forEach(([x, y], q) => { const X = px + x * s * r, Y = py + y * s * r; q ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.strokeStyle = `rgba(255,236,204,${o * (1 - tone * 0.6)})`; g.lineWidth = w * s * 0.8; g.stroke(); }
    for (let q = 0; q < 8; q++) { const a = rot + (q * TAU) / 8 + TAU / 16, X = px + 262 * s * Math.cos(a), Y = py + 262 * s * Math.sin(a); g.beginPath(); starPts(8, 17 * s, 11 * s, a, X, Y).forEach((p, z) => (z ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = `rgba(255,232,196,${0.8 * (1 - tone * 0.6)})`; g.fill(); }
  }
};
export const M205StarTunnel: React.FC = () => (
  <AbsoluteFill><Cv draw={draw} /><AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,250,236,0.55) 0%, rgba(255,240,220,0) 26%, rgba(70,8,40,0.38) 100%)'}} /></AbsoluteFill>
);
