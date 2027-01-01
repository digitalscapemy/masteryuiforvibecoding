import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Candelier kristal berayun pada dahan pokok. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#04100c', '#0c2418', '#08180f'); c.fillRect(0, 0, W, H); const r = mulberry32(8); bl(c, 20, (c) => { for (let i = 0; i < 46; i++) { const x = r() * W, y = 380 + r() * 560, s = 12 + r() * 34; el(c, x, y, s, s, al(['#ffc86a', '#8ac06a', '#ffe6b0'][i % 3], 0.05 + r() * 0.13)); } }); for (let i = 0; i < 160; i++) { const x = r() * W, y = 880 + r() * 230; el(c, x, y, 50 + r() * 80, 36 + r() * 40, mix('#06160e', '#1a3a20', r())); } for (let i = 0; i < 34; i++) { const x = r() * W, y = 890 + r() * 170; for (let k = 0; k < 6; k++) el(c, x + Math.cos(k) * 11, y + Math.sin(k) * 9, 8, 7, '#e8e0cc88'); el(c, x, y, 5, 5, '#ffd07a'); } P(c, 'M1960 -20V1100H1780C1830 800 1800 420 1700 200C1560 130 1300 120 980 150C1300 70 1600 60 1740 90C1780 60 1800 20 1790 -20Z', lg(c, 1700, 0, 1960, 0, '#3a2818', '#1a100a')); P(c, 'M1700 200C1560 130 1300 120 980 150C1300 76 1600 66 1740 96', null, '#6a4a2c', 7); };
const draw = (c: C, t: number) => {
  const X = 1260, Y = 124, a = 0.05 * wave(t, 1); const lf = (x: number, y: number, r0: number, s: number, k: number) => at(c, x, y, r0 + 0.09 * wave(t, 2, k * 0.37), s, () => { P(c, 'M0 0C16 -34 60 -40 92 -6C62 24 22 24 0 0Z', ['#16401f', '#1f5228', '#2a6432', '#123418'][k % 4]); ln(c, 6, -2, 78, -6, '#4a8a4a66', 2); }); for (let i = 0; i < 70; i++) { const r = mulberry32(i), x = 930 + r() * 990; lf(x, 30 + r() * 120 + (x > 1650 ? r() * 190 : 0), r() * TAU, 0.8 + r() * 0.8, i); }
  gl(c, X + Math.sin(-a) * 380, Y + 400, 860, '#ffc060', 0.34 + 0.03 * wave(t, 5)); at(c, X, Y, a, 1, () => { for (let i = 0; i < 10; i++) el(c, 0, 16 + i * 22, i % 2 ? 4 : 8, 13, null, '#d8a84a', 4); const G = (x0: number, x1: number) => lg(c, x0, 0, x1, 0, '#8a5a1a', '#ffe6a0', '#c8903a', '#fff3c8', '#8a5a1a'); el(c, 0, 250, 30, 18, G(-30, 30)); P(c, 'M-12 250C-34 290 -34 330 -14 350C-50 380 -46 430 -14 450C-30 480 -20 500 0 520C20 500 30 480 14 450C46 430 50 380 14 350C34 330 34 290 12 250Z', G(-46, 46), '#7a4a14', 2);
    const dr = (x: number, y: number, h: number, k: number) => { const s = 4 * wave(t, 3, k * 0.21); ln(c, x, y, x + s * 0.5, y + h * 0.4, '#ffffff66', 2); const X1 = x + s, Y1 = y + h * 0.4; pl(c, [[X1, Y1], [X1 + 7, Y1 + h * 0.4], [X1, Y1 + h * 0.62], [X1 - 7, Y1 + h * 0.4]], lg(c, X1 - 7, 0, X1 + 7, 0, '#8ab0c8cc', '#ffffffee', '#ffe0a0cc')); const g = Math.max(0, wave(t, 4, k * 0.37)) ** 6; gl(c, X1, Y1 + h * 0.4, 30, '#ffffff', g); ln(c, X1 - 16 * g, Y1 + h * 0.4, X1 + 16 * g, Y1 + h * 0.4, al('#ffffff', g), 2); };
    [[300, 440, 6, 0], [180, 340, 4, 0.5]].forEach(([R, y0, n, o], L) => { const A = Array.from({length: n as number}, (_, i) => (i + (o as number)) * TAU / (n as number) + 0.3 + TAU * t / (n as number)); A.sort((p, q) => Math.sin(p) - Math.sin(q)).forEach((q, i) => { const x = Math.cos(q) * R, y = y0 + Math.sin(q) * R * 0.2, f = 1 + 0.12 * wave(t, 9, i * 0.3 + L) + 0.08 * wave(t, 13, i * 0.7), z = 0.85 + 0.15 * Math.sin(q); P(c, `M0 ${y0 - 60}C${x * 0.3} ${y0 + 50} ${x * 0.8} ${y + 50} ${x} ${y}`, null, '#8a5a1a', 9); P(c, `M0 ${y0 - 62}C${x * 0.3} ${y0 + 47} ${x * 0.8} ${y + 47} ${x - 1} ${y - 2}`, null, '#ffe6a0', 3.5); el(c, x, y, 25 * z, 8, G(x - 25, x + 25)); rr(c, x - 8 * z, y - 56, 16 * z, 54, 3, lg(c, x - 8, 0, x + 8, 0, '#e8d8b8', '#fffbf0', '#d0b888')); gl(c, x, y - 78, 110 * f, '#ffb84a', 0.65); P(c, `M${x - 6} ${y - 58}Q${x - 9} ${y - 74} ${x + 2 * wave(t, 6, i)} ${y - 94 * f}Q${x + 9} ${y - 74} ${x + 6} ${y - 58}Z`, '#ffe08a'); el(c, x, y - 68, 3, 8, '#ffffff'); [-15, 0, 15].forEach((d, j) => dr(x + d, y + 5, 44 + (j === 1 ? 16 : 0), i * 3 + j + L * 9)); }); for (let i = 0; i < (n as number); i++) { const p = A[i], q = p + TAU / (n as number); for (let j = 1; j < 9; j++) { const u = j / 9, x = lp(Math.cos(p), Math.cos(q), u) * R, y = y0 + lp(Math.sin(p), Math.sin(q), u) * R * 0.2 + 80 * u * (1 - u) * 1.3; el(c, x, y, 4.5, 4.5, rg(c, x - 1, y - 1, 6, '#ffffff', '#cfe0ec', '#8aa8b8')); } } }); for (let i = 0; i < 9; i++) dr((i - 4) * 11, 510 - Math.abs(i - 4) * 9, 70 - Math.abs(i - 4) * 7, i + 40); });
  for (let i = 0; i < 46; i++) { const u = fr(t + i * 0.618), k = 0.5 + 0.5 * wave(t, 3, i * 0.3); gl(c, 140 + ((i * 251) % 1680) + 40 * wave(t, 1, i * 0.2), 1000 - u * 820, 7 + (i % 4) * 4, '#ffdf9a', k * Math.sin(PI * u) * 0.8); } vg(c, 0.45);
};
export const C0704ChandelierTree: React.FC = stage(bg, draw);
