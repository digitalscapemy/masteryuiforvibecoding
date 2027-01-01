import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Grid nisbah emas, lingkaran dilukis dan petak terisi. Teknik: geometri emas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const SQ: number[][] = []; (() => { let x = 150, y = 130, w = 1326.6, h = 820, d = 0; for (let i = 0; i < 9; i++) { const s = d % 2 ? w : h; if (d === 0) { SQ.push([x, y, s, x + s, y + s, Math.PI]); x += s; w -= s; } else if (d === 1) { SQ.push([x, y, s, x, y + s, Math.PI * 1.5]); y += s; h -= s; } else if (d === 2) { SQ.push([x + w - s, y, s, x + w - s, y, 0]); w -= s; } else { SQ.push([x, y + h - s, s, x + s, y + h - s, Math.PI / 2]); h -= s; } d = (d + 1) % 4; } })();
const draw = (c: Ctx, t: number) => {
  c.fillStyle = RG(c, 1100, 600, 1500, '#1c2c5c', '#101b3e', '#080e24'); c.fillRect(0, 0, W, H); const g = kf(t, [[0.03, 0], [0.5, 1], [0.72, 1], [0.97, 0]]) * 9, gd = (a: number) => al('#e8c46a', a); A(9, (i) => L(c, [[0, 120 + i * 105], [W, 120 + i * 105]], al('#8fa4e0', 0.04), 2));
  SQ.forEach((s, i) => { const v = cl(g - (8 - i)), gl = LG(c, s[0], s[1], s[0] + s[2], s[1] + s[2], '#f8e2a0', '#c9973f', '#8a611f'); if (v > 0) { OP(c, v * (0.1 + (i % 3) * 0.09), () => R(c, s[0], s[1], s[2], s[2], 0, gl)); CP(c, () => c.rect(s[0], s[1], s[2], s[2]), () => { const sw = fr(t * 2 - i * 0.07) * 3 - 1; P(c, [[s[0] + s[2] * sw, s[1]], [s[0] + s[2] * (sw + 0.25), s[1]], [s[0] + s[2] * (sw - 0.25), s[1] + s[2]], [s[0] + s[2] * (sw - 0.5), s[1] + s[2]]], al('#fff3c9', 0.12 * v)); }); } R(c, s[0], s[1], s[2], s[2], 0, null, gd(0.18 + 0.6 * v), 1.5 + 2 * v); });
  let e: Pt | null = null; for (let i = 8; i >= 0; i--) { const s = SQ[i], v = cl(g - (8 - i)); if (v > 0) { const a1 = s[5] + Math.PI / 2, a0 = s[5]; c.beginPath(); c.arc(s[3], s[4], s[2], a1 - (Math.PI / 2) * v, a1); c.strokeStyle = gd(0.16); c.lineWidth = 26; c.stroke(); c.strokeStyle = '#ffe9ad'; c.lineWidth = 7; c.stroke(); const q = a1 - (Math.PI / 2) * v; e = [s[3] + Math.cos(q) * s[2], s[4] + Math.sin(q) * s[2]]; void a0; } } if (e) { GL(c, e[0], e[1], 130, '#ffe9ad', 0.8); C(c, e[0], e[1], 13, '#fffbe8'); }
  A(5, (i) => C(c, 1690, 190 + i * 74, [30, 19, 12, 7, 4][i], null, gd(0.7), 3)); A(4, (i) => R(c, 1610, 660 + i * 50, [162, 100, 62, 38][i], 12, 6, gd(0.45))); GR(c, 0.06);
};

export const U0070GoldenSpiralGrid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.6) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
