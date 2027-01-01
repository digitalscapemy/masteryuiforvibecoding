import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Tiub neon: a = kecerahan 0..1. */
const neon = (c: C, d: string, h: string, w: number, a: number) => { const p = new Path2D(d); c.strokeStyle = mx(h, '#15101c', 0.72); c.lineWidth = w; c.stroke(p); if (a < 0.02) return; c.save(); c.globalCompositeOperation = 'lighter'; for (const [k, o] of [[7.5, 0.035], [5, 0.06], [3.2, 0.1], [2, 0.18]]) { c.strokeStyle = ca(h, o * a); c.lineWidth = w * k; c.stroke(p); } c.restore(); c.strokeStyle = ca(h, a); c.lineWidth = w; c.stroke(p); c.strokeStyle = ca('#ffffff', 0.85 * a); c.lineWidth = w * 0.42; c.stroke(p); };

/** Papan neon dua cincin bertaut dan anak panah hati menyala atas dinding daun hijau. */
const bg = (c: C) => { full(c, '#0c2418'); const r = mulberry32(9); for (let L = 0; L < 4; L++) for (let i = 0; i < 620; i++) { const x = r() * (W + 100) - 50, y = r() * (H + 100) - 50, a = r() * TAU, l = 46 + r() * 50, k = L / 3 + r() * 0.3; const h = mx('#123824', ['#3f8a4c', '#5fa85a', '#2f7a50'][Math.floor(r() * 3)], k * 0.9); at(c, x + 4, y + 7, a, 1, () => { c.fillStyle = 'rgba(2,14,8,.3)'; c.beginPath(); c.ellipse(l / 2, 0, l / 2, l * 0.2, 0, 0, TAU); c.fill(); }); leaf(c, x, y, a, l, l * 0.28, lg(c, x, y - 20, x, y + 20, mx(h, '#d9f2c0', 0.2), h, mx(h, '#05140c', 0.35)), 'rgba(220,244,200,.22)'); } c.fillStyle = 'rgba(4,16,14,.5)'; c.fillRect(0, 0, W, H); vig(c, 0.6, '#020a06'); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.55), on = (a: number) => { const u = (t - a) / 0.05, k = u < 0 ? 0 : u < 1 ? (Math.sin(u * 22) > 0 ? 0.35 + 0.65 * u : 0.1) : 1; return k * (1 - sm(0.92, 0.985, t)) * (0.97 + 0.03 * wave(t0, 11, a)); }, A = on(0.04), B = on(0.12), D = on(0.22), E = on(0.3), X = 690, Y = 520;
  glow(c, X - 110, Y, 640, '#ffe2b0', 0.3 * A); glow(c, X + 160, Y, 640, '#ffe2b0', 0.3 * B); glow(c, X, Y - 20, 760, '#ff4f94', 0.22 * D); glow(c, X + 30, Y + 320, 520, '#ff4f94', 0.16 * E);
  const sd = (d: string) => { c.save(); c.translate(12, 18); ps(c, d, 'rgba(0,8,4,.5)', 20); c.restore(); }, ci = (x: number, r: number, a0 = 0, a1 = TAU) => { const P = arr(73, (i) => { const a = a0 + ((a1 - a0) * i) / 72; return `${i ? 'L' : 'M'}${(x + Math.cos(a) * r).toFixed(1)} ${(Y + Math.sin(a) * r).toFixed(1)}`; }); return P.join(''); };
  const R1 = ci(X - 120, 200), R2 = ci(X + 130, 200), HT = `M${X + 5} ${Y + 84}C${X - 130} ${Y + 4} ${X - 88} ${Y - 110} ${X + 5} ${Y - 42}C${X + 98} ${Y - 110} ${X + 140} ${Y + 4} ${X + 5} ${Y + 84}`; for (const d of [R1, R2]) sd(d); neon(c, R1, '#ffd9a0', 15, A); neon(c, R2, '#ffd9a0', 15, B); neon(c, ci(X - 120, 200, -0.9, -0.1), '#ffd9a0', 15, A); const g = `M${X + 130 - 52} ${Y - 232}L${X + 130 - 28} ${Y - 272}L${X + 130 + 28} ${Y - 272}L${X + 130 + 52} ${Y - 232}L${X + 130} ${Y - 196}ZM${X + 130 - 52} ${Y - 232}L${X + 130 + 52} ${Y - 232}M${X + 130 - 16} ${Y - 232}L${X + 130} ${Y - 198}L${X + 130 + 16} ${Y - 232}`; sd(g); neon(c, g, '#bff0ff', 8, B); sd(HT); neon(c, HT, '#ff5f9e', 14, D);
  const ar = `M${X - 430} ${Y + 150}L${X - 160} ${Y + 60}M${X + 170} ${Y - 50}L${X + 440} ${Y - 140}M${X + 380} ${Y - 156}L${X + 444} ${Y - 142}L${X + 410} ${Y - 84}M${X - 430} ${Y + 150}L${X - 474} ${Y + 130}M${X - 430} ${Y + 150}L${X - 452} ${Y + 192}M${X - 392} ${Y + 137}L${X - 436} ${Y + 117}M${X - 392} ${Y + 137}L${X - 414} ${Y + 179}`; sd(ar); neon(c, ar, '#ff5f9e', 11, D); const un = `M${X - 250} ${Y + 330}C${X - 120} ${Y + 280} ${X - 40} ${Y + 380} ${X + 40} ${Y + 326}C${X + 100} ${Y + 288} ${X + 190} ${Y + 300} ${X + 290} ${Y + 330}`; sd(un); neon(c, un, '#ff9fc4', 9, E); for (const [x, y, s, k] of [[X - 330, Y - 230, 1, 0.34], [X + 390, Y + 210, 0.8, 0.38], [X - 250, Y + 270, 0.6, 0.42]]) { const d = `M${x} ${y - 34 * s}L${x} ${y + 34 * s}M${x - 34 * s} ${y}L${x + 34 * s} ${y}M${x - 18 * s} ${y - 18 * s}L${x + 18 * s} ${y + 18 * s}M${x + 18 * s} ${y - 18 * s}L${x - 18 * s} ${y + 18 * s}`; neon(c, d, '#fff0b8', 6, on(k) * (0.55 + 0.45 * wave(t0, 3, k * 5))); }
  for (let i = 0; i < 20; i++) { const u = fr(t0 + i * 0.618), x = ((i * 313) % W) + 40 * Math.sin(u * 6 + i), y = 1060 - 1000 * u; glow(c, x, y, 22, i % 2 ? '#ff9fc4' : '#ffe2b0', 0.5 * Math.sin(Math.PI * u) * A); }
};
export const C0499NeonEverAfter: React.FC = () => <Cv draw={draw} bg={bg} />;
