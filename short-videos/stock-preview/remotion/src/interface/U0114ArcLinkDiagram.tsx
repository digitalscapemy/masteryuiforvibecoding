import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Rajah lengkok menyambung titik atas satu garis. Teknik: infografik geometri. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const ND = A(15, (i) => 190 + i * 110), AK = [[0, 6, 0], [1, 4, 1], [2, 11, 2], [3, 8, 3], [4, 13, 4], [5, 9, 0], [0, 14, 1], [6, 10, 2], [7, 12, 3], [8, 14, 4], [2, 5, 3], [9, 12, 0], [1, 9, 4], [10, 13, 1], [3, 6, 2]], KA = ['#ef5b4a', '#f2a63a', '#2f9a8f', '#3d6fc9', '#a25bb8'];
const draw = (c: Ctx, t: number) => {
  BG(c, '#fbf4e4', '#f3e8cf'); A(20, (i) => L(c, [[0, 50 + i * 54], [W, 50 + i * 54]], al('#8a7a58', 0.05), 2)); const Y = 760, hv = Math.floor(fr(t) * 5), hu = fr(fr(t) * 5), hl = (k: number) => (k === hv ? Math.sin(Math.PI * hu) : 0);
  AK.forEach((a, i) => { const x0 = ND[a[0]], x1 = ND[a[1]], m = (x0 + x1) / 2, r = (x1 - x0) / 2, ry = r * 0.88, h = hl(a[2]), k = KA[a[2]], w = 7 + (i % 4) * 4; c.beginPath(); c.ellipse(m, Y, r, ry, 0, Math.PI, TAU); c.strokeStyle = al(k, 0.3 + 0.65 * h); c.lineWidth = w + 5 * h; c.stroke(); A(2, (q) => { const u = fr(t * 2 + i * 0.17 + q / 2), e = sm(u), an = Math.PI + e * Math.PI, s = Math.sin(Math.PI * u) ** 0.4; A(6, (z) => { const e2 = sm(Math.max(0, u - z * 0.012)), b = Math.PI + e2 * Math.PI; C(c, m + Math.cos(b) * r, Y + Math.sin(b) * ry, (w * 0.5 + 6) * s * (1 - z / 7), al(k, 0.22)); }); C(c, m + Math.cos(an) * r, Y + Math.sin(an) * ry, (w * 0.5 + 6) * s, '#ffffff', k, 5 * s); }); });
  L(c, [[120, Y], [1800, Y]], '#3a3428', 6); ND.forEach((x, i) => { const g = AK.reduce((a, l) => (l[0] === i || l[1] === i ? Math.max(a, hl(l[2])) : a), 0), dg = AK.filter((l) => l[0] === i || l[1] === i), k = dg.length ? KA[dg[0][2]] : '#3a3428', r = 15 + dg.length * 4; C(c, x + 4, Y + 7, r, al('#3a3428', 0.25)); C(c, x, Y, r + 5 * g, k); C(c, x, Y, r * 0.45, '#fffaf0'); R(c, x - 28, Y + 54, 56, 11, 5, mx('#cbbd9c', k, g)); R(c, x - 18, Y + 74, 36, 8, 4, al('#cbbd9c', 0.6)); const bh = 20 + dg.length * 16 + 12 * sn(t, 2, i * 0.13); R(c, x - 13, Y + 100, 26, bh, 6, al(k, 0.35 + 0.5 * g)); }); GR(c, 0.06);
};

export const U0114ArcLinkDiagram: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
