import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const iso = (cx: number, cy: number, s: number) => (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: top, kiri (y maks), kanan (x maks). */
const box = (c: C, I: (x: number, y: number, z: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, a: string, b: string, e: string) => { pg(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], b, b, 0.6); pg(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], e, e, 0.6); pg(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], a, a, 0.6); };

/** Isometrik: pinggan sushi berwarna bergerak atas tali sawat mengelilingi kaunter kecil. */
const I = iso(1130, 250, 80), LX = 9.5, LY = 5.5, RR = 1.7;
const track = (u: number) => { const a = LX - 2 * RR, b = LY - 2 * RR, q = (Math.PI / 2) * RR, L = 2 * (a + b) + 4 * q; let s = fr(u) * L; const seg: [number, (k: number) => number[]][] = [[a, (k) => [RR + k, 0]], [q, (k) => [LX - RR + RR * Math.sin(k / RR), RR - RR * Math.cos(k / RR)]], [b, (k) => [LX, RR + k]], [q, (k) => [LX - RR + RR * Math.cos(k / RR), LY - RR + RR * Math.sin(k / RR)]], [a, (k) => [LX - RR - k, LY]], [q, (k) => [RR - RR * Math.sin(k / RR), LY - RR + RR * Math.cos(k / RR)]], [b, (k) => [0, LY - RR - k]], [q, (k) => [RR - RR * Math.cos(k / RR), RR - RR * Math.sin(k / RR)]]]; for (const [l, f] of seg) { if (s <= l) return f(s); s -= l; } return [RR, 0]; };
const ring = (d: number, z: number) => arr(97, (i) => { const p = track(i / 96), q = track(i / 96 + 0.001), a = Math.atan2(q[1] - p[1], q[0] - p[0]); return I(p[0] + Math.sin(a) * d, p[1] - Math.cos(a) * d, z); });
const bg = (c: C) => {
  full(c, lg(c, 0, 0, W, H, '#fbe3d4', '#f6c9b5')); pg(c, [I(-3.2, -3, 0), I(13, -3, 0), I(13, 9, 0), I(-3.2, 9, 0)], '#e9ab92'); for (let i = 0; i < 17; i++) for (let j = 0; j < 12; j++) if ((i + j) % 2) pg(c, [I(-3.2 + i * 0.953, -3 + j, 0), I(-2.25 + i * 0.953, -3 + j, 0), I(-2.25 + i * 0.953, -2 + j, 0), I(-3.2 + i * 0.953, -2 + j, 0)], '#e39f84');
  box(c, I, 2, 1.6, 0, 5.6, 2.3, 1.0, '#f4d6a6', '#c98f56', '#b07a44'); box(c, I, 2.6, 2.0, 1.0, 1.5, 1.3, 0.6, '#5a6a7a', '#3a4652', '#2c3640'); box(c, I, 5.4, 2.1, 1.0, 1.6, 1.1, 0.25, '#e9c48c', '#b5824a', '#9a6c3a');
  for (const [x, y] of [[-1.9, 1], [-1.9, 3], [-1.9, 5], [2, 7.4], [4.2, 7.4], [6.4, 7.4], [11.4, 1.4], [11.4, 3.6]]) { const p = I(x, y, 0), q = I(x, y, 1.0); sh(c, p[0] + 8, p[1] + 6, 50, 24, 0.3, '#5a2010'); rr(c, p[0] - 7, q[1], 14, p[1] - q[1], 5, '#4a3a42'); el(c, p[0], p[1], 26, 13, '#4a3a42'); el(c, q[0], q[1] + 9, 42, 21, '#a52d3a'); el(c, q[0], q[1], 42, 21, '#e0505a'); }
};
const SU = [(c: C) => { for (const d of [-15, 13]) { rr(c, d - 20, -18 + d * 0.5, 42, 24, 11, '#fffdf6'); pf(c, `M${d - 24} ${-16 + d * 0.5}C${d - 20} ${-34 + d * 0.5} ${d + 20} ${-34 + d * 0.5} ${d + 26} ${-12 + d * 0.5}C${d + 16} ${-4 + d * 0.5} ${d - 16} ${-6 + d * 0.5} ${d - 24} ${-16 + d * 0.5}Z`, '#ff8a5c'); for (const k of [-8, 4, 14]) ln(c, [[d + k, -28 + d * 0.5], [d + k + 5, -8 + d * 0.5]], '#ffd0b5', 3); } },
  (c: C) => { for (const [x, y] of [[-20, -8], [12, -2], [-2, -24]]) { rr(c, x - 18, y - 6, 36, 20, 7, '#1d2b2a'); el(c, x, y - 6, 18, 11, '#1d2b2a'); el(c, x, y - 6, 15, 9, '#fffdf6'); el(c, x, y - 6, 6, 4, '#ff6f5a'); } },
  (c: C) => { for (const d of [-15, 13]) { rr(c, d - 20, -18 + d * 0.5, 42, 24, 11, '#fffdf6'); rr(c, d - 23, -28 + d * 0.5, 48, 17, 7, '#ffd34f'); pg(c, [[d - 5, -29 + d * 0.5], [d + 7, -29 + d * 0.5], [d + 7, 6 + d * 0.5], [d - 5, 6 + d * 0.5]], '#22302e'); } },
  (c: C) => { for (const [x, y] of [[-18, -6], [14, -2]]) { rr(c, x - 19, y - 14, 38, 24, 8, '#1d2b2a'); el(c, x, y - 14, 19, 10, '#1d2b2a'); for (let i = 0; i < 9; i++) el(c, x + Math.cos(i * 2.4) * 11, y - 16 + Math.sin(i * 2.4) * 5, 5, 5, i % 2 ? '#ff8a2e' : '#ffae4a'); } },
  (c: C) => { for (const d of [-15, 13]) { rr(c, d - 20, -18 + d * 0.5, 42, 24, 11, '#fffdf6'); pf(c, `M${d - 24} ${-16 + d * 0.5}C${d - 20} ${-34 + d * 0.5} ${d + 20} ${-34 + d * 0.5} ${d + 26} ${-12 + d * 0.5}C${d + 16} ${-4 + d * 0.5} ${d - 16} ${-6 + d * 0.5} ${d - 24} ${-16 + d * 0.5}Z`, '#d63a4e'); ln(c, [[d - 14, -22 + d * 0.5], [d + 14, -19 + d * 0.5]], '#f28a92', 4); } }];
