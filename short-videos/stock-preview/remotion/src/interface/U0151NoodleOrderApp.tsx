import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mangkuk mi keluar dari skrin telefon pesanan. Teknik: ilustrasi hangat bertekstur. */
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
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
const PH = (c: Ctx, x: number, y: number, w: number, h: number, k: string, scr: Paint, f: () => void, b = 14, r = 46) => { R(c, x - b, y - b, w + b * 2, h + b * 2, r + b, LG(c, x - b, y, x + w + b, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.35))); R(c, x - b + 4, y - b + 4, w + b * 2 - 8, h + b * 2 - 8, r + b - 4, mx(k, '#000000', 0.55)); c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = scr; c.fillRect(0, 0, w, h); f(); c.restore(); R(c, x + w / 2 - 26, y + 15, 52, 9, 5, 'rgba(0,0,0,.35)'); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#8f1f24', '#6b141c'); GL(c, 720, 420, 900, '#ffb04a', 0.45); A(9, (j) => A(14, (i) => { const x = i * 150 + (j % 2) * 75, y = j * 130 + 20; for (const r of [60, 42, 24]) AR(c, x, y, r, Math.PI, TAU, al('#ffcf7a', 0.06), 5); })); P(c, [[0, 840], [W, 840], [W, H], [0, H]], LG(c, 0, 840, 0, H, '#c98444', '#8f5426')); A(5, (i) => L(c, [[0, 872 + i * 44], [W, 872 + i * 44]], al('#4f2a0e', 0.25), 4)); SE(c, 730, 1000, 420, 46, 0.5, '#2a0a08');
  T(c, 720, 560, -0.07, 1, () => PH(c, -230, -430, 460, 860, '#1f2a4a', LG(c, 0, 0, 0, 860, '#fff3dc', '#ffe0b0'), () => { R(c, 30, 50, 220, 24, 12, '#3a2418'); C(c, 410, 62, 20, '#e8503a'); const s = fr(t) * 3, i0 = Math.floor(s), u = sm(s - i0, 0.7, 1); A(4, (q) => { const x = 30 + (q - u) * 300, k = ['#e8503a', '#4f9a6b', '#f2a63a'][(q + i0) % 3]; R(c, x, 620, 276, 190, 26, '#ffffff'); R(c, x + 18, 638, 90, 90, 20, k); IC(c, ['cup', 'leaf', 'heart'][(q + i0) % 3], x + 63, 683, 22, '#ffffff', 3); TX(c, x + 126, 648, [120, 90], '#e5cfae', 12, 26); R(c, x + 18, 750, 240, 40, 20, k); R(c, x + 90, 765, 96, 10, 5, '#ffffff'); }); TX(c, 30, 100, [300, 180], '#e5cfae', 13, 28); }));
  const X = 730, Y = 560 + 8 * sn(t); SE(c, X, Y + 236, 330, 50, 0.45, '#2a0a08'); const nd = (k: string, o: number, y: number) => A(7, (i) => SM(c, A(13, (q) => [X - 280 + q * 46.6, y + 12 * Math.sin(q * 1.2 + i * 1.9 + o) + i * 7 - 22]), false, null, i % 2 ? k : mx(k, '#a8651c', 0.25), 11)); PA(c, `M${X - 340} ${Y}C${X - 330} ${Y + 190} ${X - 190} ${Y + 236} ${X - 130} ${Y + 240}H${X + 130}C${X + 190} ${Y + 236} ${X + 330} ${Y + 190} ${X + 340} ${Y}Z`, LG(c, X - 340, 0, X + 340, 0, '#3f63a8', '#274480', '#16294f')); A(13, (i) => { const x = X - 288 + i * 48; PA(c, `M${x - 20} ${Y + 84}q20-34 40 0q-20 22-40 0z`, null, al('#dfeaff', 0.65), 4); }); R(c, X - 110, Y + 232, 220, 26, 8, '#16294f'); EL(c, X, Y, 340, 92, '#dfe8f6'); EL(c, X, Y + 4, 318, 82, LG(c, 0, Y - 80, 0, Y + 80, '#c9661f', '#e58a2f', '#d9731f')); CP(c, () => c.ellipse(X, Y + 4, 318, 82, 0, 0, TAU), () => { nd('#ffdf8a', 0, Y + 14); A(16, (i) => EL(c, X - 270 + ((i * 97) % 540), Y - 50 + ((i * 41) % 110), 11, 5, al('#ffd88a', 0.55))); });
  const lf = kf(t, [[0.05, 0], [0.3, 1], [0.55, 1], [0.8, 0]]), cy = lp(Y - 20, Y - 250, lf), cx = X + 60; A(9, (i) => { const x0 = cx - 42 + i * 10.5, sw = 9 * sn(t, 4, i * 0.06) * lf; SM(c, [[x0, cy], [x0 + sw + (i - 4) * 2, lp(cy, Y, 0.35)], [x0 - sw * 1.2 + (i - 4) * 5, lp(cy, Y, 0.7)], [x0 + (i - 4) * 9, Y + 12]], false, null, i % 2 ? '#ffdf8a' : '#f2c35f', 11); }); EL(c, X - 190, Y - 26, 78, 46, '#fffaf0', null, 0, -0.15); EL(c, X - 194, Y - 30, 44, 27, '#ffb02e', null, 0, -0.15); EL(c, X - 206, Y - 38, 14, 7, al('#ffffff', 0.7)); A(3, (i) => { EL(c, X - 56 + i * 40, Y - 44 + i * 5, 40, 22, '#c9584a', null, 0, 0.2); EL(c, X - 56 + i * 40, Y - 47 + i * 5, 30, 14, '#eaa08f', null, 0, 0.2); }); A(12, (i) => EL(c, X + 150 + ((i * 29) % 110), Y - 30 + ((i * 17) % 60), 12, 7, '#4fae5a', '#9fe08a', 3, i)); A(5, (i) => T(c, X - 260 + i * 9, Y - 80 - i * 5, -0.5 + i * 0.12, 1, () => R(c, 0, -60, 26, 100, 4, '#1f3a2a')));
  T(c, cx, cy, -0.42, 1, () => { for (const s of [-1, 1]) { R(c, -70, s * 12 - 8 + 10, 560, 15, 7, al('#2a0a08', 0.25)); P(c, [[-70, s * 12 - 5], [500, s * 20 - 10], [500, s * 20 + 9], [-70, s * 12 + 5]], LG(c, 0, -20, 0, 20, '#e5503a', '#a82a20')); P(c, [[430, s * 19 - 10], [500, s * 20 - 10], [500, s * 20 + 9], [430, s * 19 + 9]], '#ffcf7a'); } }); A(6, (i) => { const u = fr(t * 2 + i / 6), x = X - 220 + i * 90; SM(c, A(7, (k) => [x + 26 * Math.sin(k * 0.9 + u * 8 + i), Y - 90 - k * 40 - u * 110]), false, null, al('#ffffff', 0.24 * Math.sin(Math.PI * u)), 22); }); GR(c, 0.1);
};

export const U0151NoodleOrderApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
