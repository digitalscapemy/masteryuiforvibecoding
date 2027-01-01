import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola bocce bergolek dan berlaga di gelanggang kerikil. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
const ball = (c: C, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const g = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02); g.addColorStop(0, hi); g.addColorStop(0.45, mid); g.addColorStop(1, lo); el(c, x, y, r, r, g); };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const Y0 = 560, V = (x: number, z: number) => { const k = 900 / (900 + z); return [960 + (x - 960) * k, Y0 + 430 * k, k]; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#a8d0c8', '#d8e8c8'); c.fillRect(0, 0, W, Y0); const r = mulberry32(5); bl(c, 26, (c) => { for (let i = 0; i < 70; i++) el(c, r() * W, 180 + r() * 340, 60 + r() * 110, 50 + r() * 80, mix('#5a9a5a', '#a8c86a', r())); for (let i = 0; i < 30; i++) el(c, r() * W, r() * 420, 20 + r() * 40, 20 + r() * 40, '#fffbe055'); }); c.fillStyle = lg(c, 0, Y0 - 30, 0, H, '#d8c8a8', '#e8d8b8', '#cbb78f'); c.fillRect(0, Y0 + 40, W, 600); bl(c, 7, (c) => rr(c, -20, Y0 - 16, W + 40, 62, 0, '#8a5a34')); for (let i = 0; i < 5200; i++) { const z = 60 + 2400 * r() ** 2, [x, y, k] = V(-900 + r() * 3700, z - 330); if (y > Y0 + 46) el(c, x, y, (2 + r() * 6) * k, (1.4 + r() * 3.6) * k, mix('#a8946c', '#fff6e0', r())); } c.save(); c.globalAlpha = 0.18; bl(c, 10, (c) => { for (let i = 0; i < 60; i++) { const x = r() * W, y = 700 + r() * 380; el(c, x, y, 60 + r() * 60, 16 + r() * 16, '#5a5a2a', null, 0, r()); } }); c.restore(); };
const bb = (c: C, x: number, z: number, R: number, rot: number, q: string[]) => { const [X, y, k] = V(x, z), r = R * k, Y = y - r; sd(c, X + r * 0.75, y + r * 0.03, r * 1.5, r * 0.34, 0.6, '#4a3a1a'); ball(c, X, Y, r, q[0], q[1], q[2]); c.save(); c.beginPath(); c.arc(X, Y, r, 0, TAU); c.clip(); for (let i = -2; i < 3; i++) { const a = rot + i * 0.13; for (const f of [0, PI]) { const s = Math.sin(a + f), cs = Math.cos(a + f); if (cs > -0.05) el(c, X + s * r * 0.98, Y, Math.abs(cs) * r * 0.05 + 1.5, r * 1.02, null, al(q[0], 0.55), 4 * k); } } const a2 = rot + PI / 2; [0, PI].forEach((f) => { const s = Math.sin(a2 + f), cs = Math.cos(a2 + f); if (cs > 0) { el(c, X + s * r * 0.86, Y, r * 0.3 * cs, r * 0.3, null, al(q[0], 0.7), 5 * k); el(c, X + s * r * 0.86, Y, r * 0.16 * cs, r * 0.16, null, al(q[0], 0.7), 4 * k); } }); c.fillStyle = rg(c, X + r * 0.2, Y + r * 1.1, r * 1.0, '#ffe8b077', '#ffe8b000'); c.fillRect(X - r, Y - r, r * 2, r * 2); c.restore(); el(c, X - r * 0.4, Y - r * 0.46, r * 0.22, r * 0.13, '#ffffffdd', null, 0, -0.7); el(c, X - r * 0.1, Y - r * 0.68, r * 0.07, r * 0.04, '#ffffffaa', null, 0, -0.3); };
const draw = (c: C, t: number) => {
  const RE = ['#ffb0a0', '#d8303a', '#5a0a18'], GR = ['#b0e8b0', '#1f8a4a', '#06381c'], YL = ['#fff6c0', '#f0b82e', '#8a5a0a'], WH = ['#ffffff', '#f4ecd8', '#a8987a']; const e1 = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return 1 - (1 - k) ** 2.4; };
  const u = fr(t), a = lp(-320, 905, e1(0.02, 0.3, u)), push = e1(0.285, 0.5, u), out = ss(0.78, 1, u); const rx = (k: number) => out * k; const B: [number, number, number, number, string[]][] = [[1128 + 250 * push + rx(2350), 30, 130, 0, GR], [a + 30 * push + rx(2350), 0, 130, 0, RE], [1010 + 40 * push + rx(2350), 430, 62, 0, WH], [1480 + rx(2350), 330, 130, 0, YL], [620 + rx(2350), 560, 130, 0, GR]]; const nx = lp(-2000, 0, ss(0.78, 1, u)); const all: [number, number, number, number, string[]][] = [...B]; if (out > 0) { all.push([1128 + nx, 30, 130, 0, GR], [1010 + nx, 430, 62, 0, WH], [1480 + nx, 330, 130, 0, YL], [620 + nx, 560, 130, 0, GR]); } all.sort((p, q) => q[1] - p[1]).forEach(([x, z, R, , q]) => bb(c, x, z, R, x / R, q));
  const hit = fr(u - 0.285) * 9; if (hit < 1) { const [X, y, k] = V(1020, 15); for (let i = 0; i < 18; i++) { const q = -PI * (0.1 + 0.8 * i / 17), d = hit * 190; el(c, X + Math.cos(q) * d, y + Math.sin(q) * d * 0.5 + 90 * hit * hit, 5 * k, 4 * k, al('#f4e8c8', 1 - hit)); } star(c, X, y - 130, 70 * (1 - hit), 18 * (1 - hit), 8, 0, al('#ffffff', 1 - hit)); }
  for (let i = 0; i < 20; i++) { const v = fr(t + i * 0.618); gl(c, ((i * 271) % W) + 50 * wave(t, 1, i * 0.2), 700 - v * 600, 16, '#fffbe0', 0.5 * Math.sin(PI * v), false); }
};
export const C0707BocceRoll: React.FC = stage(bg, draw);
