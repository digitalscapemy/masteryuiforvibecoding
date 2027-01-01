import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ombak menolak dan menarik confetti di gigi air. */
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#f0d8ac', '#f8e6c0', '#fbecc8'); c.fillRect(0, 0, W, H); const r = mulberry32(4); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H; P(c, `M${x} ${y}q60 ${r() * 14 - 7} 130 0`, null, '#d8b88044', 7); } nz(c, 0.24, 3, 2); nz(c, 0.12, 9, 4); for (let i = 0; i < 9; i++) { const x = r() * W, y = 700 + r() * 340; at(c, x, y, r() * 6, 0.8, () => { el(c, 5, 8, 26, 22, '#8a6a3a44'); P(c, 'M-24 14Q-28 -14 0 -22Q28 -14 24 14Q0 24 -24 14Z', ['#ffe0d0', '#ffffff', '#f8c8b8'][i % 3]); for (let k = -2; k < 3; k++) ln(c, k * 4, 16, k * 9, -12, '#d8a890', 2.5); }); } };
const SH = (x: number, k: number) => 40 * Math.sin(x * 0.0042 + 1.2 + k) + 22 * Math.sin(x * 0.0108 + k * 2) + 9 * Math.sin(x * 0.027 + k * 3);
const draw = (c: C, t: number) => {
  const A = (p: number) => { const u = fr(t * 2 + p); return u < 0.42 ? ss(0, 0.42, u) : 1 - ss(0.42, 1, u); }, m1 = A(0), Y1 = (x: number) => lp(330, 640, m1) + SH(x, 0), wet = lp(620, 660, ss(0, 0.3, m1)); const ply = (f: (x: number) => number) => { let d = 'M-20 -20'; for (let x = -20; x <= 1940; x += 20) d += `L${x} ${f(x)}`; return d + 'L1940 -20Z'; }; P(c, ply((x) => wet + SH(x, 0)), lg(c, 0, 300, 0, 700, '#c8a878', '#d8bc8c', '#e0c89c88')); P(c, ply((x) => Y1(x) + 9), '#8a6a3a33'); P(c, ply(Y1), '#ffffff'); P(c, ply((x) => Y1(x) - 16 - 7 * Math.sin(x * 0.05)), lg(c, 0, 0, 0, 660, '#1f9ab0', '#4fc4cc', '#a8ece4dd')); for (let k = 0; k < 3; k++) { const m = A(0.28 + k * 0.3), y = lp(60, 400, m) * (1 - k * 0.1) * (0.5 + 0.5 * m1 + 0.2); c.globalAlpha = Math.sin(PI * fr(t * 2 + 0.28 + k * 0.3)) * 0.8; const p = Array.from({length: 50}, (_, i) => [i * 40 - 20, Math.min(y + SH(i * 40, k + 1) * 0.8, Y1(i * 40) - 40)]); cv(c, p, '#ffffff', 13); cv(c, p.map(([a, b]) => [a, b - 17]), '#ffffff88', 9); c.globalAlpha = 1; } for (let i = 0; i < 210; i++) { const r = mulberry32(i + 20), x = r() * W, d = r() ** 2 * 190, y = Y1(x) - 12 - d, s = 4 + r() * 13 * (1 - d / 260); el(c, x + 7 * wave(t, 2, r()), y, s * 1.5, s, null, al('#ffffff', 0.8 - d / 300), 3); }
  const Q = ['#ff5a7a', '#ffc82e', '#3fc8a8', '#5a8af0', '#b06ae8', '#ff8a3a', '#ffffff']; for (let i = 0; i < 330; i++) { const r = mulberry32(i + 500), x0 = r() * W, band = r(), base = 560 + band * 130 + (r() - 0.5) * 70, sh = Y1(x0), fl = base - sh; let y = base, x = x0, rt = r() * 6, wetO = 0; if (fl < 0) { const k = cl(-fl / 130); y = base - 60 * k * (1 - m1 * 0.3) + 8 * wave(t, 3, r()); x = x0 + 16 * k * wave(t, 2, r()) + 20 * k; rt += 0.7 * k * wave(t, 2, r()); wetO = k; } const q = Q[i % 7], s = 0.8 + r() * 0.6; at(c, x + 3, y + 5, rt, s, () => { c.globalAlpha = 0.28 * (1 - wetO); i % 3 ? rr(c, -13, -8, 26, 16, 2, '#6a4a20') : el(c, 0, 0, 11, 11, '#6a4a20'); c.globalAlpha = 1; }); at(c, x, y, rt, s, () => { c.globalAlpha = 1 - 0.25 * wetO; i % 3 === 0 ? el(c, 0, 0, 11, 11, q) : i % 3 === 1 ? rr(c, -14, -7, 28, 14, 2, q) : pl(c, [[-13, 10], [13, 10], [0, -14]], q); rr(c, -8, -5, 9, 3, 1, '#ffffff66'); c.globalAlpha = 1; }); } for (let i = 0; i < 26; i++) { const r = mulberry32(i + 900), k = Math.max(0, wave(t, 3 + (i % 2), r())) ** 5; gl(c, r() * W, r() * 330, 34, '#ffffff', k, false); }
};
export const C0744TideConfetti: React.FC = stage(bg, draw);
