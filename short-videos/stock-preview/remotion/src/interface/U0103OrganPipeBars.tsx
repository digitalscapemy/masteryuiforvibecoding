import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta bar sebagai paip organ dewan. Teknik: logam realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, 0, H, '#5a0f18', '#7d1822', '#3a0a10'); c.fillRect(0, 0, W, H); A(26, (i) => { const x = i * 76; c.fillStyle = LG(c, x, 0, x + 76, 0, al('#1f0508', 0.55), al('#c43a44', 0.25), al('#1f0508', 0.55)); c.fillRect(x, 0, 76, H); }); GL(c, 960, 240, 900, '#ffcf7a', 0.35); A(5, (i) => P(c, [[960 + (i - 2) * 60, -20], [1010 + (i - 2) * 60, -20], [1040 + (i - 2) * 420, 900], [840 + (i - 2) * 420, 900]], al('#ffe3a8', 0.05 + 0.035 * os(t, 1, i * 0.2))));
  const n = 17, w = 86; A(n, (i) => { const m = Math.abs(i - 8) / 8, h = (250 + 300 * (1 - m) ** 1.1) * (0.72 + 0.28 * sn(t, 2, i * 0.085) * (1 - 0.3 * m) + 0.12 * sn(t, 3, i * 0.19)) + 60, x = 960 + (i - 8) * 98, y = 880 - h, sh = (o: number, k: string) => R(c, x - w / 2 + o, y, w, h + 10, 0, k); sh(14, al('#1f0508', 0.5)); R(c, x - w / 2, y, w, h + 10, 0, LG(c, x - w / 2, 0, x + w / 2, 0, '#6b4310', '#d9a441', '#fff0b8', '#e0a93f', '#8a5c17', '#c9943a')); EL(c, x, y, w / 2, 14, '#3a2206'); EL(c, x, y, w / 2, 14, null, '#ffe6a0', 5); const my = 880 - 120; PA(c, `M${x - 30} ${my}Q${x} ${my - 66} ${x + 30} ${my}Z`, '#2a1604'); PA(c, `M${x - 30} ${my}Q${x} ${my - 66} ${x + 30} ${my}`, null, '#ffe6a0', 4); R(c, x - 30, my, 60, 7, 2, '#8a5c17'); A(3, (k) => L(c, [[x - w / 2, my + 26 + k * 12], [x + w / 2, my + 26 + k * 12]], al('#6b4310', 0.35), 3)); const u = fr(t * 4 + i * 0.13); A(3, (k) => { const v = fr(u + k / 3); EL(c, x + 12 * Math.sin(v * 6 + i), y - 20 - v * 90, 12 + v * 16, 6 + v * 7, al('#fff0c8', 0.28 * (1 - v)), null); }); });
  R(c, 60, 872, 1800, 60, 10, LG(c, 0, 872, 0, 932, '#8a4f28', '#4f2810')); R(c, 60, 872, 1800, 9, 4, '#c98a4f'); R(c, 20, 932, 1880, 160, 0, LG(c, 0, 932, 0, H, '#5f3216', '#2c1508')); A(9, (i) => { R(c, 110 + i * 192, 956, 166, 96, 8, null, '#c98a4f', 4); P(c, ST(193 + i * 192, 1004, 24, 4, 0.4), '#d9a441'); }); GR(c, 0.07);
};

export const U0103OrganPipeBars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