const draw = (c: C, t: number) => {
  const side = (d: number, z0: number, z1: number, f: string) => { const a = ring(d, z0), b = ring(d, z1); for (let i = 0; i < 96; i++) pg(c, [a[i], a[i + 1], b[i + 1], b[i]], f, f, 1); };
  side(0.62, 0, 1.15, '#7a8790'); const O = ring(0.62, 1.15), N = ring(-0.62, 1.15); c.beginPath(); O.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); N.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = '#48545d'; c.fill('evenodd');
  for (let i = 0; i < 64; i++) { const u = i / 64 + t / 4, p = track(u), q = track(u + 0.001), a = Math.atan2(q[1] - p[1], q[0] - p[0]), nx = Math.sin(a) * 0.56, ny = -Math.cos(a) * 0.56; ln(c, [I(p[0] + nx, p[1] + ny, 1.15), I(p[0] - nx, p[1] - ny, 1.15)], '#36414a', 3.5); } ln(c, O, '#dfe6ea', 5); ln(c, N, '#dfe6ea', 5);
  const PL = ['#e0505a', '#3fa7c9', '#f2b63a', '#57b37a', '#8a6fd0'], n = 20; arr(n, (i) => ({p: track(i / n + t / 4), i})).sort((a, b) => a.p[0] + a.p[1] - b.p[0] - b.p[1]).forEach(({p, i}) => { const q = I(p[0], p[1], 1.2); el(c, q[0] + 3, q[1] + 6, 50, 26, 'rgba(0,0,0,.28)'); el(c, q[0], q[1], 50, 26, PL[i % 5]); el(c, q[0], q[1] - 4, 48, 24, mx(PL[i % 5], '#ffffff', 0.25)); el(c, q[0], q[1] - 4, 36, 17, '#fffaf2'); at(c, q[0], q[1] - 6, 0, 1, () => SU[i % 5](c)); });
  for (let i = 0; i < 3; i++) { const p = I(3.3, 2.7, 1.7); const u = fr(t * 2 + i / 3); ps(c, `M${p[0] - 12 + i * 12} ${p[1] - u * 90}c-14 -16 14 -28 0 -44`, ca('#ffffff', 0.8 * Math.sin(Math.PI * u)), 7); }
};
export const C0418SushiBelt: React.FC = () => <Cv draw={draw} bg={bg} />;
