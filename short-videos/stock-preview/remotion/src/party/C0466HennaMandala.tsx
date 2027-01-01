import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Corak inai melukis diri dari pusat ke luar menjadi mandala, kemudian pudar dan tumbuh semula. */
const X = 760, Y = 540, BR = '#7a2e16';
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#fbf0dc', '#f3e0c0')); grain(c, 0.07, 6, 40000, '#a8763a'); glow(c, X, Y, 620, '#ffffff', 0.35, false); for (const [x, y] of [[1700, 200], [1760, 900]]) for (let i = 0; i < 3; i++) es(c, x, y, 40 + i * 26, 40 + i * 26, 'rgba(122,46,22,.07)', 5); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.8), G = t < 0.9 ? 1 : 1 - sm(0.9, 0.985, t); c.globalAlpha = G; const g = (a: number, b: number) => sm(a, b, t), rot = 0;
  const ring = (n: number, off: number, f: (i: number) => void) => { for (let i = 0; i < n; i++) at(c, X, Y, ((i + off) / n) * TAU + rot, 1, () => f(i)); }, part = (P: number[][], k: number, w: number) => { if (k <= 0) return; const m = Math.max(2, Math.round(P.length * k)); for (let i = 1; i < m; i++) { const u = i / P.length; c.beginPath(); c.moveTo(P[i - 1][0], P[i - 1][1]); c.lineTo(P[i][0], P[i][1]); c.strokeStyle = BR; c.lineWidth = w * (0.7 + 0.5 * Math.sin(Math.PI * u)); c.stroke(); } if (k < 1) el(c, P[m - 1][0], P[m - 1][1], w * 0.95, w * 0.95, '#4a1808'); }, dot = (x: number, y: number, r: number, k: number) => { if (k > 0) el(c, x, y, r * k, r * k, BR); }, arc = (r: number, k: number, w: number) => part(arr(121, (i) => [X + Math.cos((i / 120) * TAU - 1.57) * r, Y + Math.sin((i / 120) * TAU - 1.57) * r]), k, w);
  dot(X, Y, 20, g(0, 0.03)); arc(36, g(0.01, 0.06), 5);
  ring(8, 0, () => { const k = g(0.04, 0.12); part(crv([[36, 0], [56, -20], [90, -18], [112, 0], [90, 18], [56, 20], [36, 0]], 8), k, 5.5); part([[48, 0], [94, 0]], g(0.1, 0.13), 4); dot(122, 0, 5, g(0.12, 0.14)); }); arc(132, g(0.12, 0.2), 6); arc(142, g(0.13, 0.21), 3);
  ring(16, 0.5, () => { part(arr(15, (i) => { const a = Math.PI * (i / 14) - Math.PI / 2; return [142 + Math.cos(a) * 30, Math.sin(a) * 27]; }), g(0.18, 0.26), 5); dot(156, 0, 7, g(0.24, 0.27)); dot(184, 0, 4.5, g(0.25, 0.28)); });
  ring(8, 0.5, () => { const k = g(0.24, 0.4); part(crv([[190, 0], [216, -50], [262, -62], [300, -30], [330, 10], [296, 6], [282, 38], [240, 48], [206, 30], [190, 0]], 8), k, 6.5); part(crv([[212, 2], [232, -32], [264, -38], [284, -14], [266, 4], [244, 0], [248, -16]], 8), g(0.34, 0.42), 4); for (let i = 0; i < 6; i++) dot(220 + i * 13, 30 - i * 3.4, 3.2, g(0.38 + i * 0.008, 0.41 + i * 0.008)); });
  ring(8, 0, () => { const k = g(0.3, 0.42); part(crv([[192, 0], [230, -26], [286, -20], [336, 0], [286, 20], [230, 26], [192, 0]], 8), k, 6); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) part([[222 + i * 20, 0], [236 + i * 20, s * (16 - Math.abs(i - 1.5) * 3)]], g(0.38 + i * 0.01, 0.42 + i * 0.01), 3.2); part([[206, 0], [322, 0]], g(0.37, 0.42), 3.6); dot(350, 0, 7, g(0.42, 0.44)); }); arc(362, g(0.42, 0.52), 6.5); arc(374, g(0.43, 0.53), 3);
  ring(48, 0, (i) => dot(386, 0, i % 2 ? 4 : 6, g(0.48 + i * 0.0015, 0.5 + i * 0.0015))); ring(16, 0, () => { part(crv([[374, -66], [420, -62], [448, -30], [470, 0], [448, 30], [420, 62], [374, 66]], 8), g(0.5, 0.64), 6.5); part(crv([[392, -40], [420, -38], [440, 0], [420, 38], [392, 40]], 8), g(0.56, 0.66), 3.6); leaf(c, 402, 0, 0, 34 * g(0.62, 0.66), 12 * g(0.62, 0.66), BR); dot(482, 0, 7, g(0.64, 0.67)); dot(498, 0, 4.5, g(0.65, 0.68)); dot(510, 0, 3, g(0.66, 0.69)); });
  ring(16, 0.5, () => { part(crv([[400, 0], [450, 6], [480, -14], [470, -32], [452, -26], [458, -14]], 8), g(0.58, 0.68), 4.5); part(crv([[420, 2], [456, 16], [486, 20], [500, 6]], 8), g(0.6, 0.69), 4); }); c.globalAlpha = 1;
  const a = pulse(t, 0.8, 0.06); glow(c, X, Y, 620, '#ffb46a', 0.28 * a, false); for (let i = 0; i < 12; i++) spk(c, X + Math.cos(i * 0.5236) * 482, Y + Math.sin(i * 0.5236) * 482, 44, '#ffcf8a', a * 0.9);
};
export const C0466HennaMandala: React.FC = () => <Cv draw={draw} bg={bg} />;
