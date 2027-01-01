import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Barisan fader konsol studio berombak dengan meter LED. Teknik: 3D unjuran canvas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const CM = (cx: number, cy: number, rx: number, ry: number, D: number, F: number) => (x: number, y: number, z: number): Pt => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = z * Math.cos(ry) - x * Math.sin(ry), e = y * Math.cos(rx) - b * Math.sin(rx), d = b * Math.cos(rx) + y * Math.sin(rx) + D, s = F / d; return [cx + a * s, cy + e * s, d, s]; };

const q = CM(960, 330, 0.62, 0, 1500, 1350);
const draw = (c: Ctx, t: number) => {
  BG(c, '#0b0d12', '#12151c'); GL(c, 960, 90, 1100, '#3a5a8a', 0.28); A(9, (i) => GL(c, 180 + i * 200, 190 + (i % 3) * 40, 60 + (i % 2) * 34, i % 2 ? '#ffb04a' : '#46d19a', 0.2 + 0.18 * os(t, 1, i * 0.21)));
  const pt = (x: number, z: number, y = 0) => q(x, 420 - y, z), quad = (x0: number, x1: number, z0: number, z1: number, f: Paint, y = 0) => P(c, [pt(x0, z1, y), pt(x1, z1, y), pt(x1, z0, y), pt(x0, z0, y)], f);
  quad(-1500, 1500, -620, 800, LG(c, 0, 280, 0, H, '#1b1f29', '#2b313f')); quad(-1500, 1500, 560, 800, '#10131a');
  const N = 17, sp = 116;
  for (let i = 0; i < N; i++) {
    const x = (i - (N - 1) / 2) * sp, v = 0.5 + 0.28 * sn(t, 2, -i / N) + 0.2 * sn(t, 1, i * 0.13), z0 = -560, z1 = 90, lv = cl(v + 0.1 * sn(t, 7, i * 0.37));
    L(c, [pt(x - sp / 2, 800), pt(x - sp / 2, -620)], al('#000000', 0.5), 3); L(c, [pt(x - sp / 2 + 3, 800), pt(x - sp / 2 + 3, -620)], al('#ffffff', 0.05), 2);
    A(14, (k) => { const z = 520 - 0 + 0 * k, zz = 580 + k * 15, on = k / 14 < lv, col = k > 11 ? '#ff5340' : k > 8 ? '#ffc043' : '#3ee08f'; quad(x - 20, x + 20, zz, zz + 10, on ? col : al(col, 0.14)); });
    A(3, (k) => { const p = pt(x, 480 - k * 130), s = p[3]; EL(c, p[0] + 3, p[1] + 8 * s, 34 * s, 24 * s, al('#000000', 0.5)); EL(c, p[0], p[1], 33 * s, 23 * s, '#0d0f14'); EL(c, p[0], p[1] - 9 * s, 27 * s, 19 * s, ['#d94b3c', '#e9e3d2', '#3e7fc1'][k]); const a = 2.4 + 4.4 * os(t, 1, i * 0.07 + k * 0.3); L(c, [[p[0], p[1] - 9 * s], [p[0] + Math.cos(a) * 24 * s, p[1] - 9 * s + Math.sin(a) * 17 * s]], k === 1 ? '#222' : '#ffffff', 4 * s); });
    quad(x - 7, x + 7, z0, z1, '#050609'); A(9, (k) => { const z = lp(z0, z1, k / 8); L(c, [pt(x - 32, z), pt(x - 18, z)], al('#dfe6f2', k % 4 ? 0.25 : 0.6), 2); L(c, [pt(x + 18, z), pt(x + 32, z)], al('#dfe6f2', k % 4 ? 0.25 : 0.6), 2); });
    const z = lp(z0 + 40, z1 - 40, v), b = [pt(x - 30, z + 48), pt(x + 30, z + 48), pt(x + 30, z - 48), pt(x - 30, z - 48)], u = [pt(x - 25, z + 36, 42), pt(x + 25, z + 36, 42), pt(x + 25, z - 36, 42), pt(x - 25, z - 36, 42)];
    P(c, b.map((p) => [p[0] + 10, p[1] + 16]), al('#000000', 0.45)); P(c, [b[3], b[2], u[2], u[3]], LG(c, 0, u[3][1], 0, b[3][1], '#aeb6c6', '#5a6273')); P(c, [b[0], b[3], u[3], u[0]], '#7d8597'); P(c, [b[1], b[2], u[2], u[1]], '#6b7385'); P(c, u, LG(c, u[0][0], u[0][1], u[2][0], u[2][1], '#f4f7fb', '#c3cad8')); L(c, [pt(x - 25, z, 42), pt(x + 25, z, 42)], i % 4 ? '#e2472f' : '#2e7de0', 6);
  }
  quad(-1500, 1500, -700, -620, LG(c, 0, 960, 0, H, '#5c3a22', '#2c1a0e'), 10); c.fillStyle = LG(c, 0, 0, 0, 420, '#0b0d12', al('#0b0d12', 0)); c.fillRect(0, 0, W, 300); GR(c, 0.05);
};

export const U0017FaderConsole: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
