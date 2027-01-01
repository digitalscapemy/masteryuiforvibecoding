import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pelampung tenaga ombak turun naik: pelampung mengangguk ikut ombak. Teknik: ukiyo-e. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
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
  BG(c, '#e9dcbc', '#f4ead0', '#e4cfa4'); c.fillStyle = LG(c, 0, 0, 0, 260, '#2f4f7a', '#2f4f7a00'); c.fillRect(0, 0, W, 260); for (let i = 0; i < 90; i++) L(c, [[(i * 311) % W, (i * 97) % 700], [(i * 311) % W + 120, (i * 97) % 700 + 2]], '#8a6f4414', 2); for (let i = 0; i < 3; i++) { const x = -500 + fr(i / 3 + t) * 2900, y = 300 + i * 70; for (const [a, b, w] of [[0, 0, 420], [90, 24, 360], [-70, 48, 300]]) R(c, x + a, y + b, w, 20, 10, '#f9f2e0', '#2f4f7a55', 3); } P(c, [[1180, 640], [1420, 470], [1470, 440], [1520, 438], [1570, 468], [1840, 640]], '#7a8fa8'); P(c, [[1400, 486], [1470, 440], [1520, 438], [1592, 480], [1550, 500], [1520, 478], [1490, 512], [1450, 484]], '#f9f2e0'); const K = '#1a2f52', wy = (r: number, x: number, ph = 0) => { const a = [20, 34, 46, 56][r], n = [5, 4, 3, 2][r]; return a * Math.sin(TAU * ((x / W) * n - t * [2, 2, 2, 1][r] + r * 0.3) + ph) + a * 0.3 * Math.sin(TAU * ((x / W) * n * 2 - t * [2, 2, 2, 1][r] * 2) + r); }, base = [640, 730, 840, 980];
  const buoy = (r: number, x: number, s: number) => { const y = base[r] + wy(r, x), sl = (wy(r, x + 40) - wy(r, x - 40)) / 80; L(c, [[x, y + 20], [x - 20, H + 60]], K, 5); T(c, x, y, Math.atan(sl) * 0.8, s, () => { R(c, -16, 0, 32, 190, 8, '#8a2a1c', K, 5); Q(c, 'M-86 -6C-86 -44 86 -44 86 -6C82 30 -82 30 -86 -6Z', '#c8402c', K, 6); L(c, [[-78, -2], [78, -2]], '#f4ead0', 8); P(c, [[-40, -36], [40, -36], [14, -140], [-14, -140]], '#f4ead0', K, 6); L(c, [[-33, -60], [24, -102]], K, 4); L(c, [[33, -60], [-24, -102]], K, 4); R(c, -24, -164, 48, 26, 5, '#c8402c', K, 6); const g = Math.pow(os(t, 2, x / W + 0.2), 2); G(c, 0, -182, 90, '#ffcf5a', g); C(c, 0, -178, 14, M('#e0a84a', '#fff3b8', g), K, 5); }); }; const row = (r: number) => { const k = ['#8fb0c4', '#5f8fb4', '#2f6a9f', '#1f4a80'][r], top = A(97, (i) => [i * 20, base[r] + wy(r, i * 20)]); P(c, [...top, [W, H], [0, H]], LG(c, 0, base[r] - 50, 0, base[r] + 190, k, M(k, K, 0.35))); for (let m = 1; m < 4; m++) L(c, top.map(([x], i) => [x, base[r] + wy(r, x) * (1 - m * 0.16) + m * (20 + r * 5) + (i % 2) * 0]), m === 1 ? '#f4ead0cc' : '#f4ead055', 5 - m); L(c, top, '#f9f2e0', 15 + r * 3); L(c, top.map(([x, y]) => [x, y - 8 - r]), K, 4); const n = [5, 4, 3, 2][r], sp = [2, 2, 2, 1][r]; for (let j = -1; j <= n; j++) { const cx = (((j + 0.25 - r * 0.3) / n + (t * sp) / n) * W); const xx = ((cx % W) + W) % W; for (const ox of [xx, xx - W, xx + W]) { if (ox < -200 || ox > W + 200) continue; const y = base[r] + wy(r, ox), q = 0.7 + r * 0.22; for (let d = 0; d < 7; d++) { const a = -2.6 + d * 0.34, l = (26 + (d % 3) * 13) * q; C(c, ox + 20 * q + Math.cos(a) * l * 1.5 + 30 * q, y - 6 + Math.sin(a) * l * 0.9, (11 - (d % 3) * 2) * q, '#f9f2e0', K, 3); } } } }; row(0); buoy(1, 620, 0.62); buoy(1, 1560, 0.6); row(1); buoy(2, 1090, 0.86); row(2); buoy(3, 420, 1.15); buoy(3, 1530, 1.1); row(3); GR(c, 0.15);
};

export const Z0177WaveBuoys: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
