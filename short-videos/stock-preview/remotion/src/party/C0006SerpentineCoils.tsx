import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Cv, el, fillAll, mod, put, sh, sm} from './C0001TissueSquares';

/** Pita serpentin terlempar dari atas, terungkai jadi gelungan. */
const S = [['#e63946', -80, 620, 1780, -260, 78, 11, 0], ['#1d6fd8', 2010, 540, 320, -180, 62, 13, 0.34], ['#ffffff', 160, -90, 560, 760, 54, 9, 0.6], ['#ff7b2e', 1780, -90, 1380, 720, 58, 9, 0.2], ['#0aa08a', -90, 260, 900, 60, 46, 10, 0.78], ['#8b3fd1', 2010, 190, 1130, 150, 50, 9, 0.5]] as const;
export const C0006SerpentineCoils: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg6', (k) => { fillAll(k, '#ffcf24'); k.fillStyle = '#ffc400'; for (let i = 0; i < 24; i++) { k.beginPath(); k.moveTo(W / 2, H * 1.4); k.arc(W / 2, H * 1.4, 2400, -Math.PI + (i * Math.PI) / 12, -Math.PI + ((i + 0.5) * Math.PI) / 12); k.fill(); } });
  for (const [col, x0, y0, x1, y1, R, n, p] of S) {
    const q = mod(t + p), hd = sm(0, 0.55, q), tl = sm(0.5, 1, q), N = 420, pt = (u: number) => { const a = TAU * n * u * 1.0 + 0.6 * wave(t, 1, p), g = R * (0.55 + 0.6 * Math.sin(u * Math.PI)) * (1 - 0.35 * tl), arc = -210 * Math.sin(u * Math.PI); return [x0 + (x1 - x0) * u + g * Math.cos(a) * 0.95, y0 + (y1 - y0) * u + arc * 0.7 + g * Math.sin(a) + 260 * q * q * u, Math.sin(a + 0.7)]; };
    if (hd - tl < 0.004) continue;
    const seg = (front: boolean, dx: number, w: number, f: (z: number) => string) => { for (let i = 0; i < N; i++) { const u = tl + ((hd - tl) * i) / N, v = tl + ((hd - tl) * (i + 1.25)) / N, a = pt(u), b = pt(Math.min(hd, v)); if ((a[2] > 0) !== front) continue; c.lineWidth = w; c.strokeStyle = f(a[2]); c.beginPath(); c.moveTo(a[0] + dx, a[1] + dx * 1.2); c.lineTo(b[0] + dx, b[1] + dx * 1.2); c.stroke(); } };
    c.lineCap = 'butt'; seg(false, 16, 24, () => '#eab000'); seg(true, 16, 24, () => '#eab000');
    c.lineCap = 'round'; seg(false, 0, 24, (z) => sh(col, -0.28 + z * 0.05)); seg(true, 0, 26, (z) => sh(col, col === '#ffffff' ? -0.06 + 0.06 * z : z * 0.16));
    const h = pt(hd); if (q < 0.62) { const k = 1 - sm(0.45, 0.62, q); el(c, h[0], h[1], 46 * k, 46 * k, col); for (let i = 3; i > 0; i--) el(c, h[0], h[1], 11 * i * k, 11 * i * k, sh(col, i % 2 ? -0.25 : 0)); }
  }
}} />;
