import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Slider sebagai gelongsor trombon. Teknik: poster jazz potongan. */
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const SH0 = [[90, 130, 360, 250, '#e0452f', 0.1], [1420, 90, 420, 200, '#f4b62c', -0.08], [1500, 760, 380, 260, '#1d8c8c', 0.07], [60, 800, 420, 220, '#f6e6c8', -0.06], [760, 60, 260, 170, '#1d8c8c', 0.14]] as [number, number, number, number, string, number][];
const draw = (c: Ctx, t: number) => {
  BG(c, '#16264d'); SH0.forEach((s, i) => T(c, s[0] + s[2] / 2, s[1] + s[3] / 2, s[5] + 0.03 * sn(t, 1, i * 0.2), 1, () => { P(c, [[-s[2] / 2, -s[3] / 2 + 14], [s[2] / 2 - 20, -s[3] / 2], [s[2] / 2, s[3] / 2 - 10], [-s[2] / 2 + 24, s[3] / 2]].map((p) => [p[0] + 8, p[1] + 10]), al('#050b1e', 0.35)); P(c, [[-s[2] / 2, -s[3] / 2 + 14], [s[2] / 2 - 20, -s[3] / 2], [s[2] / 2, s[3] / 2 - 10], [-s[2] / 2 + 24, s[3] / 2]], s[4]); }));
  const s = kf(t, [[0, 0.1], [0.14, 0.75], [0.26, 0.4], [0.42, 1], [0.6, 0.2], [0.76, 0.85], [0.9, 0.1]]), y = 560, sx = 1090 + s * 430, g = '#f3b52d', gd = '#b87813', tube = (p: Pt[], w: number, k = g) => { L(c, p.map((v) => [v[0] + 7, v[1] + 12]), al('#050b1e', 0.35), w); L(c, p, k, w); L(c, p.map((v) => [v[0], v[1] - w * 0.24]), al('#fff3c0', 0.75), w * 0.2); };
  tube([[620, y + 92], [1120, y + 92]], 16, gd); tube([[560, y], [1120, y]], 16, gd);
  tube([[820, y], [sx, y]], 26); tube([[820, y + 92], [sx, y + 92]], 26); AR(c, sx + 6, y + 58, 46, -Math.PI / 2, Math.PI / 2, al('#050b1e', 0.35), 26); AR(c, sx, y + 46, 46, -Math.PI / 2, Math.PI / 2, g, 26); AR(c, sx, y + 46, 52, -Math.PI / 2, 0, al('#fff3c0', 0.75), 5);
  R(c, 838, y - 20, 22, 132, 8, '#f6e6c8'); R(c, 905, y - 20, 22, 132, 8, '#f6e6c8');
  tube([[620, y + 92], [470, y + 92]], 20); AR(c, 470, y + 2, 90, Math.PI / 2, Math.PI * 1.5, g, 20); AR(c, 470, y + 2, 96, Math.PI, Math.PI * 1.5, al('#fff3c0', 0.7), 4);
  PA(c, `M470 ${y - 98}C700 ${y - 98} 800 ${y - 104} 880 ${y - 190}L880 ${y + 18}C800 ${y - 68} 700 ${y - 78} 470 ${y - 78}Z`, LG(c, 0, y - 190, 0, y + 18, '#ffd765', '#f3b52d', '#b87813')); EL(c, 880, y - 86, 34, 105, '#7a4a08'); EL(c, 880, y - 86, 34, 105, null, '#ffdf7e', 9);
  PA(c, `M560 ${y - 12}L505 ${y - 24}V${y + 24}L560 ${y + 12}Z`, '#f6e6c8');
  const ky = y + 250; R(c, 1060, ky - 9, 520, 18, 9, '#0d1835'); R(c, 1060, ky - 9, sx - 1060 + 20, 18, 9, '#e0452f'); L(c, [[sx + 20, y + 110], [sx + 20, ky - 40]], al('#f6e6c8', 0.55), 4); C(c, sx + 26, ky + 10, 42, al('#050b1e', 0.35)); C(c, sx + 20, ky, 42, '#f6e6c8'); C(c, sx + 20, ky, 17, '#e0452f');
  A(14, (i) => { const u = fr(t + i / 14), a = -0.55 + ((i * 0.618) % 1) * 0.9, d = u * 860, x = 905 + Math.cos(a) * d, yy = y - 90 + Math.sin(a) * d - u * 120, r = (26 + (i % 4) * 15) * Math.sin(Math.PI * Math.min(1, u * 1.05)) ** 0.6, k = ['#e0452f', '#f4b62c', '#f6e6c8', '#27a3a0'][i % 4]; if (r > 1 && u < 0.95) { C(c, x + 6, yy + 9, r, al('#050b1e', 0.3)); C(c, x, yy, r, k); C(c, x, yy, r * 0.45, '#16264d'); } });
  GR(c, 0.08);
};

export const U0005TromboneSlider: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
