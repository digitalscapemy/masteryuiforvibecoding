import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta kawasan sebagai ombak laut berlapis dengan bot kertas. Teknik: papercut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const LY = [['#8fc4e0', 540, 62, 3, 1, 0.2], ['#5ba3cf', 620, 76, 2, 2, 1.7], ['#3a82b8', 710, 70, 3, 1, 3.1], ['#25629a', 810, 60, 2, 2, 4.4], ['#17467a', 900, 48, 3, 1, 5.5]] as [string, number, number, number, number, number][];
const wy = (i: number, x: number, t: number) => { const l = LY[i], u = x / 1920; return l[1] + l[2] * Math.sin(TAU * (u * l[3] - t * l[4]) + l[5]) + l[2] * 0.45 * Math.sin(TAU * (u * (l[3] + 2) - t * l[4]) + l[5] * 2); };
const draw = (c: Ctx, t: number) => {
  BG(c, '#ffd9a8', '#ffb98a', '#ff9f86'); C(c, 1330, 420, 190, al('#ffffff', 0.18)); C(c, 1340, 434, 150, al('#a8502c', 0.15)); C(c, 1330, 420, 150, '#fff3cf'); A(4, (i) => { const x = fr(t + i * 0.27) * 2400 - 250, y = 110 + i * 62; SH(c, x, y, 190, 34, 17, 10, 0.12, '#a8502c'); R(c, x, y, 190, 34, 17, '#fff1de'); R(c, x + 46, y - 24, 96, 40, 20, '#fff1de'); });
  A(5, (i) => L(c, [[120, 300 + i * 90], [1800, 300 + i * 90]], al('#ffffff', 0.22), 3)); LY.forEach((l, i) => { const p = A(65, (k) => [k * 30, wy(i, k * 30, t)]); if (i === 2) { const bx = 620, by = wy(1, bx, t) + 10, a = Math.atan2(wy(1, bx + 40, t) - wy(1, bx - 40, t), 80) * 0.8; T(c, bx, by, a, 1, () => { P(c, [[-120, -38], [120, -38], [74, 34], [-74, 34]].map((v) => [v[0] + 8, v[1] + 10]), al('#123a5c', 0.3)); P(c, [[0, -170], [64, -40], [0, -40]], '#fffaf0'); P(c, [[0, -170], [-56, -40], [0, -40]], '#e9dcc8'); P(c, [[-120, -38], [0, -38], [-74, 34]], '#f4e8d4'); P(c, [[120, -38], [0, -38], [74, 34]], '#e0cfb4'); P(c, [[0, -38], [-74, 34], [74, 34]], '#fffaf0'); P(c, [[0, -170], [34, -186], [0, -198]], '#ff6a4d'); }); } P(c, [[0, H], ...p.map((q) => [q[0], q[1] - 12]), [W, H]], al('#123a5c', 0.14)); P(c, [[0, H], ...p.map((q) => [q[0], q[1] - 5]), [W, H]], al('#123a5c', 0.16)); P(c, [[0, H], ...p, [W, H]], l[0]); L(c, p, al('#ffffff', 0.45), 4); if (i === 1 || i === 3) A(9, (k) => { const x = 120 + k * 210, y = wy(i, x, t); C(c, x + 2, y + 5, 15, al('#123a5c', 0.3)); C(c, x, y, 15, '#fffaf0'); C(c, x, y, 7, i === 1 ? '#ff6a4d' : '#ffb648'); }); }); GR(c, 0.09);
};

export const U0104OceanAreaChart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
