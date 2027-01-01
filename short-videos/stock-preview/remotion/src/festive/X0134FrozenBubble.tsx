import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const CX = 620, CY = 600, R = 330;
type L = {x0: number; y0: number; x1: number; y1: number; b: number; e: number; w: number};
const ST = (() => { const r = mulberry32(64), o: L[][] = []; const C = [[-0.1, 0.92, 0.0], [-0.72, 0.5, 0.05], [0.66, 0.55, 0.08], [0.1, 0.24, 0.22], [-0.5, -0.2, 0.3], [0.56, -0.16, 0.34], [-0.06, -0.52, 0.42], [-0.84, 0.0, 0.34], [0.9, 0.06, 0.38], [0.32, -0.78, 0.5], [-0.44, -0.72, 0.5]]; C.forEach(([cx, cy, b0]) => { const l: L[] = [], a0 = r() * TAU; for (let k = 0; k < 6; k++) { const a = a0 + (k * TAU) / 6; const go = (x: number, y: number, an: number, len: number, b: number, d: number) => { const n = Math.max(3, Math.round(len / 13)); let X = x, Y = y, B = b; for (let i = 0; i < n; i++) { const A = an + Math.sin(i * 0.5) * 0.05, nx = X + (Math.cos(A) * len) / n, ny = Y + (Math.sin(A) * len) / n; if (Math.hypot(nx, ny) > R * 0.985) return; const dt = (len / n) / 620; l.push({x0: X, y0: Y, x1: nx, y1: ny, b: B, e: B + dt, w: [4.2, 2.4, 1.5][d] * (1 - (i / n) * 0.6)}); if (d < 2 && i > 0) for (const s of [-1, 1]) go(nx, ny, an + (s * Math.PI) / 3.1, len * (d ? 0.24 : 0.42) * (1 - i / n) * (0.8 + r() * 0.3), B + dt, d + 1); X = nx; Y = ny; B += dt; } }; go(cx * R, cy * R, a, 150 + r() * 70, b0, 0); } o.push(l); }); return o; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f4f86'); g.addColorStop(0.45, '#8a7fa6'); g.addColorStop(0.72, '#f2a86a'); g.addColorStop(0.86, '#ffd99a'); c.fillStyle = g; c.fillRect(0, 0, W, H); g = c.createRadialGradient(1330, 760, 0, 1330, 760, 760); g.addColorStop(0, 'rgba(255,244,204,1)'); g.addColorStop(0.12, 'rgba(255,220,140,.85)'); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  rg(4, 34, (r, i) => { c.fillStyle = `rgba(${i % 2 ? '255,232,180' : '200,220,255'},${0.06 + 0.13 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r()))})`; c.beginPath(); c.arc(r() * W + 14 * wave(t, 1, r()), 200 + r() * 720, 14 + r() * 62, 0, TAU); c.fill(); return 0; });
  c.fillStyle = '#e9eef8'; c.beginPath(); c.moveTo(0, 920); c.bezierCurveTo(300, 850, 500, 930, 760, 900); c.bezierCurveTo(1100, 860, 1500, 930, W, 870); c.lineTo(W, H); c.lineTo(0, H); c.fill(); g = c.createLinearGradient(0, 880, 0, H); g.addColorStop(0, 'rgba(255,214,150,.55)'); g.addColorStop(1, 'rgba(90,110,170,.5)'); c.fillStyle = g; c.fillRect(0, 880, W, 200); rg(7, 260, (r) => { const a = Math.max(0, wave(t, 3, r())) ** 3; c.fillStyle = `rgba(255,255,255,${0.25 + 0.75 * a})`; c.fillRect(r() * W, 905 + r() * 175, 2.4 + 3 * a, 2.4 + 3 * a); return 0; });
  const u = mod(t + 0.64), gr = cl(u / 0.66), me = ss(0.8, 0.985, u), X = CX, Y = CY + 4 * wave(t, 2) * (1 - ss(0, 0.5, u) + me);
  c.fillStyle = 'rgba(60,70,120,.35)'; c.beginPath(); c.ellipse(X + 70, 928, 290, 26, 0, 0, TAU); c.fill();
  g = c.createRadialGradient(X - 90, Y - 120, 20, X, Y, R); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(0.6, 'rgba(190,210,255,.1)'); g.addColorStop(0.88, 'rgba(255,190,220,.3)'); g.addColorStop(0.95, 'rgba(160,255,230,.42)'); g.addColorStop(1, 'rgba(255,255,255,.95)'); c.fillStyle = g; c.beginPath(); c.arc(X, Y, R, 0, TAU); c.fill();
  c.save(); c.beginPath(); c.arc(X, Y, R - 1, 0, TAU); c.clip(); for (let i = 0; i < 5; i++) { const a = TAU * t + i * 1.3; c.strokeStyle = ['rgba(255,140,200,.3)', 'rgba(120,240,255,.3)', 'rgba(255,230,120,.3)', 'rgba(150,255,170,.26)', 'rgba(190,150,255,.3)'][i]; c.lineWidth = 26; c.beginPath(); c.ellipse(X + 30 * Math.cos(a), Y + 20 * Math.sin(a), R * (0.95 - i * 0.13), R * (0.72 - i * 0.1), 0.5 + 0.3 * Math.sin(a), 0, TAU); c.globalAlpha = (1 - gr * 0.85) + me * 0.85 > 1 ? 1 : (1 - gr * 0.85) + me * 0.85; c.stroke(); } c.globalAlpha = 1;
  g = c.createRadialGradient(X, Y - R * 1.2 * (1 - 0), R * (2.25 - 1.9 * gr + 1.9 * me), X, Y - R * 1.2, R * 2.5); g.addColorStop(0, 'rgba(236,244,255,0)'); g.addColorStop(1, `rgba(236,244,255,${0.42 * (1 - me)})`); c.fillStyle = g; c.fillRect(X - R, Y - R, 2 * R, 2 * R); c.lineCap = 'round'; c.translate(X, Y);
  ST.forEach((l) => l.forEach((s) => { const k = cl((gr * 0.86 - s.b) / (s.e - s.b)), al = 1 - cl(me * 1.5 - (1 - s.b) * 0.5); if (k <= 0 || al <= 0) return; const li = 0.5 + 0.5 * (s.x0 / R); c.strokeStyle = `rgba(255,${Math.round(255 - 20 * li)},${Math.round(255 - 70 * li)},${0.9 * al})`; c.lineWidth = s.w; c.beginPath(); c.moveTo(s.x0, s.y0); c.lineTo(s.x0 + (s.x1 - s.x0) * k, s.y0 + (s.y1 - s.y0) * k); c.stroke(); if (k < 1) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s.x0 + (s.x1 - s.x0) * k, s.y0 + (s.y1 - s.y0) * k, 2.8, 0, TAU); c.fill(); } })); c.restore();
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineCap = 'round'; c.lineWidth = 13; c.beginPath(); c.arc(X, Y, R - 34, 3.7, 4.4); c.stroke(); c.lineWidth = 6; c.beginPath(); c.arc(X, Y, R - 34, 4.5, 4.64); c.stroke(); c.strokeStyle = 'rgba(255,214,140,.9)'; c.lineWidth = 9; c.beginPath(); c.arc(X, Y, R - 12, -0.3, 0.9); c.stroke(); g = c.createRadialGradient(X + R * 0.72, Y + R * 0.4, 0, X + R * 0.72, Y + R * 0.4, 130); g.addColorStop(0, 'rgba(255,246,214,.95)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(X + R * 0.72 - 130, Y + R * 0.4 - 130, 260, 260);
  c.fillStyle = '#f6f8fd'; c.beginPath(); c.moveTo(X - 230, 950); c.bezierCurveTo(X - 150, 890, X - 60, 920, X, 912); c.bezierCurveTo(X + 90, 900, X + 170, 916, X + 250, 950); c.fill();
  rg(9, 60, (r) => { const p = mod(r() + t), k = Math.sin(p * Math.PI) * (0.4 + 0.6 * (0.5 + 0.5 * wave(t, 3, r()))); c.fillStyle = `rgba(255,246,220,${k})`; c.beginPath(); c.arc(r() * W + 30 * wave(t, 1, r()), 1050 - p * 900, 1.5 + r() * 3.5, 0, TAU); c.fill(); return 0; });
};
export const X0134FrozenBubble: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#8a7fa6'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
