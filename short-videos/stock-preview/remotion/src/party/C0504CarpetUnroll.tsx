import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
const iso = (cx: number, cy: number, s: number) => (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: top, kiri (y maks), kanan (x maks). */
const box = (c: C, I: (x: number, y: number, z: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, a: string, b: string, e: string) => { pg(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], b, b, 0.6); pg(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], e, e, 0.6); pg(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], a, a, 0.6); };

/** Isometrik: permaidani merah bergolek turun di tangga marmar, tiang emas di kiri dan kanan. */
const I = iso(1060, 420, 70), N = 7; const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#e9eef6', '#c9d4e6')); pg(c, [I(-4, -3.6, -3.5), I(9.4, -3.6, -3.5), I(9.4, 5, -3.5), I(-4, 5, -3.5)], '#b4c2da'); for (let i = 0; i < 14; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2) pg(c, [I(-4 + i, -3.6 + j, -3.5), I(-3 + i, -3.6 + j, -3.5), I(-3 + i, -2.6 + j, -3.5), I(-4 + i, -2.6 + j, -3.5)], '#a9b9d4'); box(c, I, -4, -2.6, -3.5, 3.2, 6.2, 3.5, '#ffffff', '#cdd6e6', '#b2bfd6'); for (let i = 0; i < N; i++) box(c, I, -0.8 + i * 0.8, -2.6, -3.5, 0.8, 6.2, 3.5 - (i + 1) * 0.5 + 0.0, i % 2 ? '#fbfcfe' : '#f2f5fa', '#c4cfe2', '#a9b8d2'); };
const stp = (s: number): number[] => { if (s < 3.2) return [-4 + s, 0]; let q = s - 3.2; for (let i = 0; i < N; i++) { if (q < 0.5) return [-0.8 + i * 0.8, -i * 0.5 - q]; q -= 0.5; if (q < 0.8) return [-0.8 + i * 0.8 + q, -(i + 1) * 0.5]; q -= 0.8; } return [-0.8 + N * 0.8 + q, -3.5]; };
const post = (c: C, x: number, y: number, z: number) => { const a = I(x, y, z), b = I(x, y, z + 1.35); el(c, a[0], a[1], 22, 12, '#a8741e'); el(c, a[0], a[1] - 4, 20, 11, '#f2cf7a'); rr(c, a[0] - 5, b[1], 10, a[1] - b[1] - 4, 4, lg(c, a[0] - 5, 0, a[0] + 5, 0, ...GOLD)); el(c, b[0], b[1] - 5, 11, 11, rg(c, b[0] - 4, b[1] - 9, 15, '#fff3c4', '#e0a93f', '#8a5614')); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.55), L = 3.2 + N * 1.3 + 3.4, u = ud(t, 0.02, 0.5, 0.78, 0.98), s = 0.9 + (L - 0.9) * u, y0 = -0.5, y1 = 1.5, n = 120; const ps0 = [[-3.2, 0], [-0.9, 0], [0.7, -1], [2.3, -2], [3.9, -3], [5.4, -3.5], [7.2, -3.5]]; const rope = (y: number) => { for (let i = 0; i < ps0.length - 1; i++) { const a = I(ps0[i][0], y, ps0[i][1] + 1.3), b = I(ps0[i + 1][0], y, ps0[i + 1][1] + 1.3), d = 40 + 5 * wave(t0, 2, i * 0.17 + y); for (const [h, w] of [['#6a0c1c', 12], ['#c9243c', 8]] as [string, number][]) ps(c, `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + d * 1.6} ${b[0]} ${b[1]}`, h, w); } ps0.forEach((p) => post(c, p[0], y, p[1])); };
  rope(-1.9); for (let i = 0; i < n; i++) { const a = (i / n) * s, b = ((i + 1) / n) * s, p = stp(a), q = stp(b); const bits = Math.abs(p[1] - q[1]) > 0.01 && Math.abs(p[0] - q[0]) > 0.01 ? [[p, [p[0], q[1]]], [[p[0], q[1]], q]] : [[p, q]]; for (const [A, B] of bits) { const ver = Math.abs(A[1] - B[1]) > 0.004; const f = (y: number, e: number[]) => I(e[0] + 0.012, y, e[1] + 0.03); pg(c, [f(y0, A), f(y1, A), f(y1, B), f(y0, B)], ver ? '#a8182c' : '#d92a40', ver ? '#a8182c' : '#d92a40', 1); for (const y of [y0 + 0.12, y1 - 0.12]) pg(c, [f(y - 0.04, A), f(y + 0.04, A), f(y + 0.04, B), f(y - 0.04, B)], ver ? '#c98a2c' : '#f6cf7a'); } }
  const e = stp(s), R = 0.1 + 0.46 * (1 - u), ca0 = I(e[0], y0, e[1] + 0.03 + R), cb = I(e[0], y1, e[1] + 0.03 + R), r = R * 74, an = Math.atan2(cb[1] - ca0[1], cb[0] - ca0[0]), ll = Math.hypot(cb[0] - ca0[0], cb[1] - ca0[1]); sh(c, (ca0[0] + cb[0]) / 2 + 14, (ca0[1] + cb[1]) / 2 + r, ll * 0.62, r * 0.9 + 9, 0.34, '#2a3a5a'); at(c, ca0[0], ca0[1], an, 1, () => { rr(c, 0, -r, ll, 2 * r, r * 0.4, lg(c, 0, -r, 0, r, '#f2556a', '#d92a40', '#8a1022')); rr(c, ll * 0.06, -r, ll * 0.03, 2 * r, 2, '#f6cf7a'); rr(c, ll * 0.91, -r, ll * 0.03, 2 * r, 2, '#f6cf7a'); }); el(c, cb[0], cb[1], r * 0.86, r, '#8a1022', 0.2); c.beginPath(); for (let i = 0; i < 60; i++) { const q = i / 59, a = q * TAU * 3 + s * 2.4; c.lineTo(cb[0] + Math.cos(a) * r * 0.82 * q, cb[1] + Math.sin(a) * r * 0.94 * q); } c.strokeStyle = '#f2556a'; c.lineWidth = Math.max(1.5, r * 0.11); c.stroke(); rope(2.9);
  for (let i = 0; i < 16; i++) { const q = fr(t0 * 2 + i / 16), p = I(ps0[i % 7][0], i % 2 ? 2.9 : -1.9, ps0[i % 7][1] + 1.4); spk(c, p[0] - 3, p[1] - 8, 30, '#fff3c8', pulse(q, 0.5, 0.05)); }
};
export const C0504CarpetUnroll: React.FC = () => <Cv draw={draw} bg={bg} />;
