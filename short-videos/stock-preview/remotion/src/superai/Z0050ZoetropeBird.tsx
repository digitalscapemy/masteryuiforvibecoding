import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Zoetrop berputar menghidupkan burung: dram bercelah berputar, burung mengepak. Teknik: stop-motion. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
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
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const bird = (c: Ctx, f: number, k: string) => { const w = Math.cos(f * TAU), b = Math.sin(f * TAU); c.save(); c.translate(0, -b * 6); Q(c, `M8 -2C-4 ${-30 * w - 6} -22 ${-62 * w - 8} -44 ${-70 * w}C-36 ${-30 * w} -26 -2 -10 8Z`, M(k, '#ffffff', 0.35)); Q(c, 'M-56 -6C-34 -16 10 -24 40 -14L60 -6L42 0C20 18 -16 16 -32 6L-66 12Z', k); Q(c, `M14 -4C6 ${-34 * w - 4} -6 ${-70 * w - 6} -22 ${-84 * w}C-22 ${-40 * w} -14 0 0 8Z`, M(k, '#000000', 0.25)); C(c, 38, -10, 3.4, '#ffffff'); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#3f6a5a', '#2f5448', '#234036'); const X = 730, Y = 560, RX = 440, RY = 92, N = 12, st = Math.floor(t * 120 + 1e-6), rot = (st / 120) * 12, HH = 300; G(c, X, 300, 900, '#8fc0a4', 0.45); R(c, 0, 900, W, 200, 0, LG(c, 0, 900, 0, H, '#b9824e', '#8a5a33')); for (let i = 0; i < 4; i++) L(c, [[0, 930 + i * 42], [W, 926 + i * 42]], '#7a4c2855', 4);
  E(c, X, 985, 330, 40, 0, '#3a221288'); Q(c, `M${X - 34} 760H${X + 34}C${X + 30} 850 ${X + 60} 900 ${X + 190} 960V985H${X - 190}V960C${X - 60} 900 ${X - 30} 850 ${X - 34} 760Z`, LG(c, X - 190, 0, X + 190, 0, '#6d3f20', '#c98a52', '#6d3f20'), '#3a2212', 4);
  const yT = Y - 190, yB = yT + HH; E(c, X, yT, RX, RY, 0, '#2a1a10'); c.save(); c.beginPath(); c.ellipse(X, yT, RX - 8, RY - 5, 0, 0, TAU); c.clip(); P(c, [[X - RX, yT - 200], [X + RX, yT - 200], [X + RX, yT + 200], [X - RX, yT + 200]], LG(c, 0, yT - 90, 0, yT + 40, '#5a3a22', '#2a1a10')); c.restore();
  const pt = (a: number, y: number) => [X + Math.cos(a) * RX, y + Math.sin(a) * RY];
  P(c, [...A(40, (i) => pt(Math.PI - (i / 39) * Math.PI, yT)), ...A(40, (i) => pt((i / 39) * Math.PI, yB))], LG(c, X - RX, 0, X + RX, 0, '#8a7a55', '#f7ecd0', '#fffaf0', '#e8d8b0', '#7d6b48'), '#3a2212', 4);
  for (let i = 0; i < N; i++) { const a = ((i - rot) / N) * TAU, s = Math.sin(a); if (s < 0.06) continue; const sq = s, p = pt(a, yB - 104), fi = i; void fi; c.save(); c.translate(p[0], p[1]); c.scale(sq * 1.02, 1); c.globalAlpha = 0.35 + 0.65 * s; bird(c, fr(i / N), ['#c9452f', '#2f6a8f', '#d98a2e'][i % 3]); c.restore(); c.globalAlpha = 1; const b = pt(a + TAU / N / 2, yT + 26), e = pt(a + TAU / N / 2, yT + 132); if (Math.sin(a + TAU / N / 2) > 0.08) L(c, [b, e], '#2a1a10', 13 * Math.sin(a + TAU / N / 2)); }
  L(c, A(40, (i) => pt((i / 39) * Math.PI, yB - 14)), '#b0462f', 14); L(c, A(40, (i) => pt((i / 39) * Math.PI, yT + 156)), '#b0462f', 7); E(c, X, yT, RX, RY, 0, undefined, '#6d3f20', 15); E(c, X, yT - 3, RX, RY, 0, undefined, '#e0a868', 5);
  const fb = fr(st / 12), bx = 1440, by = 380 + 26 * Math.sin((st / 120) * TAU * 2); for (let i = 3; i > 0; i--) { c.globalAlpha = 0.13 * (4 - i); T(c, bx - i * 86, by + i * 26, -0.12, 2.3, () => bird(c, fr(fb - i * 0.16), '#c9452f')); } c.globalAlpha = 1; T(c, bx + 14, by + 20, -0.12, 2.5, () => { c.globalAlpha = 0.25; bird(c, fb, '#10241c'); c.globalAlpha = 1; }); T(c, bx, by, -0.12, 2.5, () => bird(c, fb, '#d8502f')); for (let i = 0; i < 12; i++) { const a = -0.5 - i * 0.12, q = fr(i / 12 + st / 120); void a; C(c, mx(X + 200, bx - 260, q), mx(yT - 30, by + 60, q) - 90 * Math.sin(q * Math.PI), 5 * Math.sin(q * Math.PI), '#f7ecd0'); } GR(c, 0.1);
};

export const Z0050ZoetropeBird: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
