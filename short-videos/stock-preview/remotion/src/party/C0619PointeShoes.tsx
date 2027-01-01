import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kasut balet satin berayun dengan reben berpusar di studio pagi. */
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#dcdde6', '#efe6e6', '#f7ece8'); c.fillRect(0, 0, W, H); bl(c, 14, (c) => { for (let i = 0; i < 3; i++) { const x = 930 + i * 330; c.save(); c.transform(1, 0, -0.22, 1, 160, 0); rr(c, x, 70, 270, 640, 8, '#fffaf0cc'); for (let k = 1; k < 3; k++) ln(c, x + k * 90, 70, x + k * 90, 710, '#dcd6dc', 9); for (let k = 1; k < 4; k++) ln(c, x, 70 + k * 160, x + 270, 70 + k * 160, '#dcd6dc', 9); c.restore(); } }); P(c, 'M0 840H1920V1080H0Z', lg(c, 0, 840, 0, H, '#d8c3b8', '#bfa59c')); for (let i = 0; i < 16; i++) ln(c, i * 130, 840, (i - 7) * 210 + 900, H, '#a98d8433', 4); bl(c, 20, (c) => { pl(c, [[1000, 850], [1700, 850], [1500, 1080], [600, 1080]], '#fff2dd77'); }); bl(c, 3, (c) => { ln(c, 0, 470, W, 470, '#b99c8c', 26); ln(c, 0, 464, W, 464, '#e6d2c4', 9); }); nz(c, 0.07, 3, 3); };
const shoe = (c: C, f: number) => at(c, 0, 0, 0, [f, 1], () => {
  P(c, 'M-58 0C-66 70 -62 150 -42 220C-30 262 -26 300 -30 330C-32 348 26 350 28 330C30 290 46 250 56 200C70 130 72 60 60 0C40 26 -36 26 -58 0Z', lg(c, -66, 0, 72, 0, '#d98f9a', '#f8c6c8', '#ffe9e4', '#f2adb3', '#c57885')); P(c, 'M-44 12C-46 70 -34 130 2 150C40 128 50 70 48 12C24 30 -24 30 -44 12Z', lg(c, 0, 0, 0, 150, '#a9656f', '#e0a3a4')); P(c, 'M-44 12C-46 70 -34 130 2 150C40 128 50 70 48 12', null, '#fff1ec', 5); P(c, 'M-40 226C-20 244 30 246 50 222C42 250 30 290 28 330C26 350 -32 348 -30 330C-26 300 -30 262 -40 226Z', lg(c, -40, 0, 50, 0, '#e8a9ae', '#fff3ee', '#dd98a0')); el(c, -1, 338, 28, 9, '#e9c9bd', '#c98a8e', 2); P(c, 'M2 150q-16 10 -18 22M2 150q14 10 16 22', null, '#fff1ec', 4); el(c, 2, 152, 6, 5, '#fff'); P(c, 'M-50 60C-54 120 -46 170 -36 204', null, '#ffffff77', 8); });
const draw = (c: C, t: number) => {
  const rib = (x0: number, y0: number, ph: number, d: number, L: number, k: number) => { const A: number[][] = [], B: number[][] = []; for (let i = 0; i <= 44; i++) { const u = i / 44, a = u * 11 * d - TAU * 2 * t + ph, x = x0 + d * (40 + u * L) + Math.cos(a) * 64 * u, y = y0 + u * k + Math.sin(a) * 58 * u, w = 15 + 8 * Math.sin(a * 2), q = a + 1.2; A.push([x + Math.cos(q) * w, y + Math.sin(q) * w]); B.push([x - Math.cos(q) * w, y - Math.sin(q) * w]); } for (let i = 0; i < 44; i++) { const s = 0.5 + 0.5 * Math.sin(i * 0.5 * d - TAU * 2 * t + ph); pl(c, [A[i], A[i + 1], B[i + 1], B[i]], mix('#d98a98', '#ffeae6', s), mix('#d98a98', '#ffeae6', s), 1.2); } };
  ([[500, -0.1, 0, 1], [760, 0.12, 0.3, -1]] as number[][]).forEach(([x, b, p, f], i) => { const a = b * 0.4 + 0.11 * wave(t, 2, p); at(c, x, -40, a, 1, () => { const sp = 0.06 * wave(t, 3, p); [-1, 1].forEach((s) => { const pts: number[][] = []; for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push([s * (4 + 48 * u * u) + 9 * Math.sin(u * 6 + TAU * 2 * t + i) * (1 - u), u * 440]); } cv(c, pts, s > 0 ? '#e9a5ad' : '#f8ccce', 24); cv(c, pts.map(([X, Y]) => [X - 6, Y]), '#fff0ec99', 6); }); at(c, 0, 420, sp, [1.18 * Math.cos(0.5 * wave(t, 1, p)), 1.18], () => shoe(c, f)); }); });
  rib(770, 470, 0.5, 1, 760, 190); rib(480, 520, 2, -1, 420, 230); rib(760, 620, 3.5, 1, 480, 320);
  for (let i = 0; i < 46; i++) { const u = fr(t + i * 0.618), x = ((i * 347) % 1920) + 50 * wave(t, 1, i * 0.2), y = 1000 - u * 900; gl(c, x, y, 6 + (i % 5) * 5, '#fff6dd', Math.sin(PI * u) * 0.7, false); }
};
export const C0619PointeShoes: React.FC = stage(bg, draw);
