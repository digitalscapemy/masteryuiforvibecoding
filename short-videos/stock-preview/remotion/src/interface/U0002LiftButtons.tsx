import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Panel butang lif loyang: cincin lampu menyala ikut tingkat. Teknik: logam realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const WD = (c: Ctx, x: number, y: number, r0: number, r1: number, a0: number, a1: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r1), a0, a1); if (r0 > 0) c.arc(x, y, r0, a1, a0, true); else c.lineTo(x, y); c.closePath(); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(8), VE = A(26, () => { let x = r0() * W, y = r0() * H; const a = 0.5 + r0() * 0.6; return A(14, () => { const p = [x, y]; x += Math.cos(a) * 120 * (0.5 + r0()); y += (Math.sin(a) + (r0() - 0.5) * 1.6) * 90; return p; }); });
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#1f5a48', '#123a30', '#0a211c'); c.fillRect(0, 0, W, H);
  VE.forEach((v, i) => { SM(c, v, false, null, al(i % 3 ? '#7fc0a4' : '#e9f3df', 0.1 + (i % 4) * 0.05), 2 + (i % 5) * 2.5); SM(c, v.map((p) => [p[0] + 14, p[1] + 22]), false, null, al('#061813', 0.12), 20); });
  GL(c, 1500, 120, 900, '#ffe9b0', 0.25);
  const x = 250, y = 70, w = 640, h = 940; SH(c, x + 18, y + 26, w, h, 40, 44, 0.55);
  R(c, x, y, w, h, 40, LG(c, x, y, x + w, y + h, '#f6dd93', '#b98a35', '#e9c979', '#8f6522', '#d9b25c'));
  CP(c, () => c.roundRect(x, y, w, h, 40), () => { for (let i = 0; i < 235; i++) { c.fillStyle = al(i % 2 ? '#fff6cf' : '#5a3a0c', 0.03 + ((i * 37) % 11) * 0.008); c.fillRect(x, y + i * 4, w, 2); } });
  R(c, x + 16, y + 16, w - 32, h - 32, 28, null, al('#5a3a0c', 0.55), 3); R(c, x + 19, y + 19, w - 38, h - 38, 26, null, al('#fff3c4', 0.5), 2);
  [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b]) => { const sx = x + 52 + a * (w - 104), sy = y + 52 + b * (h - 104); C(c, sx, sy, 14, RG(c, sx - 4, sy - 4, 20, '#fff0b8', '#a87a2c', '#6a470f')); L(c, [[sx - 9, sy - 5], [sx + 9, sy + 5]], '#4a300a', 4); });
  const fl = 4.5 - 4.5 * Math.cos(TAU * t);
  for (let i = 0; i < 10; i++) {
    const bx = x + 205 + (i % 2) * 230, by = y + h - 150 - Math.floor(i / 2) * 160, g = Math.exp(-(((fl - i) / 0.75) ** 2)), pr = g * 7;
    EL(c, bx + 6, by + 10, 76, 76, al('#3a2405', 0.35)); C(c, bx, by, 74, LG(c, bx - 60, by - 60, bx + 60, by + 60, '#7a551b', '#f8e3a0'));
    C(c, bx, by, 64, '#1b1409'); C(c, bx, by, 60, null, mx('#4a3a1a', '#ffd35c', g), 9); if (g > 0.02) { GL(c, bx, by, 190, '#ffc24a', g * 0.6); C(c, bx, by, 60, null, al('#fff1c0', g), 5); }
    const r = 49 - pr * 0.25; C(c, bx, by + pr * 0.5, r, LG(c, bx - 40, by - 50, bx + 40, by + 50, '#fff3c6', '#d3a548', '#9a6f28')); AR(c, bx, by + pr * 0.5, r - 5, Math.PI * 1.1, Math.PI * 1.7, al('#ffffff', 0.75), 4);
    A(i % 5 + 1, (k) => C(c, bx + (k - (i % 5) / 2) * 15, by + pr * 0.5 + (i > 4 ? -7 : 0), 4.6, '#4a300a')); if (i > 4) R(c, bx - 20, by + pr * 0.5 + 8, 40, 7, 3, '#4a300a');
  }
  const gx = 1320, gy = 300; SE(c, gx, gy + 190, 260, 30, 0.4); WD(c, gx, gy + 130, 0, 232, Math.PI, TAU, LG(c, gx - 230, gy, gx + 230, gy + 130, '#e9c979', '#8f6522', '#f6dd93')); WD(c, gx, gy + 130, 0, 208, Math.PI, TAU, '#f3ead0');
  A(10, (i) => { const a = Math.PI + (i + 0.5) * Math.PI / 10, g = Math.exp(-(((fl - i) / 0.7) ** 2)); L(c, [[gx + Math.cos(a) * 165, gy + 130 + Math.sin(a) * 165], [gx + Math.cos(a) * 192, gy + 130 + Math.sin(a) * 192]], mx('#57452a', '#d1581c', g), 6 + 5 * g); });
  const a = Math.PI + (fl + 0.5) * Math.PI / 10; L(c, [[gx, gy + 130], [gx + Math.cos(a) * 160, gy + 130 + Math.sin(a) * 160]], '#7a2413', 9); C(c, gx, gy + 130, 24, RG(c, gx - 6, gy + 120, 30, '#fff0b8', '#a87a2c')); R(c, gx - 240, gy + 126, 480, 22, 6, LG(c, 0, gy + 126, 0, gy + 148, '#f6dd93', '#8f6522'));
  GR(c, 0.06);
};

export const U0002LiftButtons: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
