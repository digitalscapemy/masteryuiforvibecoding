import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kanvas peta haba: rumah pada malam sejuk; bumbung, tingkap dan cerobong membocorkan kepulan haba bernyala naik. */
const S = 8, NX = W / S, NY = H / S, r = mulberry32(4);
const STOP = [[0, 8, 6, 40], [0.16, 38, 18, 110], [0.32, 104, 24, 150], [0.48, 196, 40, 118], [0.62, 240, 92, 52], [0.77, 252, 168, 40], [0.9, 255, 232, 110], [1, 255, 255, 236]];
const LUT = Array.from({length: 256}, (_, i) => { const v = i / 255; let k = 0; while (k < STOP.length - 2 && v > STOP[k + 1][0]) k++; const a = STOP[k], b = STOP[k + 1], u = (v - a[0]) / (b[0] - a[0]); return [1, 2, 3].map((m) => a[m] + (b[m] - a[m]) * u); });
const PUF = Array.from({length: 40}, (_, i) => { const roof = i < 26; return {x: roof ? 330 + r() * 660 : 860 + r() * 40, roof, p: r(), k: 1 + Math.floor(r() * 2), s: 70 + r() * 90, a: 0.16 + r() * 0.2, w: r()}; });
const SNOW = Array.from({length: 90}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 1.6 + r() * 3.4, w: r()}));
const X = 660, G = 890;

