import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Lapisan siluet kubah bergerak seperti gelombang laut, gradasi lembut abstrak. */
const domeAt = (q: number, pw: number) => { const a = Math.abs(q * 2 - 1); return a >= 1 ? 0 : 0.8 * Math.pow(1 - Math.pow(a, pw), 0.62) + 0.2 * Math.pow(1 - a, 3.4); };
/** [y asas, lebar kubah, tinggi, arah, warna atas, warna bawah, fasa] */
const LY: [number, number, number, number, string, string, number][] = [
  [560, 384, 170, 1, '#fbd3c4', '#f7b8b4', 0.1], [640, 480, 215, -1, '#f6bfc2', '#dfa3c6', 0.45], [735, 320, 150, 1, '#e3b4dc', '#bd94d6', 0.2],
  [830, 640, 265, -1, '#c9a8e6', '#9c86d2', 0.62], [930, 384, 170, 1, '#a894dc', '#7f74c4', 0.35], [1040, 960, 290, -1, '#8b80cd', '#5b56a6', 0.8],
];

export const K200DomeWaves: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 720, [0, '#fff3df'], [0.6, '#ffe0c6'], [1, '#fcc9ba']); c.fillRect(0, 0, W, H);
    // cakera emas lembut
    const sy = 420 + 26 * wave(t, 1); c.fillStyle = rad(c, 1420, sy, 460, [0, 'rgba(255,214,128,0.75)'], [0.35, 'rgba(255,218,150,0.35)'], [1, 'rgba(255,222,170,0)']); c.fillRect(900, 0, 1020, 960); c.fillStyle = lin(c, 0, sy - 120, 0, sy + 120, [0, '#ffe7a6'], [1, '#f6b85e']); c.beginPath(); c.arc(1420, sy, 118, 0, TAU); c.fill();
    LY.forEach(([y0, w, h, dir, a, b, p], j) => {
      const f = (x: number) => { const s = x / w - dir * t * (w > 600 ? 1 : 1) + p, q = s - Math.floor(s), amp = 1 + 0.1 * Math.sin(TAU * (t + x / (w * 2) * 0 + p)); return y0 - h * domeAt(q, 2.3) * amp + 18 * Math.sin(TAU * (x / 1920 + dir * t + p)) + 12 * wave(t, 1, p); };
      const P = (o: number) => { c.beginPath(); c.moveTo(-10, H + 10); for (let x = -10; x <= W + 10; x += 5) c.lineTo(x, f(x) + o); c.lineTo(W + 10, H + 10); c.closePath(); };
      // bayang lembut berlapis pada lapisan belakang
      for (let i = 5; i > 0; i--) { c.fillStyle = 'rgba(110,60,120,0.028)'; P(-i * 6); c.fill(); }
      P(0); c.fillStyle = lin(c, 0, y0 - h, 0, y0 + 210, [0, a], [1, b]); c.fill();
      // garis kontur emas dan cahaya dalam setiap kubah
      c.save(); P(0); c.clip(); for (let i = 1; i < 5; i++) { c.strokeStyle = `rgba(255,244,226,${0.36 - i * 0.07})`; c.lineWidth = 3; c.beginPath(); for (let x = -10; x <= W + 10; x += 5) { const y = f(x) + i * (13 + j * 2) + i * i * 2; x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } c.restore();
      c.strokeStyle = j % 2 ? 'rgba(246,190,96,0.95)' : 'rgba(255,248,232,0.85)'; c.lineWidth = j % 2 ? 4.5 : 3; c.lineJoin = 'round'; c.beginPath(); for (let x = -10; x <= W + 10; x += 5) c.lineTo(x, f(x)); c.stroke();
      // puncak emas kecil menunggang setiap kubah
      for (let k = -1; k < W / w + 2; k++) { const x = (k + 0.5 - p + dir * t) * w; let X = x; const span = (Math.ceil(W / w) + 2) * w; X = ((x + w) % span + span) % span - w; if (X < -60 || X > W + 60) continue; const y = f(X), s = 0.7 + j * 0.12; c.fillStyle = '#f3b552'; c.beginPath(); c.arc(X, y - 9 * s, 7 * s, 0, TAU); c.fill(); c.fillRect(X - 2 * s, y - 34 * s, 4 * s, 26 * s); c.strokeStyle = '#f3b552'; c.lineWidth = 4 * s; c.beginPath(); c.arc(X, y - 45 * s, 11 * s, -Math.PI / 2 + 0.7, Math.PI * 1.5 - 0.7); c.stroke(); }
    });
    // zarah emas terapung
    const r = mulberry32(9); for (let i = 0; i < 46; i++) { const a = r(), b = r(), d = r(), y = fr(b - t * (1 + (i % 2))) * 1180 - 50, x = a * W + 30 * wave(t, 1, d); c.fillStyle = `rgba(255,${206 + d * 40},${140 + d * 80},${0.25 + 0.45 * (0.5 + 0.5 * wave(t, 2, a))})`; c.beginPath(); c.arc(x, y, 2.4 + d * 4.6, 0, TAU); c.fill(); }
  }} /></AbsoluteFill>;
};
