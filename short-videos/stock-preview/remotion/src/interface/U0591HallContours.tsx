// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

const HC = [[18, 8, 48], [45, 16, 84], [80, 24, 110], [120, 34, 118], [162, 48, 108], [202, 68, 84], [232, 100, 56], [248, 142, 40], [252, 190, 60], [250, 232, 130]];

/** kontur suhu lantai dewan | isoterma beralun sekitar blok rak | pelan lantai | atas | peta kontur | ungu, kuning | kanan */
export const U0591HallContours: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const D = 12, nx = W / D + 1, ny = H / D + 1, rk = [[330, 250, 360], [330, 540, 360], [330, 830, 360], [860, 250, 300], [860, 540, 300], [860, 830, 300]]; const f = (x, y) => { let v = 0.08 + 0.05 * Math.sin(x / 260 + TAU * t) * Math.cos(y / 210 - TAU * t); rk.forEach(([cx, cy, w], i) => { for (let k = -1; k <= 1; k++) { const px = cx + k * w * 0.32 + 22 * Math.sin(TAU * (t + i * 0.17 + k * 0.3)), py = cy + 74 + 12 * Math.sin(TAU * (t * 2 + i * 0.29 + k * 0.2)), a = 0.5 + 0.16 * Math.sin(TAU * (t * (1 + i % 2) + i * 0.23 + k * 0.37)); v += a * Math.exp(-((x - px) * (x - px) / 15500 + (y - py) * (y - py) / 5600)); } }); return v * (1 - 0.25 * cl((x - 1200) / 400)); };
    const Z: number[] = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) Z.push(f(i * D, j * D)); c.fillStyle = `rgb(${HC[0].join(',')})`; c.fillRect(0, 0, W, H);
    for (let L = 1; L < 10; L++) { const v = 0.02 + L * 0.085; c.fillStyle = `rgb(${HC[L].join(',')})`; c.beginPath(); const seg: number[][] = []; for (let j = 0; j < ny - 1; j++) { let run = -1; for (let i = 0; i < nx; i++) { const full = i < nx - 1 && Z[j * nx + i] >= v && Z[j * nx + i + 1] >= v && Z[(j + 1) * nx + i] >= v && Z[(j + 1) * nx + i + 1] >= v; if (full) { if (run < 0) run = i; continue; } if (run >= 0) { c.rect(run * D - 0.3, j * D - 0.3, (i - run) * D + 0.6, D + 0.6); run = -1; } if (i === nx - 1) continue; const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], z = q.map(([a, b]) => Z[b * nx + a]); if (Math.max(...z) < v) continue; const P: number[][] = [], X: number[][] = []; for (let e = 0; e < 4; e++) { const n = (e + 1) % 4; if (z[e] >= v) P.push([q[e][0] * D, q[e][1] * D]); if ((z[e] >= v) !== (z[n] >= v)) { const u = (v - z[e]) / (z[n] - z[e]), p = [(q[e][0] + (q[n][0] - q[e][0]) * u) * D, (q[e][1] + (q[n][1] - q[e][1]) * u) * D]; P.push(p); X.push(p); } } P.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (X.length === 2) seg.push([...X[0], ...X[1]]); } } c.fill(); c.strokeStyle = L > 6 ? 'rgba(90,20,60,0.75)' : 'rgba(255,214,170,0.6)'; c.lineWidth = L % 3 === 0 ? 4 : 2; c.lineCap = 'round'; c.beginPath(); seg.forEach((s) => { c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]); }); c.stroke(); }
    rk.forEach(([x, y, w], i) => { c.fillStyle = 'rgba(10,4,28,0.45)'; c.fillRect(x - w / 2 + 8, y - 28, w, 76); c.fillStyle = '#f6effc'; c.fillRect(x - w / 2, y - 38, w, 76); const n = Math.round(w / 60); for (let k = 0; k < n; k++) { const q = x - w / 2 + 5 + k * (w - 5) / n; c.fillStyle = '#3a2260'; c.fillRect(q, y - 32, (w - 5) / n - 5, 64); c.fillStyle = k % 2 ? '#ffd76a' : '#9fe8ff'; c.globalAlpha = 0.35 + 0.65 * Math.max(0, wave(t, 2 + k % 3, k * 0.21 + i * 0.13)); c.fillRect(q + 9, y - 20, (w - 5) / n - 23, 7); c.fillRect(q + 9, y - 4, (w - 5) / n - 23, 7); c.globalAlpha = 1; } });
  });
  return (
    <AbsoluteFill style={{background: '#1d1038'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
