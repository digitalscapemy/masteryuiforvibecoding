import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Butang arked dibelah: omboh, spring dan plat sentuh. Teknik: keratan rentas. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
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
  const p = kf(t, [[0, 0], [0.1, 1], [0.2, 1], [0.3, 0], [0.5, 0], [0.58, 1], [0.64, 0.25], [0.7, 1], [0.84, 1], [0.95, 0]]), on = sm(p, 0.85, 1), cx = 1230, dy = p * 92;
  BG(c, '#2c2f38', '#191b21'); for (let i = 0; i < 49; i++) L(c, [[i * 40, 0], [i * 40, H]], al('#ffffff', i % 5 ? 0.018 : 0.045), 1.5); for (let i = 0; i < 28; i++) L(c, [[0, i * 40], [W, i * 40]], al('#ffffff', i % 5 ? 0.018 : 0.045), 1.5);
  GL(c, cx, 300, 800, '#ffb347', 0.12 + on * 0.2);
  const hat = (x: number, y: number, w: number, h: number, k: string) => CP(c, () => c.rect(x, y, w, h), () => { c.fillStyle = k; c.fillRect(x, y, w, h); for (let i = -h; i < w; i += 20) L(c, [[x + i, y + h], [x + i + h, y]], al('#000000', 0.22), 5); });
  hat(620, 470, 390, 74, '#8b6a47'); hat(1450, 470, 470, 74, '#8b6a47'); R(c, 620, 462, 390, 12, 2, '#e8c16b'); R(c, 1450, 462, 470, 12, 2, '#e8c16b');
  R(c, 1010, 424, 90, 430, [20, 0, 0, 8], '#f2b632'); R(c, 1360, 424, 90, 430, [0, 20, 8, 0], '#d6981d'); R(c, 950, 420, 150, 48, [24, 0, 0, 0], '#ffc94a'); R(c, 1360, 420, 150, 48, [0, 24, 0, 0], '#e5a727');
  for (const s of [-1, 1]) A(9, (i) => R(c, cx + s * 232 - 14, 560 + i * 24, 28, 12, 6, '#a8741a'));
  c.fillStyle = '#15161b'; c.fillRect(1100, 428, 260, 426); R(c, 1010, 838, 440, 40, 8, '#c9881a');
  const top = 560 + dy, n = 9, hh = 800 - top; for (let i = 0; i < n; i++) { const y = top + (hh * i) / n, y2 = top + (hh * (i + 1)) / n; L(c, [[cx - 78, y + 8], [cx + 78, y2]], '#6f7785', 13); } for (let i = 0; i <= n; i++) { const y = top + (hh * i) / n + 4; L(c, [[cx + 78, y], [cx - 78, y + 8]], '#dfe5ee', 15); L(c, [[cx + 60, y - 3], [cx - 60, y + 4]], '#ffffff', 4); }
  R(c, cx - 26, 540 + dy, 52, 175, 8, LG(c, cx - 26, 0, cx + 26, 0, '#ff7a63', '#c2281c')); R(c, cx - 46, 700 + dy, 92, 20, 5, '#f4b27a');
  R(c, cx - 122, 440 + dy, 244, 120, [0, 0, 20, 20], LG(c, cx - 122, 0, cx + 122, 0, '#ff6a52', '#e03626', '#a01c12'));
  PA(c, `M${cx - 138} ${450 + dy}C${cx - 138} ${250 + dy} ${cx + 138} ${250 + dy} ${cx + 138} ${450 + dy}Z`, LG(c, cx - 138, 0, cx + 138, 0, '#ff8a70', '#ef3d2b', '#a81b10')); PA(c, `M${cx - 98} ${405 + dy}C${cx - 88} ${335 + dy} ${cx - 40} ${318 + dy} ${cx} ${316 + dy}`, null, al('#ffffff', 0.7), 15);
  for (const s of [-1, 1]) { R(c, cx + s * 66 - 30, 812, 60, 14, 3, mx('#c98a4f', '#ffe28a', on)); L(c, [[cx + s * 66, 826], [cx + s * 66, 930], [cx + s * 66 - (s > 0 ? -160 : 420), 985], [s > 0 ? 1960 : -40, 985]], '#0e0f13', 24); L(c, [[cx + s * 66, 826], [cx + s * 66, 930], [cx + s * 66 - (s > 0 ? -160 : 420), 985], [s > 0 ? 1960 : -40, 985]], s > 0 ? '#3aa3c9' : '#d9a33a', 15); }
  if (on > 0) { GL(c, cx, 806, 230, '#ffe07a', on * 0.85); A(12, (i) => { const a = (i / 12) * TAU + i, r = 40 + 60 * fr(t * 6 + i * 0.37); L(c, [[cx + Math.cos(a) * r, 806 + Math.sin(a) * r * 0.6], [cx + Math.cos(a) * (r + 20), 806 + Math.sin(a) * (r + 20) * 0.6]], al('#fff3b0', on * 0.9), 4); }); }
  A(6, (i) => { const u = fr(t * 4 + i / 6), x = 860 - u * 900; OP(c, on, () => { GL(c, x, 985, 60, '#fff0a8', 0.9); C(c, x, 985, 8, '#fffbe0'); }); });
  R(c, 190, 690, 250, 14, 7, al('#ffffff', 0.12)); const lit = mx('#3a3d47', '#ffd24a', on); if (on > 0) GL(c, 315, 560, 330, '#ffd24a', on * 0.5); C(c, 315, 560, 92, lit, al('#ffffff', 0.25), 6); IC(c, 'bolt', 315, 560, 52, mx('#555966', '#7a4a00', on));
  GR(c, 0.05);
};

export const U0003ArcadePlunger: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
