import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Plot kontur topografi mengalir. Teknik: line art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#e6ebdc', '#d5dec8', '#c3d0b5'); c.fillRect(0, 0, W, H); const S = 24, nx = 81, ny = 46, a = TAU * t, f = (x: number, y: number) => 1.05 * Math.exp(-(((x - 620 - 110 * Math.cos(a)) / 430) ** 2 + ((y - 470 - 60 * Math.sin(a)) / 300) ** 2)) + 0.85 * Math.exp(-(((x - 1330 + 90 * Math.sin(a)) / 380) ** 2 + ((y - 760 + 70 * Math.cos(a)) / 250) ** 2)) + 0.5 * Math.exp(-(((x - 1620) / 300) ** 2 + ((y - 180 + 40 * Math.sin(a)) / 210) ** 2)) + 0.1 * Math.sin(x * 0.0045 + a) + 0.1 * Math.cos(y * 0.007 - a) + 0.06 * Math.sin((x + y) * 0.006 + a * 2), v = new Float32Array(nx * ny); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[j * nx + i] = f(i * S, j * S);
  const iso = (l: number, k: string, w: number) => { c.beginPath(); for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const q = [v[j * nx + i] - l, v[j * nx + i + 1] - l, v[(j + 1) * nx + i + 1] - l, v[(j + 1) * nx + i] - l], e = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], o: Pt[] = []; for (let s = 0; s < 4; s++) { const n = (s + 1) % 4; if (q[s] > 0 !== q[n] > 0) { const u = q[s] / (q[s] - q[n]); o.push([lp(e[s][0], e[n][0], u) * S, lp(e[s][1], e[n][1], u) * S]); } } for (let s = 0; s + 1 < o.length; s += 2) { c.moveTo(o[s][0], o[s][1]); c.lineTo(o[s + 1][0], o[s + 1][1]); } } c.strokeStyle = k; c.lineWidth = w; c.stroke(); };
  for (let i = 0; i < 26; i++) { const l = -0.18 + i * 0.05, big = i % 5 === 0; iso(l, big ? al('#a8622f', 0.85) : al('#5f7350', 0.5 + 0.2 * (i / 26)), big ? 5 : 2.6); } const hl = -0.1 + 1.1 * os(t); iso(hl, al('#d98a4a', 0.22), 18); iso(hl, '#d98a4a', 5);
  [[620 + 110 * Math.cos(a), 470 + 60 * Math.sin(a)], [1330 - 90 * Math.sin(a), 760 - 70 * Math.cos(a)]].forEach((p) => { P(c, [[p[0], p[1] - 22], [p[0] + 20, p[1] + 14], [p[0] - 20, p[1] + 14]], '#a8622f'); R(c, p[0] + 32, p[1] - 8, 70, 12, 6, al('#a8622f', 0.6)); }); GR(c, 0.08);
};

export const U0131ContourLines: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
