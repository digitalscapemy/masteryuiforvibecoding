import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pelan lantai cip segi empat daripada kaca warna: blok menyala bergilir. Teknik: kaca warna. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rO = mulberry32(28), BLK = (() => { const o: {x: number; y: number; w: number; h: number; c: number; q: number}[] = []; const sp = (x: number, y: number, w: number, h: number, n: number) => { if (n === 0 || (Math.max(w, h) < 190 && rO() < 0.5)) { o.push({x, y, w, h, c: Math.floor(rO() * 4), q: rO()}); return; } const u = 0.34 + rO() * 0.32; if (w > h) { sp(x, y, w * u, h, n - 1); sp(x + w * u, y, w * (1 - u), h, n - 1); } else { sp(x, y, w, h * u, n - 1); sp(x, y + h * u, w, h * (1 - u), n - 1); } }; sp(0, 0, 840, 840, 4); return o; })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#14131b', '#1e1c28', '#0d0c12'); const X = 130, Y = 120; G(c, X + 420, Y + 420, 900, '#ffc46a', 0.22); for (let i = 0; i < 3; i++) { c.fillStyle = LG(c, X + 840, 0, W + 200, 0, ['#3a6ae044', '#ffb83a3a', '#d8304a3a'][i], '#00000000'); const a = Y + 120 + i * 220 + 30 * wave(t, 1, i * 0.3); P(c, [[X + 850, a], [X + 850, a + 190], [W + 100, a + 520], [W + 100, a + 130]], c.fillStyle); } R(c, X - 46, Y - 46, 932, 932, 14, LG(c, X, Y, X + 840, Y + 840, '#5a5364', '#2a2632'), '#0a090d', 6); for (let i = 0; i < 15; i++) for (const [x, y] of [[X + 8 + i * 59, Y - 28], [X + 8 + i * 59, Y + 868], [X - 28, Y + 8 + i * 59], [X + 868, Y + 8 + i * 59]]) { const g = Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 2 - i / 15)), 6); R(c, x - 13, y - 13, 26, 26, 4, M('#a8762a', '#fff0b0', g), '#0a090d', 5); } R(c, X - 8, Y - 8, 856, 856, 4, '#0a090d'); const KB = [['#1f3fa8', '#3a78e0', '#8fc4ff'], ['#c98a1e', '#f0b83a', '#fff0a8'], ['#a81c34', '#e0443a', '#ffb09a'], ['#1f7a8a', '#3ab4b8', '#b0fff0']];
  BLK.forEach((b, i) => { const g = Math.pow(os(t, 1, i / BLK.length), 2), k = KB[b.c], nx = Math.max(1, Math.round(b.w / (b.q > 0.5 ? 54 : 92))), ny = Math.max(1, Math.round(b.h / (b.q > 0.5 ? 54 : 70))), cw = b.w / nx, ch = b.h / ny; for (let u = 0; u < nx; u++) for (let v = 0; v < ny; v++) { const h = fr(Math.sin(i * 9.7 + u * 5.3 + v * 3.1) * 43.7), l = cl(g + 0.3 * Math.pow(os(t, 2, h), 4)), x = X + b.x + u * cw, y = Y + b.y + v * ch, kk = M(M(k[0], k[1], h), k[2], l * 0.9); R(c, x, y, cw, ch, 0, LG(c, x, y, x + cw, y + ch, M(kk, '#ffffff', 0.3), kk, M(kk, '#05050a', 0.35)), '#0a090d', 7); if (b.q > 0.72) L(c, [[x, y], [x + cw, y + ch]], '#0a090d', 5); } R(c, X + b.x, Y + b.y, b.w, b.h, 0, undefined, '#0a090d', 15); if (g > 0.3) G(c, X + b.x + b.w / 2, Y + b.y + b.h / 2, Math.max(b.w, b.h) * 0.9, k[2], 0.3 * g); }); for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618); C(c, 1080 + (i * 191) % 820, 200 + (i * 131) % 800 - u * 90, 2.6 * Math.sin(u * Math.PI), '#ffe2b099'); }
};

export const Z0150GlassDieShot: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
