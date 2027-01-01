import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Takungan air sebagai komputer: riak dari beberapa titik bertindih. Teknik: simulasi air. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const DRP = [[0.22, 0.3, 0], [0.7, 0.22, 0.31], [0.48, 0.66, 0.55], [0.86, 0.74, 0.78], [0.12, 0.8, 0.66]]; let cw: HTMLCanvasElement | null = null; const GW = 960, GH = 540;

const draw = (c: Ctx, t: number) => {
  if (!cw) { cw = document.createElement('canvas'); cw.width = GW; cw.height = GH; } const g = cw.getContext('2d')!, im = g.createImageData(GW, GH), d = im.data, hh = new Float32Array((GW + 2) * (GH + 2)); const ds = DRP.flatMap(([x, y, p]) => [0, 1, 2].map((k) => { const a = (fr(t * 2 + p) + k) * 0.5; return [x * GW, y * GH, a]; }));
  for (let y = 0; y < GH + 2; y++) for (let x = 0; x < GW + 2; x++) { let h = 0.16 * Math.sin(x * 0.045 + y * 0.03 + TAU * t) + 0.13 * Math.sin(x * 0.03 - y * 0.06 - TAU * t) + 0.07 * Math.sin(x * 0.11 + y * 0.07 - TAU * t * 2); for (const q of ds) { const r = Math.hypot(x - q[0], y - q[1]), f = q[2] * 500, e = (r - f) / 21; if (e > 3 || e < -6) continue; h += Math.cos(e * 3.1) * Math.exp(-(e > 0 ? e * e : e * e * 0.16)) * Math.exp(-q[2] * 1.5) * Math.min(1, q[2] * 14) * (1 - q[2] / 1.5) * 3.4; } hh[y * (GW + 2) + x] = h; }
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const k = (y + 1) * (GW + 2) + x + 1, dx = hh[k + 1] - hh[k - 1], dy = hh[k + GW + 2] - hh[k - GW - 2], l = -dx * 0.75 - dy * 0.85, sp = Math.pow(Math.max(0, l * 1.5), 2.2), ca = Math.max(0, hh[k] * 0.5), m = 0.5 + 0.5 * (x / GW) * (1 - y / GH), i = (y * GW + x) * 4; d[i] = 8 + 22 * m + l * 60 + sp * 255 + ca * 26; d[i + 1] = 62 + 46 * m + l * 105 + sp * 190 + ca * 60; d[i + 2] = 112 + 56 * m + l * 120 + sp * 90 + ca * 66; d[i + 3] = 255; } g.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(cw, 0, 0, W, H);
  for (const [x, y, p] of DRP) { const u = fr(t * 2 + p); if (u > 0.86) { const v = (u - 0.86) / 0.14; C(c, x * W, y * H - (1 - v) * 90, 10 + 20 * (1 - v), RG(c, x * W - 6, y * H - (1 - v) * 90 - 8, 34, '#ffffff', '#9fe0ffcc', '#2f8ac044')); E(c, x * W, y * H, 22 * v, 14 * v, 0, '#02203a55'); } G(c, x * W, y * H, 120, '#fff0c0', 0.7 * Math.exp(-u * 16) * sm(u * 40)); } const v = c.createRadialGradient(1100, 420, 420, 960, 540, 1180); v.addColorStop(0, '#00000000'); v.addColorStop(1, '#01142488'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};

export const Z0086RippleReservoir: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
