import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bot kertas berlilin hanyut di kolam malam. */
type C = CanvasRenderingContext2D;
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#041a22', '#07303a', '#0a424a', '#052028'); c.fillRect(0, 0, W, H); const r = mulberry32(6); for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * H * 0.98, s = 0.4 + y / H * 0.9; if (y > 260 && x > 300 && x < 1620 && i % 2) continue; at(c, x, y, r() * 6, [s, s * 0.5], () => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 90, 0.2, TAU - 0.2); c.closePath(); c.fillStyle = lg(c, -90, -90, 90, 90, '#2a7a5a', '#12503f'); c.fill(); for (let k = 0; k < 9; k++) { const a = 0.5 + k * 0.66; ln(c, 0, 0, Math.cos(a) * 84, Math.sin(a) * 84, '#4a9a7455', 4); } }); if (i % 4 === 0) at(c, x, y - 12 * s, 0, s, () => { for (let L = 0; L < 2; L++) for (let k = 0; k < 7; k++) at(c, 0, 0, (k - 3) * (0.44 - L * 0.12), 1, () => P(c, `M0 0C-15 -20 -12 ${-50 + L * 8} 0 ${-62 + L * 12}C12 ${-50 + L * 8} 15 -20 0 0Z`, L ? '#f8d0e0' : '#e8a0c0')); }); } };
const boat = (c: C, x: number, y: number, s: number, a: number, yaw: number, q: string, t: number, k: number) => { const f = 1 + 0.14 * wave(t, 7, k * 0.3) + 0.08 * wave(t, 11, k * 0.7), A = mix(q, '#ffffff', 0.75), B = mix(q, '#ffffff', 0.35), D = mix(q, '#0a2a34', 0.35), w = Math.cos(yaw), dk = yaw > 0 ? 1 : -1; at(c, x, y + 10 * s, 0, [s, s * 0.85], () => { c.globalAlpha = 0.34; pl(c, [[-130 * w, 0], [130 * w, 0], [70 * w, 62], [-70 * w, 62]], B); pl(c, [[-52 * w, 10], [52 * w, 10], [0, 112]], A); c.globalAlpha = 1; }); at(c, x, y + 80 * s, 0, [1, 2], () => gl(c, 5 * wave(t, 3, k * 0.2), 0, 90 * s, '#ffb04a', 0.55)); at(c, x, y, a, s, () => { gl(c, 0, -100, 250 * f, '#ffb04a', 0.55); pl(c, [[-56 * w, -12], [56 * w, -12], [0, -124]], D); pl(c, [[-56 * w, -12], [8 * dk, -6], [0, -124]], lg(c, 0, -124, 0, 0, '#ffe6b0', A)); pl(c, [[8 * dk, -6], [56 * w, -12], [0, -124]], lg(c, 0, -124, 0, 0, '#ffd090', B)); pl(c, [[-140 * w, -48], [-60 * w, -18], [0, -8], [60 * w, -18], [140 * w, -48], [72 * w, 32], [-72 * w, 32]], lg(c, -140, 0, 140, 0, B, A, B)); pl(c, [[-140 * w, -48], [0, -8], [-72 * w, 32]], al('#0a2a34', 0.13)); ln(c, 0, -8, 0, 32, al('#0a2a34', 0.22), 3); rr(c, -52 * w - 9, -66, 18, 44, 3, '#fff4dc'); P(c, `M${-52 * w - 8} -68Q${-52 * w - 11} -88 ${-52 * w + 3 * wave(t, 5, k)} ${-114 * f}Q${-52 * w + 12} -88 ${-52 * w + 8} -68Z`, '#ffc04a'); P(c, `M${-52 * w - 4} -68Q${-52 * w - 5} -80 ${-52 * w} ${-92 * f}Q${-52 * w + 6} -80 ${-52 * w + 4} -68Z`, '#fffbe4'); }); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 50; i++) { const r = mulberry32(i + 30), y = 60 + r() * 1000, x = r() * W + 30 * wave(t, 1, r()), w = 40 + y * 0.12 + r() * 60; P(c, `M${x} ${y}q${w / 2} ${5 * wave(t, 2, r())} ${w} 0`, null, al(i % 3 ? '#4ab0b0' : '#ffd090', 0.2 + 0.14 * wave(t, 2, r())), 3); } const B: [number, number, number, number, string][] = [[0.05, 300, 0.5, 1, '#f0a0b8'], [0.55, 300, 0.5, 1, '#a0d8e8'], [0.3, 430, 0.72, -1, '#f4c870'], [0.8, 430, 0.72, -1, '#c8b0f0'], [0.15, 610, 1, 1, '#ffffff'], [0.65, 610, 1, 1, '#a8e0b0'], [0.42, 850, 1.4, -1, '#f0a0b8'], [0.92, 850, 1.4, -1, '#a0d8e8']]; B.forEach(([o, y, s, d, q], k) => { const u = fr(t + o), x = d > 0 ? lp(-260, W + 260, u) : lp(W + 260, -260, u), yy = y + 26 * Math.sin(u * TAU + k) * s; for (let i = 0; i < 3; i++) { const v = fr(t * 2 + i / 3 + o); el(c, x, yy + 22 * s, (120 + 150 * v) * s, (26 + 46 * v) * s, null, al('#8ad8d8', (1 - v) * 0.3), 3); } boat(c, x, yy + 4 * wave(t, 3, k * 0.2), s, 0.05 * wave(t, 2, k * 0.27), 0.45 * Math.sin(u * TAU * 1 + k), q, t, k); }); for (let i = 0; i < 20; i++) { const k = Math.max(0, wave(t, 2, i * 0.37)); gl(c, ((i * 353) % W) + 60 * wave(t, 1, i * 0.2), 40 + ((i * 197) % 900) + 30 * wave(t, 1, i * 0.31), 17, '#e8f08a', k * 0.8); } vg(c, 0.5);
};
export const C0741PaperBoatCandles: React.FC = stage(bg, draw);
