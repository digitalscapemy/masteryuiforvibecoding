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

const CX = 620, CY = 560, R = 380;
type L = {x0: number; y0: number; x1: number; y1: number; b: number; e: number; w: number};
const CR: L[] = (() => { const r = mulberry32(52), o: L[] = []; const br = (x: number, y: number, a: number, len: number, b: number, d: number) => { const n = Math.max(3, Math.round(len / 15)); let X = x, Y = y, B = b; for (let i = 0; i < n; i++) { const s = len / n, aa = a + (r() - 0.5) * 0.07, nx = X + Math.cos(aa) * s, ny = Y + Math.sin(aa) * s, dr = Math.hypot(nx - CX, ny - CY) / R; if (dr > 0.985) return; const dt = (s / 560) * (d ? 0.9 : 1); o.push({x0: X, y0: Y, x1: nx, y1: ny, b: B, e: B + dt, w: [4, 2.6, 1.7][d] * (1 - (i / n) * 0.55)}); if (d < 2 && i > 0) for (const q of [-1, 1]) if (r() > (d ? 0.42 : 0.12)) br(nx, ny, aa + q * (Math.PI / 3) * (0.94 + r() * 0.12), len * (d ? 0.26 : 0.34) * (1 - (i / n) * 0.72) * (0.7 + r() * 0.5), B + dt, d + 1); X = nx; Y = ny; B += dt; } };
  for (let i = 0; i < 17; i++) { const a = 0.75 + (i / 17) * TAU * 0.86 + (r() - 0.5) * 0.14, q = R * 0.97; br(CX + Math.cos(a) * q, CY + Math.sin(a) * q, a + Math.PI + (r() - 0.5) * 0.9, 190 + r() * 210, r() * 0.12, 0); } return o; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#1d4674'); g.addColorStop(0.5, '#123059'); g.addColorStop(1, '#091a38'); c.fillStyle = g; c.fillRect(0, 0, W, H); g = c.createRadialGradient(1580, 180, 0, 1580, 180, 620); g.addColorStop(0, 'rgba(200,226,255,.5)'); g.addColorStop(1, 'rgba(150,190,255,0)'); c.fillStyle = g; c.fillRect(900, 0, 1020, 820);
  rg(5, 30, (r, i) => { c.fillStyle = `rgba(190,222,255,${0.04 + 0.1 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r()))})`; c.beginPath(); c.arc(r() * W, r() * H, 16 + r() * 70, 0, TAU); c.fill(); return 0; });
  c.fillStyle = '#dbe9f8'; c.beginPath(); c.moveTo(0, 1000); c.bezierCurveTo(400, 930, 900, 960, 1200, 985); c.bezierCurveTo(1500, 1005, 1700, 970, 1920, 990); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.fillStyle = 'rgba(40,80,140,.35)'; c.beginPath(); c.ellipse(CX + 60, 985, 420, 34, 0, 0, TAU); c.fill();
  g = c.createRadialGradient(CX - 110, CY - 130, 30, CX, CY, R); g.addColorStop(0, 'rgba(225,242,255,.34)'); g.addColorStop(0.55, 'rgba(120,175,235,.16)'); g.addColorStop(0.9, 'rgba(130,185,245,.34)'); g.addColorStop(1, 'rgba(225,242,255,.85)'); c.fillStyle = g; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
  const u = mod(t + 0.62), gr = cl(u / 0.62) * 1.02, me = ss(0.74, 0.99, u); c.save(); c.beginPath(); c.arc(CX, CY, R - 2, 0, TAU); c.clip(); c.lineCap = 'round';
  g = c.createRadialGradient(CX, CY, R * (0.96 - 0.5 * ss(0, 0.62, u) + 0.5 * me), CX, CY, R); g.addColorStop(0, 'rgba(235,247,255,0)'); g.addColorStop(1, `rgba(235,247,255,${0.5 * (ss(0, 0.4, u) - me)})`); c.fillStyle = g; c.fillRect(CX - R, CY - R, R * 2, R * 2);
  for (const s of CR) { const k = cl((gr - s.b) / (s.e - s.b)), al = 1 - cl((me * 1.35 - (1 - s.b) * 0.35) / 0.9); if (k <= 0 || al <= 0) continue; c.strokeStyle = `rgba(236,248,255,${0.92 * al})`; c.lineWidth = s.w * (0.5 + 0.5 * al); c.beginPath(); c.moveTo(s.x0, s.y0); c.lineTo(s.x0 + (s.x1 - s.x0) * k, s.y0 + (s.y1 - s.y0) * k); c.stroke(); if (k < 1) { c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(s.x0 + (s.x1 - s.x0) * k, s.y0 + (s.y1 - s.y0) * k, 3.4, 0, TAU); c.fill(); } }
  c.restore(); for (let i = 0; i < 60; i++) { const s = CR[(i * 37) % CR.length], al = cl((gr - s.b) * 8) * (1 - me) * Math.max(0, wave(t, 3, i * 0.13)) ** 4; if (al < 0.05) continue; c.fillStyle = `rgba(255,255,255,${al})`; c.beginPath(); for (let k = 0; k < 8; k++) { const q = k % 2 ? 2 : 22 * al; c.lineTo(s.x1 + Math.cos((k * Math.PI) / 4) * q, s.y1 + Math.sin((k * Math.PI) / 4) * q); } c.fill(); }
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.arc(CX, CY, R - 40, 3.6, 4.35); c.stroke(); c.lineWidth = 7; c.beginPath(); c.arc(CX, CY, R - 40, 4.45, 4.6); c.stroke(); c.strokeStyle = 'rgba(200,226,255,.45)'; c.lineWidth = 9; c.beginPath(); c.arc(CX, CY, R - 30, 0.5, 1.2); c.stroke();
  for (let i = 0; i < 9; i++) { const p = mod(i * 0.37 + t), m = cl((me - 0.1) * 3) * (1 - cl((me - 0.9) * 10)); if (m <= 0) continue; const x = CX - 220 + i * 54, y = CY + 60 + ((i * 97) % 200) + p * 60; c.fillStyle = `rgba(220,240,255,${0.7 * m})`; c.beginPath(); c.ellipse(x, y, 5, 9, 0, 0, TAU); c.fill(); }
  g = c.createLinearGradient(CX - 56, 0, CX + 56, 0); g.addColorStop(0, '#4f6a86'); g.addColorStop(0.35, '#f2f8ff'); g.addColorStop(0.7, '#9db6cf'); g.addColorStop(1, '#3f5874'); c.fillStyle = g; c.beginPath(); c.moveTo(CX - 58, CY - R + 14); c.lineTo(CX - 50, CY - R - 44); c.lineTo(CX + 50, CY - R - 44); c.lineTo(CX + 58, CY - R + 14); c.fill(); c.strokeStyle = '#dfeaf5'; c.lineWidth = 8; c.beginPath(); c.ellipse(CX, CY - R - 66, 18, 26, 0, 0, TAU); c.stroke();
  rg(8, 110, (r, i) => { c.fillStyle = `rgba(255,255,255,${0.35 + r() * 0.55})`; c.beginPath(); c.arc(r() * W + 26 * wave(t, 1, r()), mod(r() + t * (1 + (i % 2))) * 1110 - 15, 1.4 + r() * 4, 0, TAU); c.fill(); return 0; });
};
export const X0090FrostedBall: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#091a38'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
