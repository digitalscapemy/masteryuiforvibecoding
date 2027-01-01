import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Garis muzik sebagai reben satin dengan not emas mengalir. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#7fb4e6', '#bcdcf5', '#eef7fd', '#ffffff'); c.fillRect(0, 0, W, H); gl(c, 1500, 160, 700, '#fff6dc', 0.7); bl(c, 26, (c) => { const r = mulberry32(3); for (let i = 0; i < 60; i++) { const x = r() * W, y = 720 + r() * 360; el(c, x, y, 90 + r() * 130, 40 + r() * 50, '#ffffff' + (i % 2 ? '99' : 'cc')); } for (let i = 0; i < 14; i++) el(c, 120 + r() * 520, 150 + r() * 90, 80 + r() * 70, 24 + r() * 24, '#ffffff77'); }); };
const Y = (u: number, t: number) => 430 + 130 * Math.sin(u * 5.2 - TAU * t) + 46 * Math.sin(u * 9.5 + TAU * 2 * t + 1), HW = (u: number, t: number) => 92 + 34 * Math.sin(u * 4.1 + TAU * t + 2), SK = (u: number, t: number) => 40 * Math.sin(u * 6.3 - TAU * t + 0.6);
const pt = (u: number, v: number, t: number) => [-60 + u * 2040 + SK(u, t) * v, Y(u, t) + HW(u, t) * v];
const draw = (c: C, t: number) => {
  const N = 110; c.save(); c.globalAlpha = 0.16; c.translate(30, 90); pl(c, [...Array.from({length: 61}, (_, i) => pt(i / 60, -1, t)), ...Array.from({length: 61}, (_, i) => pt(1 - i / 60, 1, t))], '#3a6ea8'); c.restore();
  for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1.06) / N, d = (Y(a + 0.01, t) - Y(a - 0.01, t)) / 20, s = cl(0.5 - d * 0.28 + 0.16 * Math.sin(a * 13 + TAU * 2 * t)); pl(c, [pt(a, -1.25, t), pt(b, -1.25, t), pt(b, 1.25, t), pt(a, 1.25, t)], mix('#6f9fd8', '#ffffff', s)); }
  [-1.22, 1.22].forEach((v) => cv(c, Array.from({length: 81}, (_, i) => pt(i / 80, v, t)), '#e8c165', 6)); [-1, -0.5, 0, 0.5, 1].forEach((v) => { cv(c, Array.from({length: 81}, (_, i) => pt(i / 80, v * 0.72, t)), '#3a5f96', 4); });
  const M = 18; for (let i = 0; i < M; i++) { const u = fr(i / M + t), v = [-0.54, 0.18, 0.54, -0.18, 0.36, 0, -0.36, 0.72, 0.18][i % 9], o = ss(0, 0.03, u) * (1 - ss(0.97, 1, u)), [x, y] = pt(u, v, t), q = pt(u + 0.01, v, t), an = Math.atan2(q[1] - y, q[0] - x), bob = 1 + 0.07 * wave(t, 10, i * 0.5), g = lg(c, -20, -90, 20, 20, '#fff3c0', '#e0a93a', '#a86f16'); c.globalAlpha = o; at(c, x, y, an, bob, () => { c.save(); c.translate(7, 10); c.globalAlpha = o * 0.25; el(c, 0, 0, 24, 17, '#1f3f70', null, 0, -0.35); ln(c, 20, -6, 20, -104, '#1f3f70', 6); c.restore(); el(c, 0, 0, 24, 17, g, '#8a5a12', 1.5, -0.35); const k = i % 3; if (k === 2) el(c, 0, 0, 11, 6, '#dbe9f8', null, 0, -0.7); ln(c, 20, -6, 20, -104, g, 6); if (k === 0) P(c, 'M20 -104C26 -76 58 -70 50 -34C48 -58 30 -60 20 -66Z', g); if (k === 1) { ln(c, 78, 4, 78, -94, g, 6); el(c, 58, 10, 24, 17, g, '#8a5a12', 1.5, -0.35); pl(c, [[17, -106], [81, -96], [81, -78], [17, -88]], g); } el(c, -8, -7, 7, 4, '#ffffffcc', null, 0, -0.5); }); c.globalAlpha = 1; gl(c, x, y, 60, '#ffe6a0', 0.3 * o, false); }
  for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618), x = fr(i * 0.377) * W + 40 * wave(t, 1, i * 0.2), y = Y(x / W, t) - 120 - u * 260 + (i % 2) * 420; gl(c, x, y, 7 + (i % 4) * 5, i % 2 ? '#ffffff' : '#ffeeb0', Math.sin(PI * u) * 0.9, false); }
};
export const C0630StaffRibbon: React.FC = stage(bg, draw);
