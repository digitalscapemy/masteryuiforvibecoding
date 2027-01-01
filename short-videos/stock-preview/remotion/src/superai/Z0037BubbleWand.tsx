import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Gelembung sabun lahir dari gelung: selaput warna bergelora, gelembung terlepas. Teknik: iridesen. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const bub = (c: Ctx, x: number, y: number, r: number, t: number, s: number, sx = 1, sy = 1) => { if (r < 2) return; c.save(); c.translate(x, y); c.scale(sx, sy); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = RG(c, 0, 0, r, '#ffffff05', '#ffffff10', '#eaf6ff55'); c.fill(); c.clip(); const K = ['#ff7ac8', '#ffd25e', '#6ff0c0', '#62b8ff', '#b58bff']; for (let i = 0; i < 9; i++) { const o = fr(t + i / 9 + s); const a = (i / 9) * TAU + TAU * t + s * 6, q = 0.84 + 0.1 * Math.sin(i * 2 + TAU * t); G(c, Math.cos(a) * r * q, Math.sin(a) * r * q, r * 0.62, K[i % 5], 0.34 * (0.6 + 0.4 * Math.sin(o * TAU))); } for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(r * 0.1 * Math.sin(TAU * (t + i / 4 + s)), -r * 0.2 + i * r * 0.2, r * 0.98, r * (0.4 + i * 0.13), 0.3 * Math.sin(TAU * (t + s) + i), 0.2, Math.PI - 0.2); c.strokeStyle = K[(i + 1) % 5] + '44'; c.lineWidth = r * 0.07; c.stroke(); } c.restore(); c.save(); c.translate(x, y); c.scale(sx, sy); C(c, 0, 0, r - 1.5, undefined, '#ffffffcc', 3); c.beginPath(); c.arc(0, 0, r * 0.82, 3.6, 4.5); c.strokeStyle = '#ffffffee'; c.lineWidth = r * 0.075; c.stroke(); E(c, r * 0.5, r * 0.55, r * 0.15, r * 0.07, -0.8, '#ffffffaa'); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#9fd3f2', '#c9e9f7', '#f8f1dc'); G(c, 1650, 150, 950, '#fffbe0', 0.95); for (let i = 0; i < 18; i++) C(c, (i * 397) % W, 560 + (i * 211) % 520, 60 + (i * 67) % 130, i % 2 ? '#a8d9a822' : '#ffffff26');
  const WX = 1560, WY = 700, u = fr(t * 2 + 0.2), gr = sm(u / 0.72), det = cl((u - 0.72) / 0.28), rb = 30 + 138 * gr;
  for (let i = 1; i < 5; i++) { const v = (i - 1 + u) / 4, q = Math.pow(v, 0.8), s = [0.9, 0.55, 1.1, 0.7, 0.45, 1, 0.62, 0.8, 1.15, 0.5, 0.75, 0.6]; const m = mx(s[(i - 1) % 2], s[i % 2], 0); const k = i % 2 ? 1 : 1; const x = WX - 300 - q * 1180 * k + 40 * Math.sin(v * 9), y = WY - 30 - q * 560 + 90 * Math.sin(v * 7 + 1); const r = 168 * mx(1, 0.5, sm(v * 1.4)) * (v > 0.9 ? 1 - sm((v - 0.9) / 0.1) : 1) * (m ? 1 : 1); bub(c, x, y, r, t, 0.13 * 1, 1 + 0.03 * wave(t, 4, v), 1 - 0.03 * wave(t, 4, v)); }
  for (let i = 0; i < 16; i++) { const v = fr(t * (1 + (i % 2)) + i * 0.618); bub(c, WX - 120 - v * 1500, WY - 60 - v * (200 + (i * 71) % 520) + 30 * Math.sin(v * 11 + i), (14 + (i * 13) % 26) * Math.min(1, v * 8) * Math.min(1, (1 - v) * 6), t, i * 0.1); }
  const fx = WX - 24 - gr * 110 - det * 0, x1 = mx(fx, WX - 300 - Math.pow(0, 0.8) * 1180, sm(det)), y1 = mx(WY, WY - 30 + 90 * Math.sin(1), sm(det)); c.save(); if (det === 0) { c.beginPath(); c.ellipse(WX, WY, 30, 112, 0, 0, TAU); c.fillStyle = '#ffffff22'; c.fill(); Q(c, `M${WX} ${WY - 108}C${WX - 40} ${WY - 120} ${x1 - 10} ${WY - rb * 1.02} ${x1} ${WY - rb}L${x1} ${WY + rb}C${x1 - 10} ${WY + rb * 1.02} ${WX - 40} ${WY + 120} ${WX} ${WY + 108}Z`, '#ffffff2a'); } bub(c, x1, y1, rb, t, 0.13, mx(1.16, 1, det), mx(0.95, 1, det)); c.restore();
  L(c, [[WX + 30, WY + 104], [WX + 210, H + 40]], '#b83b66', 30); L(c, [[WX + 30, WY + 104], [WX + 210, H + 40]], '#ff6f9f', 20); L(c, [[WX + 26, WY + 110], [WX + 196, H + 40]], '#ffb3cc', 5); E(c, WX, WY, 34, 118, 0, undefined, '#b83b66', 21); E(c, WX, WY, 34, 118, 0, undefined, '#ff6f9f', 14); E(c, WX - 3, WY, 34, 118, 0, undefined, '#ffc4d8', 4); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; C(c, WX + Math.cos(a) * 34, WY + Math.sin(a) * 118, 7, '#ff8fb5'); }
};

export const Z0037BubbleWand: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
