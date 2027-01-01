import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Bunga tulip mekanikal: kelopak loyang membuka, gear berputar. Teknik: steampunk loyang. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const gear = (c: Ctx, x: number, y: number, r: number, n: number, a: number, k: string, k2: string) => { const p: number[][] = []; for (let i = 0; i < n; i++) for (const [d, q] of [[0, 1], [0.22, 1], [0.34, 1.15], [0.66, 1.15], [0.78, 1]]) { const h = ((i + d) / n) * TAU + a; p.push([x + Math.cos(h) * r * q, y + Math.sin(h) * r * q]); } P(c, p, RG(c, x - r * 0.4, y - r * 0.4, r * 2, '#fff0bd', k, k2), '#2a1a08', 3); C(c, x, y, r * 0.72, k2, '#2a1a08', 2); for (let i = 0; i < 5; i++) { const h = a + (i / 5) * TAU; L(c, [[x, y], [x + Math.cos(h) * r * 0.74, y + Math.sin(h) * r * 0.74]], k, r * 0.15); } C(c, x, y, r * 0.24, RG(c, x, y, r * 0.3, '#fff3c9', k), '#2a1a08', 2); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0f1d19', '#16312a', '#0a1411'); const X = 1290, Y = 520, o = sm(os(t)); G(c, X, Y - 60, 800, '#3c7a5c', 0.5);
  for (let i = 0; i < 7; i++) C(c, 300 + i * 30, 560, 130 + i * 70, undefined, '#8fc9a80f', 3);
  E(c, X, 1010, 380, 44, 0, '#00000066');
  Q(c, `M${X} ${Y + 120}C${X - 14} ${Y + 250} ${X + 18} ${Y + 340} ${X} 1000`, undefined, '#3b2409', 40); Q(c, `M${X} ${Y + 120}C${X - 14} ${Y + 250} ${X + 18} ${Y + 340} ${X} 1000`, undefined, LG(c, X - 20, 0, X + 20, 0, '#7a4d17', '#f6cf7a', '#8f5d1e'), 28); for (let i = 0; i < 9; i++) R(c, X - 21, Y + 160 + i * 36, 42, 11, 5, '#d9a441', '#3b2409', 2);
  for (const d of [-1, 1]) T(c, X + d * 8, 900, d * 0.07 * wave(t, 1), 1, () => { Q(c, `M0 0C${d * 30} -120 ${d * 170} -250 ${d * 300} -270C${d * 270} -130 ${d * 140} -10 0 0Z`, LG(c, 0, -260, d * 200, 0, '#6fae86', '#2d6b4c', '#173f2c'), '#d9a441', 6); L(c, [[0, 0], [d * 120, -110], [d * 280, -255]], '#f0c66b', 6); for (let i = 1; i < 6; i++) C(c, d * (30 + i * 42), -i * 42 - 6, 7, '#f6d486', '#3b2409', 2); });
  const pet = (a: number, s: number, f: string[], w: number) => T(c, X, Y + 130, a, s, () => { Q(c, `M0 0C${-w} -40 ${-w * 1.35} -250 0 -430C${w * 1.35} -250 ${w} -40 0 0Z`, LG(c, -w, -200, w, -200, ...f), '#2a1a08', 5); L(c, [[0, -10], [0, -400]], '#2a1a0866', 5); for (let i = 0; i < 5; i++) for (const d of [-1, 1]) C(c, d * w * (0.42 + 0.3 * Math.sin((i / 5) * Math.PI)), -90 - i * 52, 6, '#fff0bd', '#2a1a08', 2); Q(c, `M${-w * 0.7} -120C${-w * 0.9} -220 ${-w * 0.5} -320 ${-w * 0.12} -380`, undefined, '#fff6d655', 9); });
  const e = 0.14 + 0.62 * o; for (const d of [-1, 1]) pet(d * e * 1.25, 0.94, ['#5b3510', '#b87a2b', '#6e4315'], 118); pet(0, 1.02 - 0.02 * o, ['#5b3510', '#a86d24', '#5b3510'], 128);
  G(c, X, Y - 60, 130 + 260 * o, '#ffd36b', 0.3 + 0.6 * o); const cy = Y - 40 - 70 * o;
  gear(c, X, cy, 66, 12, TAU * t, '#e0a63e', '#7a4d17'); gear(c, X - 96, cy + 44, 41, 8, -TAU * t * 1.5 + 0.3 + Math.PI, '#d98f5a', '#7a3d1c'); gear(c, X + 92, cy - 30, 41, 8, -TAU * t * 1.5 + 0.1 + Math.PI, '#cfd3c0', '#5c6354'); gear(c, X + 62, cy + 74, 30, 6, -TAU * t * 2, '#f0c66b', '#7a4d17');
  for (const d of [-1, 1]) pet(d * e * 0.62, 0.9, d < 0 ? ['#8f5d1e', '#f6cf7a', '#b87a2b'] : ['#b87a2b', '#ffe1a0', '#8f5d1e'], 104 * (1 - 0.25 * o)); pet(0, 0.72 - 0.3 * o, ['#a86d24', '#ffe9b8', '#a86d24'], 112 - 40 * o);
  Q(c, `M${X - 92} ${Y + 92}C${X - 70} ${Y + 170} ${X + 70} ${Y + 170} ${X + 92} ${Y + 92}C${X + 50} ${Y + 124} ${X - 50} ${Y + 124} ${X - 92} ${Y + 92}Z`, LG(c, X - 90, 0, X + 90, 0, '#7a4d17', '#ffe1a0', '#7a4d17'), '#2a1a08', 4);
};

export const Z0015ClockworkTulip: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
