import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Titisan pertama jatuh ke kolam gelap: riak bulat bertukar poligon. Teknik: makro minimal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0a1a33', '#0d2a4f', '#06142a'); const X = 960, Y = 740, u = fr(t * 2 + 0.62);
  c.fillStyle = LG(c, 0, 420, 0, H, '#0d2a4f00', '#17497a', '#08203f', '#041022'); c.fillRect(0, 420, W, H - 420);
  for (let i = 0; i < 60; i++) { const y = 440 + Math.pow(i / 60, 1.7) * 640; L(c, [[(i * 733) % W - 200 + 30 * wave(t, 1, i * 0.13), y], [(i * 733) % W + 120 + i * 5 + 30 * wave(t, 1, i * 0.13), y]], '#9fd0ff14', 2 + i * 0.08); }
  for (let k = 7; k >= 0; k--) {
    const q = (k + u) / 8, r = 30 + q * 1150, e = sm((q - 0.06) * 3), n = 6, al = Math.pow(1 - q, 1.3) * Math.min(1, q * 14);
    const ring = (o: number) => A(180, (i) => { const a = (i / 180) * TAU + 0.26, m = ((a % (TAU / n)) + TAU / n) % (TAU / n) - Math.PI / n, pr = Math.cos(Math.PI / n) / Math.cos(m), rad = (r + o) * mx(1, pr * 1.06, e); return [X + Math.cos(a) * rad, Y + Math.sin(a) * rad * 0.34]; });
    P(c, ring(0), `rgba(120,190,255,${al * 0.07})`, `rgba(225,244,255,${al * 0.95})`, 2.5 + 9 * (1 - q)); P(c, ring(-16 - q * 14), undefined, `rgba(4,14,34,${al * 0.8})`, 6 + 8 * (1 - q)); P(c, ring(-34 - q * 30), undefined, `rgba(120,200,255,${al * 0.45})`, 2.5);
    if (e > 0.5) for (let i = 0; i < n; i++) { const a = (i + 0.0) / n * TAU + 0, pr = (r) * 1.06; const px = X + Math.cos(a) * pr, py = Y + Math.sin(a) * pr * 0.34; C(c, px, py, 7 * al * (e - 0.5) * 2 + 1, `rgba(255,255,255,${al})`); }
  }
  const h = Math.sin(cl(u / 0.45) * Math.PI) * 130; if (u < 0.45) { Q(c, `M${X - 46} ${Y + 4}C${X - 14} ${Y - 6} ${X - 12} ${Y - h * 0.6} ${X - 9} ${Y - h}A9 9 0 0 1 ${X + 9} ${Y - h}C${X + 12} ${Y - h * 0.6} ${X + 14} ${Y - 6} ${X + 46} ${Y + 4}Z`, LG(c, X - 20, 0, X + 20, 0, '#2c6ea8', '#dff4ff', '#3f8cc9')); C(c, X, Y - h - 14, 17, RG(c, X - 5, Y - h - 20, 22, '#ffffff', '#a8dcff', '#3a86c4')); }
  const v = cl((u - 0.3) / 0.7), dy = -60 + (Y - 20) * v * v * 1.08; if (v > 0) { G(c, X, dy, 190, '#bfe6ff', 0.5); T(c, X, dy, 0, 1, () => Q(c, 'M0 -74C10 -40 36 -14 36 14A36 36 0 0 1 -36 14C-36 -14 -10 -40 0 -74Z', RG(c, -10, 2, 60, '#ffffff', '#c9ecff', '#4a9ad8', '#1f5f9c'))); E(c, X, Y, 44 * v, 10 * v, 0, '#dff4ff55'); }
  G(c, X, Y, 420, '#8fd0ff', 0.42 * Math.exp(-u * 5) * sm(u * 30));
};

export const Z0006FirstDrop: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
