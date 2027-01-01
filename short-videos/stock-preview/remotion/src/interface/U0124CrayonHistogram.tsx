import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Histogram daripada krayon naik turun dalam kotak. Teknik: claymation. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const KC = ['#e8453c', '#f0702f', '#f7a62b', '#f7d23a', '#a6cf45', '#4fae5a', '#35a99a', '#3b93d6', '#3f63c4', '#6d4fc0', '#a552b8', '#df5b96'];
const draw = (c: Ctx, t0: number) => {
  const t = Math.floor(t0 * 150 + 1e-6) / 150; BG(c, '#fdf3e0', '#f7e3c4'); P(c, [[0, 800], [W, 800], [W, H], [0, H]], LG(c, 0, 800, 0, H, '#e5c08f', '#f3d9b0')); GL(c, 420, 60, 1100, '#ffffff', 0.8); SE(c, 1000, 985, 840, 60, 0.45, '#6b431a'); const x0 = 300, w = 112; R(c, x0 - 60, 610, 1464, 120, 20, '#3686b8'); R(c, x0 - 40, 640, 1424, 120, 10, '#1c4a6b');
  KC.forEach((k, i) => { const v = Math.exp(-(((i - 5.5) / 3.1) ** 2)), h = 130 + 380 * v * (0.72 + 0.28 * sn(t, 2, i * 0.09)) + 50 * sn(t, 1, i * 0.19), sq = 1 + 0.03 * sn(t, 4, i * 0.15), x = x0 + i * 113 + 4, y = 760 - h, r = 0.02 * sn(t, 2, i * 0.3); T(c, x + w / 2, 760, r, 1, () => { const hw = w / 2 - 6; const yy = -h; P(c, [[-hw * 0.36, yy - 92], [hw * 0.36, yy - 92], [hw * 0.92, yy], [-hw * 0.92, yy]], LG(c, -hw, 0, hw, 0, mx(k, '#ffffff', 0.35), k, mx(k, '#3a0a00', 0.3))); EL(c, 0, yy - 92, hw * 0.36, 9, mx(k, '#ffffff', 0.3)); R(c, -hw, yy - 4, hw * 2, h + 60, [12, 12, 0, 0], LG(c, -hw, 0, hw, 0, mx(k, '#ffffff', 0.3), k, mx(k, '#3a0a00', 0.28))); R(c, -hw, yy + 22, hw * 2, h, 0, LG(c, -hw, 0, hw, 0, mx(k, '#ffffff', 0.55), mx(k, '#ffffff', 0.16), mx(k, '#3a0a00', 0.18))); L(c, A(9, (q) => [-hw + (q * hw) / 4, yy + 52 + (q % 2) * 14]), al('#ffffff', 0.7), 6); A(5, (q) => AR(c, -hw + 14 + ((q * 29) % 70), yy + 30 + ((q * 71) % 160), 14, q, q + 1.2, al('#ffffff', 0.12), 3)); R(c, -hw + 8, yy + 2, 10, h, 5, al('#ffffff', 0.35)); }, sq); });
  R(c, x0 - 70, 740, 1484, 232, 26, LG(c, 0, 740, 0, 972, '#8fcdee', '#55a8d8', '#3686b8')); R(c, x0 - 70, 740, 1484, 26, [26, 26, 0, 0], al('#ffffff', 0.35)); A(30, (i) => AR(c, x0 - 40 + ((i * 173) % 1420), 780 + ((i * 61) % 170), 16 + (i % 4) * 6, i, i + 1.3, al(i % 2 ? '#ffffff' : '#7a4a00', 0.08), 4)); R(c, x0 + 40, 820, 1264, 92, 46, '#fff6dc'); A(12, (i) => C(c, x0 + 84 + i * 107, 866, 20, KC[i])); GR(c, 0.06);
};

export const U0124CrayonHistogram: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
