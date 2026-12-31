import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Smoothie beri berpusar dalam jag pengisar, dilihat dari atas; jalur yogurt dan beri disedut pusaran. Ruang teks kiri. */
const CX = 1270, CY = 540, R = 452, N = 1000;
const FR = (() => { const r = mulberry32(8); return Array.from({length: 26}, (_, i) => ({p: r(), a: r() * TAU, k: i % 3, s: 0.75 + r() * 0.4, w: r()})); })();
const mix = (a: number[], b: number[], k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const PAL = [[92, 24, 92], [168, 40, 118], [226, 84, 144], [252, 186, 204], [255, 240, 240]];
const col = (v: number) => { const x = Math.max(0, Math.min(3.999, v * 4)), i = Math.floor(x); return mix(PAL[i], PAL[i + 1], x - i); };

export const F131SmoothieVortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), tmp = useRef<HTMLCanvasElement | null>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#fbeef2'); bg.addColorStop(1, '#f0c6d6'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const r = mulberry32(3); for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${r() > 0.5 ? '255,255,255' : '190,110,140'},${0.05 + r() * 0.1})`; g.lineWidth = 1 + r() * 4; const y = r() * H; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(600, y + r() * 60 - 30, 1300, y + r() * 60 - 30, W, y + r() * 40 - 20); g.stroke(); }
    // jag: bayang, dinding kaca bersegi, pemegang
    const sh = g.createRadialGradient(CX + 34, CY + 46, R * 0.9, CX + 34, CY + 46, R * 1.3); sh.addColorStop(0, 'rgba(110,30,80,.42)'); sh.addColorStop(1, 'rgba(110,30,80,0)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
    g.lineCap = 'round'; g.strokeStyle = 'rgba(160,90,130,.5)'; g.lineWidth = 62; g.beginPath(); g.moveTo(CX - R - 20, CY - 60); g.bezierCurveTo(CX - R - 190, CY - 70, CX - R - 190, CY + 100, CX - R - 20, CY + 90); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.82)'; g.lineWidth = 46; g.stroke(); g.strokeStyle = 'rgba(240,180,205,.6)'; g.lineWidth = 14; g.stroke();
    const jug = (q: number) => { g.beginPath(); for (let i = 0; i <= 160; i++) { const a = (i / 160) * TAU, k = q * (1 + 0.012 * Math.cos(a * 4) + (Math.abs(a - 5.6) < 0.25 ? 0.05 * Math.cos((a - 5.6) * 6.28) ** 2 : 0)); g.lineTo(CX + Math.cos(a) * k, CY + Math.sin(a) * k); } g.closePath(); };
    jug(R + 48); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); jug(R + 24); g.fillStyle = 'rgba(214,140,176,.55)'; g.fill();
    // bendalir per piksel
    const cv = (tmp.current ??= document.createElement('canvas')); cv.width = cv.height = N; const c = cv.getContext('2d')!, im = c.createImageData(N, N), d = im.data;
    const F = (x: number, y: number) => { const q = Math.hypot(x, y), a = Math.atan2(y, x), l = Math.log(q + 0.035), w1 = Math.sin(3 * a + l * 7.5 + TAU * 3 * t), w2 = Math.sin(5 * a + l * 12 + TAU * 5 * t + w1 * 1.1), w3 = Math.sin(2 * a + l * 4.4 + TAU * 2 * t + 1.7), w4 = Math.sin(9 * a + l * 25 + TAU * 9 * t + w2 * 0.9); return w1 * 0.42 + w2 * 0.3 + w3 * 0.34 + w4 * 0.12; };
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = (i / N - 0.5) * 2, y = (j / N - 0.5) * 2, q = Math.hypot(x, y); if (q > 1.01) continue;
      const v = F(x, y), e = 0.006, dx = (F(x + e, y) - v) / e, dy = (F(x, y + e) - v) / e, dep = Math.max(0, 1 - q / 0.42) ** 1.7, sl = q > 0.001 ? (dep * 5.2 + 0.25) / q : 0;
      const nx = -dx * 0.05 - x * sl * 0.55, ny = -dy * 0.05 - y * sl * 0.55, nl = 1 / Math.sqrt(nx * nx + ny * ny + 1), lam = (nx * -0.5 * -1 + ny * -0.62 * -1 + 0.62) * nl, sp = Math.max(0, (nx * 0.3 + ny * 0.38 + 0.87) * nl) ** 46;
      let k = col(0.44 + v * 0.44); const li = 0.5 + 0.72 * Math.max(0, lam) - dep * 0.62 - Math.max(0, q - 0.9) * 2.2; k = [k[0] * li + sp * 92, k[1] * li + sp * 84, k[2] * li + sp * 92]; const o = (j * N + i) * 4; d[o] = k[0]; d[o + 1] = k[1]; d[o + 2] = k[2]; d[o + 3] = 255 * Math.max(0, Math.min(1, (1.004 - q) * 260));
    }
    c.putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(cv, CX - R, CY - R, R * 2, R * 2);
    // bilah samar di dasar pusaran
    g.save(); g.translate(CX, CY); g.rotate(TAU * 6 * t); for (let i = 0; i < 6; i++) { g.rotate(TAU / 6); g.fillStyle = 'rgba(240,220,235,.16)'; g.beginPath(); g.moveTo(0, -5); g.quadraticCurveTo(30, -18, 58, -4); g.quadraticCurveTo(32, 6, 0, 5); g.fill(); } g.restore(); g.fillStyle = 'rgba(40,8,44,.6)'; g.beginPath(); g.arc(CX, CY, 15, 0, TAU); g.fill();
    // beri disedut ke tengah
    for (const f of [...FR].sort((a, b) => a.w - b.w)) { const u = (f.p + t) % 1, q = R * (0.9 - 0.8 * u ** 1.5), a = f.a - TAU * (u * 0.9 + 1.5 * u ** 4), s = f.s * Math.min(1, u * 9) * Math.min(1, (1 - u) * 5) * (1 - u * 0.4), x = CX + Math.cos(a) * q, y = CY + Math.sin(a) * q; if (s < 0.03) continue; g.save(); g.translate(x, y); g.fillStyle = 'rgba(70,8,60,.4)'; g.beginPath(); g.ellipse(4, 7, 30 * s, 27 * s, 0, 0, TAU); g.fill();
      if (f.k === 0) { const h = g.createRadialGradient(-8 * s, -10 * s, 2 * s, 0, 0, 25 * s); h.addColorStop(0, '#8ea4ec'); h.addColorStop(0.5, '#3f4ea0'); h.addColorStop(1, '#1c1f56'); g.fillStyle = h; g.beginPath(); g.arc(0, 0, 25 * s, 0, TAU); g.fill(); g.strokeStyle = '#1c1f56'; g.lineWidth = 3 * s; g.beginPath(); g.arc(5 * s, 4 * s, 7 * s, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(-9 * s, -11 * s, 6 * s, 3.4 * s, -0.7, 0, TAU); g.fill(); }
      else if (f.k === 1) { g.rotate(a); for (let j = 0; j < 19; j++) { const b = j * 2.4, e = Math.sqrt(j / 19) * 21 * s; g.fillStyle = '#8e1238'; g.beginPath(); g.arc(Math.cos(b) * e, Math.sin(b) * e, 8.4 * s, 0, TAU); g.fill(); g.fillStyle = '#e8375e'; g.beginPath(); g.arc(Math.cos(b) * e - 1 * s, Math.sin(b) * e - 1.4 * s, 6.8 * s, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,220,228,.8)'; g.beginPath(); g.arc(Math.cos(b) * e - 2.6 * s, Math.sin(b) * e - 3 * s, 1.8 * s, 0, TAU); g.fill(); } }
      else { g.rotate(a * 1); const heart = (k: number, c2: string) => { g.fillStyle = c2; g.beginPath(); g.moveTo(0, -24 * k); g.bezierCurveTo(26 * k, -34 * k, 36 * k, -6 * k, 22 * k, 14 * k); g.quadraticCurveTo(10 * k, 34 * k, 0, 36 * k); g.quadraticCurveTo(-10 * k, 34 * k, -22 * k, 14 * k); g.bezierCurveTo(-36 * k, -6 * k, -26 * k, -34 * k, 0, -24 * k); g.fill(); }; heart(s, '#d81f3c'); heart(s * 0.84, '#ff7f86'); heart(s * 0.5, '#ffe3de'); } g.restore(); }
    // kilau kaca
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 12; g.beginPath(); g.arc(CX, CY, R + 35, 3.5, 4.35); g.stroke(); g.lineWidth = 6; g.beginPath(); g.arc(CX, CY, R + 35, 0.5, 1.1); g.stroke(); g.strokeStyle = 'rgba(150,40,100,.4)'; g.lineWidth = 5; g.beginPath(); g.arc(CX, CY, R + 1, 0, TAU); g.stroke();
    // percikan kecil di luar jag
    [[300, 900, 26], [350, 940, 13], [180, 170, 20], [650, 960, 15]].forEach(([x, y, s], i) => { g.fillStyle = 'rgba(150,40,100,.3)'; g.beginPath(); g.ellipse(x + 4, y + 7, s, s * 0.9, 0, 0, TAU); g.fill(); g.fillStyle = '#c23a80'; g.beginPath(); g.ellipse(x, y, s, s * 0.9, 0, 0, TAU); g.fill(); g.fillStyle = `rgba(255,220,235,${0.7 + 0.25 * wave(t, 2, i / 4)})`; g.beginPath(); g.ellipse(x - s * 0.3, y - s * 0.35, s * 0.28, s * 0.16, -0.6, 0, TAU); g.fill(); });
  }, [t]);
  return <AbsoluteFill style={{background: '#fbeef2'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
