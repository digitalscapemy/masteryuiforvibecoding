import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Taman bunga dilukis pada kanvas; dua tingkap mozek bergerak menyensor kawasan dengan purata warna blok 48px. */
const r0 = mulberry32(82), ST = Array.from({length: 74}, (_, i) => ({x: (i / 74) * 2000 - 40 + (r0() - 0.5) * 30, y: 560 + r0() * 400, s: 0.55 + r0() * 0.9, k: Math.floor(r0() * 4), c: Math.floor(r0() * 5), p: r0(), l: (r0() - 0.5) * 60})).sort((a, b) => a.y - b.y);
const GR = Array.from({length: 240}, () => ({x: r0() * 1960 - 20, y: 700 + r0() * 400, h: 90 + r0() * 190, l: (r0() - 0.5) * 90, p: r0(), c: ['#2f7a4a', '#4fa060', '#246040', '#7fbf6a', '#1c4f38'][Math.floor(r0() * 5)]})).sort((a, b) => a.y - b.y);
const PC = [['#ff7fa8', '#d9487c', '#ffd24a'], ['#5f8ff0', '#2f5cc0', '#fff0b0'], ['#fff4f8', '#f0b8d0', '#ffb52e'], ['#ff9a5a', '#e0602a', '#6a2f14'], ['#b07ae8', '#7a44c0', '#ffe27a']];
export const Y490PixelVeil: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingEnabled = true;
    const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#7fc4ec'); g.addColorStop(0.6, '#d6f0f4'); g.addColorStop(1, '#fff4d0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const s0 = c.createRadialGradient(420, 210, 10, 420, 210, 420); s0.addColorStop(0, 'rgba(255,252,225,1)'); s0.addColorStop(0.16, 'rgba(255,240,170,.85)'); s0.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = s0; c.fillRect(0, 0, W, 700);
    [[300, 150, 1], [980, 110, 1.3], [1560, 210, 1.1]].forEach(([x, y, s], i) => { c.fillStyle = 'rgba(255,255,255,.85)'; const X = x + 40 * wave(t, 1, i * 0.3); [[0, 0, 60], [60, 10, 46], [-62, 12, 44], [24, -26, 44]].forEach(([a, b, r]) => { c.beginPath(); c.arc(X + a * s, y + b * s, r * s, 0, TAU); c.fill(); }); });
    c.fillStyle = '#8fc88f'; c.beginPath(); c.moveTo(0, 520); c.bezierCurveTo(400, 420, 800, 520, 1100, 470); c.bezierCurveTo(1400, 420, 1700, 470, 1920, 440); c.lineTo(1920, 1080); c.lineTo(0, 1080); c.fill(); c.fillStyle = '#5fa86e'; c.beginPath(); c.moveTo(0, 620); c.bezierCurveTo(500, 540, 1000, 620, 1920, 560); c.lineTo(1920, 1080); c.lineTo(0, 1080); c.fill();
    const blade = (b: (typeof GR)[number]) => { const s = b.l + 16 * wave(t, 2, b.p); c.fillStyle = b.c; c.beginPath(); c.moveTo(b.x - 9, b.y); c.quadraticCurveTo(b.x, b.y - b.h * 0.6, b.x + s, b.y - b.h); c.quadraticCurveTo(b.x + 13, b.y - b.h * 0.5, b.x + 11, b.y); c.fill(); };
    const flower = (f: (typeof ST)[number]) => { const s = f.l + 15 * wave(t, 2, f.p), x = f.x + s, y = f.y - 150 * f.s, [a, b, m] = PC[f.c]; c.strokeStyle = '#2f7a4a'; c.lineWidth = 9 * f.s; c.beginPath(); c.moveTo(f.x, f.y + 200); c.quadraticCurveTo(f.x, f.y, x, y); c.stroke(); c.save(); c.translate(x, y); c.rotate(0.1 * wave(t, 2, f.p) + f.p); c.scale(f.s, f.s); const n = [6, 8, 5, 12][f.k]; for (let l = 0; l < 2; l++) for (let i = 0; i < n; i++) { c.save(); c.rotate(((i + l * 0.5) / n) * TAU); c.fillStyle = l ? a : b; c.beginPath(); c.ellipse(0, -(46 - l * 9), [22, 15, 27, 11][f.k], 38 - l * 6, 0, 0, TAU); c.fill(); c.restore(); } c.fillStyle = m; c.beginPath(); c.arc(0, 0, 20, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(-6, -6, 6, 0, TAU); c.fill(); c.restore(); };
    let q = 0; for (const f of ST) { while (q < GR.length && GR[q].y < f.y + 60) blade(GR[q++]); flower(f); } while (q < GR.length) blade(GR[q++]);
    // blok mozek: saiz blok dalam piksel peranti 96; sampel sekali
    const BL = 96, win = [{x: 1250 + 250 * wave(t, 1), y: 560 + 130 * wave(t, 2, 0.1), w: 640, h: 520}, {x: 560 + 150 * wave(t, 1, 0.4), y: 380 + 90 * wave(t, 1, 0.1), w: 300, h: 250}];
    for (const w of win) { const x0 = Math.round((w.x - w.w / 2) * 2), y0 = Math.round((w.y - w.h / 2) * 2), nx = Math.floor((w.w * 2) / BL), ny = Math.floor((w.h * 2) / BL), im = c.getImageData(x0, y0, nx * BL, ny * BL).data, WW = nx * BL;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let r = 0, gg = 0, b = 0, n = 0; for (let v = 6; v < BL; v += 12) for (let u = 6; u < BL; u += 12) { const k = ((j * BL + v) * WW + i * BL + u) * 4; if (im[k + 3] === 0) continue; r += im[k]; gg += im[k + 1]; b += im[k + 2]; n++; } if (!n) continue; c.fillStyle = `rgb(${Math.round(r / n)},${Math.round(gg / n)},${Math.round(b / n)})`; c.fillRect((x0 + i * BL) / 2, (y0 + j * BL) / 2, BL / 2 + 0.5, BL / 2 + 0.5); }
      const X = x0 / 2, Y = y0 / 2, A = (nx * BL) / 2, B = (ny * BL) / 2; c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 7; const k = 46; [[X, Y, 1, 1], [X + A, Y, -1, 1], [X, Y + B, 1, -1], [X + A, Y + B, -1, -1]].forEach(([a, b, sx, sy]) => { c.beginPath(); c.moveTo(a + sx * k, b); c.lineTo(a, b); c.lineTo(a, b + sy * k); c.stroke(); }); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
