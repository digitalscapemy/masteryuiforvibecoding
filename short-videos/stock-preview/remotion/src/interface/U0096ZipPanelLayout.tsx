import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Panel kain berzip terbuka menunjuk layout UI. Teknik: tekstil realistik. */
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
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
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

const draw = (c: Ctx, t: number) => {
  const X = 760, g = kf(t, [[0.06, 0], [0.4, 1], [0.6, 1], [0.93, 0]]), zy = lp(90, 1010, g), op = (y: number) => (y < zy ? 250 * Math.sin(Math.min(1, (zy - y) / 760) * Math.PI / 2) ** 0.9 * (0.35 + 0.65 * sm(zy - y, 0, 500)) * (1 - 0.1 * sm(zy - y, 700, 950)) : 0);
  c.fillStyle = LG(c, 0, 0, 0, H, '#fff1ea', '#ffe1d4'); c.fillRect(300, 0, 920, H); R(c, 480, 60, 560, 46, 23, '#ffffff'); C(c, 512, 83, 13, '#ff8a6b'); A(3, (i) => R(c, 830 + i * 66, 77, 48, 12, 6, '#f2c5b4')); R(c, 480, 130, 560, 300, 30, LG(c, 480, 130, 1040, 430, '#ff9f7f', '#ff6f91')); IC(c, 'play', 768, 280, 52, '#ffffff'); R(c, 520, 390, 200, 14, 7, al('#ffffff', 0.7)); A(2, (i) => { R(c, 480 + i * 290, 456, 270, 250, 26, '#ffffff'); C(c, 530 + i * 290, 510, 26, ['#47b8a6', '#ffb84d'][i]); IC(c, ['heart', 'star'][i], 530 + i * 290, 510, 13, '#ffffff'); TX(c, 508 + i * 290, 560, [190, 150, 110], '#f0d6cb', 14, 34); }); A(3, (i) => { R(c, 480, 732 + i * 92, 560, 76, 22, '#ffffff'); C(c, 522, 770 + i * 92, 20, ['#ff8a6b', '#7c8cf0', '#47b8a6'][i]); R(c, 560, 758 + i * 92, 240 - i * 40, 13, 6, '#e0b9aa'); R(c, 560, 780 + i * 92, 150, 9, 4, '#f0d6cb'); });
  const ed = A(57, (i) => { const y = -20 + i * 20; return [op(y), y]; });
  for (const s of [-1, 1]) { const pth = (o: number) => [...ed.map((e) => [X + s * (e[0] + o), e[1]]), [X + s * 1400, H + 20], [X + s * 1400, -20]]; P(c, pth(-16).map((p) => [p[0] + 0, p[1] + 10]), al('#5a2a1a', 0.16)); P(c, pth(-6), al('#5a2a1a', 0.2)); CP(c, () => { const p = pth(0); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); }, () => { c.fillStyle = s < 0 ? LG(c, 0, 0, X, 0, '#8fd9c2', '#7cccb4', '#69bba2') : LG(c, X, 0, W, H, '#7cccb4', '#8fd9c2', '#6dbda5'); c.fillRect(0, 0, W, H); for (let i = 0; i < 240; i++) { c.fillStyle = al(i % 2 ? '#ffffff' : '#2f6a58', 0.07); c.fillRect(i * 8, 0, 3, H); } for (let i = 0; i < 135; i++) { c.fillStyle = al(i % 2 ? '#ffffff' : '#2f6a58', 0.07); c.fillRect(0, i * 8, W, 3); } A(5, (i) => SM(c, ed.filter((_, k) => k % 4 === 0).map((e) => [X + s * (e[0] * (1 + i * 0.22) + 90 + i * 110), e[1]]), false, null, al(i % 2 ? '#ffffff' : '#1f5a48', 0.1 * sm(g, 0, 0.3)), 34)); });
    SM(c, ed.map((e) => [X + s * (e[0] + 26), e[1]]), false, null, '#4f9a84', 50); SM(c, ed.map((e) => [X + s * (e[0] + 26), e[1]]), false, null, al('#ffffff', 0.08), 30); ed.forEach((_, i) => { if (i % 2) return; const a = ed[i], b = ed[Math.min(56, i + 1)]; for (const o of [64]) L(c, [[X + s * (a[0] + o), a[1]], [X + s * (b[0] + o), b[1] - 5]], '#f4ecd8', 5); });
    for (let i = 0; i < 56; i++) { const y = 10 + i * 20 + (s > 0 ? 10 : 0), x = op(y), dx = op(y + 4) - op(y - 4), a = Math.atan2(8, dx * s) - Math.PI / 2; T(c, X + s * (x + (y > zy ? -1 : 5)), y, a, 1, () => { R(c, -11, -5.5 + 2, 24, 11, 4, al('#3a2408', 0.45)); R(c, -12, -6, 24, 11, 4, LG(c, 0, -6, 0, 6, '#ffe6a6', '#d9a842', '#96691c')); }); } }
  const wb = 0.12 * sn(t, 8) * Math.sin(Math.PI * g); SE(c, X + 10, zy + 60, 60, 100, 0.4, '#1f3a30'); P(c, [[X - 34, zy - 38], [X + 34, zy - 38], [X + 26, zy + 34], [X - 26, zy + 34]], LG(c, X - 34, 0, X + 34, 0, '#ffe9ae', '#d9a842', '#8f6218')); R(c, X - 9, zy - 24, 18, 44, 8, '#8f6218'); T(c, X, zy + 10, wb, 1, () => { R(c, -18, 0, 36, 130, 16, LG(c, -18, 0, 18, 0, '#ffe9ae', '#d9a842', '#96691c')); R(c, -8, 12, 16, 44, 8, '#6b4710'); R(c, -14, 66, 28, 90, 12, '#ff8a6b'); L(c, [[-6, 78], [-6, 140]], al('#ffffff', 0.4), 4); }); GR(c, 0.07);
};

export const U0096ZipPanelLayout: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
