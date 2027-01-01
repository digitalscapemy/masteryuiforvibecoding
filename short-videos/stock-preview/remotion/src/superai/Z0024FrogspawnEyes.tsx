import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gumpalan telur katak jeli bernukleus bintik: nukleus berpusing, jeli bergetar. Teknik: makro lutsinar. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const rd = mulberry32(29), EG: number[][] = []; for (let i = 0; i < 900 && EG.length < 64; i++) { const x = rd() * 2040 - 60, lim = 420 + 190 * Math.sin(x * 0.0026 + 0.8), y = lim + rd() * (1200 - lim), r = 74 + rd() * 50; if (EG.every((e) => Math.hypot(e[0] - x, e[1] - y) > (e[2] + r) * 0.8)) EG.push([x, y, r, rd(), rd()]); } EG.sort((a, b) => a[1] - b[1]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#bccb7a', '#7f9f4e', '#3f6a3c'); G(c, 1250, 120, 900, '#fdf8c4', 0.9);
  for (let i = 0; i < 16; i++) { const x = (i * 263) % W + 24 * wave(t, 1, i * 0.1), y = (i * 97) % 420; E(c, x, y, 70 + (i * 37) % 120, 40 + (i * 23) % 60, 0, '#f3ffb214'); }
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(130 + i * 290, 1100); c.bezierCurveTo(100 + i * 290, 700, 180 + i * 290 + 20 * wave(t, 1, i * 0.2), 480, 120 + i * 290 + 40 * wave(t, 1, i * 0.2), 90 + (i * 83) % 190); c.strokeStyle = '#4f7f3f55'; c.lineWidth = 26; c.stroke(); }
  for (const e of EG) { const w = 1 + 0.035 * wave(t, 2, e[3]), x = e[0] + 9 * wave(t, 1, e[3]), y = e[1] + 9 * wave(t, 1, e[4]), r = e[2] * w;
    C(c, x + 8, y + 14, r, '#1c3f2244'); C(c, x, y, r, RG(c, x - r * 0.25, y - r * 0.3, r * 1.3, '#f9ffd6c8', '#dbeb9a99', '#a5c763aa', '#5f8f4ae0'), '#f6ffd588', 3);
    const a = TAU * (t * (e[4] > 0.5 ? 1 : -1) + e[3]), nx = x + Math.cos(a) * r * 0.14, ny = y + Math.sin(a) * r * 0.1, tw = 1 + 0.35 * os(t, 2, e[3]); G(c, nx, ny, r * 0.72, '#33491f', 0.5); T(c, nx, ny, a + 1, 1, () => { Q(c, `M0 ${-r * 0.3}C${r * 0.34} ${-r * 0.3} ${r * 0.34} ${r * 0.2} 0 ${r * 0.28}C${-r * 0.1} ${r * 0.32} ${-r * 0.3 * tw} ${r * 0.5} ${-r * 0.42 * tw} ${r * 0.3}C${-r * 0.3} ${r * 0.28} ${-r * 0.3} ${-r * 0.3} 0 ${-r * 0.3}Z`, RG(c, 0, -r * 0.1, r * 0.5, '#4a3b2a', '#1c1611', '#0d0a08')); C(c, r * 0.06, -r * 0.1, r * 0.07, RG(c, r * 0.06, -r * 0.1, r * 0.08, '#fff7c9', '#ffc940', '#c97a12')); });
    const g = Math.pow(os(t, 1, e[3] * 0.999), 12); if (g > 0.02) G(c, nx, ny, r * 0.9, '#ffe88a', g * 0.9);
    E(c, x - r * 0.36, y - r * 0.45, r * 0.25, r * 0.13, -0.7, '#ffffffcc'); C(c, x + r * 0.42, y + r * 0.44, r * 0.07, '#ffffff99'); c.beginPath(); c.arc(x, y, r * 0.86, 0.5, 1.7); c.strokeStyle = '#f9ffd699'; c.lineWidth = r * 0.06; c.stroke(); }
  for (let i = 0; i < 22; i++) { const u = fr(t + i * 0.618), x = (i * 331) % W; C(c, x + 14 * Math.sin(u * 9), 760 - u * 760, (3 + i % 5) * Math.sin(u * Math.PI), '#ffffff55', '#ffffffbb', 2); }
};

export const Z0024FrogspawnEyes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
