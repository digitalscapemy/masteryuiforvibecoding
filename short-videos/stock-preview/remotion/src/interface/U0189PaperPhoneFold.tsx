import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Helaian kertas dilipat jadi telefon, ikon timbul. Teknik: origami. */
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
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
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

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#bfe0f2', '#a3cfe8', '#84b9da'); c.fillRect(0, 0, W, H); GL(c, 380, 80, 1100, '#ffffff', 0.65); const g = kf(t, [[0.04, 0], [0.42, 1], [0.64, 1], [0.97, 0]]), s1 = sm(g, 0, 0.24), s2 = sm(g, 0.2, 0.46), s3 = sm(g, 0.42, 0.66), s4 = sm(g, 0.66, 1), X = 680, Y = 540, w = 210, h = 400, fl = 190, K = '#ffd04a', B = '#fff3cf', dk = (k: string, a: number) => mx(k, '#6a3f00', a), lt = (k: string, a: number) => mx(k, '#ffffff', a);
  SE(c, X + 36, Y + 50, lp(520, 330, s2), 520, 0.36, '#1f4a66'); const pl = (p: Pt[], f: Paint, sh = 0.2) => { P(c, p.map((v) => [v[0] + 7, v[1] + 11]), al('#1f4a66', sh)); P(c, p, f); L(c, [...p, p[0]], al('#ffffff', 0.5), 2.5); }; const tf = h * 0.5;
  pl([[X - w, Y - h], [X + w, Y - h], [X + w, Y + h], [X - w, Y + h]], LG(c, X - w, Y - h, X + w, Y + h, lt(K, 0.2), K, dk(K, 0.1))); const flap = (d: number, v: number) => { const a = v * Math.PI, co = Math.cos(a), x1 = X + d * (w + fl * co), k = co > 0 ? lt(K, 0.1 - v * 0.1) : B, e = 46 * Math.sin(a); pl([[X + d * w, Y - h], [x1, Y - h - e], [x1, Y + h - e], [X + d * w, Y + h]], co > 0 ? LG(c, X + d * w, 0, x1, 0, dk(k, 0.16), lt(k, 0.12)) : LG(c, X + d * w, 0, x1, 0, dk(k, 0.14), k), 0.25); }; const vf = (d: number, v: number, full: number) => { const a = v * Math.PI, co = Math.cos(a), y1 = Y + d * (h + full * co), k = co > 0 ? K : B, e = 30 * Math.sin(a); if (v <= 0) return; pl([[X - w, Y + d * h], [X + w, Y + d * h], [X + w + e, y1], [X - w - e, y1]], co > 0 ? k : LG(c, 0, Y + d * h, 0, y1, dk(k, 0.12), k), 0.25); };
  if (s1 < 1) { /* hujung atas bawah dahulu */ } const ex = (d: number) => { if (s1 <= 0.0001) pl([[X - w, Y + d * h], [X + w, Y + d * h], [X + w, Y + d * (h + 90)], [X - w, Y + d * (h + 90)]], LG(c, 0, Y + d * h, 0, Y + d * (h + 90), dk(K, 0.06), lt(K, 0.1))); else vf(d, s1, 90); }; if (s2 <= 0.0001) { pl([[X + w, Y - h], [X + w + fl, Y - h], [X + w + fl, Y + h], [X + w, Y + h]], LG(c, X + w, 0, X + w + fl, 0, dk(K, 0.06), lt(K, 0.1))); pl([[X - w, Y - h], [X - w - fl, Y - h], [X - w - fl, Y + h], [X - w, Y + h]], LG(c, X - w, 0, X - w - fl, 0, dk(K, 0.06), lt(K, 0.1))); ex(-1); ex(1); } else { ex(-1); ex(1); flap(-1, s2); flap(1, s2); }
  if (s3 > 0) { const r = w * 2 * 0.07, m = lp(0, 1, s3); OP(c, Math.min(1, s3 * 3), () => { const cf = 62 * m; pl([[X - w + 0, Y - h], [X + w, Y - h], [X + w, Y + h], [X - w, Y + h]], LG(c, X - w, Y - h, X + w, Y + h, B, '#ffffff', '#f4e4b8'), 0.1); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { const cx = X + a * w, cy = Y + b * h; P(c, [[cx, cy], [cx - a * cf, cy], [cx, cy - b * cf]], '#a3cfe8'); pl([[cx - a * cf, cy], [cx, cy - b * cf], [cx - a * cf * 0.86, cy - b * cf * 0.86]], LG(c, cx, cy, cx - a * cf, cy - b * cf, dk(K, 0.2), K), 0.2); }); void r; }); pl([[X - w * 0.8 * m, Y - h * 0.8], [X + w * 0.8 * m, Y - h * 0.8], [X + w * 0.8 * m, Y + h * 0.78], [X - w * 0.8 * m, Y + h * 0.78]], LG(c, X - w, Y - h, X + w, Y + h, '#6fb0e8', '#3f86cc', '#2f6db5'), 0.25); R(c, X - 36 * m, Y - h * 0.9, 72 * m, 12, 6, dk(K, 0.25)); P(c, A(6, (i) => [X + Math.cos(i * TAU / 6) * 19 * m, Y + h * 0.89 + Math.sin(i * TAU / 6) * 19]), dk(K, 0.18)); }
  if (s4 > 0) A(8, (i) => { const v = sm(s4, i * 0.07, 0.5 + i * 0.07), x = X - 84 + (i % 2) * 168, y = Y - 210 + Math.floor(i / 2) * 142, k = ['#ff8a6b', '#ffffff', '#ffd04a', '#8fe0c0', '#ffffff', '#ff8a6b', '#b9a0f0', '#ffd04a'][i]; if (v < 0.02) return; const q = 50 * v, up = 24 * v; P(c, [[x - q + up, y - q + up * 1.3], [x + q + up, y - q + up * 1.3], [x + q + up, y + q + up * 1.3], [x - q + up, y + q + up * 1.3]], al('#143a66', 0.3)); const a = 0.1 * sn(t, 2, i * 0.13) * v; T(c, x, y, a, 1, () => { P(c, [[-q, -q], [q, -q], [-q, q]], lt(k, 0.25)); P(c, [[q, -q], [q, q], [-q, q]], mx(k, '#4a3a20', 0.13)); L(c, [[q, -q], [-q, q]], al('#ffffff', 0.5), 2.5); IC(c, ['home', 'heart', 'star', 'leaf', 'chat', 'photo', 'note', 'bell'][i], 0, 0, 22 * v, k === '#ffffff' ? '#3f86cc' : '#ffffff'); }); });
  if (s1 < 1) { c.setLineDash([12, 12]); OP(c, 1 - s1, () => { for (const d of [-1, 1]) { L(c, [[X + d * w, Y - h - 80], [X + d * w, Y + h + 80]], al('#a8701a', 0.35), 3); L(c, [[X - w - fl, Y + d * h], [X + w + fl, Y + d * h]], al('#a8701a', 0.35), 3); } }); c.setLineDash([]); } void tf; T(c, 1560, 840, 0.2 + 0.06 * sn(t), 1, () => { SE(c, 14, 70, 150, 26, 0.25, '#1f4a66'); P(c, [[-130, 20], [0, -90], [30, 20]], '#ffffff'); P(c, [[0, -90], [130, 16], [30, 20]], '#dfeaf2'); P(c, [[-130, 20], [30, 20], [0, 62]], '#b9cddb'); P(c, [[130, 16], [30, 20], [0, 62]], '#f4f8fb'); }); GR(c, 0.06);
};

export const U0189PaperPhoneFold: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
