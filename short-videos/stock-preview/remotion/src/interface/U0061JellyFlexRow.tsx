import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Kotak agar-agar meregang dan mengecut dalam satu baris fleksibel. Teknik: agar-agar lut cahaya. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#fff3ea', '#ffe0d2'); C(c, 300, 180, 420, al('#ffffff', 0.5)); P(c, [[0, 790], [W, 790], [W, H], [0, H]], LG(c, 0, 790, 0, H, '#f7cdbd', '#ffe5da')); SE(c, 960, 905, 860, 60, 0.3, '#a04a30');
  EL(c, 960, 872, 850, 62, al('#ffffff', 0.5)); EL(c, 960, 862, 850, 60, al('#ffffff', 0.65), '#ffffff', 6); EL(c, 960, 862, 700, 40, null, al('#e9b9a8', 0.5), 4);
  const K = ['#7ed321', '#ff4f8b', '#ff9a1f', '#2fc6d6'], n = 4, f = fr(t) * n, wt = A(n, (i) => 1 + 2.1 * Math.max(0, pulse(t, i / n + 0.1, 0.1))), tot = wt.reduce((a, b) => a + b, 0), fw = 1440 - 30 * 3; void f; let x = 240;
  K.forEach((k, i) => { const w = (wt[i] / tot) * fw, h = 250 + 110 * (1 - (wt[i] - 1) / 2.1), y = 866 - h, wb = (u: number, v: number) => 7 * Math.sin(TAU * (t * 8) + u * 3 + i * 1.3) * v + 5 * Math.sin(TAU * t * 5 + u * 5) * v, r = 46, p: Pt[] = []; const ad = (px: number, py: number) => { const v = (866 - py) / h; p.push([px + wb(py / 200, v * 0.9), py + wb(px / 180, v * 0.5)]); }; A(7, (q) => ad(x, 866 - r * 0.2 - (q / 6) * (h - r * 1.2))); ad(x + r * 0.3, y + r * 0.3); A(7, (q) => ad(x + r + (q / 6) * (w - 2 * r), y)); ad(x + w - r * 0.3, y + r * 0.3); A(7, (q) => ad(x + w, y + r + (q / 6) * (h - r * 1.2))); ad(x + w - 14, 866); ad(x + 14, 866);
    SE(c, x + w / 2 + 20, 872, w * 0.62, 26, 0.5, mx(k, '#3a1010', 0.3)); SM(c, p, true, LG(c, x, y, x + w * 0.4, 866, al(mx(k, '#ffffff', 0.5), 0.72), al(k, 0.72), al(mx(k, '#3a0a10', 0.15), 0.85))); CP(c, () => p.forEach((q, m) => (m ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))), () => { const q = wb(1, 0.6); R(c, x + 34 + q, y + 42, w - 68, h - 84, 30, al('#ffffff', 0.13)); R(c, x + 56 + q, y + 74, Math.max(10, (w - 112) * 0.7), 24, 12, al('#ffffff', 0.75)); R(c, x + 56 + q, y + 114, Math.max(10, (w - 112) * 0.45), 16, 8, al('#ffffff', 0.5)); GL(c, x + w * 0.5, 866, w * 0.6, mx(k, '#ffffff', 0.6), 0.6); A(7, (m) => C(c, x + 30 + ((m * 97 + i * 31) % Math.max(1, w - 60)), y + 130 + ((m * 53) % (h - 150)), 4 + (m % 3) * 3, al('#ffffff', 0.35))); }); SM(c, p, true, null, al('#ffffff', 0.55), 5); SM(c, p.slice(3, 11).map((v) => [v[0] + 16, v[1] + 16]), false, null, al('#ffffff', 0.8), 10); x += w + 30; }); GR(c, 0.03);
};

export const U0061JellyFlexRow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
