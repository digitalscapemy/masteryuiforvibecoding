import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Wafer silikon terbit seperti bulan: wafer naik turun, pantulan tasik. Teknik: landskap surreal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const rM = mulberry32(18), STW = A(170, () => [rM() * W, rM() * 560, rM() * 1.8 + 0.5, rM()]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#1d1a4a', '#4a3580', '#b0669a', '#f2a890'); for (const s of STW) C(c, s[0], s[1], s[2] * (0.5 + 0.7 * os(t, 2, s[3])), '#ffffff'); const HZ = 700, X = 1210, r = 205, y = 590 - 250 * sm(os(t)); const wf = (yy: number) => { c.save(); c.beginPath(); c.arc(X, yy, r, 0, TAU); c.clip(); c.fillStyle = LG(c, X - r, yy - r, X + r, yy + r, '#f4ecff', '#b9a4e8', '#8fc8f0', '#f0c0e0', '#dfe8ff'); c.fillRect(X - r, yy - r, 2 * r, 2 * r); const sw = fr(t) * 900 - 450; c.fillStyle = LG(c, X + sw - 130, yy - 60, X + sw + 130, yy + 60, '#ffd08a00', '#fff6d8bb', '#8fffe000'); c.fillRect(X - r, yy - r, 2 * r, 2 * r); for (let i = -6; i < 6; i++) for (let j = -6; j < 6; j++) { const a = i * 35 + 2, b = j * 35 + 2; if (Math.hypot(Math.abs(a + 15) + 15, Math.abs(b + 15) + 15) > r - 5) continue; R(c, X + a, yy + b, 31, 31, 2, '#4a3a8a22', '#5a4a9a66', 1.5); R(c, X + a + 5, yy + b + 5, 9 + ((i * 7 + j * 3 + 90) % 9), 9, 1, '#4a3a8a44'); R(c, X + a + 5, yy + b + 18, 20, 4, 1, '#4a3a8a3a'); } c.restore(); C(c, X, yy, r, undefined, '#ffffff', 4); P(c, [[X - 13, yy + r + 2], [X + 13, yy + r + 2], [X, yy + r - 13]], '#8a5a9a'); }; G(c, X, y, 560, '#f4d8ff', 0.55); wf(y); for (let i = 0; i < 5; i++) { const x = fr(i / 5 + t) * 2600 - 340; E(c, x, 330 + (i * 83) % 260, 260, 10, 0, '#ffd8d84a'); E(c, x + 90, 346 + (i * 83) % 260, 160, 7, 0, '#ffd8d84a'); }
  const mt = (b: number, h: number, s: number, k: string, k2: string) => { const q = mulberry32(s), p: number[][] = []; let x = -60; while (x < W + 100) { p.push([x, b - h * (0.35 + 0.65 * q()) * (p.length % 2 ? 1 : 0.42)]); x += 70 + q() * 110; } P(c, [[-60, b], ...p, [W + 100, b]], LG(c, 0, b - h, 0, b, k, k2)); return p; }; mt(HZ, 250, 7, '#6a4a8a', '#a0648f'); mt(HZ, 160, 12, '#3f2f6a', '#6a4880'); mt(HZ, 78, 21, '#241c48', '#3a2a5c'); P(c, [[0, HZ], [W, HZ], [W, H], [0, H]], LG(c, 0, HZ, 0, H, '#d98a98', '#6f4a88', '#2a1f55', '#16122f')); c.save(); c.beginPath(); c.rect(0, HZ, W, H - HZ); c.clip(); for (let j = 0; j < 62; j++) { const yy = HZ + j * 6.2, d = j / 62, src = 2 * HZ - yy, dy = src - y; if (Math.abs(dy) < r) { const w = Math.sqrt(r * r - dy * dy) * (1 + 0.1 * d), o = (6 + 32 * d) * Math.sin(j * 0.9 - TAU * t * 3 + Math.sin(j * 0.37) * 2); c.fillStyle = `rgba(240,216,255,${0.62 - 0.4 * d})`; c.beginPath(); c.ellipse(X + o, yy, w, 3.6, 0, 0, TAU); c.fill(); } const gx = X + 40 * Math.sin(j * 1.7 + TAU * t * 2), gw = 60 + 150 * d; c.fillStyle = `rgba(255,236,246,${0.12 + 0.12 * Math.sin(j * 2.1 - TAU * t * 2)})`; c.beginPath(); c.ellipse(gx, yy, gw, 2.4, 0, 0, TAU); c.fill(); } for (let i = 0; i < 70; i++) { const yy = HZ + 6 + Math.pow((i * 0.618) % 1, 1.5) * 370, d = (yy - HZ) / 380; L(c, [[(i * 331) % W + 24 * wave(t, 1, i * 0.13), yy], [(i * 331) % W + 40 + 120 * d + 24 * wave(t, 1, i * 0.13), yy]], '#ffd8e822', 2 + 2 * d); } c.restore(); G(c, X, HZ, 420, '#ffe0f0', 0.25); for (let i = 0; i < 26; i++) { const x = 40 + i * 17 + (i % 3) * 9, h = 70 + (i * 37) % 150, s = 9 * wave(t, 1, i * 0.06); c.beginPath(); c.moveTo(x, H + 10); c.quadraticCurveTo(x, H - h * 0.6, x + s + 12, H - h); c.strokeStyle = '#120e2a'; c.lineWidth = 6; c.stroke(); if (i % 3 === 0) E(c, x + s + 12, H - h - 12, 6, 21, 0.1, '#120e2a'); } GR(c, 0.06);
};

export const Z0141WaferMoonrise: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