export const W177HouseHeatLoss: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const mk = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const f = mk(NX, NY), g = f.getContext('2d', {willReadFrequently: true})!; g.scale(1 / S, 1 / S); g.fillStyle = 'rgb(26,26,26)'; g.fillRect(0, 0, W, H);
    const gr = (x: number, y: number, R: number, v: number, sy = 1) => { g.save(); g.translate(x, y); g.scale(1, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, `rgba(255,255,255,${v})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); };
    const lin = g.createLinearGradient(0, 0, 0, H); lin.addColorStop(0, 'rgba(0,0,0,.35)'); lin.addColorStop(0.8, 'rgba(60,60,60,.2)'); lin.addColorStop(1, 'rgba(110,110,110,.3)'); g.fillStyle = lin; g.fillRect(0, 0, W, H);
    gr(X, 640, 760, 0.16 + 0.03 * wave(t, 2)); PUF.forEach((p) => { const u = (t * p.k + p.p) % 1, x0 = p.x, y0 = p.roof ? 300 + Math.abs(p.x - X) * 0.78 : 190, x = x0 + wave(t, 2, p.w) * 46 * u + u * 90, y = y0 - u * (p.roof ? 330 : 280), R = p.s * (0.5 + u * 1.25); gr(x, y, R, p.a * Math.sin(Math.PI * Math.min(1, u * 1.05)) * 1.15, 1.25); });
    // rumah: dinding suam, bumbung panas, asas
    g.fillStyle = 'rgb(112,112,112)'; g.fillRect(X - 330, 540, 660, G - 540); g.fillStyle = 'rgb(168,168,168)'; g.fillRect(846, 200, 74, 200);
    const rf = 0.76 + 0.06 * wave(t, 3); g.fillStyle = `rgb(${rf * 255},${rf * 255},${rf * 255})`; g.beginPath(); g.moveTo(X, 250); g.lineTo(X + 410, 566); g.lineTo(X - 410, 566); g.fill(); g.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 1; i < 6; i++) g.fillRect(X - 420, 250 + i * 53, 840, 9); g.fillStyle = 'rgba(0,0,0,.16)'; for (let i = -8; i <= 8; i++) g.fillRect(X + i * 48, 250, 8, 316);
    gr(X - 40, 440, 250, 0.42 + 0.12 * wave(t, 3, 0.2), 0.6); gr(X + 180, 500, 150, 0.35 + 0.1 * wave(t, 2, 0.5), 0.6);
    [[X - 236, 610], [X + 96, 610]].forEach(([x, y], i) => { gr(x + 70, y + 70, 210, 0.4 + 0.07 * wave(t, 4, i * 0.3)); g.fillStyle = 'rgb(246,246,246)'; g.fillRect(x, y, 140, 140); g.fillStyle = 'rgb(150,150,150)'; g.fillRect(x + 63, y, 14, 140); g.fillRect(x, y + 63, 140, 14); });
    g.fillStyle = 'rgb(178,178,178)'; g.fillRect(X - 52, 690, 104, G - 690); gr(X, G - 8, 130, 0.55 + 0.1 * wave(t, 3), 0.35); g.fillStyle = 'rgb(238,238,238)'; g.fillRect(X - 58, 684, 6, G - 684); g.fillRect(X - 58, 684, 116, 7);
    g.fillStyle = 'rgb(214,214,214)'; g.fillRect(838, 190, 90, 22);
    g.fillStyle = 'rgb(64,64,64)'; g.fillRect(0, G, W, H - G); gr(X, G + 10, 560, 0.3, 0.3);
    // pokok sejuk
    [[1440, 0.95], [1640, 1.25], [1826, 0.85], [90, 1]].forEach(([x, s]) => { g.fillStyle = 'rgb(48,48,48)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x, G - 420 * s + k * 78 * s); g.lineTo(x + (64 + k * 26) * s, G - 240 * s + k * 78 * s); g.lineTo(x - (64 + k * 26) * s, G - 240 * s + k * 78 * s); g.fill(); } });
    const D = g.getImageData(0, 0, NX, NY), d = D.data; for (let i = 0; i < d.length; i += 4) { const x = (i / 4) % NX, y = Math.floor(i / 4 / NX), n = 7 * Math.sin(x * 0.11 + y * 0.07 + TAU * t) * Math.sin(y * 0.09 - x * 0.05 - TAU * t), c = LUT[Math.max(0, Math.min(255, Math.round((d[i] + n) / 11) * 11))]; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; } g.putImageData(D, 0, 0);
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(f, 0, 0, W, H);
    // garis tepi tajam supaya rumah jelas
    c.strokeStyle = 'rgba(255,250,225,.6)'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(X - 330, G); c.lineTo(X - 330, 560); c.lineTo(X - 410, 566); c.lineTo(X, 250); c.lineTo(X + 410, 566); c.lineTo(X + 330, 560); c.lineTo(X + 330, G); c.moveTo(0, G); c.lineTo(W, G); c.stroke();
    SNOW.forEach((s) => { const y = ((t * s.k + s.p) % 1) * (H + 40) - 20, x = s.x + wave(t, 1, s.w) * 34, near = Math.abs(x - X) < 460 && y > 120; c.fillStyle = `rgba(190,205,255,${near ? 0.14 : 0.62})`; c.beginPath(); c.arc(x, y, s.s, 0, TAU); c.fill(); });
    // skala warna tanpa angka
    for (let i = 0; i < 100; i++) { const q = LUT[Math.round((1 - i / 100) * 255)]; c.fillStyle = `rgb(${q.map(Math.round).join(',')})`; c.fillRect(1290, 250 + i * 4.4, 30, 5); } c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.strokeRect(1288, 248, 34, 446); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(1330, 250 + i * 88); c.lineTo(1350, 250 + i * 88); c.stroke(); } const my = 330 + 40 * wave(t, 2); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(1280, my); c.lineTo(1254, my - 15); c.lineTo(1254, my + 15); c.fill();
    // bingkai fokus kamera
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; const fx = X - 40 + wave(t, 1) * 130, fy = 420 + wave(t, 2, 0.2) * 40; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { c.beginPath(); c.moveTo(fx + a * 86, fy + b * 46); c.lineTo(fx + a * 86, fy + b * 74); c.lineTo(fx + a * 54, fy + b * 74); c.stroke(); }); c.beginPath(); c.moveTo(fx - 16, fy); c.lineTo(fx + 16, fy); c.moveTo(fx, fy - 16); c.lineTo(fx, fy + 16); c.stroke();
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
