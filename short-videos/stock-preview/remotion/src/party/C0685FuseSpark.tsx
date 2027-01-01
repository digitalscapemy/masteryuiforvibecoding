import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Percik merayap sepanjang sumbu bergelung. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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

const PER = 1440, FP = (x: number, s: number) => { const q = (x + s) / PER * TAU; return [x + 70 * Math.sin(q * 2), 760 + 120 * Math.sin(q) + 56 * Math.sin(q * 2 + 0.8)]; }, HX = 900;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#08070a', '#120e10', '#1e1614'); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 260; i++) { const y = 470 + r() ** 0.7 * 620; c.globalAlpha = 0.12; P(c, `M${r() * W} ${y}q${140 + r() * 200} ${r() * 6 - 3} ${300 + r() * 400} 0`, null, r() > 0.5 ? '#6a4a3a' : '#000000', 2 + r() * 5); } c.globalAlpha = 1; };
const draw = (c: C, t: number) => {
  const sc = t * PER * 2, hd = FP(HX, sc), ST = 7.5; gl(c, hd[0], hd[1], 760, '#ff7a1f', 0.42 + 0.06 * wave(t, 17)); const i0 = Math.ceil((-160 + sc) / ST); for (let i = i0; i * ST - sc < W + 160; i++) { const x = i * ST - sc, p = FP(x, sc), q = FP(x + ST, sc), d = Math.hypot(p[0] - hd[0], p[1] - hd[1]), lit = Math.exp(-d / 260), w = ((i % 192) + 192) % 192; if (x < HX) { const em = Math.exp(-(HX - x) / 62); el(c, p[0] + 4, p[1] + 12, 13, 5, '#00000066'); el(c, p[0], p[1] + 3 * Math.sin(w * TAU / 192 * 40), 7 + 2 * Math.sin(w * TAU / 192 * 31), 5, mix('#2a2422', '#ff6a1a', em)); if (em > 0.05) gl(c, p[0], p[1], 28, '#ff6a1a', em * 0.7); } else { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), n = [-Math.sin(a), Math.cos(a)]; el(c, p[0] + 8, p[1] + 20, 17, 9, '#00000077'); ln(c, p[0] + n[0] * 13, p[1] + n[1] * 13, q[0] - n[0] * 13 + Math.cos(a) * 6, q[1] - n[1] * 13 + Math.sin(a) * 6, mix(w % 2 ? '#4a3626' : '#33251a', '#ffc07a', lit * 0.85), 8); } }
  for (let i = 0; i < 12; i++) { const u = fr(t * 4 + i / 12), p = FP(HX - u * 560, sc); gl(c, p[0] + 24 * Math.sin(u * 6 + i), p[1] - u * 330, 40 + 110 * u, '#8a7a78', 0.2 * Math.sin(PI * u), false); }
  c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 240; i++) { const r = mulberry32(i), sp = 14 + Math.floor(r() * 16), u = fr(t * sp + r()), s0 = hd, a = -PI * 0.95 + r() * PI * 1.25, v = 90 + r() * r() * 420, f = (q: number) => [s0[0] + Math.cos(a) * v * q, s0[1] + Math.sin(a) * v * q + 210 * q * q], A = f(u), B = f(Math.max(0, u - 0.16)); ln(c, B[0], B[1], A[0], A[1], al(r() > 0.4 ? '#ffb84a' : '#fff6e0', (1 - u) ** 1.3), 1.4 + r() * 3); if (i % 6 === 0) star(c, A[0], A[1], 14 * (1 - u), 3, 4, a + u, al('#fff0c8', 1 - u)); } c.globalCompositeOperation = 'source-over'; gl(c, hd[0], hd[1], 190, '#ffb04a', 0.95); gl(c, hd[0], hd[1], 70, '#ffffff', 1); vg(c, 0.5);
};
export const C0685FuseSpark: React.FC = stage(bg, draw);
