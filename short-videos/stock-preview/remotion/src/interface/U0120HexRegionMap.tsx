import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Peta wilayah jubin heks naik ikut nilai. Teknik: 3D unjuran canvas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const CM = (cx: number, cy: number, rx: number, ry: number, D: number, F: number) => (x: number, y: number, z: number): Pt => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = z * Math.cos(ry) - x * Math.sin(ry), e = y * Math.cos(rx) - b * Math.sin(rx), d = b * Math.cos(rx) + y * Math.sin(rx) + D, s = F / d; return [cx + a * s, cy + e * s, d, s]; };

const IN = (() => { const o: number[][] = []; for (let r = -7; r <= 7; r++) for (let q = -11; q <= 11; q++) { const x = (q + (Math.abs(r) % 2) / 2) * 1.732, y = r * 1.5, a = Math.atan2(y, x), d = Math.hypot(x / 1.45, y * 1.05), e = 8.2 + 1.5 * Math.sin(a * 3 + 1) + 1.1 * Math.sin(a * 5 + 2.2); if (d < e) o.push([x, y, e - d]); } return o.sort((a, b) => a[1] - b[1]); })();
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#eef5fc', '#dce9f6', '#c3d8ee'); c.fillRect(0, 0, W, H); GL(c, 1500, 120, 900, '#ffffff', 0.9); const q = CM(830, 560, 0.86, 0.16 * sn(t), 2300, 2150), S = 43, KH = ['#d6ecfb', '#9fd0f2', '#5fa8e6', '#2f74cc', '#1c3f9a', '#171f66'], hc = (v: number) => { const a = cl(v) * 4.999, i = Math.floor(a); return mx(KH[i], KH[i + 1], a - i); }; for (let i = 0; i < 7; i++) { const u = fr(t + i / 7), p = A(60, (k) => { const a = (k / 60) * TAU, r = (9.3 + u * 7) * S + 40 * Math.sin(a * 3 + 1) + 30 * Math.sin(a * 5 + 2.2); const z = q(Math.cos(a) * r * 1.4, 0, Math.sin(a) * r * 0.95); return [z[0], z[1]]; }); SM(c, p, true, null, al('#5fa8e6', 0.35 * (1 - u) * sm(u, 0, 0.1)), 4); }
  const cs = IN.map((h) => { const v = cl(0.5 + 0.34 * Math.sin(TAU * (t - Math.hypot(h[0] - 4, h[1] + 2) * 0.07)) + 0.26 * Math.sin(h[0] * 0.5 + TAU * t) * Math.cos(h[1] * 0.6)) * sm(h[2], 0, 3) + 0.05; const p = q(h[0] * S, 0, -h[1] * S); return {h, v, d: p[2]}; }).sort((a, b) => b.d - a.d); cs.forEach(({h, v}) => { const hh = v * 190 + 12, pt = (i: number, y: number) => { const a = Math.PI / 6 + (i * Math.PI) / 3, z = q(h[0] * S + Math.cos(a) * S * 0.94, -y, -h[1] * S + Math.sin(a) * S * 0.94); return [z[0], z[1]]; }, k = hc(v); A(6, (i) => { const a = pt(i, 0), b = pt((i + 1) % 6, 0); if (b[0] < a[0]) { const sh = (a[0] + b[0]) / 2 - q(h[0] * S, 0, -h[1] * S)[0]; P(c, [a, b, pt((i + 1) % 6, hh), pt(i, hh)], mx(k, '#0c1440', sh < -12 ? 0.18 : sh > 12 ? 0.5 : 0.33)); } }); const tp = A(6, (i) => pt(i, hh)); P(c, tp, k, mx(k, '#ffffff', 0.45), 2.5); });
  A(6, (i) => R(c, 1580, 760 - i * 54, 46, 46, 10, KH[i])); A(6, (i) => R(c, 1646, 776 - i * 54, 130 - i * 12, 13, 6, al('#1c3f9a', 0.28))); GR(c, 0.04);
};

export const U0120HexRegionMap: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
