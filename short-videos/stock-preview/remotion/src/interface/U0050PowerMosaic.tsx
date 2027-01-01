import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Ikon kuasa daripada tesera mozek, cahaya mengalir kelilingnya. Teknik: mozek. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(90), X = 1240, Y = 560, TL: {p: Pt[]; k: number; a: number; s: number; d: number}[] = [];
const quad = (x: number, y: number, w: number, h: number, a: number) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map((q) => { const u = q[0] + (r0() - 0.5) * 5, v = q[1] + (r0() - 0.5) * 5; return [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)]; });
for (let n = 0; n < 34; n++) { const r = 24 + n * 42, m = Math.max(5, Math.round((TAU * r) / 44)); for (let i = 0; i < m; i++) { const a = (i / m) * TAU + n * 0.13, x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r; if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue; const up = Math.abs(Math.atan2(Math.cos(a), -Math.sin(a))), ring = n >= 5 && n <= 6 && up > 0.5, bar = Math.abs(x - X) < 44 && y < Y - 20 && y > Y - 320; if (bar) continue; TL.push({p: quad(x, y, (TAU * r) / m - 5, 37, a + Math.PI / 2), k: ring ? 1 : 0, a: fr(a / TAU + 0.25), s: r0(), d: r}); } }
for (let j = 0; j < 7; j++) for (let i = 0; i < 2; i++) TL.push({p: quad(X - 21 + i * 42, Y - 300 + j * 42, 37, 37, 0), k: 2, a: 1 - j / 7, s: r0(), d: 300 - j * 42});
const draw = (c: Ctx, t: number) => {
  BG(c, '#0a1f33'); TL.forEach((q) => { let k: string; const tw = os(t, 2, q.s); if (q.k) { const f = q.k === 2 ? pulse(t, 0.02, 0.07) : Math.max(0, 1 - fr(t - q.a) * 2.6) ; k = mx(mx('#a9731d', '#e9b949', q.s * 0.7 + 0.15 * tw), '#fff6c9', f * 0.95); } else { const w = Math.exp(-(((q.d - 260 - fr(t) * 1300) / 120) ** 2)) * (1 - fr(t)) * sm(fr(t), 0, 0.15); k = mx(mx(['#0f5f8c', '#12799c', '#0c4a78', '#1d93a8', '#0a3a63'][Math.floor(q.s * 5)], '#06243d', cl((q.d - 500) / 1100)), '#8fe6ea', cl(0.12 * tw + w * 0.6)); if (q.s > 0.965) k = mx(k, '#e8f4ee', 0.7); } P(c, q.p.map((v) => [v[0] + 2, v[1] + 3]), al('#020b14', 0.6)); P(c, q.p, k); L(c, [q.p[0], q.p[1]], al('#ffffff', q.k ? 0.45 : 0.2), 2.5); L(c, [q.p[2], q.p[3]], al('#000000', 0.22), 2.5); });
  const a = TAU * fr(t) - Math.PI / 2; GL(c, X + Math.cos(a) * 250, Y + Math.sin(a) * 250, 210, '#ffe79a', 0.4); c.fillStyle = LG(c, 0, 0, 900, 0, al('#06182a', 0.62), al('#06182a', 0)); c.fillRect(0, 0, 900, H); GR(c, 0.06);
};

export const U0050PowerMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
