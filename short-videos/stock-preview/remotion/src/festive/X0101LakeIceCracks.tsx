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

type L = {x0: number; y0: number; x1: number; y1: number; b: number; e: number; w: number};
const CK: L[] = (() => { const r = mulberry32(71), o: L[] = []; const go = (x: number, y: number, a: number, len: number, b: number, w: number, d: number) => { const st = 26, n = Math.round(len / st); let X = x, Y = y, A = a, B = b; for (let i = 0; i < n; i++) { A += (r() - 0.5) * 0.34; const nx = X + Math.cos(A) * st, ny = Y + Math.sin(A) * st; o.push({x0: X, y0: Y, x1: nx, y1: ny, b: B, e: B + 0.011, w: w * (1 - (i / n) * 0.6)}); B += 0.011; X = nx; Y = ny; if (X < -60 || X > W + 60 || Y < -60 || Y > H + 60) break; if (d < 2 && r() > 0.89) go(X, Y, A + (r() > 0.5 ? 1 : -1) * (0.5 + r() * 0.7), len * (0.3 + r() * 0.35), B, w * 0.55, d + 1); } };
  go(-40, 760, -0.2, 2300, 0, 8, 0); go(700, -40, 1.25, 1300, 0.1, 7, 0); go(1960, 260, 2.8, 1500, 0.04, 6, 0); go(1340, 1120, -1.9, 900, 0.16, 5, 0); return o; })();
const BU = rg(9, 46, (r) => ({x: r() * W, y: r() * H, n: 2 + Math.floor(r() * 5), R: 14 + r() * 44, p: r(), q: r()}));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0a3f5e'); g.addColorStop(0.45, '#0b5570'); g.addColorStop(1, '#06283f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  rg(3, 26, (r) => { const x = r() * W + 40 * wave(t, 1, r()), y = r() * H, R = 160 + r() * 340, k = c.createRadialGradient(x, y, 0, x, y, R), q = r() > 0.5; k.addColorStop(0, q ? 'rgba(40,160,180,.24)' : 'rgba(2,16,34,.4)'); k.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = k; c.fillRect(x - R, y - R, R * 2, R * 2); return 0; });
  for (const b of BU) for (let i = b.n; i >= 0; i--) { const s = 0.75 + 0.25 * wave(t, 1, b.p - i * 0.07), R = b.R * (1 - i * 0.1) * s, y = b.y + i * 9, x = b.x + i * 4; c.fillStyle = `rgba(215,242,250,${0.1 + 0.34 * (1 - i / (b.n + 1))})`; c.beginPath(); c.ellipse(x, y, R, R * 0.86, b.q * 3, 0, TAU); c.fill(); if (i === 0) { c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.stroke(); } for (let k = 0; k < 3; k++) { const a = b.q * 9 + k * 2.3 + i, d = R + 12 + k * 7; c.fillStyle = 'rgba(225,246,252,.4)'; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 3 + k * 1.6, 0, TAU); c.fill(); } }
  const u = mod(t + 0.55), gr = cl(u / 0.6) * 1.15, fa = 1 - ss(0.82, 0.985, u); c.lineCap = 'round'; c.lineJoin = 'round';
  for (const [dx, dy, col, m] of [[10, 16, '1,18,34', 2.2], [5, 8, '110,200,220', 1.5], [0, 0, '240,252,255', 1]] as [number, number, string, number][]) for (const s of CK) { const k = cl((gr - s.b) / (s.e - s.b)); if (k <= 0) continue; c.strokeStyle = `rgba(${col},${(m > 2 ? 0.35 : m > 1 ? 0.4 : 0.9) * fa})`; c.lineWidth = s.w * m; c.beginPath(); c.moveTo(s.x0 + dx, s.y0 + dy); c.lineTo(s.x0 + (s.x1 - s.x0) * k + dx, s.y0 + (s.y1 - s.y0) * k + dy); c.stroke(); }
  for (const s of CK) { const k = (gr - s.b) / 0.05; if (k > 0 && k < 1 && fa > 0.99) { c.fillStyle = `rgba(255,255,255,${1 - k})`; c.beginPath(); c.arc(s.x1, s.y1, 3 + s.w * 1.4, 0, TAU); c.fill(); } }
  rg(12, 180, (r) => { const p = mod(r() + t), x = p * (W + 300) - 150, y = r() * H + 40 * Math.sin(p * 7 + r() * 6), L = 26 + r() * 90; c.strokeStyle = `rgba(255,255,255,${0.05 + r() * 0.16})`; c.lineWidth = 1.5 + r() * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y + 6); c.stroke(); return 0; });
  g = c.createRadialGradient(960, 500, 300, 960, 540, 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(1,12,26,.55)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
export const X0101LakeIceCracks: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#0a3f5e'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
