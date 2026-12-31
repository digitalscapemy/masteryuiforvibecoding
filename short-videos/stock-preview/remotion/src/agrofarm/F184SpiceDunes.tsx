import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Rempah tanah berlapis mengalir seperti bukit pasir; butiran bergerak bersama lerengnya. */
const PX = 2400; // panjang ulangan mendatar
const L = [
  {c: ['#f7d774', '#d99a1f'], y: 330, a: 70, k: 1, k2: 3, d: 1}, {c: ['#f3a63a', '#b85f10'], y: 420, a: 84, k: 2, k2: 3, d: -1}, {c: ['#e8622c', '#9b2a10'], y: 510, a: 78, k: 1, k2: 4, d: 1},
  {c: ['#c23a2b', '#701014'], y: 600, a: 84, k: 2, k2: 5, d: -1}, {c: ['#a9743f', '#5b3216'], y: 700, a: 76, k: 1, k2: 3, d: 1}, {c: ['#8d2d4a', '#430d24'], y: 790, a: 78, k: 2, k2: 3, d: -1}, {c: ['#c9a25a', '#74501e'], y: 890, a: 70, k: 1, k2: 4, d: 1}, {c: ['#4a2618', '#1c0a06'], y: 985, a: 56, k: 2, k2: 3, d: -1},
];
const GR = L.map((_, i) => { const r = mulberry32(i * 11 + 3); return Array.from({length: 1500}, () => ({x: r() * PX, v: r() ** 1.5, s: 0.7 + r() ** 3 * 3.6, l: r()})); });
const FLY = (() => { const r = mulberry32(91); return Array.from({length: 170}, () => ({i: Math.floor(r() * 6), x: r() * PX, h: 20 + r() * 150, s: 0.8 + r() * 2.6, p: r(), n: 1 + Math.floor(r() * 2)})); })();
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const top = (i: number, x: number, t: number) => { const q = L[i], X = (x / PX) * TAU; return q.y + q.a * Math.sin(q.k * X - q.d * TAU * t + i * 1.3) * 0.75 + q.a * 0.42 * Math.sin(q.k2 * X - q.d * TAU * t * 1 + i * 2.1) + 12 * Math.sin(5 * X + TAU * t * q.d + i); };

export const F184SpiceDunes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, W, 420); bg.addColorStop(0, '#fff6e3'); bg.addColorStop(0.6, '#fbe6c2'); bg.addColorStop(1, '#f2cf97'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    L.forEach((q, i) => {
      const path = (o = 0) => { g.beginPath(); g.moveTo(-10, H + 10); for (let x = -10; x <= W + 10; x += 10) g.lineTo(x, top(i, x, t) + o); g.lineTo(W + 10, H + 10); g.closePath(); };
      for (let s = 0; s < (i ? 6 : 0); s++) { path(-4 - s * 6); g.fillStyle = 'rgba(58,18,6,.05)'; g.fill(); }
      path(); const f = g.createLinearGradient(0, q.y - 100, 0, q.y + 230); f.addColorStop(0, q.c[0]); f.addColorStop(1, q.c[1]); g.fillStyle = f; g.fill();
      g.save(); g.clip();
      // sisi lereng gelap mengikut cerun
      for (let x = 0; x < W; x += 8) { const sl = (top(i, x + 8, t) - top(i, x - 8, t)) / 16; if (sl > 0) { const y = top(i, x, t), s = g.createLinearGradient(0, y, 0, y + 190); s.addColorStop(0, `rgba(40,8,4,${Math.min(0.5, sl * 0.85)})`); s.addColorStop(1, 'rgba(40,8,4,0)'); g.fillStyle = s; g.fillRect(x, y - 4, 8.6, 200); } }
      const a = hex(q.c[0]), b = hex(q.c[1]);
      for (const p of GR[i]) { const x = ((((p.x + q.d * t * PX * 0) % PX) + PX) % PX) - 200; if (x > W + 10) continue; const y = top(i, x, t) + 3 + p.v * 230; g.fillStyle = p.l > 0.55 ? `rgba(${a.map((v) => Math.min(255, v + 60)).join(',')},.75)` : `rgba(${b.map((v) => Math.round(v * 0.55)).join(',')},.7)`; g.fillRect(x, y, p.s, p.s); }
      // riak angin
      g.strokeStyle = `rgba(${a.map((v) => Math.min(255, v + 34)).join(',')},.34)`; g.lineWidth = 3; for (let k = 1; k < 6; k++) { g.beginPath(); for (let x = -10; x <= W + 10; x += 14) { const y = top(i, x, t) + k * (13 + k * 3.4) + 4 * Math.sin(x / 46 + k * 2 - TAU * t * q.d * 2); x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
      g.restore();
      path(1); g.strokeStyle = `rgba(${a.map((v) => Math.min(255, v + 70)).join(',')},.9)`; g.lineWidth = 3; g.beginPath(); for (let x = -10; x <= W + 10; x += 10) { const y = top(i, x, t) + 1; x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
      for (const p of FLY) if (p.i === i) { const u = (p.p + t * p.n) % 1, x = (((p.x + q.d * u * 420) % PX) + PX) % PX - 200, y = top(i, x, t) - Math.sin(Math.PI * u) * p.h * 0.6; g.globalAlpha = Math.sin(Math.PI * u) * 0.85; g.fillStyle = q.c[0]; g.beginPath(); g.arc(x, y, p.s, 0, TAU); g.fill(); g.globalAlpha = 1; }
    });
    const s = g.createRadialGradient(360, 60, 40, 360, 60, 2000); s.addColorStop(0, 'rgba(255,246,214,.38)'); s.addColorStop(0.6, 'rgba(255,240,200,0)'); s.addColorStop(1, 'rgba(40,6,4,.16)'); g.fillStyle = s; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
