import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pad kekunci kosong neumorphic, empat titik terisi. Teknik: neumorphic. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));

const SQ = [1, 7, 5, 10];
const nm = (c: Ctx, x: number, y: number, r: number, p: number) => { const u = 1 - p; OP(c, u, () => { SE(c, x + 20, y + 22, r * 1.42, r * 1.42, 0.5, '#8f97b8'); SE(c, x - 20, y - 20, r * 1.36, r * 1.36, 0.95, '#ffffff'); }); C(c, x, y, r, LG(c, x - r, y - r, x + r, y + r, mx('#f3f5fc', '#c9cfe2', p), mx('#d9deee', '#eef1fa', p))); if (p > 0) CP(c, () => c.arc(x, y, r, 0, TAU), () => { OP(c, p, () => { for (let i = 0; i < 9; i++) { C(c, x + i * 1.6, y + i * 1.6, r + 7, null, al('#7f88ad', 0.08), 30 - i * 3); C(c, x - i * 1.6, y - i * 1.6, r + 7, null, al('#ffffff', 0.12), 26 - i * 3); } }); }); };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#eef0f9', '#dfe3f1', '#d2d7e9'); c.fillRect(0, 0, W, H);
  const pr = A(12, (i) => { const k = SQ.indexOf(i); return k < 0 ? 0 : kf(t, [[0.08 + k * 0.15, 0], [0.12 + k * 0.15, 1], [0.15 + k * 0.15, 1], [0.21 + k * 0.15, 0]]); });
  for (let i = 0; i < 12; i++) { const x = 1160 + (i % 3) * 230, y = 190 + Math.floor(i / 3) * 228, p = pr[i]; nm(c, x, y, 82, p); const k = mx('#a3abc8', '#3f6df2', p); C(c, x, y, 13 - p * 3, k); if (p > 0.05) GL(c, x, y, 70, '#3f6df2', p * 0.35); C(c, x, y, 13 + p * 30, null, al('#3f6df2', p * 0.5), 4); }
  const ok = kf(t, [[0.66, 0], [0.72, 1], [0.86, 1], [0.94, 0]]), cx = 560, cy = 540;
  SE(c, cx + 26, cy + 30, 470, 220, 0.4, '#8f97b8'); SE(c, cx - 26, cy - 26, 470, 210, 0.9, '#ffffff'); R(c, cx - 350, cy - 110, 700, 220, 110, LG(c, 0, cy - 110, 0, cy + 110, '#f1f3fb', '#dde2f0'));
  for (let i = 0; i < 4; i++) { const f = kf(t, [[0.12 + i * 0.15, 0], [0.16 + i * 0.15, 1], [0.88, 1], [0.95, 0]]), x = cx - 210 + i * 140, k = mx('#3f6df2', '#19b893', ok), y = cy - 26 * Math.sin(Math.PI * cl((fr(t) - 0.66 - i * 0.02) / 0.1)); SE(c, x - 3, cy + 4, 50, 50, 0.3, '#7f88ad'); C(c, x, cy, 36, LG(c, x - 30, cy - 30, x + 30, cy + 30, '#c5cbe0', '#f4f6fd')); if (f > 0) { GL(c, x, y, 90, k, 0.35 * f); C(c, x, y, 31 * f, LG(c, x - 20, y - 26, x + 20, y + 26, mx(k, '#ffffff', 0.4), k)); EL(c, x - 9 * f, y - 12 * f, 9 * f, 6 * f, al('#ffffff', 0.7)); } }
  TX(c, cx - 110, cy + 190, [220, 130], '#bcc3da', 14, 34); GR(c, 0.02);
};

export const U0012DotKeypad: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
