import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kad kosong bersentuhan dengan telefon, gelombang tanpa sentuh. Teknik: kaca frosted. */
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
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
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
  c.fillStyle = LG(c, 0, 0, W, H, '#0e4a42', '#0a3340', '#0c2440'); c.fillRect(0, 0, W, H); const bb: [number, number, number, string, string, number][] = [[520, 330, 250, '#2fe0a0', '#0f9c7a', 0], [1180, 780, 300, '#3f8cff', '#1f4fc0', 0.4], [1500, 260, 150, '#ffd35a', '#f0902e', 0.7]]; const blob = () => bb.forEach(([x, y, r, a, b, p]) => C(c, x + 30 * sn(t, 1, p), y + 26 * sn(t, 1, p + 0.25), r, LG(c, x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, a, b))); blob(); const d = kf(t, [[0.06, 0], [0.3, 1], [0.66, 1], [0.9, 0]]), ok = kf(t, [[0.36, 0], [0.42, 1], [0.66, 1], [0.74, 0]]), wv = sm(d, 0.85, 1) * (1 - sm(fr(t), 0.4, 0.46) * (fr(t) < 0.7 ? 1 : 0));
  const gls = (x: number, y: number, w: number, h: number, r: number, tint: string, a: number) => { SH(c, x + 10, y + 30, w, h, r, 44, 0.35, '#04141c'); CP(c, () => c.roundRect(x, y, w, h, r), () => { c.fillStyle = mx('#0c3c44', tint, 0.35); c.fillRect(x, y, w, h); OP(c, 0.42, () => { c.save(); c.translate(-c.getTransform().e * 0, 0); blob(); c.restore(); }); c.fillStyle = LG(c, x, y, x + w, y + h, al('#ffffff', a + 0.2), al('#ffffff', a * 0.4), al('#ffffff', a)); c.fillRect(x, y, w, h); }); R(c, x + 2, y + 2, w - 4, h - 4, r - 2, null, LG(c, x, y, x + w, y + h, al('#ffffff', 0.9), al('#ffffff', 0.15), al('#ffffff', 0.55)), 4); };
  gls(300, 110, 440, 860, 64, '#1f7a6a', 0.14); R(c, 490, 136, 60, 11, 5, al('#ffffff', 0.5)); R(c, 344, 190, 180, 24, 12, '#ffffff'); R(c, 344, 232, 110, 13, 6, al('#ffffff', 0.45)); R(c, 344, 290, 352, 210, 30, LG(c, 344, 290, 696, 500, '#2fe0a0', '#1f8cd0')); R(c, 376, 330, 60, 44, 10, '#ffe29a'); A(4, (i) => R(c, 376 + i * 76, 420, 56, 12, 6, al('#ffffff', 0.85))); R(c, 376, 452, 110, 10, 5, al('#ffffff', 0.6)); const cx = 520, cy = 690; A(3, (i) => { const u = fr(t * 4 + i / 3); C(c, cx, cy, 64 + u * 90, null, al('#ffffff', 0.5 * (1 - u) * (1 - ok)), 5); }); C(c, cx, cy, 70, mx('#ffffff', '#2fe08a', ok)); if (ok > 0) { GL(c, cx, cy, 190, '#2fe08a', 0.5 * ok); } OP(c, 1 - ok, () => A(3, (i) => AR(c, cx - 22, cy, 18 + i * 17, -0.7, 0.7, '#0e4a42', 9))); OP(c, ok, () => IC(c, 'check', cx, cy, 36, '#ffffff', 5)); R(c, cx - 90, 810, 180, 16, 8, al('#ffffff', 0.6)); R(c, cx - 56, 842, 112, 11, 5, al('#ffffff', 0.3)); R(c, 344, 890, 352, 50, 25, al('#ffffff', 0.18));
  A(4, (i) => { const u = fr(t * 5 + i / 4); AR(c, 760 + 40, 600, 40 + u * 200, -0.75, 0.75, al('#9ffbd8', wv * 0.85 * (1 - u)), 11); }); const kx = lp(1280, 870, d), ky = lp(560, 420, d) + 10 * sn(t, 2); T(c, kx + 270, ky + 170, lp(0.2, -0.13, d), 1, () => { SH(c, -270 + 14, -170 + 36, 540, 340, 38, 44, 0.4, '#04141c'); CP(c, () => c.roundRect(-270, -170, 540, 340, 38), () => { c.fillStyle = LG(c, -270, -170, 270, 170, al('#4fa8ff', 0.72), al('#3f7ff0', 0.55), al('#9a6bff', 0.72)); c.fillRect(-270, -170, 540, 340); C(c, 190, -120, 190, al('#ffffff', 0.13)); C(c, 250, 60, 190, al('#ffffff', 0.1)); const s = fr(t * 2) * 1300 - 650; P(c, [[s, -170], [s + 110, -170], [s - 60, 170], [s - 170, 170]], al('#ffffff', 0.2)); }); R(c, -268, -168, 536, 336, 36, null, LG(c, -270, -170, 270, 170, '#ffffff', al('#ffffff', 0.2), al('#ffffff', 0.7)), 4); R(c, -226, -60, 84, 64, 13, LG(c, -226, -60, -142, 4, '#fff0b8', '#e0a93f')); L(c, [[-226, -28], [-142, -28]], al('#8a5a14', 0.6), 3); L(c, [[-184, -60], [-184, 4]], al('#8a5a14', 0.6), 3); A(3, (i) => AR(c, -110, -28, 14 + i * 13, -0.7, 0.7, al('#ffffff', 0.9), 6)); A(4, (i) => R(c, -226 + i * 104, 50, 82, 16, 8, al('#ffffff', 0.9))); R(c, -226, 100, 150, 13, 6, al('#ffffff', 0.6)); }); GR(c, 0.04);
};

export const U0163TapPayCard: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
