import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Wafel sebagai carta wafel, sirap mengisi petak. Teknik: makanan realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const OR: number[][] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) OR.push([j % 2 ? 5 - i : i, j]);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#5f8fb8', '#48779f', '#335c80'); c.fillRect(0, 0, W, H); A(22, (i) => L(c, [[0, i * 50], [W, i * 50 + 12]], al(i % 2 ? '#ffffff' : '#1c3a55', 0.07), 14)); const X = 1240, Y = 550, cs = 118, x0 = X - cs * 3, y0 = Y - cs * 3; SE(c, X + 26, Y + 42, 560, 530, 0.5, '#0f2436'); C(c, X, Y, 500, LG(c, X - 350, Y - 380, X + 350, Y + 380, '#ffffff', '#d8dfe4')); C(c, X, Y, 440, LG(c, X - 300, Y - 300, X + 300, Y + 300, '#e6ecef', '#ffffff'));
  R(c, x0 - 22 + 12, y0 - 22 + 22, cs * 6 + 44, cs * 6 + 44, 50, al('#4a2a10', 0.4)); R(c, x0 - 22, y0 - 22, cs * 6 + 44, cs * 6 + 44, 50, LG(c, x0, y0, x0 + 700, y0 + 700, '#f9d48a', '#e5a84a', '#c98430')); const u = fr(t), f = cl((u - 0.06) / 0.6) * 36, fade = sm(u, 0.84, 0.97); OR.forEach(([i, j], k) => { const x = x0 + i * cs + 11, y = y0 + j * cs + 11, s = cs - 22, v = cl(f - k) * 1; R(c, x, y, s, s, 13, LG(c, x, y, x + s, y + s, '#8f5518', '#b87628', '#d99a42')); R(c, x + 9, y + 12, s - 14, s - 14, 9, LG(c, x, y, x + s, y + s, '#c98430', '#dea04a')); if (v > 0 && fade < 1) OP(c, 1 - fade, () => { CP(c, () => c.roundRect(x, y, s, s, 13), () => { const r = s * 0.78 * Math.sqrt(v); C(c, x + s / 2, y + s / 2, r, LG(c, x, y, x + s, y + s, '#c9650f', '#9c3f08', '#6b2604')); C(c, x + s / 2, y + s / 2, r * 0.8, al('#e0801a', 0.45)); EL(c, x + s * 0.34, y + s * 0.28, s * 0.22 * v, s * 0.08 * v, al('#fff3d0', 0.85), null, 0, -0.4); }); }); });
  A(7, (i) => { L(c, [[x0 + i * cs - 5, y0 - 8], [x0 + i * cs - 5, y0 + cs * 6 + 8]], al('#fff0c0', 0.45), 5); L(c, [[x0 - 8, y0 + i * cs - 5], [x0 + cs * 6 + 8, y0 + i * cs - 5]], al('#fff0c0', 0.45), 5); }); A(60, (i) => C(c, x0 + ((i * 97) % (cs * 6)), y0 + Math.round(((i * 53) % (cs * 6)) / cs) * cs + ((i % 5) - 2) * 2, 3, al('#a8651c', 0.45)));
  const k = Math.min(35, Math.floor(f)), q = OR[k], nq = OR[Math.min(35, k + 1)], m = sm(f - k, 0.6, 1), px = x0 + (lp(q[0], nq[0], m) + 0.5) * cs, py = y0 + (lp(q[1], nq[1], m) + 0.5) * cs, on = sm(u, 0.02, 0.07) * (1 - sm(u, 0.665, 0.72)); if (on > 0) { const sw = 8 * on + 2, tx = lp(px, 1000, 0.45), top = -40; const a = A(14, (i) => { const v = i / 13; return [lp(tx, px, Math.sqrt(v)) + 4 * Math.sin(v * 9 + TAU * t * 20), lp(top, py, v)]; }); SM(c, a.map((p) => [p[0] + 20, p[1] + 20]), false, null, al('#4a2a10', 0.25 * on), sw * 2); SM(c, a, false, null, '#a8480a', sw * 2); SM(c, a.map((p) => [p[0] - 3, p[1]]), false, null, al('#ffc46a', 0.8), sw * 0.6); EL(c, px, py, 22 * on, 14 * on, al('#e08a2a', 0.9)); }
  const by = X + 300; R(c, by - 72 + 6, Y - 340 + 12, 120, 104, 18, al('#4a2a10', 0.3)); R(c, by - 72, Y - 340, 120, 104, 18, LG(c, by - 72, Y - 340, by + 48, Y - 236, '#fff6c8', '#f5d873')); [[790, 860, 1], [860, 930, 1], [770, 960, 0], [1690, 260, 0], [1740, 330, 1], [1660, 340, 1], [700, 900, 1]].forEach((b) => { SE(c, b[0] + 10, b[1] + 16, 50, 46, 0.45, '#0f2436'); if (b[2]) { C(c, b[0], b[1], 36, LG(c, b[0] - 24, b[1] - 28, b[0] + 24, b[1] + 28, '#8fa8e6', '#3a4f9c', '#1c2655')); P(c, ST(b[0] + 4, b[1] - 6, 14, 5, 0.5), '#141c40'); EL(c, b[0] - 13, b[1] - 16, 9, 5, al('#ffffff', 0.5), null, 0, -0.6); } else A(13, (i) => { const a = i * 2.4, r = 7.5 * Math.sqrt(i); C(c, b[0] + Math.cos(a) * r, b[1] + Math.sin(a) * r, 12, i % 2 ? '#d92f4a' : '#e84a62'); C(c, b[0] + Math.cos(a) * r - 3, b[1] + Math.sin(a) * r - 4, 3.5, al('#ffffff', 0.55)); }); });
  A(3, (i) => { const y = 430 + i * 88; R(c, 150, y, [400, 280, 190][i], 26, 13, al('#ffffff', 0.25)); R(c, 150, y, [400, 280, 190][i] * (i ? 1 : cl(f / 36) * (1 - fade)), 26, 13, i ? al('#ffffff', 0.35) : '#ffd48a'); }); GR(c, 0.06);
};

export const U0123WaffleGridChart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
