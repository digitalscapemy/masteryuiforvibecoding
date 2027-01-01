import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Anak robot bulat dalam cangkerang telur pecah: menjenguk, kelip mata, antena goyang. Teknik: claymation. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const zig = (r: number, y: number, k: number) => A(13, (i) => [-r + (i / 12) * 2 * r, y + (i % 2 ? k : -k) + Math.sin((i / 12) * Math.PI) * 34]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#bfe8e2', '#dff4e6', '#f7eccb'); G(c, 960, 480, 900, '#ffffff', 0.7); const X = 960, Y = 690;
  E(c, X, 985, 620, 70, 0, '#8a6a2a33');
  const straw = (n: number, s: number, y0: number, w: number) => { const r = mulberry32(s); for (let i = 0; i < n; i++) { const x = X + (r() - 0.5) * w, y = y0 + (r() - 0.5) * 90 * (1 - Math.abs(x - X) / w), a = (r() - 0.5) * 0.9, l = 90 + r() * 110; L(c, [[x - Math.cos(a) * l, y - Math.sin(a) * l + 5], [x + Math.cos(a) * l, y + Math.sin(a) * l + 5]], '#9c6b1c66', 15); L(c, [[x - Math.cos(a) * l, y - Math.sin(a) * l], [x + Math.cos(a) * l, y + Math.sin(a) * l]], ['#e9b949', '#f5cf6b', '#d99f35', '#ffe08f'][i % 4], 12); } };
  straw(80, 3, 930, 940);
  const pk = os(t, 2), up = 34 * pk + 6 * wave(t, 4), tl = 0.07 * wave(t, 1), bl = Math.max(pulse(t, 0.22, 0.012), pulse(t, 0.68, 0.012), pulse(t, 0.73, 0.012));
  Q(c, `M${X - 250} ${Y}C${X - 250} ${Y - 130} ${X + 250} ${Y - 130} ${X + 250} ${Y}Z`, '#d6c49c');
  c.save(); c.beginPath(); c.rect(0, 0, W, Y + 30); c.clip();
  T(c, X, Y - 40 - up, tl, 1, () => {
    L(c, [[0, -230], [26 * wave(t, 2, 0.1), -330]], '#3f9f98', 16); const ax = 26 * wave(t, 2, 0.1); G(c, ax, -345, 110, '#ffd24a', 0.35 + 0.5 * pk); C(c, ax, -345, 30, RG(c, ax - 9, -356, 44, '#fff4c0', '#ffc936', '#e09a10'));
    for (const d of [-1, 1]) { R(c, d * 214 - 26, -130, 52, 110, 24, '#2f8f88'); T(c, d * 150, 60, d * (0.9 - 0.25 * pk), 1, () => { R(c, -28, -140, 56, 150, 28, LG(c, -28, 0, 28, 0, '#7fd8cf', '#43aaa1')); C(c, 0, -138, 36, '#ffcf3d'); }); }
    R(c, -205, -235, 410, 330, 130, RG(c, -70, -150, 420, '#a5f0e6', '#62c9be', '#3b9e95')); R(c, -160, -185, 320, 215, 86, RG(c, -40, -130, 300, '#2b4a5e', '#16283a'));
    for (const d of [-1, 1]) { T(c, d * 72, -85 + 4, 0, 1, () => { E(c, 0, 0, 40, 46 * (1 - 0.92 * bl), 0, '#8ff5ff'); if (bl < 0.5) { E(c, 10 * wave(t, 1), 2, 21, 27, 0, '#10303f'); C(c, -10 + 10 * wave(t, 1), -13, 10, '#ffffff'); } }); E(c, d * 128, -30, 20, 12, 0, '#ff9f9f99'); }
    c.beginPath(); c.arc(0, -42, 30, 0.25, Math.PI - 0.25); c.strokeStyle = '#8ff5ff'; c.lineWidth = 9; c.stroke(); Q(c, 'M-130 -205C-90 -222 -40 -226 0 -224', undefined, '#ffffff99', 14);
  }); c.restore();
  const z = zig(252, Y - 24, 24), body = () => { c.beginPath(); z.forEach((p, i) => (i ? c.lineTo(X + p[0], p[1]) : c.moveTo(X + p[0], p[1]))); c.bezierCurveTo(X + 262, Y + 190, X + 130, Y + 292, X, Y + 292); c.bezierCurveTo(X - 130, Y + 292, X - 262, Y + 190, X - 252, Y - 24); c.closePath(); };
  body(); FS(c, RG(c, X - 90, Y + 60, 400, '#fffdf2', '#f6e8c8', '#d3b887'), '#fffaf0', 7);
  [[-120, 90, 18], [-40, 190, 24], [90, 120, 20], [150, 60, 12], [40, 60, 11], [-170, 170, 11], [120, 220, 13]].forEach((p) => E(c, X + p[0], Y + p[1], p[2] * 1.1, p[2], 0.3, '#f0b94a88'));
  T(c, X + 430, 930 + 3 * wave(t, 2), 0.55 + 0.05 * wave(t, 2), 1, () => { c.beginPath(); const q = zig(150, 0, 18); q.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.bezierCurveTo(150, -150, 60, -200, 0, -200); c.bezierCurveTo(-60, -200, -150, -150, -150, 0); c.closePath(); FS(c, RG(c, -40, -120, 240, '#fffdf2', '#f3e2bd', '#cfb27e'), '#fffaf0', 6); });
  straw(46, 9, 1000, 1100); GR(c, 0.06);
};

export const Z0013RobotHatchling: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
