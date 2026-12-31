import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek lobul hati: kepingan sel tersusun jejari dalam heksagon, darah mengalir dari sudut ke vena tengah. */
const R = 250, HX = R * Math.sqrt(3), HY = R * 1.5;
type T = {p: [number, number][]; d: number; a: number; c: number[]; k: number};
const r = mulberry32(33), TILE: T[] = [], PORT: [number, number][] = [], CEN: [number, number][] = [];
const PAL = [[214, 92, 92], [196, 70, 84], [228, 120, 104], [178, 58, 78], [236, 146, 122]];
for (let j = -1; j < 4; j++) for (let i = -1; i < 6; i++) {
  const cx = i * HX + (j & 1 ? HX / 2 : 0) - 40, cy = j * HY + 90; CEN.push([cx, cy]);
  for (let s = 0; s < 6; s++) {
    const a0 = (s / 6) * TAU + Math.PI / 6, a1 = a0 + TAU / 6;
    PORT.push([cx + Math.cos(a0) * R, cy + Math.sin(a0) * R]);
    for (let q = 0; q < 8; q++) {
      const v0 = 0.17 + q * 0.099, v1 = v0 + 0.083, n = 2 + Math.floor(q * 0.9);
      for (let m = 0; m < n; m++) {
        const g = 0.07 / (q + 1.5), u0 = m / n + g * 0.6, u1 = (m + 1) / n - g * 0.6;
        const pt = (v: number, u: number): [number, number] => {const x = Math.cos(a0) * (1 - u) + Math.cos(a1) * u, y = Math.sin(a0) * (1 - u) + Math.sin(a1) * u, w = 0.965; return [cx + x * R * v * w + (r() - 0.5) * 3, cy + y * R * v * w + (r() - 0.5) * 3];};
        TILE.push({p: [pt(v0, u0), pt(v0, u1), pt(v1, u1), pt(v1, u0)], d: v0, a: s + m / n, c: PAL[Math.floor(r() * PAL.length)], k: 0.9 + r() * 0.2});
      }
    }
  }
}
const UP = PORT.filter((p, i) => PORT.findIndex((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 4) === i && p[0] > -60 && p[0] < W + 60 && p[1] > -60 && p[1] < H + 60);

export const D218LiverLobules: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#4d1836'; g.fillRect(0, 0, W, H);
    const sx = -40 + 60 * Math.sin(TAU * t), sy = 40 * Math.cos(TAU * t); g.translate(sx, sy);
    for (const q of TILE) {
      const w = Math.max(0, Math.cos(TAU * (3 * t + q.d * 1.3 + 0.04 * Math.sin(q.a * 7)))) ** 5, c = q.c, k = q.k * (0.74 + q.d * 0.36);
      const m = (i: number, h: number) => Math.min(255, Math.round(c[i] * k + (h - c[i] * k) * w * 0.72));
      g.fillStyle = `rgb(${m(0, 255)},${m(1, 206)},${m(2, 150)})`;
      g.beginPath(); q.p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
      g.fillStyle = `rgba(255,240,225,${0.1 + w * 0.2})`; g.beginPath(); g.moveTo(...q.p[0]); g.lineTo(...q.p[1]); g.lineTo((q.p[1][0] + q.p[2][0]) / 2, (q.p[1][1] + q.p[2][1]) / 2); g.fill();
    }
    for (const [x, y] of CEN) {
      const b = 27 + 4 * Math.sin(TAU * 3 * t);
      g.fillStyle = '#2f0f3a'; g.beginPath(); g.arc(x, y, b + 9, 0, TAU); g.fill();
      for (let i = 0; i < 12; i++) {const a = (i / 12) * TAU; g.fillStyle = i % 2 ? '#7d5bd0' : '#5a3fb0'; g.beginPath(); g.moveTo(x, y); g.arc(x, y, b, a + 0.04, a + TAU / 12 - 0.04); g.fill();}
      g.fillStyle = '#c3b0ff'; g.beginPath(); g.arc(x, y, b * 0.4, 0, TAU); g.fill();
    }
    for (const [x, y] of UP) {
      [[0, -15, '#e8344e', 15], [-14, 10, '#4a6fe0', 13], [14, 10, '#3fbf7a', 10]].forEach(([a, b, c, s]) => {g.fillStyle = '#2a0c24'; g.beginPath(); g.arc(x + +a, y + +b, +s + 5, 0, TAU); g.fill(); g.fillStyle = c as string; g.beginPath(); g.arc(x + +a, y + +b, +s, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(x + +a - +s * 0.3, y + +b - +s * 0.3, +s * 0.28, 0, TAU); g.fill();});
    }
    g.setTransform(2, 0, 0, 2, 0, 0);
    const v = g.createLinearGradient(0, 0, W * 0.62, 0); v.addColorStop(0, 'rgba(58,14,42,0.9)'); v.addColorStop(0.55, 'rgba(58,14,42,0.62)'); v.addColorStop(1, 'rgba(58,14,42,0)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#4d1836'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
