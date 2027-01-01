import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bebola keluli bergolek lalu sejajar jadi grid. Teknik: logam realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(71), N = 30, AP = A(N, (i) => ({x: 250 + (i % 6) * 150, y: 190 + Math.floor(i / 6) * 175, a: r0() * TAU, r: 120 + r0() * 330, k: r0(), cx: 960 + (r0() - 0.5) * 1100, cy: 540 + (r0() - 0.5) * 520, s: r0() > 0.5 ? 1 : -1}));
const SCR = (() => { const p = AP.map((b) => [b.cx, b.cy]); for (let q = 0; q < 200; q++) for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) { const dx = p[i][0] - p[j][0], dy = p[i][1] - p[j][1], d = Math.hypot(dx, dy) + 0.01; if (d < 146) { const m = (146 - d) / 2; p[i][0] += (dx / d) * m; p[i][1] += (dy / d) * m; p[j][0] -= (dx / d) * m; p[j][1] -= (dy / d) * m; } p[i][0] = cl(p[i][0], 150, 1770); p[i][1] = cl(p[i][1], 150, 930); } return p; })();
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#3a3e46', '#24272d', '#15171b'); c.fillRect(0, 0, W, H); R(c, 50, 50, W - 100, H - 100, 60, '#0c0d10'); R(c, 62, 62, W - 124, H - 124, 52, LG(c, 0, 0, W, H, '#1e2127', '#131519', '#1a1c22')); R(c, 50, 50, W - 100, H - 100, 60, null, al('#8d97a8', 0.35), 4); GL(c, 1250, 250, 900, '#6f8fc4', 0.16); const p = A(N, (i) => { const d = (i % 7) * 0.012, g = kf(t, [[0.06 + d, 0], [0.38 + d, 1], [0.66 + d, 1], [0.94 + d * 0.5, 0]]), b = AP[i], e = Math.sin(Math.PI * g), w = 14; return [lp(SCR[i][0] + w * sn(t, 1, b.k) * (1 - g), b.x, g) + Math.cos(b.a) * e * 70, lp(SCR[i][1] + w * sn(t, 1, b.k + 0.25) * (1 - g), b.y, g) + Math.sin(b.a) * e * 70, g]; });
  for (let q = 0; q < 10; q++) for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) { const dx = p[i][0] - p[j][0], dy = p[i][1] - p[j][1], d = Math.hypot(dx, dy) + 0.01; if (d < 117) { const m = (117 - d) / 2; p[i][0] += (dx / d) * m; p[i][1] += (dy / d) * m; p[j][0] -= (dx / d) * m; p[j][1] -= (dy / d) * m; } }
  AP.forEach((b, i) => { const g = p[i][2]; C(c, b.x, b.y, 30, '#0a0b0e'); AR(c, b.x, b.y, 30, 0.4, 2.7, al('#8d97a8', 0.35), 3); if (g > 0.98) C(c, b.x, b.y, 76 + 12 * os(t, 3), null, al('#5aa2ff', 0.35 * sm(g, 0.98, 1)), 4); });
  p.forEach((q, i) => { const [x, y] = q, r = 58; SE(c, x + 22, y + 32, r * 1.25, r * 1.1, 0.75); C(c, x, y, r, LG(c, x - r * 0.6, y - r, x + r * 0.5, y + r, '#f6f9fd', '#aab4c2', '#4a525f', '#20242b', '#6c7686')); CP(c, () => c.arc(x, y, r - 1, 0, TAU), () => { EL(c, x, y + r * 0.44, r * 1.05, r * 0.42, al('#0d0f13', 0.75)); EL(c, x, y + r * 0.74, r * 0.7, r * 0.2, al('#7f9cc9', 0.4)); p.forEach((z, k) => { const dx = z[0] - x, dy = z[1] - y, d = Math.hypot(dx, dy); if (k !== i && d < 230) C(c, x + (dx / d) * r * 0.76, y + (dy / d) * r * 0.76, r * 0.24 * (1 - d / 300) * 1.6, al('#dfe6ef', 0.35)); }); EL(c, x - r * 0.26, y - r * 0.42, r * 0.36, r * 0.2, al('#ffffff', 0.95), null, 0, -0.5); EL(c, x + r * 0.2, y - r * 0.62, r * 0.16, r * 0.07, al('#ffffff', 0.7), null, 0, 0.3); }); C(c, x, y, r, null, al('#e8eef6', 0.28), 2); }); GR(c, 0.05);
};

export const U0092SteelBallGrid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
