import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kaca patri letupan menyala dari pusat. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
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

const RG = [0, 70, 150, 250, 370, 510, 670, 860, 1140], COL = ['#fff0b0', '#ffb52e', '#e8322f', '#ffcf5a', '#1f5fd0', '#e8322f', '#2a8ae0', '#123a9a'];
const draw = (c: C, t: number) => {
  c.fillStyle = '#06060a'; c.fillRect(0, 0, W, H); const cx = 960, cy = 540, pt = (r: number, a: number) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  for (let L = 0; L < 8; L++) { const n = L < 2 ? 12 : L < 5 ? 24 : 48, r0 = RG[L], r1 = RG[L + 1]; for (let i = 0; i < n; i++) { const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU, am = (a0 + a1) / 2, rnd = mulberry32(L * 100 + i), h = rnd(), wv = fr(t * 2 - L * 0.085 - h * 0.03), k = Math.exp(-3.2 * wv) * ss(0, 0.07, wv), base = 0.52 + 0.2 * h; let q = COL[L]; if (L >= 4 && i % 2) q = ['#ff8a2a', '#7a1f8a', '#0f8a8a', '#1a2a6a'][L - 4]; if (L === 3 && i % 2) q = '#c8302f'; const zig = L % 2 === 0 && L > 1; const poly = zig ? [pt(r0, a0), pt(r1 * 0.96, am), pt(r0, a1)] : [pt(r0, a0), pt(r1, a0), pt(r1 * 1.005, am), pt(r1, a1), pt(r0, a1)]; const m = pt((r0 + r1) / 2, am), br = cl(base + k * 0.95); const g = c.createRadialGradient(m[0], m[1], 2, m[0], m[1], (r1 - r0) * 0.8); g.addColorStop(0, mix('#05050a', mixW(q, 0.35 * k + 0.1), br)); g.addColorStop(1, mix('#05050a', q, br * 0.82)); pl(c, poly, g, '#0a090c', 9); if (zig) { const p2 = [pt(r0, a0), pt(r1 * 0.96, am - TAU / n), pt(r1, a0 - 0.0), pt(r1 * 0.96, am)]; const q2 = COL[(L + 3) % 8]; pl(c, p2, mix('#05050a', q2, cl(base * 0.9 + k * 0.7)), '#0a090c', 9); } const s = pt(lp(r0, r1, 0.35 + 0.3 * h), am), w = (r1 - r0) * 0.16; ln(c, s[0] - w, s[1] + w * 0.4, s[0] + w, s[1] - w * 0.4, al('#ffffff', 0.1 + 0.2 * k), 3); if (k > 0.1) gl(c, m[0], m[1], (r1 - r0) * 1.15, q, k * 0.3); } }
  for (let L = 1; L < 8; L++) el(c, cx, cy, RG[L], RG[L], null, '#0a090c', 12), el(c, cx - 1.5, cy - 1.5, RG[L], RG[L], null, '#4a4a5466', 2.5); const f = fr(t * 2), k0 = Math.exp(-3 * f) * ss(0, 0.06, f); el(c, cx, cy, 44, 44, rg(c, cx - 8, cy - 8, 50, '#ffffff', '#ffe08a', '#e8922a'), '#0a090c', 9); gl(c, cx, cy, 200 + 360 * k0, '#ffdf8a', 0.3 + 0.55 * k0); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + TAU / 12 * t; c.globalCompositeOperation = 'lighter'; pl(c, [pt(60, a), pt(1200, a - 0.05), pt(1200, a + 0.05)], rg(c, cx, cy, 1100, al('#ffe0a0', 0.05 + 0.14 * k0), al('#ffe0a0', 0))); c.globalCompositeOperation = 'source-over'; } vg(c, 0.5);
};
const mixW = (q: string, k: number) => '#' + rgb(q).map((v) => Math.round(v + (255 - v) * k).toString(16).padStart(2, '0')).join('');
export const C0680LeadlightBurst: React.FC = stage(null, draw);
