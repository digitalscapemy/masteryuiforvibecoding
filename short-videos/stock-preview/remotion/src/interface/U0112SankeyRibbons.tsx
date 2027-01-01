import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Aliran Sankey reben lebar dengan zarah mengalir. Teknik: aliran gradien. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const NL = [[0, 210, '#22d3c5'], [0, 170, '#7c6bff'], [0, 130, '#ff7a6b']], NR = [[150, '#ffd166'], [190, '#4fa3ff'], [90, '#ff7ab8'], [80, '#7fe08a']], LKS = [[0, 0, 90], [0, 1, 80], [0, 2, 40], [1, 1, 70], [1, 0, 60], [1, 3, 40], [2, 1, 40], [2, 2, 50], [2, 3, 40]];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#10162c', '#0c1122', '#171030'); c.fillRect(0, 0, W, H); GL(c, 960, 640, 1000, '#4a3fa8', 0.22); const w = LKS.map((l, i) => l[2] * (1 + 0.32 * sn(t, 1, i * 0.21))), x0 = 200, x1 = 1680, lh = [0, 1, 2].map((k) => LKS.reduce((a, l, i) => a + (l[0] === k ? w[i] : 0), 0)), rh = [0, 1, 2, 3].map((k) => LKS.reduce((a, l, i) => a + (l[1] === k ? w[i] : 0), 0)), ly = [0, 1, 2].map((k) => 250 + lh.slice(0, k).reduce((a, b) => a + b + 90, 0)), ry = [0, 1, 2, 3].map((k) => 240 + rh.slice(0, k).reduce((a, b) => a + b + 62, 0)), lo = [...ly], ro = [...ry];
  const E = LKS.map((l, i) => { const a = lo[l[0]], b = ro[l[1]]; lo[l[0]] += w[i]; ro[l[1]] += w[i]; return {a, b, w: w[i], l, i}; }), cv = (a: number, b: number, u: number) => lp(a, b, u * u * (3 - 2 * u));
  E.forEach((e) => { const k0 = NL[e.l[0]][2] as string, k1 = NR[e.l[1]][1] as string, wv = (u: number) => 7 * Math.sin(Math.PI * u) * sn(t, 2, u * 0.8 + e.i * 0.13), tp = A(49, (q) => [lp(x0, x1, q / 48), cv(e.a, e.b, q / 48) + wv(q / 48)]), bt = A(49, (q) => [lp(x1, x0, q / 48), cv(e.a + e.w, e.b + e.w, 1 - q / 48) + wv(1 - q / 48)]); P(c, [...tp, ...bt], LG(c, x0, 0, x1, 0, al(k0, 0.62), al(mx(k0, k1, 0.5), 0.34), al(k1, 0.62))); L(c, tp, al('#ffffff', 0.16), 2); A(Math.round(e.w / 7), (q) => { const u = fr(t * 2 + q * 0.618 + e.i * 0.37), o = 0.12 + ((q * 0.382) % 1) * 0.76, y = cv(e.a, e.b, u) + e.w * o + wv(u), u2 = Math.max(0, u - 0.03); L(c, [[lp(x0, x1, u2), cv(e.a, e.b, u2) + e.w * o + wv(u2)], [lp(x0, x1, u), y]], al('#ffffff', 0.55 * Math.sin(Math.PI * u)), 3.5); }); });
  lh.forEach((h, i) => { const k = NL[i][2] as string; GL(c, x0 - 14, ly[i] + h / 2, 130, k, 0.35); R(c, x0 - 30, ly[i], 30, h, 9, LG(c, 0, ly[i], 0, ly[i] + h, mx(k, '#ffffff', 0.4), k)); R(c, x0 - 150, ly[i] + h / 2 - 16, 96, 13, 6, al('#ffffff', 0.7)); R(c, x0 - 118, ly[i] + h / 2 + 8, 64, 9, 4, al('#ffffff', 0.25)); }); rh.forEach((h, i) => { const k = NR[i][1] as string; GL(c, x1 + 14, ry[i] + h / 2, 130, k, 0.35); R(c, x1, ry[i], 30, h, 9, LG(c, 0, ry[i], 0, ry[i] + h, mx(k, '#ffffff', 0.4), k)); R(c, x1 + 54, ry[i] + h / 2 - 16, 104, 13, 6, al('#ffffff', 0.7)); R(c, x1 + 54, ry[i] + h / 2 + 8, 60, 9, 4, al('#ffffff', 0.25)); }); GR(c, 0.04);
};

export const U0112SankeyRibbons: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
