import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pulau berbentuk otak dari udara: ombak memukul, lampu kampung kelip. Teknik: landskap udara. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const GX = 320, GY = 220, inI = (x: number, y: number) => { const u = x - 0.02 * Math.sin(y * 20), v = y + 0.016 * Math.sin(x * 23 + 1); const a = Math.hypot((u + 0.02) / 0.4, (v + 0.05) / (v > -0.05 ? 0.25 : 0.33)) + 0.026 * Math.cos(Math.atan2(v + 0.05, u + 0.02) * 10), b = Math.hypot((u - 0.24) / 0.17, (v - 0.2) / 0.125), d = 9; const m = (p: number, q: number) => Math.min(p, q) - 0.12 * Math.max(0, 1 - Math.abs(p - q) * 4); return m(m(a, b), d); }; let ci: HTMLCanvasElement | null = null; const mk1 = () => { const q = document.createElement('canvas'); q.width = 1560; q.height = 1080; const g = q.getContext('2d')!, im = g.createImageData(1560, 1080), d = im.data, r = mulberry32(3); for (let y = 0; y < 1080; y++) for (let x = 0; x < 1560; x++) { const u = (x - 780) / 1080, v = (y - 540) / 1080, e = inI(u, v), i = (y * 1560 + x) * 4, n = r(); const gy = Math.abs(Math.sin(u * 15 + 1.7 * Math.sin(v * 12)) * Math.sin(v * 17 - 1.5 * Math.cos(u * 11)) + 0.28 * Math.sin(u * 31 + v * 27)); let k: number[]; if (e > 1.34) { d[i + 3] = 0; continue; } if (e > 1) { const z = (e - 1) / 0.34; k = [70 + 110 * (1 - z), 205 + 30 * (1 - z), 205 + 12 * (1 - z)]; d[i] = k[0]; d[i + 1] = k[1]; d[i + 2] = k[2]; d[i + 3] = 255 * (1 - z) * 0.9; continue; } if (e > 0.93) k = [244, 226, 176]; else if (gy < 0.13) k = e > 0.86 ? [190, 190, 130] : [66, 178, 190]; else if (gy < 0.19) k = [226, 208, 152]; else { const h = Math.min(1, gy); const li = Math.sin(u * 90) * Math.cos(v * 84) * 0.5; k = [38 + 70 * h + li * 16, 104 + 70 * h + li * 22, 58 + 26 * h]; } const s = (n - 0.5) * 20; d[i] = k[0] + s; d[i + 1] = k[1] + s; d[i + 2] = k[2] + s * 0.7; d[i + 3] = 255; } g.putImageData(im, 0, 0); return q; }; void GX; void GY;
const ED = A(240, (i) => { const a = (i / 240) * TAU; let r = 0.02; while (inI(Math.cos(a) * r, Math.sin(a) * r) < 1 && r < 0.6) r += 0.0015; return [a, r]; });

const draw = (c: Ctx, t: number) => {
  BG(c, '#0f6a8a', '#128aa0', '#0c5578'); for (let i = 0; i < 300; i++) { const x = (i * 397) % W, y = (i * 211) % H, o = 16 * wave(t, 1, (i * 0.137) % 1); L(c, [[x + o, y], [x + 22 + o, y - 3], [x + 44 + o, y]], '#bff4f014', 4); } const X = 690, Y = 540; if (!ci) ci = mk1(); c.drawImage(ci, X - 780, 0); for (let k = 0; k < 3; k++) { const u = fr(t * 2 + k / 3), q = ED.map(([a, r]) => { const z = (r + (1 - u) * 0.055 + 0.005 * Math.sin(a * 13 + k * 2 + TAU * t)) * 1080; return [X + Math.cos(a) * z, Y + Math.sin(a) * z]; }); S(c, q, undefined, `rgba(255,255,255,${0.85 * Math.sin(u * Math.PI)})`, 4 + 5 * u); }
  for (let i = 0; i < 60; i++) { const a = i * 2.4, r = Math.sqrt((i + 1) / 60) * 0.29, x = X + Math.cos(a) * r * 1080 * 1.05, y = Y - 50 + Math.sin(a) * r * 1080 * 0.72; if (i % 2) { R(c, x - 6, y - 5, 12, 10, 2, '#f08a5a'); G(c, x, y, 26, '#ffe08a', 0.5 + 0.4 * wave(t, 2, i * 0.17)); } else for (let k = 0; k < 4; k++) C(c, x + Math.cos(k * 1.6) * 8, y + Math.sin(k * 1.6) * 8, 8, k ? '#3f8a4a' : '#6fb85a'); }
  for (let i = 0; i < 6; i++) { const x = fr(t + i * 0.09) * 2200 - 140, y = 160 + i * 40 + 300 * fr(i * 0.37), q = [[60, 5], [0, 0]]; void q; if (i < 2) { const a = TAU * t + i * Math.PI, bx = X + Math.cos(a) * 590, by = Y + Math.sin(a) * 470; for (let k = 0; k < 10; k++) { const b = a - k * 0.022; C(c, X + Math.cos(b) * 590, Y + Math.sin(b) * 470, 4 + k * 1.3, `rgba(255,255,255,${0.36 * (1 - k / 10)})`); } T(c, bx, by, a + Math.PI / 2 - 0.1, 1.2, () => Q(c, 'M-20 -8H8L24 0L8 8H-20Z', '#ffffff', '#e2553a', 3)); } else { E(c, x + 20, y + 46, 190, 50, 0, '#063a5022'); E(c, x, y, 190, 48, 0, '#ffffff66'); E(c, x + 70, y - 14, 110, 38, 0, '#ffffff88'); } } GR(c, 0.05);
};

export const Z0089BrainIsland: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
