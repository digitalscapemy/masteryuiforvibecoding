import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const CX = 960, CY = 690;
const FU = rg(9, 2100, (r) => { const a = r() * TAU, q = Math.sqrt(r()) * 1.0; return {x: Math.cos(a) * q, y: Math.sin(a) * q, k: r(), L: 20 + r() * 20, j: (r() - 0.5) * 0.9}; }).sort((a, b) => a.y - b.y);
const body = (x: number, y: number) => [CX + x * (430 - 40 * y) + 60 * (1 - Math.abs(x)) * 0 + 40, CY + 60 + y * 190 + 34 * x * x];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fcfe8'); g.addColorStop(0.55, '#d6ecf6'); g.addColorStop(0.56, '#eaf5fb'); g.addColorStop(1, '#bfdcec'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const P = (p: number[][], f: string) => { c.fillStyle = f; c.beginPath(); p.forEach((q) => c.lineTo(q[0], q[1])); c.fill(); }; P([[0, 600], [150, 420], [330, 520], [520, 390], [700, 600]], '#bcdcec'); P([[1200, 600], [1380, 440], [1560, 540], [1740, 400], [1920, 520], [1920, 600]], '#b0d5e8'); P([[520, 390], [470, 426], [540, 440], [590, 470]], '#fff'); P([[1740, 400], [1690, 440], [1750, 450], [1800, 448]], '#fff');
  c.save(); c.translate(CX + 50, 952); c.scale(1, 0.12); g = c.createRadialGradient(0, 0, 0, 0, 0, 640); g.addColorStop(0, 'rgba(60,110,150,.55)'); g.addColorStop(1, 'rgba(60,110,150,0)'); c.fillStyle = g; c.fillRect(-640, -640, 1280, 1280); c.restore();
  const br = 1 + 0.018 * wave(t, 2), hd = 7 * wave(t, 1), hy = 5 * wave(t, 2, 0.1), wv = hold(t, 0.28, 0.34, 0.56, 0.62), fl = wv * (34 + 24 * wave(t, 12)), bl = pulse(t, 0.16, 0.011) + pulse(t, 0.2, 0.011) + pulse(t, 0.74, 0.012); c.lineCap = 'round';
  const fur = (x: number, y: number, a: number, L: number, l: number, w = 5) => { c.strokeStyle = l > 0.5 ? mix('#e6eef5', '#ffffff', (l - 0.5) * 2) : mix('#9fb9cf', '#e6eef5', l * 2); c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L * 0.6, y + Math.sin(a) * L * 0.6, x + Math.cos(a + 0.35) * L, y + Math.sin(a + 0.35) * L); c.stroke(); };
  const bean = (x: number, y: number, rot: number, rx: number, ry: number, col: string, n: number, s: number) => { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.fill(); rg(s, n, (r) => { const a = r() * TAU, q = Math.sqrt(r()), X = Math.cos(a) * rx * q, Y = Math.sin(a) * ry * q; fur(X, Y, Math.atan2(Y / ry, X / rx) * 0.5 + r() * 0.6, 16 + r() * 12, 0.4 - (Y / ry) * 0.35 + r() * 0.2, 4); return 0; }); c.restore(); };
  bean(CX + 560, CY + 190, -0.28 + 0.06 * wave(t, 2), 96, 40, '#b9cfe0', 130, 3); bean(CX + 590, CY + 140, -0.6 + 0.06 * wave(t, 2, 0.2), 90, 36, '#c9dae8', 130, 4);
  c.fillStyle = '#c4d6e5'; c.beginPath(); for (let i = 0; i < 60; i++) { const a = (i / 60) * TAU, p = body(Math.cos(a), Math.sin(a) * br); c.lineTo(p[0], p[1]); } c.fill();
  for (const f of FU) { const p = body(f.x, f.y * br), l = cl(0.72 - f.y * 0.5 - f.x * 0.16 + (f.k - 0.5) * 0.3), a = Math.atan2(f.y + 0.25, f.x + 0.5) + f.j; fur(p[0], p[1], a, f.L, l); }
  const HX = CX - 250 + hd, HY = CY - 90 + hy, hr = (hd * Math.PI) / 180 * 0.6; c.save(); c.translate(HX, HY); c.rotate(hr); c.fillStyle = '#d3e1ec'; c.beginPath(); c.ellipse(0, 0, 196, 176, 0, 0, TAU); c.fill(); for (const f of FU.slice(0, 1500)) { const X = f.x * 192, Y = f.y * 172, l = cl(0.84 - f.y * 0.42 - f.x * 0.12 + (f.k - 0.5) * 0.22); fur(X, Y, Math.atan2(Y, X) + f.j * 0.7, f.L * 0.8, l, 4.6); }
  for (const s of [-1, 1]) { c.fillStyle = '#16202c'; c.beginPath(); c.ellipse(s * 76, -6, 35, 39 * (1 - 0.95 * cl(bl)) + 2, 0, 0, TAU); c.fill(); if (bl < 0.5) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s * 76 - 11, -20, 11, 0, TAU); c.fill(); c.globalAlpha = 0.6; c.beginPath(); c.arc(s * 76 + 12, 10, 5.5, 0, TAU); c.fill(); c.globalAlpha = 1; } c.fillStyle = 'rgba(245,160,160,.34)'; c.beginPath(); c.ellipse(s * 116, 52, 32, 20, 0, 0, TAU); c.fill(); c.fillStyle = '#8fa9bf'; c.beginPath(); c.ellipse(s * 62, -72, 14, 9, s * 0.3, 0, TAU); c.fill(); }
  c.fillStyle = '#f6fafd'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 27, 62, 40, 31, 0, 0, TAU); c.fill(); } c.fillStyle = '#26323f'; c.beginPath(); c.ellipse(0, 40, 25, 17, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-7, 35, 8, 4, 0, 0, TAU); c.fill(); c.strokeStyle = '#26323f'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 56); c.lineTo(0, 68); c.quadraticCurveTo(-14, 84, -32, 76); c.moveTo(0, 68); c.quadraticCurveTo(14, 84, 32, 76); c.stroke(); c.lineWidth = 2.4; c.strokeStyle = 'rgba(70,90,110,.7)'; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(s * 44, 56 + i * 7); c.quadraticCurveTo(s * 100, 46 + i * 15 + 3 * wave(t, 3, i * 0.1), s * 150, 56 + i * 18); c.stroke(); } c.restore();
  c.save(); c.translate(CX - 60, CY + 130); c.rotate((-fl * Math.PI) / 180); bean(50, 60, 0.9, 104, 42, '#c0d3e3', 170, 6); c.restore(); bean(CX - 330, CY + 206, 2.5, 92, 38, '#c9dae8', 150, 7);
  rg(5, 90, (r, i) => { c.fillStyle = `rgba(255,255,255,${0.6 + r() * 0.4})`; c.beginPath(); c.arc(r() * W + 24 * wave(t, 1, r()), mod(r() + t * (1 + (i % 2))) * 1120 - 20, 3 + r() * 7, 0, TAU); c.fill(); return 0; });
};
export const X0124SealPup: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#d6ecf6'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
