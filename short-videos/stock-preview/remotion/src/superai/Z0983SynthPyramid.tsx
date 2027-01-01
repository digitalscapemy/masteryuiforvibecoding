// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  const HZ = 640, VX = 960; { const g = c.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#0a0524'); g.addColorStop(0.55, '#3a0f5c'); g.addColorStop(0.85, '#c02f86'); g.addColorStop(1, '#ff8a6a'); c.fillStyle = g; c.fillRect(0, 0, W, HZ + 2); } for (let i = 0; i < 130; i++) { c.globalAlpha = 0.5 + 0.45 * Math.sin(TAU * ((1 + i % 3) * t + hs(i, 3))); c.fillStyle = '#fff'; c.beginPath(); c.arc(hs(i, 1) * W, hs(i, 2) * 430, 1 + 1.8 * hs(i, 4), 0, TAU); c.fill(); } c.globalAlpha = 1;
  { c.save(); c.beginPath(); c.arc(VX, 520, 330, 0, TAU); c.clip(); const g = c.createLinearGradient(0, 190, 0, HZ); g.addColorStop(0, '#fff07a'); g.addColorStop(0.5, '#ff7a5a'); g.addColorStop(1, '#ff2f9a'); c.fillStyle = g; c.fillRect(600, 180, 720, HZ - 180); c.restore(); for (let i = 0; i < 9; i++) { const u = (i + fr(t * 2)) / 9, y = lp(380, HZ, u), g2 = c.createLinearGradient(0, 0, 0, HZ); g2.addColorStop(0.55, '#3a0f5c'); g2.addColorStop(0.85, '#c02f86'); g2.addColorStop(1, '#ff8a6a'); c.save(); c.beginPath(); c.arc(VX, 520, 331, 0, TAU); c.clip(); c.fillStyle = g2; c.fillRect(600, y, 720, 2 + 17 * u * ss(0, 0.1, u)); c.restore(); } }
  // gunung wayar
  for (const s of [-1, 1]) { const P0 = []; for (let i = 0; i <= 9; i++) P0.push([VX + s * (420 + i * 66), HZ - (i % 2 ? 46 : 110) * (0.5 + i * 0.13) - 20 * hs(i, 7)]); c.fillStyle = '#160a36'; c.beginPath(); c.moveTo(VX + s * 400, HZ); P0.forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(VX + s * 1020, HZ); c.fill(); c.strokeStyle = '#4fe8ff'; c.lineWidth = 2.5; c.stroke(); c.globalAlpha = 0.6; for (let i = 0; i < 9; i++) { const a = P0[i], b = P0[i + 1], x = [VX + s * (420 + (i + 0.5) * 66), HZ]; for (const q of [a, b]) { c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(x[0], x[1]); c.stroke(); } c.beginPath(); c.moveTo((a[0] + x[0]) / 2, (a[1] + x[1]) / 2); c.lineTo((b[0] + x[0]) / 2, (b[1] + x[1]) / 2); c.stroke(); } c.globalAlpha = 1; }
  // lantai grid
  { const g = c.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, '#5a1478'); g.addColorStop(0.3, '#1c0a40'); g.addColorStop(1, '#0a0420'); c.fillStyle = g; c.fillRect(0, HZ, W, H - HZ); } for (const [lw, al] of [[9, 0.2], [3, 0.95]]) { c.lineWidth = lw; c.globalAlpha = al; c.strokeStyle = '#ff4fd0'; for (let i = -22; i <= 22; i++) { c.beginPath(); c.moveTo(VX + i * 26, HZ); c.lineTo(VX + i * 250, H); c.stroke(); } for (let i = 0; i < 18; i++) { const z = 1 + i - fr(t * 6), y = HZ + 440 / Math.max(0.3, z + 0.05); if (y < H + 20 && z > 0.3) { c.globalAlpha = al * cl(1.5 - z / 16); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } } } c.globalAlpha = 1; c.fillStyle = '#fff'; c.globalAlpha = 0.8; c.fillRect(0, HZ - 1.5, W, 3); c.globalAlpha = 1;
  // pantulan + piramid (berputar pada paksi)
  const py = 400 + 14 * Math.sin(TAU * t), AP = [VX, py - 190], ph = TAU * t / 4, cor = rg(4, (i) => { const a = ph + i * TAU / 4 + 0.5; return [VX + 250 * Math.cos(a), py + 150 + 62 * Math.sin(a), Math.sin(a)]; });
  for (const rf of [1, 0]) for (let i = 0; i < 4; i++) { const a = cor[i], b = cor[(i + 1) % 4]; if (a[2] + b[2] < 0) continue; const m = Math.atan2(a[2] + b[2], (a[0] + b[0]) / 2 - VX > 0 ? 1 : -1), nx = ((a[0] + b[0]) / 2 - VX) / 180, f = (y) => rf ? 2 * (HZ + 20) - y + 60 : y; c.save(); c.globalAlpha = rf ? 0.28 : 1; c.beginPath(); c.moveTo(AP[0], f(AP[1])); c.lineTo(a[0], f(a[1])); c.lineTo(b[0], f(b[1])); c.closePath(); if (rf) { c.save(); } c.clip(); const g = c.createLinearGradient(0, f(AP[1]), 0, f(py + 212)), sh = 0.5 + 0.5 * nx; g.addColorStop(0, mix('#eafcff', '#7a5ad0', sh)); g.addColorStop(0.42, mix('#8fe8ff', '#3f2f9a', sh)); g.addColorStop(0.55, mix('#2a1f6b', '#150a3a', sh)); g.addColorStop(0.6, mix('#ff9ad8', '#a82f8a', sh)); g.addColorStop(1, mix('#ffe0c0', '#ff5aa8', sh)); c.fillStyle = g; c.fillRect(600, 100, 720, 980); const sy = f(lp(AP[1] - 60, py + 260, fr(t * 2))), g3 = c.createLinearGradient(0, sy - 44, 0, sy + 44); g3.addColorStop(0, 'rgba(255,255,255,0)'); g3.addColorStop(0.5, 'rgba(255,255,255,0.95)'); g3.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g3; c.fillRect(600, sy - 44, 720, 88); if (rf) c.restore(); c.restore(); if (!rf) { c.strokeStyle = '#eafcff'; c.lineWidth = 4; c.beginPath(); c.moveTo(AP[0], AP[1]); c.lineTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.closePath(); c.stroke(); } void m; }
  glow(c, VX, AP[1], 120 + 30 * Math.sin(TAU * 2 * t), '160,245,255', 0.9); glow(c, VX, HZ + 20, 420, '255,90,200', 0.25); for (let i = 0; i < 5; i++) { const k = fr(t + i / 5); c.strokeStyle = i % 2 ? '#4fe8ff' : '#ff4fd0'; c.strokeStyle = '#8ff4ff'; c.globalAlpha = 0.7 * Math.sin(Math.PI * k); c.lineWidth = 3; c.beginPath(); c.ellipse(VX, lp(py + 190, AP[1], k), 300 * (1 - k) + 10, 74 * (1 - k) + 3, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1;
};

/** piramid krom atas grid gelombang synth: grid meluncur, cahaya mengimbas. */
export const Z0983SynthPyramid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
