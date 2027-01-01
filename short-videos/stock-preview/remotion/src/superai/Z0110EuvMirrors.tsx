import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pancaran ungu melantun antara cermin lengkung: denyut cahaya bergerak cermin ke cermin. Teknik: optik gelap. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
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

const draw = (c: Ctx, t: number) => {
  BG(c, '#07060f', '#0e0a1f', '#050409'); for (let i = 0; i < 9; i++) { R(c, i * 220 - 20, -20, 14, H + 40, 0, '#1a1530'); L(c, [[i * 220 - 20, 0], [i * 220 - 20, H]], '#2c2450', 2); } const PTH = [[120, 950], [620, 250], [820, 850], [1120, 200], [1330, 760], [1560, 330], [1690, 905]], pu = (v: number) => 0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.cos(TAU * (v * 3 - t * 5)), 3);
  for (let i = 0; i < 6; i++) { const a = PTH[i], b = PTH[i + 1], n = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, w0 = i % 2 ? 62 - i * 5 : 22, w1 = i % 2 ? 20 : 58 - i * 5; for (const [m, al] of [[1.5, '0c'], [1, '22'], [0.5, '33']] as const) P(c, [[a[0] + Math.cos(n) * w0 * m, a[1] + Math.sin(n) * w0 * m], [b[0] + Math.cos(n) * w1 * m, b[1] + Math.sin(n) * w1 * m], [b[0] - Math.cos(n) * w1 * m, b[1] - Math.sin(n) * w1 * m], [a[0] - Math.cos(n) * w0 * m, a[1] - Math.sin(n) * w0 * m]], '#9a5cff' + al); const q = 24; for (let j = 0; j < q; j++) { const v = (i + j / q) / 6, p0 = [mx(a[0], b[0], j / q), mx(a[1], b[1], j / q)], p1 = [mx(a[0], b[0], (j + 1) / q), mx(a[1], b[1], (j + 1) / q)], g = pu(v); L(c, [p0, p1], `rgba(190,130,255,${0.5 * g})`, 15 * g); L(c, [p0, p1], `rgba(250,236,255,${g})`, 4.5 * g); } for (let j = 0; j < 8; j++) { const u = fr(t * 2 + j / 8 + i * 0.1), o = (mx(w0, w1, u)) * (((j * 5) % 8) / 4 - 0.9); C(c, mx(a[0], b[0], u) + Math.cos(n) * o, mx(a[1], b[1], u) + Math.sin(n) * o, 2.6 * Math.sin(u * Math.PI), '#e8d0ff'); } }
  for (let i = 1; i < 6; i++) { const p = PTH[i], a = PTH[i - 1], b = PTH[i + 1], n1 = [a[0] - p[0], a[1] - p[1]], n2 = [b[0] - p[0], b[1] - p[1]], l1 = Math.hypot(n1[0], n1[1]), l2 = Math.hypot(n2[0], n2[1]), an = Math.atan2(n1[1] / l1 + n2[1] / l2, n1[0] / l1 + n2[0] / l2), g = pu(i / 6); T(c, p[0], p[1], an + Math.PI / 2, 1 + 0.06 * i * 0, () => { const Lh = 150 - i * 7; R(c, -60, 34, 120, 62, 8, '#2a2540', '#4a4270', 3); R(c, -20, 90, 40, 90, 4, '#1c1830', '#4a4270', 3); Q(c, `M${-Lh} 44C${-Lh} 20 ${-Lh} -4 ${-Lh + 4} -18C${-Lh * 0.5} 6 ${Lh * 0.5} 6 ${Lh - 4} -18C${Lh} -4 ${Lh} 20 ${Lh} 44Z`, LG(c, -Lh, 0, Lh, 0, '#4a4668', '#b8b4d8', '#6a6690', '#dcd8f4', '#4a4668'), '#8f8ab8', 3); Q(c, `M${-Lh + 4} -18C${-Lh * 0.5} 6 ${Lh * 0.5} 6 ${Lh - 4} -18`, undefined, '#f4f0ff', 6); }); G(c, p[0], p[1], 150 * (0.7 + 0.5 * g), '#c48cff', 0.9 * g); C(c, p[0], p[1], 9 * g, '#ffffff'); }
  const e = PTH[6]; E(c, e[0], e[1] + 30, 190, 34, 0, '#1c1830', '#4a4270', 4); E(c, e[0], e[1] + 14, 176, 30, 0, LG(c, e[0] - 176, 0, e[0] + 176, 0, '#6a5ab8', '#d8ccff', '#5fa8e0', '#8a70d8'), '#ffffff', 3); E(c, e[0], e[1] + 12, 24 + 8 * pu(1), 7, 0, '#ffffff'); G(c, e[0], e[1] + 8, 170, '#c48cff', 0.7 * pu(1)); G(c, PTH[0][0], PTH[0][1], 260, '#b06cff', 0.9); C(c, PTH[0][0], PTH[0][1], 34 + 6 * wave(t, 5), '#ffffff'); GR(c, 0.05);
};

export const Z0110EuvMirrors: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
