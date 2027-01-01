import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Tiub neon segi tiga main bermorf jadi jeda. Teknik: neon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(2), BR: number[][] = []; for (let j = 0; j < 15; j++) for (let i = -1; i < 14; i++) BR.push([i * 150 + (j % 2) * 75, j * 74, r0()]);
const draw = (c: Ctx, t: number) => {
  BG(c, '#14101a'); BR.forEach((b) => { const d = Math.hypot(b[0] + 70 - 1250, b[1] + 32 - 540), g = Math.exp(-((d / 480) ** 2)); R(c, b[0] + 4, b[1] + 4, 142, 66, 5, mx(mx('#2a1c26', '#3a2530', b[2]), '#a03a6e', g * 0.55)); });
  c.fillStyle = RG(c, 1250, 540, 1400, al('#0a0610', 0), al('#0a0610', 0.55), al('#0a0610', 0.9)); c.fillRect(0, 0, W, H);
  const m = kf(t, [[0.1, 0], [0.3, 1], [0.56, 1], [0.78, 0]]), fl = 1 - 0.55 * (pulse(t, 0.08, 0.006) + pulse(t, 0.1, 0.004) + pulse(t, 0.55, 0.006) + pulse(t, 0.575, 0.004)), X = 1250, Y = 540;
  const tube = (p: Pt[][], k: string, w: number, cl0: boolean) => { const go = (ww: number, s: string, dx = 0, dy = 0) => p.forEach((q) => { c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0] + dx, v[1] + dy) : c.moveTo(v[0] + dx, v[1] + dy))); if (cl0) c.closePath(); c.strokeStyle = s; c.lineWidth = ww; c.stroke(); }); go(w, al('#000000', 0.45), 16, 22); [150, 110, 76, 50, 32].forEach((g, i) => go(w + g, al(k, (0.035 + i * 0.022) * fl))); go(w, mx('#4a2a3a', k, fl)); go(w * 0.42, mx('#7a5a6a', '#fff4fb', fl)); };
  const ring = A(91, (i) => { const a = 0.35 + i / 90 * (TAU - 0.35) - Math.PI / 2; return [X + Math.cos(a) * 345, Y + Math.sin(a) * 345]; }); GL(c, X, Y, 700, '#ff3f9a', 0.26 * fl); tube([ring], '#2fe0ff', 17, false);
  const q = (a: Pt[], b: Pt[]) => a.map((p, i) => [X + lp(p[0], b[i][0], m), Y + lp(p[1], b[i][1], m)]), lft = q([[-95, -160], [25, -80], [25, 80], [-95, 160]], [[-130, -150], [-50, -150], [-50, 150], [-130, 150]]), rgt = q([[25, -80], [150, 0], [150, 0], [25, 80]], [[50, -150], [130, -150], [130, 150], [50, 150]]);
  if (m < 0.5) { const o = [lft[0], lft[1], rgt[0], rgt[1], rgt[2], rgt[3], lft[2], lft[3]]; if (m < 0.03) tube([o], '#ff4aa2', 19, true); else tube([lft, rgt], '#ff4aa2', 19, true); } else tube([lft, rgt], '#ff4aa2', 19, true);
  [[X - 345, Y], [X + 345, Y], [X, Y + 345]].forEach((p) => R(c, p[0] - 15, p[1] - 15, 30, 30, 6, '#322a38', '#554a5c', 3)); L(c, [[X + 60, Y - 345], [X + 120, -20]], '#0c0812', 9); A(5, (i) => { const g = os(t, 5, i * 0.17); R(c, 330 + i * 62, 640 - 130 * g - 20, 26, 150 * g + 30, 13, al('#2fe0ff', 0.16)); });
  GR(c, 0.08);
};

export const U0036NeonPlayPause: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
