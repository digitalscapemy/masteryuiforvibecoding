import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tingkap kaca warna bersusun macam layout halaman. Teknik: kaca warna. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const PN = [[0, 0, 12, 1.2, '#2a4fa8'], [0, 1.2, 7, 4.3, '#c9333a'], [7, 1.2, 5, 4.3, '#f0a62e'], [0, 5.5, 4, 3.6, '#2e8f72'], [4, 5.5, 4, 3.6, '#7a4bb0'], [8, 5.5, 4, 3.6, '#2f86c4'], [0, 9.1, 12, 1, '#e0c04a']] as [number, number, number, number, string][];
const r0 = mulberry32(3), CT = PN.map((p) => A(Math.round(p[2] * p[3] * 0.22) + 2, () => [r0(), r0(), r0()]));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#171019', '#0e0a12'); c.fillRect(0, 0, W, H); A(12, (j) => A(13, (i) => R(c, i * 160 + (j % 2) * 80 - 80, j * 92, 154, 86, 6, mx('#221823', '#2c202c', ((i * 7 + j * 3) % 5) / 5)))); const x0 = 980, y0 = 80, u = 64, w = u * 12, h = u * 10.1, sl = 0.9 + 0.25 * sn(t);
  PN.forEach((p, i) => { const a = [x0 + p[0] * u, y0 + p[1] * u], b = [a[0] + p[2] * u, a[1] + p[3] * u], d = 620, dx = -d * sl; const q = [[a[0], a[1]], [a[0], b[1]], [a[0] + dx, b[1] + d], [b[0] + dx, b[1] + d], [b[0], b[1]]]; void q; P(c, [[a[0], a[1]], [b[0], b[1]], [b[0] + dx * 1.2, b[1] + d], [a[0] + dx * 1.2, a[1] + d]], LG(c, a[0], a[1], a[0] + dx, a[1] + d, al(p[4], 0.13), al(p[4], 0))); const fy = 960, k = (fy - b[1]) / 620, fx = a[0] - 620 * sl * k * 1.05; P(c, [[fx, fy + p[1] * 10], [fx + p[2] * u * 0.95, fy + p[1] * 10], [fx + p[2] * u * 0.95 - 40, fy + (p[1] + p[3]) * 10], [fx - 40, fy + (p[1] + p[3]) * 10]], al(p[4], 0.35)); void i; });
  R(c, x0 - 46, y0 - 46, w + 92, h + 92, 10, '#3a2e33'); R(c, x0 - 46, y0 - 46, w + 92, h + 92, 10, null, '#564750', 6); R(c, x0 - 14, y0 - 14, w + 28, h + 28, 4, '#0c0a0d');
  PN.forEach((p, i) => { const x = x0 + p[0] * u, y = y0 + p[1] * u, pw = p[2] * u, ph = p[3] * u, g = 0.5 + 0.5 * Math.sin(TAU * (t - (p[0] + p[1]) * 0.045)); CP(c, () => c.rect(x, y, pw, ph), () => { c.fillStyle = LG(c, x, y, x + pw, y + ph, mx(p[4], '#ffffff', 0.15 + 0.3 * g), mx(p[4], '#000000', 0.12)); c.fillRect(x, y, pw, ph); CT[i].forEach((q) => { const cx = x + q[0] * pw, cy = y + q[1] * ph, a = q[2] * 3, L0 = 900; L(c, [[cx - Math.cos(a) * L0, cy - Math.sin(a) * L0], [cx, cy], [cx + Math.cos(a + 1 + q[0]) * L0, cy + Math.sin(a + 1 + q[0]) * L0]], '#17131a', 6); GL(c, cx, cy, 90, '#ffffff', 0.16 + 0.2 * g * q[2]); }); if (i === 1) { C(c, x + 120, y + ph / 2, 70, mx('#f7d36a', '#ffffff', 0.4 * g), '#17131a', 7); R(c, x + 220, y + 84, 190, 34, 0, mx('#ffe9c4', '#ffffff', g * 0.4), '#17131a', 6); R(c, x + 220, y + 140, 140, 26, 0, '#ffd2a0', '#17131a', 6); } if (i === 2) { P(c, [[x, y + ph], [x + pw * 0.4, y + ph * 0.35], [x + pw * 0.8, y + ph]], '#3f78c9', '#17131a', 7); C(c, x + pw * 0.76, y + ph * 0.26, 34, '#fff3c0', '#17131a', 6); } if (i > 2 && i < 6) { C(c, x + pw / 2, y + 78, 44, mx(['#ffd98a', '#ff9fb5', '#c9f0e0'][i - 3], '#ffffff', 0.3 * g), '#17131a', 7); R(c, x + 40, y + 148, pw - 80, 24, 0, '#f3ecd8', '#17131a', 6); } }); R(c, x, y, pw, ph, 0, null, '#17131a', 13); R(c, x + 2, y + 2, pw - 4, ph - 4, 0, null, al('#8a8088', 0.4), 2); });
  A(40, (i) => { const u2 = fr(t + i * 0.137), x = 250 + ((i * 173) % 1100), y = 980 - u2 * 800; C(c, x + 30 * sn(t, 1, i * 0.1), y, 1.5 + (i % 3), al('#ffe9c4', 0.35 * Math.sin(Math.PI * u2))); }); GR(c, 0.08);
};

export const U0072GlassLayoutWindow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
