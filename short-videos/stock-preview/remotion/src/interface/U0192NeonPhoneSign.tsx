import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Papan neon bentuk telefon berkedip pada dinding. Teknik: neon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#101c22', '#0b1318'); const g1 = 0.85 + 0.15 * os(t, 2), sq = (a: number, b: number) => kf(t, [[0, 0.07], [a, 0.07], [a + 0.015, 0.8], [a + 0.025, 0.2], [a + 0.04, 1], [b, 1], [b + 0.03, 0.07]]), hh = sq(0.1, 0.9), cc = sq(0.25, 0.9), ar = A(3, (i) => 0.12 + 0.88 * Math.exp(-(((fr(t * 4 - i * 0.16 + 0.5) - 0.5) / 0.16) ** 2))); A(13, (j) => A(13, (i) => { const x = i * 168 - (j % 2) * 84, y = j * 86, d1 = Math.hypot(x + 80 - 640, y + 40 - 540), d2 = Math.hypot(x + 80 - 950, y + 40 - 320), g = Math.exp(-((d1 / 480) ** 2)) * g1, p = Math.exp(-((d2 / 330) ** 2)) * cc; R(c, x + 3, y + 3, 162, 80, 6, mx(mx(mx('#14252c', '#1b3038', fr(i * 0.37 + j * 0.61)), '#2f9a78', g * 0.42), '#c03f8a', p * 0.4)); R(c, x + 8, y + 7, 150, 4, 2, al('#ffffff', 0.05 + 0.1 * g + 0.08 * p)); }));
  const nb = (d: () => void, k: string, o: number, w = 13) => { c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.save(); c.translate(12, 18); d(); c.restore(); c.strokeStyle = al('#000000', 0.4); c.lineWidth = w; c.stroke(); c.beginPath(); d(); c.strokeStyle = mx('#3a4a50', k, 0.3); c.lineWidth = w; c.stroke(); [[w * 6.5, 0.05], [w * 4.4, 0.08], [w * 2.9, 0.13], [w * 1.9, 0.26]].forEach((q) => { c.strokeStyle = al(k, q[1] * o); c.lineWidth = q[0]; c.stroke(); }); c.strokeStyle = al(k, o); c.lineWidth = w; c.stroke(); c.strokeStyle = al('#ffffff', 0.85 * o); c.lineWidth = w * 0.42; c.stroke(); }; const X = 640, Y = 540, G = '#35ffa0', Pk = '#ff4fa8';
  GL(c, X, Y, 620, G, 0.2 * g1); GL(c, 960, 320, 430, Pk, 0.24 * cc); nb(() => c.roundRect(X - 210, Y - 390, 420, 780, 76), G, g1, 16); nb(() => { c.moveTo(X - 46, Y - 340); c.lineTo(X + 46, Y - 340); }, G, g1, 11); nb(() => { c.moveTo(X - 60, Y + 340); c.lineTo(X + 60, Y + 340); }, G, g1, 11); nb(() => { c.moveTo(X, Y - 20); c.bezierCurveTo(X - 150, Y - 120, X - 110, Y - 270, X, Y - 190); c.bezierCurveTo(X + 110, Y - 270, X + 150, Y - 120, X, Y - 20); }, Pk, hh, 13); A(3, (i) => nb(() => { c.moveTo(X - 62, Y + 50 + i * 58); c.lineTo(X, Y + 104 + i * 58); c.lineTo(X + 62, Y + 50 + i * 58); }, '#7fe8ff', ar[i], 12)); nb(() => { c.moveTo(900, 440); c.lineTo(884, 520); c.lineTo(966, 440); c.lineTo(1090, 440); c.arcTo(1140, 440, 1140, 390, 50); c.lineTo(1140, 260); c.arcTo(1140, 210, 1090, 210, 50); c.lineTo(912, 210); c.arcTo(862, 210, 862, 260, 50); c.lineTo(862, 390); c.arcTo(862, 440, 900, 440, 42); }, Pk, cc, 13); A(3, (i) => nb(() => c.arc(935 + i * 66, 325, 13, 0, TAU), '#fff08a', cc * (0.25 + 0.75 * os(t, 5, i * 0.25)), 9)); [[X - 210, 300], [X + 210, 760], [X - 210, 800], [1140, 300]].forEach(([x, y]) => { R(c, x - 15, y - 9, 30, 18, 5, '#26363c'); }); SM(c, [[X + 60, Y + 390], [X + 120, 990], [X + 100, 1100]], false, null, '#05090b', 9); GR(c, 0.06);
};

export const U0192NeonPhoneSign: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.35) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
