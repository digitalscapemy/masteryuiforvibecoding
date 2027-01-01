import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Marshmallow berpusing di atas lubang api. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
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
/** Gumpalan organik tertutup licin. */
const blob = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3) => { const n = pts.length; c.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!i) { const o = pts[n - 1]; c.moveTo((o[0] + p[0]) / 2, (o[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); } c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const X = 960, Y = 860;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#060b18', '#0e1a2c', '#141c26'); c.fillRect(0, 0, W, H); const r = mulberry32(6); for (let i = 0; i < 110; i++) el(c, r() * W, r() * 440, r() * 1.6 + 0.4, r() * 1.6 + 0.4, al('#ffffff', r() * 0.7)); for (let L = 0; L < 2; L++) for (let i = 0; i < 20; i++) { const x = i * 104 + r() * 50 - 30, h = 260 + r() * 200 - L * 60; for (let k = 0; k < 4; k++) pl(c, [[x - h * 0.2 * (1 - k * 0.2), 720 - h * 0.2 * k], [x, 720 - h * 0.2 * k - h * 0.42], [x + h * 0.2 * (1 - k * 0.2), 720 - h * 0.2 * k]], L ? '#0a121e' : '#101c2e'); } c.fillStyle = lg(c, 0, 700, 0, H, '#14181a', '#0a0c0e'); c.fillRect(0, 700, W, 380); for (let i = 0; i < 300; i++) { const y = 720 + r() * 360; ln(c, r() * W, y, r() * W * 0.02 + r() * W, y, '#ffffff04', 3); } bl(c, 50, (c) => el(c, X, 930, 860, 150, '#c8601a66')); };
const stone = (c: C, i: number, n: number, f: boolean) => { const a = i * TAU / n, s = Math.sin(a); if ((s > 0) !== f) return; const x = X + Math.cos(a) * 390, y = Y + s * 92, r = mulberry32(i + 2), w = 64 + r() * 18, h = 48 + r() * 14; blob(c, Array.from({length: 8}, (_, k) => { const q = k * TAU / 8; return [x + Math.cos(q) * w * (0.9 + r() * 0.2), y + Math.sin(q) * h * (0.9 + r() * 0.2)]; }), lg(c, x, y - h, x, y + h, f ? '#4a4648' : '#c87a44', f ? '#2a2830' : '#5a3a30'), '#0a0a0e', 3); if (f) P(c, `M${x - w * 0.7} ${y - h * 0.6}Q${x} ${y - h * 1.02} ${x + w * 0.7} ${y - h * 0.6}`, null, '#ff9a4a77', 6); };
const draw = (c: C, t: number) => {
  gl(c, X, Y - 120, 900, '#ff8a2a', 0.34 + 0.04 * wave(t, 7) + 0.03 * wave(t, 11)); for (let i = 0; i < 16; i++) stone(c, i, 16, false); el(c, X, Y + 6, 350, 76, '#1a0e0a'); for (let i = 0; i < 46; i++) { const r = mulberry32(i), a = r() * TAU, d = Math.sqrt(r()) * 310, k = 0.5 + 0.5 * wave(t, 2 + (i % 4), r()); el(c, X + Math.cos(a) * d, Y + 8 + Math.sin(a) * d * 0.2, 24, 11, mix('#5a1a0a', '#ff9a3a', k)); } [[-210, 20, 190, -60], [210, 26, -190, -56], [-120, 44, 170, 4], [60, 48, -90, -80]].forEach(([a, b, d, e]) => { ln(c, X + a, Y + b, X + d, Y + e, '#1f120c', 48); ln(c, X + a, Y + b - 7, X + d, Y + e - 7, '#5a3420', 26); el(c, X + a, Y + b, 20, 24, '#c87a3a', '#3a1f12', 5); });
  const fl = (s: number, q: string, n: number, o: number) => { for (let i = 0; i < n; i++) { const k = (i / (n - 1)) * 2 - 1, x = X + k * 220 * s, h = (420 - Math.abs(k) * 250) * s * (0.8 + 0.2 * wave(t, 6 + (i % 3), i * 0.37 + o) + 0.1 * wave(t, 13, i * 0.7)), w = 66 * s, sw = 34 * wave(t, 4, i * 0.29 + o) * s; P(c, `M${x - w} ${Y + 10}C${x - w * 1.3} ${Y - h * 0.35} ${x - w * 0.2 + sw * 0.5} ${Y - h * 0.5} ${x + sw} ${Y - h}C${x + w * 0.5 + sw * 0.6} ${Y - h * 0.56} ${x + w * 1.3} ${Y - h * 0.3} ${x + w} ${Y + 10}Z`, q); } }; fl(1, '#d8401acc', 6, 0); fl(0.8, '#ff7a1fdd', 6, 0.3); fl(0.6, '#ffb02edd', 5, 0.6); fl(0.38, '#ffe89aee', 4, 0.15); gl(c, X, Y - 90, 330, '#ffb04a', 0.55); for (let i = 0; i < 16; i++) stone(c, i, 16, true);
  for (let i = 0; i < 70; i++) { const u = fr(t * (1 + (i % 3)) + i * 0.618), x = X + Math.sin(i * 2.4) * 180 * (1 + u) + 46 * Math.sin(u * 9 + i), y = Y - 120 - u * 800; gl(c, x, y, 9 + (i % 3) * 5, '#ff9a3a', (1 - u) * 0.9); el(c, x, y, 2.4, 2.4, al('#ffe8b0', 1 - u)); }
  [[-1, 560, 480, 0], [1, 1340, 470, 0.33], [-1, 790, 400, 0.6], [1, 1120, 385, 0.8]].forEach(([d, x, y, p]) => { const X1 = x, Y1 = y + 9 * wave(t, 1, p), hx = d < 0 ? -60 : W + 60, hy = Y1 + 430, a = Math.atan2(Y1 - hy, X1 - hx); ln(c, hx, hy, X1 + Math.cos(a) * 60, Y1 + Math.sin(a) * 60, '#1f120a', 17); ln(c, hx, hy - 3, X1 + Math.cos(a) * 60, Y1 + Math.sin(a) * 60, '#8a5a34', 9); [34, -34].forEach((e, j) => at(c, X1 + Math.cos(a) * e, Y1 + Math.sin(a) * e, a, 1, () => { const th = TAU * 2 * t + p * 6 + j; rr(c, -31, -37, 62, 74, 18, lg(c, 0, -37, 0, 37, '#f4e8dc', '#fffdf8', '#ffd8a8')); c.save(); c.beginPath(); c.roundRect(-31, -37, 62, 74, 18); c.clip(); for (let k = 0; k < 7; k++) { const q = th + k * 0.9, z = Math.cos(q); if (z > 0) el(c, -18 + (k * 23) % 40, Math.sin(q) * 36, 15, 10 * z + 2, al('#b8703a', 0.45 * z)); } c.fillStyle = lg(c, 0, -37, 0, 37, '#00000033', '#00000000', '#ff9a3a66'); c.fillRect(-31, -37, 62, 74); c.restore(); })); gl(c, X1, Y1 + 30, 100, '#ff9a3a', 0.3); }); vg(c, 0.5);
};
export const C0706FirePitMarshmallow: React.FC = stage(bg, draw);
