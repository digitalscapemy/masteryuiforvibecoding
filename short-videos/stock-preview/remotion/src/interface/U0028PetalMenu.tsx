import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Butang bulat membuka menu kelopak ikon. Teknik: flat botani. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));

const mon = (c: Ctx, x: number, y: number, a: number, s: number, k: string, k2: string) => T(c, x, y, a, s, () => { PA(c, 'M0 0C60-90 190-150 330-60C400-10 420 40 430 60C330 130 130 130 0 0Z', k); for (let i = 0; i < 5; i++) { PA(c, `M${110 + i * 58} ${-16 + i * 9}L${150 + i * 58} ${-118 + i * 28}L${168 + i * 58} ${-96 + i * 26}Z`, k2); PA(c, `M${110 + i * 58} ${14 + i * 8}L${130 + i * 58} ${120}L${156 + i * 58} ${112}Z`, k2); } PA(c, 'M0 0Q210-20 420 56', null, al('#ffffff', 0.3), 5); });
const fern = (c: Ctx, x: number, y: number, a: number, s: number, k: string) => T(c, x, y, a, s, () => { PA(c, 'M0 0Q220-60 460 0', null, k, 9); for (let i = 1; i < 13; i++) { const u = i / 13, px = 460 * u, py = -120 * u * (1 - u), l = 120 * Math.sin(Math.PI * (0.15 + u * 0.82)); for (const d of [-1, 1]) T(c, px, py, d * 1.05, 1, () => EL(c, l / 2, 0, l / 2, 15, k)); } });
const draw = (c: Ctx, t: number) => {
  BG(c, '#0f4a3c', '#0a3630'); GL(c, 1280, 540, 800, '#2f8f6a', 0.5); const w = (p: number) => 0.035 * sn(t, 1, p);
  mon(c, 1960, 120, 2.75 + w(0), 1.25, '#1f6b4e', '#0f4a3c'); mon(c, 1950, 940, 3.4 + w(0.3), 1.3, '#2b7d57', '#0c4036'); mon(c, -60, 1010, -0.5 + w(0.5), 1.25, '#1f6b4e', '#0c4036'); fern(c, 900, 1130, -1.2 + w(0.2), 1, '#2f8a5d'); fern(c, 1700, -40, 1.9 + w(0.6), 0.95, '#2f8a5d'); fern(c, 560, 1140, -1.75 + w(0.7), 0.75, '#1f6b4e');
  const X = 1280, Y = 540, N = 7, ic = ['heart', 'photo', 'chat', 'note', 'pin', 'star', 'bag'];
  SE(c, X + 20, Y + 50, 430 * kf(t, [[0.05, 0.4], [0.3, 1], [0.65, 1], [0.92, 0.4]]), 400 * kf(t, [[0.05, 0.4], [0.3, 1], [0.65, 1], [0.92, 0.4]]), 0.5, '#041a15');
  const hi = Math.floor(cl((fr(t) - 0.34) / 0.3, 0, 0.999) * N);
  for (const back of [true, false]) A(N, (i) => { const o = kf(t, [[0.05 + i * 0.015, 0], [0.24 + i * 0.015, 1.06], [0.3 + i * 0.015, 1], [0.66 + i * 0.01, 1], [0.86 + i * 0.01, 0]]), a = -Math.PI / 2 + (i / N) * TAU + (1 - o) * 1.1 + (back ? Math.PI / N : 0); if (o < 0.02) return; T(c, X, Y, a, o, () => { if (back) { PA(c, 'M60 0C130-90 260-100 350 0C260 100 130 90 60 0Z', '#c93f3c'); return; } PA(c, 'M70 8C140-94 280-108 370 8C280 116 140 102 70 8Z', al('#5c1020', 0.3)); PA(c, 'M70 0C140-102 280-116 370 0C280 108 140 94 70 0Z', LG(c, 70, 0, 370, 0, '#ffb35c', '#ff7a5c', '#ff6a68')); PA(c, 'M110 0Q230-14 340 0', null, al('#ffffff', 0.35), 4); const s = i === hi && fr(t) > 0.34 && fr(t) < 0.64 ? 1 : 0; C(c, 262, 0, 50, s ? '#fff3c9' : al('#ffffff', 0.94)); IC(c, ic[i], 262, 0, 25, s ? '#e2483f' : '#0f4a3c', 2, -a); }); });
  const op = kf(t, [[0.05, 0], [0.24, 1], [0.66, 1], [0.86, 0]]); C(c, X + 6, Y + 12, 100, al('#041a15', 0.4)); C(c, X, Y, 98, LG(c, X - 70, Y - 80, X + 70, Y + 80, '#ffe07a', '#f6b32e')); A(14, (i) => { const a = (i / 14) * TAU + t * TAU / 14; C(c, X + Math.cos(a) * 80, Y + Math.sin(a) * 80, 6, '#d98a1c'); }); IC(c, 'plus', X, Y, 42, '#0f4a3c', 4.5, op * Math.PI * 0.75);
  GR(c, 0.06);
};

export const U0028PetalMenu: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
