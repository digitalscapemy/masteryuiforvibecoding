import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Panel konkrit timbul maju mundur membentuk layout. Teknik: konkrit brutalis. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const PN = [[0, 0, 7, 1], [0, 1, 4, 3], [4, 1, 3, 1], [4, 2, 3, 2], [0, 4, 2, 2], [2, 4, 2, 2], [4, 4, 3, 1], [4, 5, 3, 1], [7, 0, 4, 6]], r0 = mulberry32(64), HL = A(700, () => [r0(), r0(), 1 + r0() * 4, r0()]);
const draw = (c: Ctx, t: number) => {
  const u = 180; c.fillStyle = '#6f6a66'; c.fillRect(0, 0, W, H); const sh = 0.75 + 0.3 * sn(t); const D = PN.map((_, i) => (i === 8 ? 0.15 : 0.15 + 0.85 * sm(0.5 + 0.5 * sn(t, 1, i * 0.137 + 0.1), 0.15, 0.85)));
  PN.map((p, i) => i).sort((a, b) => D[a] - D[b]).forEach((i) => { const [x0, y0, w0, h0] = PN[i], x = x0 * u - 20, y = y0 * u, w = w0 * u, h = h0 * u, d = D[i], g = 5; const sx = d * 120 * sh, sy = d * 78; if (i < 8) P(c, [[x + w - g, y + g], [x + w - g + sx, y + g + sy], [x + w - g + sx, y + h - g + sy], [x + g + sx, y + h - g + sy], [x + g, y + h - g]], al('#2f3b55', 0.42)); const lt = mx('#b9b2ab', '#ddd5cb', d); R(c, x + g, y + g, w - g * 2, h - g * 2, 3, LG(c, x, y, x + w, y + h, mx(lt, '#ffffff', 0.12), lt, mx(lt, '#5a5350', 0.16))); CP(c, () => c.rect(x + g, y + g, w - g * 2, h - g * 2), () => { HL.slice(i * 70, i * 70 + Math.min(70, Math.round(w0 * h0 * 6))).forEach((q) => { const hx0 = x + q[0] * w, hy = y + q[1] * h; C(c, hx0, hy, q[2], al('#5a5350', 0.5)); C(c, hx0 + 1, hy + 1.5, q[2] * 0.7, al('#ffffff', 0.35)); }); A(Math.ceil(h / 60), (k) => L(c, [[x, y + k * 60 + 20], [x + w, y + k * 60 + 20]], al('#5a5350', 0.07), 3)); for (const a of [0.14, 0.86]) for (const b of [0.2, 0.8]) if (w0 > 1 && h0 > 1 && i < 8) { C(c, x + w * a, y + h * b, 10, '#8a827c'); C(c, x + w * a + 2, y + h * b + 3, 7, '#a69e96'); } }); L(c, [[x + g, y + h - g], [x + g, y + g], [x + w - g, y + g]], al('#fff6e4', 0.35 + 0.5 * d), 3 + d * 4); L(c, [[x + g, y + h - g], [x + w - g, y + h - g], [x + w - g, y + g]], al('#3a3638', 0.35 + 0.35 * d), 3 + d * 5); });
  c.fillStyle = LG(c, 0, 0, W, H, al('#ffdba8', 0.3), al('#ffdba8', 0.04), al('#2f3b55', 0.22)); c.fillRect(0, 0, W, H); GR(c, 0.11);
};

export const U0100ConcreteRelief: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
