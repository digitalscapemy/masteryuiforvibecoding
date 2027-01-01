import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App senarai runcit, sayur melompat ke beg kertas. Teknik: pop art halftone. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const HT = (c: Ctx, x: number, y: number, w: number, h: number, s: number, k: Paint, g: (u: number, v: number) => number) => { c.beginPath(); for (let j = 0; j * s * 0.866 < h; j++) for (let i = 0; i * s < w; i++) { const a = x + i * s + (j % 2 ? s / 2 : 0), b = y + j * s * 0.866, r = g((a - x) / w, (b - y) / h) * s * 0.56; if (r > 0.4) { c.moveTo(a + r, b); c.arc(a, b, r, 0, TAU); } } c.fillStyle = k; c.fill(); };

const O = '#17132b';
const veg = (c: Ctx, i: number) => { if (i === 0) { C(c, 0, 8, 62, '#f0382f', O, 9); CP(c, () => c.arc(0, 8, 58, 0, TAU), () => HT(c, -60, -50, 125, 120, 14, '#a81420', (u, v) => cl((u + v) * 0.75 - 0.62))); PA(c, 'M0-50L-38-58L-22-36L-34-16L0-32L34-16L22-36L38-58Z', '#3fae4a', O, 7); PA(c, 'M-34-10Q-40 6-34 22', null, '#ffffff', 10); } else if (i === 1) { P(c, [[-30, -56], [30, -56], [6, 84], [-6, 84]], '#ff8a1f', O, 9); A(4, (k) => L(c, [[-22 + k * 9, -30 + k * 28], [-2 + k * 6, -32 + k * 28]], O, 6)); for (const a of [-0.5, 0, 0.5]) T(c, 0, -54, a, 1, () => PA(c, 'M0 0C-20-20-16-60 0-76C16-60 20-20 0 0Z', '#3fae4a', O, 7)); } else if (i === 2) { PA(c, 'M-20 10L-26 76H26L20 10Z', '#a5d95a', O, 9); [[-42, -2, 34], [42, -2, 34], [-20, -38, 36], [24, -40, 34], [0, -8, 36]].forEach((q) => C(c, q[0], q[1], q[2], '#3fae4a', O, 9)); [[-42, -2, 30], [42, -2, 30], [-20, -38, 32], [24, -40, 30], [0, -8, 34]].forEach((q) => C(c, q[0], q[1], q[2], '#3fae4a')); HT(c, -60, -60, 120, 80, 13, '#1f7a34', (u, v) => (Math.hypot(u - 0.5, v - 0.55) < 0.48 ? cl(v * 0.9 - 0.25) : 0)); } else { PA(c, 'M-60 30C-60-30-20-60 10-60C40-60 62-34 62 0C62 50 20 70-10 70C-40 70-60 56-60 30Z', '#ffd92e', O, 9); PA(c, 'M0-58C0-80 16-90 30-88', null, O, 12); HT(c, -50, -40, 110, 105, 14, '#f0902e', (u, v) => (Math.hypot(u - 0.5, v - 0.5) < 0.46 ? cl((u + v) * 0.7 - 0.6) : 0)); PA(c, 'M-36 10Q-34-20-10-34', null, '#ffffff', 10); } };
const draw = (c: Ctx, t: number) => {
  BG(c, '#35c4e8'); A(14, (i) => { const a = (i / 14) * TAU; P(c, [[700, 620], [700 + Math.cos(a) * 1700, 620 + Math.sin(a) * 1700], [700 + Math.cos(a + 0.22) * 1700, 620 + Math.sin(a + 0.22) * 1700]], '#4fd0ef'); }); HT(c, 0, 0, W, H, 32, '#1f9ac9', (u, v) => cl(v * 1.1 - 0.5 + (u - 0.5) ** 2, 0, 0.8)); R(c, 0, 960, W, 130, 0, '#ffd92e', O, 11); const n = 4, f = fr(t) * (n + 1), i0 = Math.min(n, Math.floor(f)), u = f - i0, bx = 760, by = 540, hit = i0 < n ? Math.exp(-(((u - 0.66) / 0.07) ** 2)) : 0;
  T(c, 300, 560, -0.05, 1, () => { R(c, -200 + 22, -430 + 24, 400, 850, 62, O); R(c, -200, -430, 400, 850, 62, '#f0387a', O, 12); R(c, -168, -396, 336, 782, 40, '#fffdf2', O, 9); R(c, -136, -360, 190, 30, 0, O); A(n, (i) => { const y = -260 + i * 146, rs = i0 === n ? 1 - sm(u, 0.5, 0.8) : 1, ok = (i < i0 ? 1 : i === i0 ? sm(u, 0.06, 0.18) : 0) * rs; R(c, -140, y, 76, 76, 12, mx('#ffffff', '#ffd92e', ok), O, 8); if (ok > 0) L(c, [[-124, y + 40], [lp(-124, -106, cl(ok * 2)), lp(y + 40, y + 58, cl(ok * 2))], ...(ok > 0.5 ? [[lp(-106, -66, cl(ok * 2 - 1)), lp(y + 58, y + 2, cl(ok * 2 - 1))]] : [])], O, 13); T(c, 104, y + 36, 0, 0.5, () => veg(c, i)); R(c, -46, y + 18, 96, 16, 0, O); R(c, -46, y + 46, 66, 12, 0, '#b9b3c9'); if (ok > 0) L(c, [[-50, y + 38], [lp(-50, 60, ok), y + 38]], '#f0387a', 8); }); });
  const bk = 1 + 0.05 * hit; const st = ST(bx + 10, by + 100, 430 * (0.86 + 0.2 * hit), 15, 0.76, 0.1); P(c, st, '#ffffff', O, 11); P(c, ST(bx + 10, by + 100, 360 * (0.86 + 0.2 * hit), 13, 0.76, 0.3), '#f0387a', O, 9); A(Math.min(n, i0 + (u > 0.68 ? 1 : 0)), (i) => { const o = i0 === n ? sm(u, 0.4, 0.75) : 0; T(c, bx - 118 + i * 80, by - 6 - (i % 2) * 26 + o * 190, -0.3 + i * 0.2, 1, () => veg(c, i)); }); T(c, bx, 960, 0, bk, () => { P(c, [[-190, 0], [-204, -400], [204, -400], [190, 0]], '#e0a860', O, 12); P(c, [[-204, -400], [-180, -372], [-156, -400], [-130, -372], [-104, -400], [-78, -372], [-52, -400], [-26, -372], [0, -400], [26, -372], [52, -400], [78, -372], [104, -400], [130, -372], [156, -400], [180, -372], [204, -400], [200, -340], [-200, -340]], '#f5c987', O, 8); HT(c, -190, -330, 380, 320, 19, '#b5772e', (p, v) => cl(p * 1.1 - 0.45)); C(c, 0, -170, 76, '#fffdf2', O, 9); T(c, 0, -166, 0, 4.6, () => PA(c, ICD.leaf, '#3fae4a', O, 1.6)); }, 2 - bk);
  if (i0 < n && u > 0.12 && u < 0.72) { const v = (u - 0.12) / 0.56, x = lp(400, bx - 118 + i0 * 80, v), y = lp(330 + i0 * 146, by - 10, v) - Math.sin(Math.PI * v) * 330; T(c, x, y, v * 6.28 - 0.3, 1, () => veg(c, i0)); } if (hit > 0.05) A(7, (i) => { const a = -Math.PI + (i / 6) * Math.PI, r = 250 + 90 * hit; P(c, [[bx + Math.cos(a - 0.06) * r, by + Math.sin(a - 0.06) * r], [bx + Math.cos(a + 0.06) * r, by + Math.sin(a + 0.06) * r], [bx + Math.cos(a) * (r + 110 * hit), by + Math.sin(a) * (r + 110 * hit)]], '#ffd92e', O, 7); }); GR(c, 0.06);
};

export const U0176GroceryChecklistApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.72) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
