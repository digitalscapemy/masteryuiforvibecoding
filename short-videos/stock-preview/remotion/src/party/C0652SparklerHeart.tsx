import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Hujung percik api melukis bentuk hati. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const HP = (s: number) => { const a = TAU * s, x = 16 * Math.sin(a) ** 3, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); return [960 + x * 23, 500 - y * 23]; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#050d0c', '#0a1a16', '#04100c'); c.fillRect(0, 0, W, H); const r = mulberry32(8); bl(c, 7, (c) => { for (let i = 0; i < 46; i++) { const x = r() * W, y = 560 + r() * 400, s = 12 + r() * 26; el(c, x, y, s, s, al(['#e8a84a', '#6ab08a', '#f0d08a'][i % 3], 0.1 + r() * 0.16)); } }); for (let i = 0; i < 160; i++) { const x = r() * W, h = 50 + r() * 130; P(c, `M${x - 7} ${H}Q${x} ${H - h * 0.5} ${x + r() * 50 - 25} ${H - h}Q${x + 6} ${H - h * 0.4} ${x + 7} ${H}Z`, '#020706'); } };
const draw = (c: C, t: number) => {
  const n = 220; c.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const u = i / n, A = HP(t - u * 0.96), B = HP(t - (u + 1.3 / n) * 0.96), o = (1 - u) ** 0.9 * (1 - ss(0.9, 1, u)), j = 2.4 * Math.sin(i * 12.9); ln(c, A[0], A[1], B[0], B[1], al('#ff8a1f', o * 0.16), 40); ln(c, A[0] + j, A[1], B[0], B[1] + j, al('#ffb03a', o * 0.55), 13); ln(c, A[0], A[1] + j, B[0] + j, B[1], al('#fff3c8', o), 4.5); }
  for (let i = 0; i < 200; i++) { const L = fr(i * 0.618), age = fr(t * 20 * 1 + L), s0 = t - (age * 0.05) - Math.floor(i / 20) * 0.05 * 0, P0 = HP(s0 - Math.floor(i / 24) * 0.1), a = i * 2.39996, v = 40 + 90 * fr(i * 0.377), x = P0[0] + Math.cos(a) * v * age, y = P0[1] + Math.sin(a) * v * age + 50 * age * age, far = Math.floor(i / 24) * 0.1, o = (1 - age) * (1 - far); ln(c, x, y, x - Math.cos(a) * 12, y - Math.sin(a) * 12 - 4, al('#ffd88a', o), 2); }
  const h = HP(t); c.globalCompositeOperation = 'source-over'; ln(c, h[0], h[1], h[0] + 46, h[1] + 250, '#3a3a36', 6); ln(c, h[0], h[1], h[0] + 12, h[1] + 66, '#c8763a', 7); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const r = mulberry32(i + 7), a = r() * TAU, q = fr(t * (20 + (i % 5) * 4) + r()), L = 60 + r() * 130, x = h[0] + Math.cos(a) * L * q, y = h[1] + Math.sin(a) * L * q + 40 * q * q; ln(c, h[0] + Math.cos(a) * L * q * 0.55, h[1] + Math.sin(a) * L * q * 0.55, x, y, al('#ffd27a', 1 - q), 2.4); if (i % 3 === 0) star(c, x, y, 9 * (1 - q) + 3, 2, 4, a, al('#fff6d8', 1 - q)); } c.globalCompositeOperation = 'source-over'; gl(c, h[0], h[1], 240, '#ffa83a', 0.75); gl(c, h[0], h[1], 70, '#ffffff', 1);
  gl(c, 960, 520, 720, '#ff9a3a', 0.09); vg(c, 0.5);
};
export const C0652SparklerHeart: React.FC = stage(bg, draw);
