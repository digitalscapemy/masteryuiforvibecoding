import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tirai percik api jatuh dari jambatan gantung ke sungai. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const Y0 = 800, DK = 540, cb = (x: number) => { const a = Math.abs(x - 960); return a < 420 ? 200 + (1 - ((420 - a) / 420) ** 2) * -0 + 290 * (1 - (a / 420) ** 2) : 200 + ((a - 420) / 540) ** 1.15 * 330; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#030818', '#08163a', '#12346a', '#2a5f94'); c.fillRect(0, 0, W, Y0); const r = mulberry32(3); for (let i = 0; i < 120; i++) el(c, r() * W, r() * 420, r() * 1.4 + 0.4, r() * 1.4 + 0.4, al('#ffffff', r() * 0.7)); for (let i = 0; i < 40; i++) { const h = 40 + r() * 120, x = i * 49 - 10; rr(c, x, Y0 - h - 20, 44, h + 20, 0, '#0a1d44'); for (let k = 0; k < 6; k++) if (r() > 0.4) rr(c, x + 6 + r() * 30, Y0 - h + r() * (h - 20), 4, 5, 0, '#ffd890aa'); } };
const bridge = (c: C) => { const K = '#02050f'; [540, 1380].forEach((x) => { rr(c, x - 24, 150, 16, Y0 - 150, 0, K); rr(c, x + 8, 150, 16, Y0 - 150, 0, K); [170, 300, 430].forEach((y) => rr(c, x - 24, y, 48, 14, 0, K)); rr(c, x - 34, Y0 - 46, 68, 50, 4, K); el(c, x, 146, 5, 5, '#ff5a5a'); }); for (let x = 0; x < W; x += 30) ln(c, x, cb(x), x, DK, K, 2.4); cv(c, Array.from({length: 97}, (_, i) => [i * 20, cb(i * 20)]), K, 9); rr(c, 0, DK, W, 24, 0, K); for (let x = 0; x < W; x += 24) { ln(c, x, DK + 24, x + 12, DK + 40, K, 4); ln(c, x + 12, DK + 40, x + 24, DK + 24, K, 4); } rr(c, 0, DK + 38, W, 5, 0, K); };
const draw = (c: C, t: number) => {
  gl(c, 960, 680, 1000, '#7ab8ff', 0.3 + 0.04 * wave(t, 5)); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 620; i++) { const r = mulberry32(i), x0 = r() * W, sp = 3 + Math.floor(r() * 4), u = fr(t * sp + r()), d = (Y0 - DK - 40), y = DK + 44 + d * (0.35 * u + 0.72 * u * u), L = 20 + 70 * u, x = x0 + (r() - 0.5) * 50 * u, o = (1 - ss(0.75, 1.0, u) * 0.6) * ss(0, 0.04, u); if (y > Y0) continue; ln(c, x0 + (x - x0) * 0.8, y - L, x, y, lg(c, 0, y - L, 0, y, '#8fc4ff00', al(i % 5 ? '#cfe6ff' : '#fff0c8', o)), 1.6 + r() * 2.4); if (i % 4 === 0) gl(c, x, y, 13, '#dff0ff', o * 0.8); } for (let x = 12; x < W; x += 24) gl(c, x, DK + 44, 36 + 12 * Math.sin(TAU * 20 * t + x), '#eaf5ff', 0.55); for (let i = 0; i < 24; i++) gl(c, i * 84, Y0 - 6, 90 + 20 * wave(t, 4, i * 0.2), '#a8d4ff', 0.4); c.globalCompositeOperation = 'source-over'; bridge(c);
  c.fillStyle = '#041028'; c.fillRect(0, Y0, W, H - Y0); refl(c, Y0, 280, t, 10, 0.75, 5, 1.1); c.fillStyle = lg(c, 0, Y0, 0, H, '#0a1d4422', '#030818dd'); c.fillRect(0, Y0, W, 280); for (let i = 0; i < 90; i++) { const u = fr(t * 2 + i * 0.618), x = fr(i * 0.377) * W; el(c, x, Y0 + 8 + fr(i * 0.271) * 60, 30 * u, 5 * u, null, al('#dff0ff', (1 - u) * 0.7), 2); } for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618); gl(c, fr(i * 0.377) * W, 760 - u * 160, 200 + 100 * u, '#6a90c8', 0.16 * Math.sin(PI * u)); } vg(c, 0.4);
};
export const C0656BridgeCascade: React.FC = stage(bg, draw);
