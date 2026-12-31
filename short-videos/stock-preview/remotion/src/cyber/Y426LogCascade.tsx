import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Canvas: air terjun baris log tiga lapis; satu anomali merah dikunci bingkai sasaran dan dianalisis. */
const mk = (s: number, n: number, x0: number, x1: number) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => { const seg: number[][] = []; let x = 0; const m = 2 + Math.floor(r() * 5); for (let k = 0; k < m; k++) { const w = 26 + r() * 130; seg.push([x, w, r()]); x += w + 14; } return {y: i / n, x: x0 + r() * (x1 - x0), seg, b: 0.35 + r() * 0.65}; }); };
const L = [{d: mk(3, 60, -40, 1700), s: 0.5, v: 1, o: 0.2, h: 7}, {d: mk(8, 50, 40, 1240), s: 0.8, v: 2, o: 0.5, h: 11}, {d: mk(15, 34, 90, 860), s: 1.15, v: 3, o: 0.95, h: 15}];
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const Y426LogCascade: React.FC = () => {
  const t = (useT() + 0.45) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#06231b'); g.addColorStop(0.5, '#04160f'); g.addColorStop(1, '#010806'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const gl = c.createRadialGradient(620, 380, 20, 620, 380, 900); gl.addColorStop(0, 'rgba(40,160,110,.28)'); gl.addColorStop(1, 'rgba(40,160,110,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
    const RY = -80 + ((t * 1.0) % 1) * 1240, RX = 560;
    L.forEach((q) => q.d.forEach((r) => {
      const y = ((r.y + t * q.v) % 1) * 1240 - 80, near = Math.abs(y - RY) < 34 && q.s > 1; if (near) return;
      const fx = Math.max(0, Math.min(1, (1500 - r.x) / 700)), fade = Math.min(1, (y + 80) / 260) * Math.min(1, (1160 - y) / 260);
      r.seg.forEach(([x, w, k]) => { const X = r.x + x * q.s; c.fillStyle = k > 0.86 ? `rgba(230,255,240,${q.o * fade})` : k > 0.7 ? `rgba(120,220,255,${q.o * 0.8 * fade})` : `rgba(74,222,150,${q.o * r.b * fade * (0.35 + 0.65 * fx)})`; c.beginPath(); c.roundRect(X, y, w * q.s, q.h, q.h / 2); c.fill(); });
    }));
    // anomali
    const lock = sm((t - 0.24) / 0.1) * (1 - sm((t - 0.86) / 0.08)), a = Math.min(1, (RY + 80) / 200) * Math.min(1, (1160 - RY) / 200);
    c.fillStyle = `rgba(255,70,60,${0.16 * a})`; c.fillRect(0, RY - 26, 1300, 62);
    [[0, 150], [168, 60], [244, 210], [470, 90], [576, 130]].forEach(([x, w], i) => { c.fillStyle = i === 2 ? `rgba(255,226,216,${a})` : `rgba(255,84,70,${a})`; c.beginPath(); c.roundRect(RX - 340 + x, RY - 9, w, 26, 13); c.fill(); });
    if (lock > 0) {
      const m = 90 * (1 - lock), x0 = RX - 380 - m, x1 = RX + 410 + m, y0 = RY - 46 - m, y1 = RY + 54 + m, k = 40; c.strokeStyle = `rgba(255,240,234,${lock})`; c.lineWidth = 6; c.lineCap = 'square';
      [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(([x, y, sx, sy]) => { c.beginPath(); c.moveTo(x + sx * k, y); c.lineTo(x, y); c.lineTo(x, y + sy * k); c.stroke(); });
      // panel analisis
      const px = 1290, py = 330, e = lock; c.strokeStyle = `rgba(255,110,90,${0.8 * lock})`; c.lineWidth = 3; c.beginPath(); c.moveTo(x1, RY); c.lineTo(px - 90, RY); c.lineTo(px - 90 + 90 * e, py + 190); c.stroke();
      c.fillStyle = `rgba(30,10,10,${0.82 * lock})`; c.strokeStyle = `rgba(255,110,90,${lock})`; c.beginPath(); c.roundRect(px, py + 210 * (1 - e), 480, 420 * e, 18); c.fill(); c.stroke();
      if (e > 0.6) { const o = (e - 0.6) / 0.4; for (let i = 0; i < 24; i++) { const an = (i / 24) * TAU - TAU / 4 + TAU * t, on = i / 24 < 0.7, q = 78 + (i % 3) * 6; c.strokeStyle = on ? `rgba(255,96,80,${o})` : `rgba(255,96,80,${o * 0.25})`; c.lineWidth = 9; c.beginPath(); c.moveTo(px + 130 + Math.cos(an) * 56, py + 130 + Math.sin(an) * 56); c.lineTo(px + 130 + Math.cos(an) * q, py + 130 + Math.sin(an) * q); c.stroke(); }
        c.fillStyle = `rgba(255,226,216,${o})`; c.beginPath(); c.moveTo(px + 130, py + 96); c.lineTo(px + 164, py + 156); c.lineTo(px + 96, py + 156); c.closePath(); c.fill();
        for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(255,${i ? 150 : 226},${i ? 130 : 216},${o * (i ? 0.7 : 1)})`; c.beginPath(); c.roundRect(px + 246, py + 62 + i * 34, [190, 140, 170, 96, 150][i] * o, 14, 7); c.fill(); }
        for (let i = 0; i < 20; i++) { const h = 20 + 74 * Math.abs(Math.sin(i * 1.7 + 0.6)) * (0.7 + 0.3 * Math.sin(TAU * (3 * t + i * 0.13))); c.fillStyle = `rgba(255,${i === 13 ? 226 : 96},${i === 13 ? 216 : 80},${o})`; c.fillRect(px + 34 + i * 21, py + 386 - h, 13, h); } }
    }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
