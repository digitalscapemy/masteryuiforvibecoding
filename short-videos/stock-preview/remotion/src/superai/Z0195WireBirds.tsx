import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Burung berbaris atas talian kuasa seperti not muzik: melompat bergilir, wayar melentur. Teknik: siluet. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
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
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f9a886', '#fcc8a0', '#fde4c0'); C(c, 1420, 700, 210, '#ffefd0'); G(c, 1420, 700, 620, '#fff2d8', 0.7); for (let i = 0; i < 5; i++) { const x = fr(i / 5 + t) * 2700 - 400, y = [120, 690, 220, 780, 860][i]; E(c, x, y, 260, 15, 0, '#ffffff55'); E(c, x + 80, y + 20, 200, 11, 0, '#f08a7a33'); } S(c, [[-300, 980], [200, 930], [500, 965], [900, 920], [1400, 966], [2200, 915], [2200, 1400], [-300, 1400]], '#d86a5c'); S(c, [[-300, 1040], [400, 1004], [1000, 1034], [1600, 992], [2200, 1034], [2200, 1400], [-300, 1400]], '#7a3040'); const K = '#26141c', by = [230, 310, 390, 470, 550], PX = [130, 1830]; const sg = (x: number) => { const u = (x - PX[0]) / (PX[1] - PX[0]); return 260 * u * (1 - u); }; const BD = A(14, (i) => { const x = 250 + i * 106, w = [1, 3, 2, 0, 1, 4, 0, 3, 1, 0, 2, 4, 3, 1][i], ph = fr(i / 15 * 2), h = fr(t * 2 - ph), hp = h < 0.16 ? Math.sin((h / 0.16) * Math.PI) : 0, sq = h >= 0.16 && h < 0.5 ? Math.exp(-(h - 0.16) * 16) * Math.sin((h - 0.16) * 60) * Math.min(1, (0.5 - h) * 8) : 0; return { x, w, hp, sq, i, h }; }); const wy = (w: number, x: number) => { let y = by[w] + sg(x) + 3 * wave(t, 1, w * 0.2); for (const b of BD) if (b.w === w) { const d = Math.exp(-(((x - b.x) / 90) ** 2)); y += d * (7 * (1 - b.hp) + b.sq * 15); } return y; }; for (let w = 0; w < 5; w++) { L(c, A(121, (i) => { const x = i * 16; return [x, x < PX[0] ? by[w] + (PX[0] - x) * 0.24 : x > PX[1] ? by[w] + (x - PX[1]) * 0.24 : wy(w, x)]; }), K, 5); } for (const x of PX) { R(c, x - 15, 130, 30, 1000, 4, K); for (let w = 0; w < 5; w++) { R(c, x - 66, by[w] - 4, 132, 13, 3, K); for (const d of [-1, 1]) R(c, x + d * 56 - 7, by[w] - 24, 14, 24, 4, K); R(c, x - 7, by[w] - 12, 14, 12, 3, '#c8402c'); } P(c, [[x - 15, 130], [x + 15, 130], [x, 96]], K); } for (const b of BD) { const y = wy(b.w, b.x) - b.hp * 52, d = b.i % 3 ? 1 : -1, red = b.i % 5 === 2, k = red ? '#c8321e' : K, fl = b.hp > 0 ? Math.sin(b.h * 180) * 0.9 : 0; c.save(); c.translate(b.x, y); c.scale(d * 1.05, 1.05 - b.sq * 0.14); L(c, [[-5, 0], [-3, -14]], k, 4); L(c, [[7, 0], [5, -14]], k, 4); Q(c, 'M-24 -22L-64 4L-54 -12L-66 -16L-28 -38Z', k); Q(c, 'M-32 -24C-30 -48 -4 -58 12 -58C14 -74 42 -78 48 -60L62 -56L48 -50C46 -24 20 -8 -4 -10C-20 -10 -32 -14 -32 -24Z', k); C(c, 35, -62, 3, red ? '#fde4c0' : '#f9a886'); if (b.hp > 0) for (const q of [0, 1]) { c.save(); c.translate(-2, -44); c.rotate(-0.5 - q * 0.3 + fl); Q(c, 'M0 0C-20 -30 -40 -62 -64 -76C-54 -44 -36 -10 -6 10Z', k); c.restore(); } else Q(c, 'M10 -40C-8 -44 -26 -34 -42 -16C-20 -14 4 -18 10 -40Z', red ? '#8f2012' : '#43262f'); c.restore(); } GR(c, 0.1);
};

export const Z0195WireBirds: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
