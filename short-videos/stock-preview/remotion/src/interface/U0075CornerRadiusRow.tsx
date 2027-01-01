import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Petak berubah bucu tajam hingga bulat berturut. Teknik: seni kinetik minimal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#fff0e8', '#ffdccd'); R(c, 0, 800, W, 280, 0, LG(c, 0, 800, 0, H, '#f9c9b6', '#ffe2d6')); const n = 7;
  A(n, (i) => { const p = os(t, 1, -i * 0.09), e = sm(p), s = 190, x = 135 + i * 275, r = e * s / 2, y = 800 - s / 2 - 96 * Math.sin(Math.PI * sm(p, 0.25, 0.95)) * 0, ro = e * Math.PI / 2, k = mx('#ff6a4d', '#3a2f9c', e), by = 800 - (s / 2) * (1 - e) - (s / 2) * e - 60 * Math.sin(Math.PI * e); void y; SE(c, x + 20, 812, 130, 20, 0.34 - 0.14 * Math.sin(Math.PI * e), '#7a2a1a'); T(c, x, 1000 + (800 - by - s / 2) * 0.3, 0, 1, () => OP(c, 0.1, () => R(c, -s / 2, -s / 2, s, s, r, k)), -0.6); T(c, x, by, ro, 1, () => { R(c, -s / 2, -s / 2, s, s, r, LG(c, -s / 2, -s / 2, s / 2, s / 2, mx(k, '#ffffff', 0.28), k, mx(k, '#000000', 0.15))); }); const q = s / 2, cx = x + q, cy = by - q; if (e < 0.97) { c.setLineDash([7, 7]); L(c, [[cx - r, cy], [cx, cy], [cx, cy + r]], al('#3a2f9c', 0.5), 3); c.setLineDash([]); } C(c, x + q - r, by - q + r, 7, '#ffffff', '#3a2f9c', 3); if (r > 12) L(c, [[x + q - r, by - q + r], [x + q - r + r * 0.707, by - q + r - r * 0.707]], al('#ffffff', 0.9), 3);
    R(c, x - 60, 890, 120, 10, 5, al('#ffffff', 0.8)); R(c, x - 60, 890, 120 * e + 1, 10, 5, k); }); R(c, 135 - 95, 250, 420, 30, 15, '#3a2f9c'); R(c, 40, 306, 280, 16, 8, al('#3a2f9c', 0.35)); GR(c, 0.04);
};

export const U0075CornerRadiusRow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
