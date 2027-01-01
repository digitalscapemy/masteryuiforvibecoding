import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Botol susu menuang galaksi berpusar. */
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#0c0a34', '#1a1656', '#120e40'); c.fillRect(0, 0, W, H); bl(c, 60, (c) => { el(c, 500, 640, 500, 260, '#5a3aa888', null, 0, -0.3); el(c, 1000, 300, 420, 170, '#3a5ac866', null, 0, -0.2); el(c, 1700, 860, 300, 200, '#8a3a9a44'); }); const r = mulberry32(3); for (let i = 0; i < 420; i++) { const s = r() ** 3 * 3.4 + 0.7; el(c, r() * W, r() * H, s, s, al(['#ffffff', '#c8d8ff', '#ffe8c8'][i % 3], 0.35 + r() * 0.6)); } };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 40; i++) { const r = mulberry32(i + 70), k = Math.max(0, wave(t, 2, r())) ** 2; star(c, r() * W, r() * H, 17 * k, 2.6 * k, 4, 0, '#ffffff'); } const X = 760, Y = 690, TI = -0.18, E = 0.42; gl(c, X, Y, 560, '#8a7aff', 0.32); gl(c, X, Y, 260, '#fff4dc', 0.75); for (let i = 0; i < 2300; i++) { const r = mulberry32(i * 3 + 1), arm = i % 2, d = Math.pow(r(), 0.72), sp = d < 0.34 ? 2 : 1, a0 = arm * PI + d * 5.4 + (r() - 0.5) * (0.5 + 0.8 * (1 - d)) + TAU * t * sp * 1, R = 26 + d * 500, lx = Math.cos(a0) * R, ly = Math.sin(a0) * R * E, x = X + lx * Math.cos(TI) - ly * Math.sin(TI), y = Y + lx * Math.sin(TI) + ly * Math.cos(TI) + (r() - 0.5) * 18, big = i % 7 === 0, s = big ? 22 + r() * 34 : 1.2 + r() * 3.4; if (big) { if (d < 0.97) gl(c, x, y, s * 1.5, d < 0.4 ? '#fff6e4' : i % 3 ? '#e8e4ff' : '#c8b8ff', 0.2 * (1.1 - d)); } else { c.fillStyle = al(i % 5 ? '#fffaf0' : i % 2 ? '#ffd8ec' : '#b8d4ff', 0.9 * (1.15 - d)); c.fillRect(x - s / 2, y - s / 2, s, s); } } el(c, X, Y, 54, 30, rg(c, X, Y, 54, '#ffffff', '#fff4dc', '#fff4dc00'), null, 0, TI);
  const bx = 420, by = 210, ba = 2.02 + 0.03 * wave(t, 2); const N = 46, path = (u: number) => { const p0 = [588, 318], p1 = [700, 380], p2 = [860, 480], p3 = [X + 20, Y - 6], v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; }; for (const [w, q] of [[34, '#b8b0ff55'], [22, '#f4f0ffcc'], [11, '#ffffff']] as [number, string][]) cv(c, Array.from({length: N}, (_, i) => { const u = i / (N - 1), p = path(u); return [p[0] + 9 * Math.sin(u * 12 - TAU * 3 * t) * u, p[1] + 9 * Math.cos(u * 10 - TAU * 3 * t) * u]; }), q, w); for (let i = 0; i < 40; i++) { const r = mulberry32(i + 300), u = fr(t * (2 + i % 2) + r()), p = path(u); el(c, p[0] + (r() - 0.5) * 90 * u, p[1] + (r() - 0.5) * 70 * u, 2 + r() * 5, 2 + r() * 5, al('#ffffff', Math.sin(PI * u))); }
  at(c, bx, by, ba, 0.92, () => { gl(c, 0, 60, 330, '#8a9aff', 0.4); const B2 = 'M-76 -70C-92 -50 -96 -30 -96 0V210C-96 244 -74 260 -44 260H44C74 260 96 244 96 210V0C96 -30 92 -50 76 -70Z'; P(c, B2, lg(c, -96, 0, 96, 0, '#8aa8ff55', '#ffffff22', '#ffffff10', '#a8c0ff66')); c.save(); c.clip(new Path2D(B2)); at(c, 0, 20, -ba, 1, () => { const wv = 8 * wave(t, 3); P(c, `M-400 ${-36 + wv}Q-200 ${-56 - wv} 0 ${-36}T400 ${-36 - wv}V600H-400Z`, lg(c, 0, -40, 0, 260, '#ffffff', '#ece8ff', '#c8c0f8')); }); for (let i = 0; i < 24; i++) { const r = mulberry32(i + 500); el(c, (r() - 0.5) * 170, -50 + r() * 300, 2.6, 2.6, al('#8a7aff', 0.5 + 0.5 * wave(t, 2, r()))); } c.restore(); P(c, B2, null, '#e0e8ff', 6); P(c, 'M-72 -20V200', null, '#ffffffbb', 11); for (let i = 0; i < 6; i++) ln(c, 84, 20 + i * 36, i % 2 ? 62 : 48, 20 + i * 36, '#c8d4ff', 5); rr(c, -84, -122, 168, 60, 15, lg(c, -84, 0, 84, 0, '#8a6ae0', '#c8b0ff', '#7a5ad0')); for (let i = 0; i < 9; i++) ln(c, -68 + i * 17, -114, -68 + i * 17, -70, '#5a3ab066', 4); P(c, 'M-62 -122C-62 -160 -28 -160 -26 -186C-26 -216 26 -216 26 -186C28 -160 62 -160 62 -122Z', lg(c, -60, 0, 60, 0, '#f4c8a0', '#fff4e4', '#e0a880')); });
  [[1, 560, 190, 26, '#ffb86a', 0], [1, 440, 170, 17, '#8ae0e0', 0.45], [1, 620, 232, 19, '#ff9ac8', 0.72]].forEach(([n, R, , s, q, p]) => { const a = TAU * (t * (n as number) + (p as number)), lx = Math.cos(a) * (R as number), ly = Math.sin(a) * (R as number) * E, x = X + lx * Math.cos(TI) - ly * Math.sin(TI), y = Y + lx * Math.sin(TI) + ly * Math.cos(TI), S = s as number; if (S > 20) el(c, x, y, S * 1.9, S * 0.5, null, '#ffe8c8aa', 5, -0.3); el(c, x, y, S, S, rg(c, x - S * 0.4, y - S * 0.4, S * 1.7, '#ffffff', q as string, mix(q as string, '#1a1050', 0.6))); }); vg(c, 0.4);
};
export const C0769MilkGalaxy: React.FC = stage(bg, draw);
