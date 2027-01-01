import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bar tab dengan penunjuk gooey berpindah antara ikon. Teknik: gooey elastik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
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
const MB = (c: Ctx, b: Pt[], x0: number, y0: number, x1: number, y1: number, s: number, f: Paint) => { const nx = Math.ceil((x1 - x0) / s), ny = Math.ceil((y1 - y0) / s), v = new Float32Array((nx + 1) * (ny + 1)); for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { let q = 0; const x = x0 + i * s, y = y0 + j * s; for (const k of b) { const d = (x - k[0]) ** 2 + (y - k[1]) ** 2; q += (k[2] * k[2]) / (d + 1); } v[j * (nx + 1) + i] = q - 1; } c.beginPath(); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const q = [v[j * (nx + 1) + i], v[j * (nx + 1) + i + 1], v[(j + 1) * (nx + 1) + i + 1], v[(j + 1) * (nx + 1) + i]]; if (q.every((z) => z < 0)) continue; const e = [[x0 + i * s, y0 + j * s], [x0 + i * s + s, y0 + j * s], [x0 + i * s + s, y0 + j * s + s], [x0 + i * s, y0 + j * s + s]], o: Pt[] = []; for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; if (q[k] >= 0) o.push(e[k]); if (q[k] >= 0 !== q[n] >= 0) { const u = q[k] / (q[k] - q[n]); o.push([lp(e[k][0], e[n][0], u), lp(e[k][1], e[n][1], u)]); } } o.forEach((z, k) => (k ? c.lineTo(z[0], z[1]) : c.moveTo(z[0], z[1]))); c.closePath(); } c.fillStyle = f; c.fill(); c.strokeStyle = f; c.lineWidth = 0.6; c.stroke(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#15171c', '#0b0c10'); GL(c, 960, 1000, 1000, '#4b5a1a', 0.4); A(5, (i) => C(c, 960, 1200, 560 + i * 110, null, al('#c8f542', 0.04), 3));
  const O = [0, 2, 1, 4, 3], n = 5, s = fr(t) * n, i0 = Math.floor(s), u = s - i0, a = O[i0], b = O[(i0 + 1) % n], X = (i: number) => 480 + i * 240, v1 = sm(u, 0.3, 0.75), v2 = sm(u, 0.42, 0.95), x1 = lp(X(a), X(b), v1), x2 = lp(X(a), X(b), v2), y = 640, l = '#c8f542';
  SH(c, 330, y - 90, 1260, 220, 70, 50, 0.6); R(c, 330, y - 96, 1260, 220, 70, LG(c, 0, y - 96, 0, y + 124, '#2b2e37', '#1e2027')); R(c, 333, y - 93, 1254, 214, 67, null, al('#ffffff', 0.08), 3);
  const mid = Math.sin(Math.PI * sm(u, 0.3, 0.95)), dist = Math.abs(x1 - x2), ly = y + 14, bl: Pt[] = [[x1, ly - 64 * mid, 62], [x2, ly - 30 * mid, 58 - 8 * mid]]; if (dist > 20) A(5, (k) => bl.push([lp(x1, x2, (k + 1) / 6), ly - 50 * mid * (1 - Math.abs(k - 2) * 0.1), 26])); A(3, (k) => { const q = fr(t * 5 + k / 3); bl.push([x2 + 60 * Math.sin(k * 2.1 + q * 2), ly - 40 - q * 150, 22 * (1 - q) * (0.4 + mid)]); });
  GL(c, (x1 + x2) / 2, ly, 320, l, 0.35); MB(c, bl, Math.max(0, Math.min(x1, x2) - 180), ly - 270, Math.max(x1, x2) + 180, ly + 130, 7, l); EL(c, x1 - 24, ly - 64 * mid - 34, 20, 10, al('#ffffff', 0.55), null, 0, -0.5);
  ['home', 'search', 'heart', 'chat', 'gear'].forEach((k, i) => { const on = Math.max(0, 1 - Math.abs(x1 - X(i)) / 80); IC(c, k, X(i), ly - 64 * mid * on, 30 + 5 * on, mx('#8d93a3', '#15171c', on), 3.2); });
  const pg = i0 + sm(u, 0.35, 0.85); void pg; A(3, (i) => { const k = [520, 380, 260][i] * (0.85 + 0.15 * sn(t, 5, i * 0.2)); R(c, 960 - k / 2, 250 + i * 62, k, 26, 13, i ? al('#ffffff', 0.1) : al(l, 0.7)); }); GR(c, 0.05);
};

export const U0033GooeyTabBar: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
