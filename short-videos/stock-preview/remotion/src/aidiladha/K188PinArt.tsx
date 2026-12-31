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

/** Papan pin: ribuan pin keluh keluar masuk membentuk kubah dan dua menara. */
const S = 21;
const smooth = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
/** Tinggi sasaran relief masjid pada koordinat dunia. */
const relief = (x: number, y: number) => {
  let h = 0; const cx = 1290; const dx = x - cx;
  const dy = (y - 560) / 250; if (dy > -1.02 && dy < 0.44) { const w = 205 * (dy < 0 ? Math.sqrt(Math.max(0, 1 - Math.pow(-dy, 1.9))) * (1 - 0.18 * Math.pow(-dy, 6)) : 1 - dy * dy * 0.9); if (Math.abs(dx) < w) h = Math.max(h, 0.45 + 0.55 * Math.sqrt(1 - (dx / w) ** 2)); }
  if (y > 236 && y < 316 && Math.abs(dx) < 9) h = 0.75;
  if (Math.abs(dx) < 330 && y > 664 && y < 900) { h = Math.max(h, 0.62); for (let i = -2; i < 3; i++) { const ax = Math.abs(dx - i * 124), w = 40, top = 744 + (ax / w) ** 2 * 44; if (ax < w && y > top) h = 0.12; } }
  for (const m of [-440, 440]) { const a = Math.abs(dx - m); if (a < 32 && y > 330 && y < 900) h = Math.max(h, 0.8); if (a < 50 && ((y > 470 && y < 500) || (y > 640 && y < 668))) h = Math.max(h, 0.95); if (y > 196 && y < 332 && a < 34 * ((y - 190) / 142)) h = Math.max(h, 0.85); }
  return h;
};
const PIN = (() => { const o: [number, number, number][] = []; for (let j = 0; j < H / (S * 0.866) + 2; j++) for (let i = 0; i < W / S + 2; i++) { const x = i * S + (j % 2) * S * 0.5 - 6, y = j * S * 0.866 - 4; o.push([x, y, relief(x, y)]); } return o; })();

export const K188PinArt: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#05080f'; c.fillRect(0, 0, W, H);
    // papan hitam berlubang
    c.fillStyle = '#0d1524'; for (const [x, y] of PIN) { c.beginPath(); c.arc(x, y, 8.6, 0, TAU); c.fill(); }
    // gelombang bukaan menyapu dari pusat masjid; relief kekal separuh kitaran
    for (const [x, y, r] of PIN) {
      const d = Math.hypot(x - 1290, y - 620) / 1000, up = smooth(0.72 + 1.5 * Math.sin(TAU * (t - d * 0.26 + 0.2)));
      const rip = 0.13 * (0.5 + 0.5 * Math.sin(TAU * (2 * t - d * 3))) + 0.05 * Math.sin(TAU * (t + x / 640)) * Math.cos(y / 170);
      const h = Math.max(0, r * up + rip * (1 - r * up * 0.8)), L = h * 62, hx = x - L * 0.52, hy = y - L * 0.62;
      if (L > 3) { c.strokeStyle = 'rgba(0,0,6,0.5)'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 5, y + 7); c.lineTo(x + 5 + L * 0.3, y + 7 + L * 0.34); c.stroke(); c.strokeStyle = '#55657f'; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.lineTo(hx, hy); c.stroke(); c.strokeStyle = '#b9c8dd'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x - 2, y - 2); c.lineTo(hx - 2, hy - 2); c.stroke(); }
      const v = Math.min(1, 0.2 + h * 0.95), R = Math.round(40 + 205 * v), G = Math.round(62 + 186 * v), B = Math.round(104 + 150 * v); c.fillStyle = `rgb(${R},${G},${B})`; c.beginPath(); c.arc(hx, hy, 7.4 + h * 1.8, 0, TAU); c.fill(); c.fillStyle = `rgba(6,16,40,${0.3 + 0.1 * v})`; c.beginPath(); c.arc(hx + 1.8, hy + 2.2, 6.2 + h * 1.4, -0.4, 2); c.fill(); c.fillStyle = `rgba(255,255,255,${0.25 + 0.7 * v})`; c.beginPath(); c.arc(hx - 2.4, hy - 2.8, 2.3 + h, 0, TAU); c.fill();
    }
    // cahaya biru dan vignet
    c.fillStyle = rad(c, 1290, 540, 1100, [0, 'rgba(90,150,255,0.14)'], [0.6, 'rgba(40,80,180,0.06)'], [1, 'rgba(0,0,8,0.55)']); c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 0, 760, 0, [0, 'rgba(3,6,14,0.6)'], [1, 'rgba(3,6,14,0)']); c.fillRect(0, 0, 760, H);
  }} /></AbsoluteFill>;
};
