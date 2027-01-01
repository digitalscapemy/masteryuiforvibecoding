import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App transit, tren melintas menembusi skrin telefon. Teknik: konstruktivis geometri. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));

const draw = (c: Ctx, t: number) => {
  BG(c, '#efe3c6'); A(12, (i) => { const a = -0.05 + i * 0.13; P(c, [[1900, -60], [1900 - Math.cos(a) * 2600, -60 + Math.sin(a) * 2600], [1900 - Math.cos(a + 0.065) * 2600, -60 + Math.sin(a + 0.065) * 2600]], '#e5d3a8'); }); C(c, 360, 300, 190, '#d9a72a'); P(c, [[0, 930], [W, 850], [W, H], [0, H]], '#1c1a18'); A(9, (i) => { const x = W + 200 - fr(i / 9 + t * 2) * 2500; P(c, [[x, 1000 - x * 0.02], [x + 150, 997 - x * 0.02], [x + 130, 1016 - x * 0.02], [x - 20, 1019 - x * 0.02]], '#efe3c6'); }); const X = 960, sk = -0.042;
  T(c, X, 480, sk, 1, () => { const L0 = 3000, off = fr(t) * (L0 + 2760) - 1380 - L0, n = 6, cw = 500, trn = () => { for (let i = 0; i < n; i++) { const x = off + i * cw, hd = i === n - 1; if (x > 1500 || x + cw + 260 < -1500) continue; P(c, hd ? [[x, -130], [x + cw - 120, -130], [x + cw + 40, -60], [x + cw + 190, 60], [x + cw + 200, 130], [x, 130]] : [[x, -130], [x + cw - 14, -130], [x + cw - 14, 130], [x, 130]], '#c8261c'); P(c, hd ? [[x, 50], [x + cw + 184, 50], [x + cw + 200, 130], [x, 130]] : [[x, 50], [x + cw - 14, 50], [x + cw - 14, 130], [x, 130]], '#1c1a18'); R(c, x, 30, cw + (hd ? 155 : -14), 15, 0, '#efe3c6'); R(c, x, -130, hd ? cw - 120 : cw - 14, 24, 0, '#8f1a14'); A(hd ? 3 : 4, (k) => P(c, [[x + 40 + k * 112, -80], [x + 124 + k * 112, -80], [x + 124 + k * 112, -10], [x + 40 + k * 112, -10]], k % 2 ? '#f2c94a' : '#efe3c6')); if (hd) P(c, [[x + cw - 110, -92], [x + cw + 22, -44], [x + cw + 108, 16], [x + cw - 110, 16]], '#f2c94a'); A(3, (k) => { const wx = x + 80 + k * 160; C(c, wx, 140, 40, '#efe3c6'); C(c, wx, 140, 29, '#1c1a18'); const a = t * TAU * 12; L(c, [[wx - Math.cos(a) * 26, 140 - Math.sin(a) * 26], [wx + Math.cos(a) * 26, 140 + Math.sin(a) * 26]], '#c8261c', 9); }); } };
    const pw = 400, pt0 = -430, pb = 440; CP(c, () => c.rect(-2000, -700, 2000 - pw / 2 + 60, 1500), trn); P(c, [[pw / 2 + 60, pt0 + 46], [pw / 2 + 130, pt0 + 96], [pw / 2 + 130, pb + 40], [pw / 2 + 60, pb]], '#8a7a54'); R(c, -pw / 2 - 40, pt0, pw + 100, pb - pt0, 70, '#1c1a18'); R(c, -pw / 2 - 10, pt0 + 34, pw + 40, pb - pt0 - 68, 44, '#f4ecd6'); CP(c, () => c.roundRect(-pw / 2 - 10, pt0 + 34, pw + 40, pb - pt0 - 68, 44), () => { P(c, [[-300, -260], [320, -310], [320, -190], [-300, -140]], '#d9a72a'); R(c, -160, pt0 + 72, 200, 26, 0, '#1c1a18'); R(c, -160, pt0 + 110, 120, 14, 0, '#c8261c'); R(c, -160, 250, 350, 76, 0, '#c8261c'); R(c, -60, 282, 150, 13, 0, '#f4ecd6'); A(18, (i) => R(c, -160 + i * 20, 346, (i * 7) % 3 === 0 ? 13 : 6, 34, 0, '#1c1a18')); A(6, (i) => C(c, -150 + i * 64, 205, 12, (i <= fr(t) * 6 && fr(t) < 0.96) || i === 0 ? '#c8261c' : '#cdbf98')); }); CP(c, () => c.rect(-pw / 2 + 60, -700, 2600, 1500), trn); });
  TX(c, 80, 110, [330, 210], '#1c1a18', 24, 52); GR(c, 0.15);
};

export const U0175TransitPassApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.5) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
