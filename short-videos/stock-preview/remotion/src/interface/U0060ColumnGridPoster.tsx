import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Grid dua belas lajur menyala, blok ikut lajur. Teknik: poster Swiss. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const LY = [[[0, 8, 0, 3], [8, 4, 0, 2], [8, 4, 2, 3], [0, 4, 3, 2], [4, 4, 3, 2]], [[0, 5, 0, 2], [5, 7, 0, 3], [0, 5, 2, 3], [5, 3, 3, 2], [8, 4, 3, 2]], [[0, 12, 0, 1], [0, 3, 1, 4], [3, 6, 1, 4], [9, 3, 1, 2], [9, 3, 3, 2]], [[0, 6, 0, 2], [6, 6, 0, 2], [0, 4, 2, 3], [4, 4, 2, 3], [8, 4, 2, 3]]], KB = ['#e2231a', '#141414', '#c9c4ba', '#141414', '#e2231a'];
const draw = (c: Ctx, t: number) => {
  BG(c, '#f5f2ec'); const x0 = 120, y0 = 90, w = 1680, g = 20, cw = (w - g * 11) / 12, rh = 148, n = 4, f = fr(t) * n, i0 = Math.floor(f), u = f - i0, a = LY[i0], b = LY[(i0 + 1) % n], v = (k: number) => sm(u, 0.4 + k * 0.05, 0.75 + k * 0.05);
  A(12, (i) => { const gl = Math.exp(-(((i - (fr(t * n) * 17 - 2.5)) / 1.5) ** 2)); R(c, x0 + i * (cw + g), 0, cw, H, 0, mx('#f0e7dd', '#ffb7ae', gl * 0.9)); });
  a.forEach((q, k) => { const z = q.map((e, m) => lp(e, b[k][m], v(k))), x = x0 + z[0] * (cw + g), y = y0 + z[2] * (rh + g), ww = z[1] * cw + (z[1] - 1) * g, hh = z[3] * rh + (z[3] - 1) * g; R(c, x, y, ww, hh, 0, KB[k]); if (k === 0) { C(c, x + hh * 0.5, y + hh * 0.5, hh * 0.32, '#f5f2ec'); } if (k === 1) CP(c, () => c.rect(x, y, ww, hh), () => A(14, (m) => L(c, [[x + m * 64 - 240, y + hh], [x + m * 64 + hh - 240, y]], '#f5f2ec', 12))); if (k === 2) A(Math.max(1, Math.floor((hh - 50) / 34)), (m) => R(c, x + 24, y + 28 + m * 34, Math.max(20, (ww - 48) * (1 - (m % 4) * 0.13)), 12, 0, '#8f8a80')); if (k === 3) P(c, [[x, y + hh], [x + ww, y + hh], [x + ww, y]], '#e2231a'); if (k === 4) C(c, x + ww, y + hh, Math.min(ww, hh) * 0.62, '#141414'); if (k === 4) { R(c, x + ww, y, 400, hh + 400, 0, '#f5f2ec'); R(c, x, y + hh, ww + 400, 300, 0, '#f5f2ec'); } });
  A(12, (i) => R(c, x0 + i * (cw + g), 940, cw, H - 940, 0, '#f0e7dd')); R(c, x0, 965, 430, 26, 0, '#141414'); R(c, x0, 1010, 260, 14, 0, '#8f8a80'); A(12, (i) => { const on = a.some((q, k) => k === 0 && i >= lp(q[0], b[0][0], v(0)) - 0.5 && i < lp(q[0] + q[1], b[0][0] + b[0][1], v(0)) - 0.5); R(c, x0 + i * (cw + g), 52, cw, 9, 0, on ? '#e2231a' : '#141414'); }); GR(c, 0.06);
};

export const U0060ColumnGridPoster: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
