import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {css, Ctx, Cv, Grain, mixc, P2, rgb, trace} from './M201CompassConstruct';

/** Kertas potong laser 12 lapis: kontur bintang lapan tenggelam ke pusat, setiap aras beralun lewat sedikit. */
const N = 12, CX = 1255, CY = 540, C = ['#0c3b34', '#136053', '#2b8c74', '#6fc0a0', '#c5ead2', '#f7fdf0'].map(rgb);
const ramp = (x: number) => { const s = Math.min(4.999, Math.max(0, x * 5)), i = Math.floor(s); return mixc(C[i], C[i + 1], s - i); };
const hole = (i: number, t: number): P2[] => { const k = i / (N - 1), R = 468 - 412 * k ** 0.92 + 13 * wave(t, 1, k * 0.9), tw = 0.42 * k + 0.3 * wave(t, 1, k * 0.55), A = 0.155 - 0.05 * k + 0.03 * wave(t, 1, k); return Array.from({length: 240}, (_, q) => { const a = (q * TAU) / 240, b = 8 * (a - tw), s = Math.asin(Math.sin(b) * 0.96) / 1.29; return [CX + R * (1 + A * s + 0.03 * Math.cos(2 * b)) * Math.cos(a), CY + R * (1 + A * s + 0.03 * Math.cos(2 * b)) * Math.sin(a)] as P2; }); };
const draw = (g: Ctx, t: number) => {
  const l = g.createRadialGradient(CX, CY, 5, CX, CY, 110); l.addColorStop(0, '#fffef4'); l.addColorStop(1, '#ffe9a8'); g.fillStyle = l; g.fillRect(0, 0, W, H);
  for (let i = N - 1; i >= 0; i--) {
    const p = hole(i, t), k = i / (N - 1), c = ramp(k);
    // bayang lapis ini pada lapis bawah
    g.save(); g.beginPath(); trace(g, p); g.clip(); g.lineJoin = 'round'; for (const [w, o] of [[58, 0.07], [42, 0.09], [27, 0.12], [13, 0.16]]) { g.beginPath(); trace(g, p.map(([x, y]) => [x + 9, y + 12] as P2)); g.strokeStyle = `rgba(4,30,28,${o})`; g.lineWidth = w; g.stroke(); } g.restore();
    g.beginPath(); g.rect(-5, -5, W + 10, H + 10); trace(g, p); const f = g.createLinearGradient(0, 0, W, H); f.addColorStop(0, css(mixc(c, [255, 255, 255], 0.07))); f.addColorStop(1, css(mixc(c, [0, 20, 20], 0.14))); g.fillStyle = f; g.fill('evenodd');
    g.beginPath(); trace(g, p); g.strokeStyle = css(mixc(c, [255, 255, 240], 0.45), 0.85); g.lineWidth = 2.6; g.stroke();
    if (i % 3 === 0 && i < 10) { const q = p.map(([x, y]) => [CX + (x - CX) * (1 + 10 / Math.hypot(x - CX, y - CY)), CY + (y - CY) * (1 + 10 / Math.hypot(x - CX, y - CY))] as P2); g.setLineDash([2, 9]); g.lineCap = 'round'; g.beginPath(); trace(g, q); g.strokeStyle = css(mixc(c, [255, 236, 170], 0.7), 0.8); g.lineWidth = 3; g.stroke(); g.setLineDash([]); g.lineCap = 'butt'; }
  }
};
export const M247ContourLayers: React.FC = () => <AbsoluteFill><Cv draw={draw} /><Grain o={0.11} size={1.3} seed={9} /><AbsoluteFill style={{background: 'radial-gradient(circle at 20% 15%, rgba(190,240,214,0.2) 0%, rgba(0,0,0,0) 50%)'}} /></AbsoluteFill>;
