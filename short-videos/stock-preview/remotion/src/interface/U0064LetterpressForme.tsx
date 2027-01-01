import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Forme cetak dengan blok kosong, roller dakwat melintas. Teknik: vintaj lukis. */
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const BL = [[0, 0, 5, 1], [5, 0, 3, 1], [0, 1, 3, 3], [3, 1, 5, 1], [3, 2, 2, 1], [5, 2, 3, 2], [3, 3, 2, 1], [0, 4, 2, 1], [2, 4, 4, 1], [6, 4, 2, 1]];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#8a6242', '#6b4629', '#4a2e18'); c.fillRect(0, 0, W, H); A(9, (i) => { R(c, 0, i * 130, W, 124, 0, al(i % 2 ? '#3a2210' : '#a87c56', 0.12)); A(5, (k) => SM(c, A(10, (q) => [q * 220 - 30, i * 130 + 16 + k * 24 + Math.sin(q + k + i * 2) * 7]), false, null, al('#2a1608', 0.16), 3)); }); GL(c, 400, 100, 1100, '#ffe6bf', 0.28);
  const x0 = 170, y0 = 130, u = 122; SH(c, x0 - 60 + 12, y0 - 60 + 30, u * 8 + 120, u * 5 + 210, 24, 44, 0.55, '#1c0d04'); R(c, x0 - 60, y0 - 60, u * 8 + 120, u * 5 + 210, 24, LG(c, x0, y0 - 60, x0 + 900, y0 + 800, '#6f7680', '#3d434c', '#555c66', '#2c3138')); R(c, x0 - 14, y0 - 14, u * 8 + 28, u * 5 + 28, 6, '#16181c'); A(6, (i) => { C(c, x0 + 20 + i * 190, y0 + u * 5 + 92, 20, '#23272d'); P(c, ST(x0 + 20 + i * 190, y0 + u * 5 + 92, 11, 4, 0.7), '#8b939e'); });
  const p = kf(t, [[0.08, 0], [0.44, 1], [0.54, 1], [0.9, 0]]), ry = lp(y0 - 40, y0 + u * 5 + 40, p), dn = fr(t) < 0.5, dry = fr(t) < 0.49 ? 0 : sm(fr(t), 0.56, 0.98);
  BL.forEach((b, i) => { const x = x0 + b[0] * u + 5, y = y0 + b[1] * u + 5, w = b[2] * u - 10, h = b[3] * u - 10, wood = i % 3 === 2, k = wood ? '#c99258' : '#a9b0ba', ink = (y2: number) => (dn ? (ry > y2 ? 1 : 0) : 1); R(c, x, y, w, h, 4, LG(c, x, y, x + w, y + h, mx(k, '#ffffff', 0.4), k, mx(k, '#1a1208', 0.35))); CP(c, () => c.roundRect(x + 9, y + 9, w - 18, h - 18, 3), () => { c.fillStyle = LG(c, x, y, x + w, y + h, mx(k, '#ffffff', 0.25), mx(k, '#1a1208', 0.1)); c.fillRect(x, y, w, h); if (wood) A(8, (q) => L(c, [[x, y + 14 + q * 46], [x + w, y + 20 + q * 46]], al('#5a330f', 0.25), 3)); const yy = dn ? Math.min(y + h, ry) : y + h; if (yy > y && ink(y)) { OP(c, 1 - dry, () => { c.fillStyle = LG(c, x, y, x + w * 0.5, y + h, '#e5483a', '#c62a20', '#a51c14'); c.fillRect(x, y, w, yy - y); P(c, [[x + w * 0.2, y], [x + w * 0.42, y], [x + w * 0.1, yy], [x - w * 0.1, yy]], al('#ffffff', 0.16)); }); } }); R(c, x + 9, y + 9, w - 18, h - 18, 3, null, al('#1a1208', 0.35), 3); });
  SE(c, x0 + u * 4 + 20, ry + 54, 600, 46, 0.6, '#0c0602'); R(c, x0 - 46, ry - 34, u * 8 + 92, 76, 36, LG(c, 0, ry - 34, 0, ry + 42, '#f0695a', '#c62a20', '#6d100a')); const rl = p * 24; A(14, (i) => { const a = fr(i / 14 + rl / 6); L(c, [[x0 - 20, ry - 30 + a * 66], [x0 + u * 8 + 20, ry - 30 + a * 66]], al('#ffd0c6', 0.16 * Math.sin(Math.PI * a)), 4); }); for (const s of [0, 1]) { const ex = s ? x0 + u * 8 + 46 : x0 - 46; R(c, ex - 16, ry - 22, 32, 52, 8, '#c8a045'); L(c, [[ex, ry + 4], [lp(ex, x0 + u * 4, 0.12), ry + 120]], '#4a5058', 20); } L(c, [[x0 - 14 , ry + 118], [x0 + u * 8 + 14, ry + 118]], '#4a5058', 22); R(c, x0 + u * 4 - 120, ry + 98, 240, 44, 22, LG(c, 0, ry + 98, 0, ry + 142, '#b87443', '#6b3a1a')); GR(c, 0.1);
};

export const U0064LetterpressForme: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
