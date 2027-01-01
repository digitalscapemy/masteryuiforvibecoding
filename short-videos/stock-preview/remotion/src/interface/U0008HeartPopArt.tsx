import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W} from '../lib';

/** Butang suka berbentuk hati dengan letupan. Teknik: pop art halftone. */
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
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const HT = (c: Ctx, x: number, y: number, w: number, h: number, s: number, k: Paint, g: (u: number, v: number) => number) => { c.beginPath(); for (let j = 0; j * s * 0.866 < h; j++) for (let i = 0; i * s < w; i++) { const a = x + i * s + (j % 2 ? s / 2 : 0), b = y + j * s * 0.866, r = g((a - x) / w, (b - y) / h) * s * 0.56; if (r > 0.4) { c.moveTo(a + r, b); c.arc(a, b, r, 0, TAU); } } c.fillStyle = k; c.fill(); };

const HB = A(90, (i) => { const a = (i / 90) * TAU, s = Math.sin(a) ** 3; return [16 * s, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; });
const hrt = (c: Ctx, x: number, y: number, s: number, f: Paint, r = 0, w = 10) => T(c, x, y, r, 1, () => P(c, HB.map((p) => [p[0] * s, p[1] * s]), f, '#15122b', w));
const draw = (c: Ctx, t: number) => {
  const b = pulse(t * 2, 0.16, 0.07) + 0.45 * pulse(t * 2, 0.3, 0.06), u = fr(t * 2 - 0.1), cx = 690, cy = 560;
  BG(c, '#ffd83a'); A(18, (i) => { const a = (i / 18) * TAU + t * TAU / 9; P(c, [[cx, cy], [cx + Math.cos(a) * 1700, cy + Math.sin(a) * 1700], [cx + Math.cos(a + 0.175) * 1700, cy + Math.sin(a + 0.175) * 1700]], '#ffe878'); });
  HT(c, 0, 0, W, H, 34, '#ff9a2e', (p, v) => cl((Math.hypot((p - 0.36) * 1.5, v - 0.52) - 0.42) * 1.2, 0, 0.85));
  const sp = (r: number, k: string, n: number, q: number, o: number) => P(c, A(n * 2, (i) => { const a = (i / (n * 2)) * TAU + o, z = (i % 2 ? r * q : r * (1 + 0.1 * Math.sin(i * 2.7))) * (1 + b * 0.09); return [cx + Math.cos(a) * z * 1.12, cy + Math.sin(a) * z]; }), k, '#15122b', 11);
  sp(490, '#2bb7f0', 17, 0.74, 0.1); sp(410, '#ffffff', 15, 0.76, 0.3);
  CP(c, () => c.arc(cx, cy, 300, 0, TAU), () => HT(c, cx - 300, cy - 300, 600, 600, 24, '#ff8fb8', (p, v) => cl(v * 0.9 - 0.15)));
  T(c, cx, cy + 10, 0.05 * sn(t, 2), 1 + 0.2 * b, () => {
    P(c, HB.map((p) => [p[0] * 15 + 20, p[1] * 15 + 24]), '#15122b'); hrt(c, 0, 0, 15, '#f72d6b', 0, 13);
    CP(c, () => { HB.forEach((p, i) => (i ? c.lineTo(p[0] * 14.4, p[1] * 14.4) : c.moveTo(p[0] * 14.4, p[1] * 14.4))); }, () => { HT(c, -250, -230, 500, 500, 22, '#b3123f', (p, v) => cl((p + v) * 0.75 - 0.6, 0, 1)); });
    SM(c, [[-170, -60], [-175, -130], [-120, -172], [-70, -165]], false, null, '#ffffff', 24);
  });
  A(14, (i) => { const a = -Math.PI / 2 + (i - 6.5) * 0.43, e = 1 - (1 - u) ** 2, d = 330 + 520 * e, s = 4.2 * Math.sin(Math.PI * cl(u * 1.05)) * (0.7 + (i % 3) * 0.35); if (s > 0.15) hrt(c, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.85, s, ['#f72d6b', '#2bb7f0', '#ffffff'][i % 3], sn(u, 1, i * 0.2) * 0.3, 6); });
  A(5, (i) => { const g = kf(t * 2, [[0.05 * i, 0.5], [0.12 + 0.05 * i, 1], [0.6, 0.5]]); R(c, 1380 - i * 14, 380 + i * 62, (300 - i * 44) * g, 30, 15, i % 2 ? '#f72d6b' : '#ffffff', '#15122b', 7); });
};

export const U0008HeartPopArt: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
