import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kipas komet naik bersilang simetri di atas tasik. */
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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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
/** Pantulan air: salin jalur atas garis y0 ke bawah dengan riak. */
const refl = (c: C, y0: number, h: number, t: number, amp: number, o: number, st = 6, sq = 1) => { const src = c.canvas as HTMLCanvasElement; for (let y = 0; y < h; y += st) { const k = y / h, dx = Math.sin(y * 0.11 - TAU * 3 * t) * amp * (0.3 + k) + Math.sin(y * 0.041 + TAU * 2 * t) * amp * 0.8 * k, sy = y0 - (y * sq) - st; if (sy < 0) break; c.globalAlpha = o * (1 - k * 0.55); c.drawImage(src, 0, sy * 2, W * 2, st * 2, dx - 10, y0 + y, W + 20, st + 0.6); } c.globalAlpha = 1; };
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

const Y0 = 800;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#020a24', '#062052', '#0f4a8a'); c.fillRect(0, 0, W, Y0); P(c, `M0 ${Y0}V740Q300 690 600 740T1200 735T1920 720V${Y0}Z`, '#031232'); };
const draw = (c: C, t: number) => {
  c.globalCompositeOperation = 'lighter'; const P0 = [240, 600, 960, 1320, 1680]; P0.forEach((x, k) => { for (let j = 0; j < 5; j++) for (let b = 0; b < 2; b++) { const a = (j - 2) * 0.3 + 0.0, u = fr(t * 2 - Math.abs(k - 2) * 0.1 + b * 0.5), L = 760 * (1 - Math.abs(j - 2) * 0.1) * (1 - (1 - cl(u * 1.25)) ** 2.3), fd = 1 - ss(0.55, 1, u), q = (j + k) % 2 ? '#ffd27a' : '#dfeaff'; const n = 54; for (let i = 0; i < n; i++) { const d = L * (1 - i / n * 0.85), r = mulberry32(i + j * 60 + k * 400), X = x + Math.sin(a) * d * 1.05 + (r() - 0.5) * (4 + i * 0.7), Y = Y0 - 20 - Math.cos(a) * d + 90 * (d / 760) ** 3 + i * 1.3 * u + (r() - 0.5) * 8, tw = 0.35 + 0.65 * Math.abs(Math.sin(u * 60 + r() * 9)); const o = fd * (1 - i / n) * tw; if (o > 0.03) { gl(c, X, Y, i ? 13 : 46, i ? q : '#ffffff', o); el(c, X, Y, 1.9, 1.9, al('#ffffff', o)); } } } const s = 0.7 + 0.3 * wave(t, 9, k * 0.3); gl(c, x, Y0 - 16, 130, '#ffe0a0', s * 0.7); }); c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#04183c'; c.fillRect(0, Y0, W, H - Y0); refl(c, Y0, 280, t, 9, 0.8, 5, 2.2); c.fillStyle = lg(c, 0, Y0, 0, H, '#06205222', '#020a24cc'); c.fillRect(0, Y0, W, 280); P0.forEach((x) => { rr(c, x - 60, Y0 - 12, 120, 20, 6, '#020814'); rr(c, x - 40, Y0 - 20, 80, 10, 3, '#0a1a3a'); }); vg(c, 0.4);
};
export const C0672CometFan: React.FC = stage(bg, draw);
