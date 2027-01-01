import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dalam khemah putih: tirai beralun, candelier, meja bulat. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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

const VX = 960, VY = 430;
const bg = (c: C) => { c.fillStyle = '#f2f4ee'; c.fillRect(0, 0, W, H); rr(c, 470, 300, 980, 330, 0, lg(c, 0, 300, 0, 630, '#d8ecf0', '#b8d4a0', '#8ab878')); bl(c, 9, (c) => { const r = mulberry32(4); for (let i = 0; i < 46; i++) el(c, 470 + r() * 980, 420 + r() * 180, 40 + r() * 50, 34 + r() * 50, mix('#6a9a5a', '#a8c888', r())); }); for (let i = 0; i < 8; i++) { const x = 470 + i * 140; rr(c, x - 6, 300, 12, 330, 0, '#ffffff'); } rr(c, 470, 430, 980, 7, 0, '#ffffff'); pl(c, [[470, 630], [1450, 630], [2100, 1090], [-180, 1090]], lg(c, 0, 630, 0, H, '#dcd8cc', '#f4f0e6')); for (let i = -9; i < 10; i++) ln(c, VX + i * 55, 630, VX + i * 170, H, '#c8c2b4', 3); for (let i = 0; i < 7; i++) { const y = 630 + i * i * 11; ln(c, 0, y, W, y, '#c8c2b488', 2 + i * 0.3); } bl(c, 20, (c) => pl(c, [[560, 640], [1000, 640], [760, 1080], [0, 1080]], '#ffffff88')); };
const draw = (c: C, t: number) => {
  const N = 26; for (let i = 0; i < N; i++) { const a0 = PI + (i / N) * PI, a1 = PI + ((i + 1) / N) * PI, R = 1350, sw = 0.012 * wave(t, 2, i * 0.11), e = (a: number) => [VX + Math.cos(a) * R, Math.max(-60, VY + Math.sin(a) * R * 0.62)]; const A = e(a0 + sw), B = e(a1 + sw), dr = 46 + 12 * wave(t, 2, i * 0.13), m = (p: number[], k: number) => [lp(VX, p[0], k), lp(150, p[1], k) + dr * 4 * k * (1 - k) * 0.9]; const pA = [0, 0.25, 0.5, 0.75, 1].map((k) => m(A, k)), pB = [0, 0.25, 0.5, 0.75, 1].map((k) => m(B, k)).reverse(); const s = 0.5 + 0.5 * Math.cos(i * 1.57); pl(c, [...pA, ...pB], mix('#d4d2ca', '#ffffff', i % 2 ? 0.86 + 0.14 * s : 0.3 + 0.14 * wave(t, 2, i * 0.13))); } [-1, 1].forEach((d) => { const x0 = VX + d * 490; for (let i = 0; i < 9; i++) { const u = i / 9, v = (i + 1.05) / 9, f = (w: number, y: number) => { const X = lp(x0, VX + d * 1160, w); return [X + d * 7 * wave(t, 2, w * 1.3) * (y > 0.5 ? 1 : 0.3), lp(lp(296, -120, w), lp(636, 1120, w), y)]; }; pl(c, [f(u, 0), f(v, 0), f(v, 1), f(u, 1)], lg(c, f(u, 0)[0], 0, f(v, 0)[0], 0, i % 2 ? '#ffffff' : '#dedcd2', i % 2 ? '#e4e2d8' : '#fbfaf4')); } });
  const sg = (k: number, u: number) => { const x0 = VX - 480 + k * 320; return [x0 + u * 320, 300 + 44 * 4 * u * (1 - u) + 3 * wave(t, 2, u + k * 0.2)]; }; for (let k = 0; k < 3; k++) for (let i = 0; i <= 14; i++) { const [x, y] = sg(k, i / 14), r = mulberry32(i + k * 20); el(c, x, y, 15 + r() * 8, 12 + r() * 6, ['#a8c08a', '#c8d8a8', '#8aa870'][i % 3]); if (i % 2) el(c, x, y, 11, 10, '#ffffff'); if (i % 2) el(c, x, y, 4, 4, '#f4e0b0'); }
  const a = 0.018 * wave(t, 1); at(c, VX, 150, a, 1, () => { ln(c, 0, 0, 0, 60, '#c8b078', 5); gl(c, 0, 130, 320, '#fff0c0', 0.5, false); [[150, 96], [92, 148]].forEach(([R, y], L) => { const n = L ? 8 : 12; for (let i = 0; i < n; i++) { const q = i * TAU / n + TAU / n * t * 2, x = Math.cos(q) * R, z = Math.sin(q); ln(c, 0, 60, x, y + z * 15, '#d8c48a88', 2); } el(c, 0, y, R, R * 0.13, null, '#d8c088', 8); for (let i = 0; i < n * 2; i++) { const q = i * TAU / n / 2 + TAU / n * t * 2, x = Math.cos(q) * R, yy = y + Math.sin(q) * R * 0.13; pl(c, [[x - 5, yy + 4], [x + 5, yy + 4], [x + 3, yy + 34], [x, yy + 42], [x - 3, yy + 34]], lg(c, x - 5, 0, x + 5, 0, '#ffffff', '#c8dcec', '#ffffff')); const g = Math.max(0, wave(t, 4, i * 0.37 + L * 0.2)) ** 6; gl(c, x, yy + 24, 30, '#ffffff', g, false); if (i % 2 === 0) { gl(c, x, yy - 18, 34, '#ffe0a0', 0.7, false); rr(c, x - 3, yy - 20, 6, 20, 1, '#fffaf0'); } } }); });
  const tb = (x: number, y: number, s: number, k: number) => at(c, x, y, 0, s, () => { el(c, 0, 206, 210, 32, '#8a887a44'); [-1, 1].forEach((d) => [150, 210].forEach((X, i) => { at(c, d * X, 120 - i * 40, 0, 0.9, () => { rr(c, -34, -110, 68, 86, 14, null, '#d8c088', 7); rr(c, -38, -18, 76, 14, 5, '#ffffff', '#d8d4c8', 3); [-30, 30].forEach((l) => ln(c, l, -6, l, 84, '#d8c088', 6)); }); })); const p: number[][] = []; for (let i = 0; i <= 24; i++) { const u = i / 24, q = PI * u; p.push([Math.cos(PI - q) * (176 + 10 * Math.sin(i * 1.6 + TAU * t * 2)), 196 + Math.sin(q) * 24]); } pl(c, [[-170, 0], ...p, [170, 0]], lg(c, -180, 0, 180, 0, '#d8d6cc', '#ffffff', '#f4f2ea', '#cfcdc2')); for (let i = 1; i < 12; i++) { const u = i / 12; ln(c, Math.cos(PI - PI * u) * 168, 20 * Math.sin(PI * u), Math.cos(PI - PI * u) * 178, 196 + 22 * Math.sin(PI * u), '#c8c6ba88', 5); } el(c, 0, 0, 170, 28, '#ffffff', '#e0ded4', 3); for (let i = 0; i < 6; i++) { const q = i * TAU / 6 + 0.4; el(c, Math.cos(q) * 118, Math.sin(q) * 17, 30, 6, '#ffffff', '#d8c088', 2); ln(c, Math.cos(q) * 84, Math.sin(q) * 13, Math.cos(q) * 84, Math.sin(q) * 13 - 32, '#dfe8ec', 2.4); el(c, Math.cos(q) * 84, Math.sin(q) * 13 - 42, 8, 13, '#eef6fa99', '#c8d8e0', 2); } rr(c, -9, -84, 18, 84, 4, '#dfeaf0aa', '#c8d8e0', 2); for (let i = 0; i < 18; i++) { const r = mulberry32(i + k * 20), q = i * 2.4, d = 52 * Math.sqrt(r()); el(c, Math.cos(q) * d, -104 + Math.sin(q) * d * 0.7 + 1.5 * wave(t, 2, r()), 17, 15, i % 3 ? '#ffffff' : i % 2 ? '#a8c08a' : '#f4dcd8', '#e0dcd0', 1.5); } }); tb(660, 620, 0.5, 1); tb(1260, 620, 0.5, 2); tb(400, 720, 0.84, 3); tb(1520, 720, 0.84, 4); tb(60, 880, 1.3, 5); tb(1860, 880, 1.3, 6); for (let i = 0; i < 24; i++) { const u = fr(t + i * 0.618); gl(c, 300 + ((i * 197) % 1320), 900 - u * 620, 10, '#fff8e0', 0.7 * Math.sin(PI * u), false); }
};
export const C0736MarqueeDrape: React.FC = stage(bg, draw);
