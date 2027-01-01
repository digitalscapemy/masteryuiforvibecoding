import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kelip-kelip membentuk letupan lalu bersurai. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#10180c', '#232e16', '#47522a', '#2a3418'); c.fillRect(0, 0, W, H); const r = mulberry32(4); for (let L = 0; L < 3; L++) { const q = ['#2c3a1c', '#1f2a14', '#141c0c'][L], y0 = [640, 720, 820][L]; P(c, `M0 ${y0}Q400 ${y0 - 50} 900 ${y0}T1920 ${y0 - 10}V1080H0Z`, q); for (let i = 0; i < 26; i++) { const x = r() * W, h = 50 + r() * 120; if (L < 2) { P(c, `M${x - h * 0.3} ${y0 + 10}Q${x - h * 0.34} ${y0 - h * 0.7} ${x} ${y0 - h}Q${x + h * 0.34} ${y0 - h * 0.7} ${x + h * 0.3} ${y0 + 10}Z`, q); } } } c.fillStyle = lg(c, 0, 850, 0, H, '#3a4622', '#1a2210'); c.fillRect(0, 870, W, 210); bl(c, 34, (c) => { for (let i = 0; i < 9; i++) el(c, r() * W, 700 + r() * 190, 260 + r() * 200, 24 + r() * 20, '#c8d09a33'); }); };
const draw = (c: C, t: number) => {
  const g = ss(0.1, 0.8, 0.5 - 0.5 * Math.cos(TAU * (2 * t + 0.34))), C0 = [[500, 400, 210], [1060, 330, 270], [1560, 430, 190]], n = 420, pos: number[][] = []; for (let i = 0; i < n; i++) { const r = mulberry32(i), k = i % 10 < 3 ? 0 : i % 10 < 7 ? 1 : 2, [cx, cy, R] = C0[k], j = Math.floor(i / 10) * 4 + (i % 4), z = 1 - 2 * fr(j * 0.7548 + 0.01), a = j * 2.39996 + k + 0.3 * wave(t, 1), q = Math.sqrt(1 - z * z), sh = [1, 0.66, 0.33][i % 3] * R * (1 + 0.08 * wave(t, 4, i * 0.1)), tx = cx + Math.cos(a) * q * sh, ty = cy + z * sh, wx = r() * W + 90 * wave(t, 1 + Math.floor(r() * 2), r()), wy = 560 + r() * 380 + 60 * wave(t, 2, r()), e = cl(ss(r() * 0.3, 0.7 + r() * 0.3, g)), X = lp(wx, tx, e) + 60 * Math.sin(PI * e) * Math.sin(r() * 9), Y = lp(wy, ty, e) + 5 * wave(t, 6, r()), bk = 0.45 + 0.55 * Math.max(0, wave(t, 3 + (i % 3), r())); pos.push([X, Y, lp(bk, 0.6 + 0.4 * bk, e)]); }
  C0.forEach(([x, y, R]) => gl(c, x, y, R * 1.9, '#d8e04a', 0.24 * g)); pos.forEach(([x, y, k], i) => { gl(c, x, y, 24, i % 4 ? '#e8f04a' : '#b8ff6a', k); el(c, x, y, 3.2, 3.2, al('#fffff0', k)); ln(c, x - 4, y - 5, x - 10, y - 9 - 3 * wave(t, 20, i * 0.3), '#1a221088', 2); ln(c, x + 4, y - 5, x + 10, y - 9 - 3 * wave(t, 20, i * 0.3), '#1a221088', 2); }); refl(c, 870, 210, t, 8, 0.55, 6, 3); c.fillStyle = '#1a221055'; c.fillRect(0, 870, W, 210);
  for (let i = 0; i < 60; i++) { const r = mulberry32(i + 70), x = (r() < 0.5 ? r() * 620 : W - r() * 620), h = 180 + r() * 290, s = 22 * wave(t, 1, x / 1900) + 7 * wave(t, 3, x / 700); P(c, `M${x - 5} 1090Q${x + s * 0.3} ${1090 - h * 0.6} ${x + s} ${1090 - h}Q${x + s * 0.3 + 7} ${1090 - h * 0.5} ${x + 6} 1090Z`, '#0c1208'); if (i % 3 === 0) { rr(c, x + s - 8, 1090 - h - 20, 16, 70, 8, '#2a1c0c'); } } vg(c, 0.4);
};
export const C0686FireflyBurst: React.FC = stage(bg, draw);
