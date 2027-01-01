import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Petak hari dalam jurnal mood mekar jadi bunga. Teknik: gradien aurora. */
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const fl0 = (c: Ctx, x: number, y: number, r: number, n: number, k: string, k2: string, rot: number, o: number) => T(c, x, y, rot, 1, () => { A(n, (i) => T(c, 0, 0, (i / n) * TAU, 1, () => EL(c, r * 0.56 * o, 0, r * 0.5 * (0.3 + 0.7 * o), r * (1.9 / n + 0.03) * (0.4 + 0.6 * o), LG(c, 0, 0, r, 0, k2, k)))); C(c, 0, 0, r * 0.25, '#fff3b8'); C(c, 0, 0, r * 0.13, '#ffc96a'); });
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#efe6ff', '#ffe9ea', '#e2f6f0'); c.fillRect(0, 0, W, H); [['#b49cff', 300, 260, 620], ['#ffb5a0', 1560, 220, 620], ['#8fe6cc', 1250, 900, 680], ['#ffc4e4', 420, 950, 560], ['#a8ccff', 980, 360, 480]].forEach((q, i) => GL(c, (q[1] as number) + 150 * sn(t, 1, i * 0.2), (q[2] as number) + 100 * sn(t, 1, i * 0.2 + 0.25), q[3] as number, q[0] as string, 0.62)); A(6, (i) => { const pt = A(13, (j) => [j * 170 - 60, 170 + i * 46 + 90 * Math.sin(j * 0.6 + i * 0.35 + TAU * t) + 40 * Math.sin(j * 1.1 - TAU * t)]); SM(c, pt, false, null, al('#ffffff', 0.13), 40); });
  const X = 360, Y = 90, w = 660, h = 900; SH(c, X + 10, Y + 24, w, h, 64, 50, 0.24, '#6a4a9a'); R(c, X, Y, w, h, 64, al('#ffffff', 0.72)); R(c, X, Y, w, h, 64, null, al('#ffffff', 0.9), 4); R(c, X + 50, Y + 54, 240, 30, 15, '#6a55a8'); R(c, X + 50, Y + 102, 150, 16, 8, '#c8bce4'); const fw = (d: number) => kf(t, [[0, 0], [0.05 + d * 0.0215, 0], [0.13 + d * 0.0215, 1.1], [0.16 + d * 0.0215, 1], [0.9, 1], [0.985, 0]]), PL = [['#ff9fb0', '#ffe0dc'], ['#a58cff', '#e6dcff'], ['#5fd0b0', '#d4f7ea'], ['#ffb870', '#fff0cf'], ['#7fb4ff', '#dcebff'], ['#f090d8', '#ffe2f6']]; A(7, (i) => C(c, X + 78 + i * 84, Y + 168, 6, '#b8a8dc')); A(28, (d) => { const x = X + 78 + (d % 7) * 84, y = Y + 238 + Math.floor(d / 7) * 104, v = fw(d), k = PL[(d * 5 + Math.floor(d / 4)) % 6]; R(c, x - 36, y - 36, 72, 72, 22, mx('#f0eafa', k[1], cl(v)), al('#ffffff', 0.9), 3); if (v <= 0.02) { C(c, x, y, 7, '#cfc3e8'); return; } fl0(c, x, y, 30 * v, 5 + (d % 4), k[0], k[1], 0.25 * sn(t, 1, d * 0.07) + (1 - cl(v)) * 1.4, cl(v)); }); const S = A(7, (i): Pt => [X + 64 + i * 89, Y + 770 - 36 * Math.sin(i * 1.15 + TAU * t) - 14 * Math.sin(i * 2.1)]); R(c, X + 40, Y + 672, w - 80, 180, 36, al('#ffffff', 0.75)); SM(c, S, false, null, LG(c, X, 0, X + w, 0, '#a58cff', '#ff9fb0', '#5fd0b0'), 11); S.forEach((q, i) => C(c, q[0], q[1], 12, '#ffffff', ['#a58cff', '#c890e8', '#f090c8', '#ff9fb0', '#e0b0a0', '#90c8a8', '#5fd0b0'][i], 7));
  const big = 0.92 + 0.08 * sn(t, 2), cx = 1430, cy = 560; GL(c, cx, cy, 420, '#ffffff', 0.6); A(3, (j) => fl0(c, cx, cy, (250 - j * 62) * big, 12 - j * 2, [['#a58cff', '#e6dcff'], ['#f090d8', '#ffe2f6'], ['#ff9fb0', '#ffe0dc']][j][0], [['#a58cff', '#e6dcff'], ['#f090d8', '#ffe2f6'], ['#ff9fb0', '#ffe0dc']][j][1], (j % 2 ? -1 : 1) * TAU * t / (12 - j * 2) + j * 0.3, 1)); A(22, (i) => { const u = fr(t * (1 + (i % 2)) + i * 0.137), a = i * 2.4; T(c, cx + Math.cos(a) * (140 + u * 330), cy + Math.sin(a) * (120 + u * 260) - u * 120, a + u * 5, 1, () => EL(c, 0, 0, 15, 8, al(PL[i % 6][0], 0.75 * Math.sin(Math.PI * u)))); }); GR(c, 0.04);
};

export const U0200MoodJournalApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.6) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
