import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Angkup vernier mengukur jarak antara kad. Teknik: logam realistik. */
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
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#3a3f47', '#2a2e35', '#1d2026'); c.fillRect(0, 0, W, H); A(49, (i) => L(c, [[i * 40, 0], [i * 40, H]], al('#ffffff', 0.03), 2)); A(28, (i) => L(c, [[0, i * 40], [W, i * 40]], al('#ffffff', 0.03), 2)); GL(c, 500, 100, 1100, '#ffffff', 0.13);
  const g = kf(t, [[0, 90], [0.14, 90], [0.34, 420], [0.44, 420], [0.6, 230], [0.7, 230], [0.9, 90]]), xl = 620, xr = xl + g, y0 = 470, h = 400; const card = (x: number, w: number, k: string, ic: string) => { SH(c, x + 6, y0 + 20, w, h, 34, 34, 0.5); R(c, x, y0, w, h, 34, LG(c, x, y0, x + w, y0 + h, '#ffffff', '#e9ebef')); R(c, x + 26, y0 + 26, w - 52, 190, 20, LG(c, x, y0, x + w, y0 + 200, mx(k, '#ffffff', 0.25), k)); IC(c, ic, x + w / 2, y0 + 121, 44, '#ffffff'); R(c, x + 30, y0 + 250, w * 0.55, 22, 11, '#3a3f47'); TX(c, x + 30, y0 + 292, [w - 90, w - 150], '#c9ced6', 13, 32); }; card(xl - 430, 430, '#f2b632', 'photo'); card(xr, 430, '#4f87e8', 'chat');
  R(c, xl, y0, g, h, 0, al('#ff5c7a', 0.2)); c.setLineDash([12, 10]); L(c, [[xl, y0 - 20], [xl, y0 + h + 90]], '#ff5c7a', 3); L(c, [[xr, y0 - 20], [xr, y0 + h + 90]], '#ff5c7a', 3); c.setLineDash([]); L(c, [[xl, y0 + h + 60], [xr, y0 + h + 60]], '#ff5c7a', 5); P(c, [[xl, y0 + h + 60], [xl + 20, y0 + h + 48], [xl + 20, y0 + h + 72]], '#ff5c7a'); P(c, [[xr, y0 + h + 60], [xr - 20, y0 + h + 48], [xr - 20, y0 + h + 72]], '#ff5c7a');
  const st = (x0: number, yy: number, x1: number, y1: number) => LG(c, x0, yy, x1, y1, '#f3f6f9', '#b6bec8', '#e3e8ed', '#8d96a2', '#cdd4dc'); const jaw = (d: number, x: number) => { const p = [[x, 130], [x, 600], [x + d * 16, 640], [x + d * 40, 560], [x + d * 92, 330], [x + d * 92, 130]]; P(c, p.map((v) => [v[0] + 12, v[1] + 20]), al('#000000', 0.4)); P(c, p, st(x, 130, x + d * 90, 640)); L(c, [[x + d * 3, 330], [x + d * 3, 604]], al('#ffffff', 0.8), 4); const u = [[x, 150], [x, 70], [x + d * 12, 46], [x + d * 54, 150]]; P(c, u, st(x, 40, x + d * 50, 150)); };
  R(c, xl - 92 + 10, 168, 1180, 110, 6, al('#000000', 0.4)); R(c, xl - 92, 146, 1180, 110, 6, st(0, 146, 0, 256)); R(c, xl - 60, 192, 1130, 18, 4, al('#5a626d', 0.25)); A(95, (i) => L(c, [[xl + 40 + i * 11, 254], [xl + 40 + i * 11, i % 10 ? i % 5 ? 238 : 230 : 220]], '#2a2e35', i % 10 ? 2 : 3.5)); jaw(-1, xl);
  jaw(1, xr); R(c, xr - 4 + 10, 130 + 20, 270, 170, 14, al('#000000', 0.4)); R(c, xr, 128, 262, 166, 14, st(xr, 128, xr + 200, 294)); R(c, xr + 30, 190, 200, 62, 6, '#3a3f47'); A(17, (i) => L(c, [[xr + 40 + i * 11, 192], [xr + 40 + i * 11, i % 4 ? 212 : 224]], '#f2b632', 3)); R(c, xr + 40, 232, 180 * (g / 420), 10, 5, '#f2b632'); C(c, xr + 196, 120, 27, '#6d7682'); C(c, xr + 196, 116, 25, st(xr + 170, 90, xr + 220, 140)); A(9, (i) => L(c, [[xr + 176 + i * 5, 98], [xr + 176 + i * 5, 134]], al('#2a2e35', 0.4), 2)); C(c, xr + 120, 286, 20, '#6d7682'); GR(c, 0.06);
};

export const U0067CaliperSpacing: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
