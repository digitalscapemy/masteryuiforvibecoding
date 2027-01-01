import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Butang loceng pintu tembaga dengan gelombang bunyi cat air. Teknik: cat air. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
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
const BO = (x: number, y: number, r: number, n: number, j: number, sd: number, ky = 1) => { const q = mulberry32(sd); return A(n, (i) => { const a = (i / n) * TAU, k = r * (1 - j / 2 + q() * j); return [x + Math.cos(a) * k, y + Math.sin(a) * k * ky]; }); };
const WC = (c: Ctx, p: Pt[], k: string, sd = 1, a = 0.3, j = 9) => { for (let n = 0; n < 4; n++) { const q = mulberry32(sd * 31 + n); SM(c, p.map((v) => [v[0] + (q() - 0.5) * j * (1 + n * 0.5), v[1] + (q() - 0.5) * j * (1 + n * 0.5)]), true, al(k, a)); } const q = mulberry32(sd * 31); SM(c, p.map((v) => [v[0] + (q() - 0.5) * j, v[1] + (q() - 0.5) * j]), true, null, al(mx(k, '#000000', 0.25), 0.35), 2.5); };

const r0 = mulberry32(31), BR: {p: Pt[]; k: string; s: number}[] = [];
for (let j = 0; j < 12; j++) for (let i = -1; i < 11; i++) { const x = i * 190 + (j % 2) * 95, y = j * 94 - 10, w = 176, h = 80; BR.push({p: [[x, y + 6], [x + 50, y], [x + 120, y + 2], [x + w, y + 5], [x + w, y + h - 8], [x + 110, y + h], [x + 40, y + h - 2], [x, y + h - 6]], k: ['#c9745a', '#b9604b', '#d58c6c', '#c4684e', '#a95a4c'][Math.floor(r0() * 5)], s: 3 + Math.floor(r0() * 900)}); }
const VN = A(3, (v) => A(16, (i) => [1420 + v * 190 + Math.sin(i * 0.7 + v * 2) * 70, 1130 - i * 78 + v * 40]));
const draw = (c: Ctx, t: number) => {
  BG(c, '#efe2d0'); BR.forEach((b) => WC(c, b.p, b.k, b.s, 0.17, 6)); c.fillStyle = LG(c, 0, 0, W, 0, al('#fff8ec', 0.1), al('#fff8ec', 0.62), al('#fff8ec', 0.15)); c.fillRect(0, 0, W, H);
  const x = 560, y = 540, p = kf(t * 2, [[0, 0], [0.07, 1], [0.16, 1], [0.28, 0]]);
  A(5, (i) => { const u = fr(t * 2 - 0.08 - i * 0.13), r = 200 + u * 620; OP(c, (1 - u) ** 1.3 * sm(u, 0, 0.08), () => { const q = A(40, (k) => { const a = (k / 40) * TAU, z = r + 9 * Math.sin(k * 1.7 + i) + 6 * Math.sin(k * 0.9); return [x + Math.cos(a) * z, y + Math.sin(a) * z]; }); SM(c, q, true, null, al('#4f8fa8', 0.35), 30); SM(c, q, true, null, al('#3a7896', 0.5), 7); }); });
  WC(c, BO(x + 18, y + 30, 215, 18, 0.05, 4, 1.3), '#5a3a3a', 5, 0.12); WC(c, BO(x, y, 200, 20, 0.03, 8, 1.32), '#4e8f86', 9, 0.34, 7); WC(c, BO(x, y, 172, 20, 0.03, 9, 1.34), '#9cc9bb', 10, 0.25, 6);
  for (const s of [-1, 1]) { WC(c, BO(x, y + s * 205, 17, 9, 0.1, 12), '#a8683a', 12, 0.4, 3); L(c, [[x - 9, y + s * 205 - 5], [x + 9, y + s * 205 + 5]], '#6b3f22', 4); }
  WC(c, BO(x, y, 124, 20, 0.03, 15), '#a8683a', 15, 0.36, 5); WC(c, BO(x, y, 104, 18, 0.03, 16), '#6b3f22', 16, 0.25, 4); const s = 88 - p * 9; WC(c, BO(x, y, s, 18, 0.03, 17), mx('#f1e6cf', '#ffd884', p), 17, 0.5, 4); WC(c, BO(x - 20, y - 22, s * 0.45, 12, 0.1, 18), '#ffffff', 18, 0.3, 4); if (p > 0) GL(c, x, y, 260, '#ffd884', 0.55 * p); IC(c, 'bell', x + 6 * sn(t, 24) * p, y + 2, 38 - p * 4, al('#8a5a34', 0.85), 2, 0.25 * sn(t, 24) * p);
  VN.forEach((v, k) => { const q = v.map((z, i) => [z[0] + 7 * sn(t, 1, k * 0.3 + i * 0.05) * (i / 16), z[1]]); SM(c, q, false, null, al('#5d6b3a', 0.75), 12 - k * 2); q.forEach((z, i) => { const d = i % 2 ? 1 : -1, a = d * 0.7 + 0.12 * sn(t, 2, i * 0.11 + k * 0.2); T(c, z[0], z[1], a, 1, () => { WC(c, [[0, 0], [d * 30, -26], [d * 74, -22], [d * 96, 4], [d * 62, 24], [d * 24, 16]], ['#6d9a52', '#4f7f4a', '#8bb060'][(i + k) % 3], 40 + i + k * 20, 0.26, 5); }); if ((i + k) % 4 === 1) { const f = 1 + 0.05 * sn(t, 2, i * 0.2); T(c, z[0] + d * 30, z[1] - 24, 0.1 * sn(t, 1, i * 0.1), f, () => { WC(c, BO(0, 0, 46, 9, 0.25, i + 50), '#dd7f92', i + 50, 0.3, 6); WC(c, BO(4, 2, 28, 7, 0.25, i + 60), '#c25470', i + 60, 0.3, 4); WC(c, BO(2, 0, 12, 6, 0.2, i + 70), '#8f2f4e', i + 70, 0.35, 3); }); } }); });
  GR(c, 0.08);
};

export const U0019BrickDoorbell: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
