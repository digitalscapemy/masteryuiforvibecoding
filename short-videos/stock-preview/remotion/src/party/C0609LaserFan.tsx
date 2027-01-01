import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kipas laser hijau menyapu dan bersilang dalam kabus arena kosong. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#010503', '#03120b', '#020806'); c.fillRect(0, 0, W, H); bl(c, 60, (c) => el(c, 960, 640, 760, 130, '#0f5a3566')); P(c, 'M0 800H1920V1080H0Z', lg(c, 0, 800, 0, H, '#06251a', '#010403')); for (let i = 0; i < 4; i++) P(c, `M${-40 + i * 90} ${560 + i * 44}Q960 ${640 + i * 40} ${1960 - i * 90} ${560 + i * 44}V${590 + i * 44}Q960 ${670 + i * 40} ${-40 + i * 90} ${590 + i * 44}Z`, al('#0d3a26', 0.35)); rr(c, 300, 772, 1320, 30, 6, '#04140d', '#14593a', 2); for (let i = 0; i < 9; i++) { rr(c, 380 + i * 145 - 24, 744, 48, 30, 6, '#0a1d15', '#1c6b47', 2); } };
const beam = (c: C, x: number, y: number, a: number, L: number, col: string, o: number) => { const X = x + Math.cos(a) * L, Y = y + Math.sin(a) * L; const g = (q: number) => lg(c, x, y, X, Y, al(col, q), al(col, q * 0.55), al(col, 0.0)); ln(c, x, y, X, Y, g(o * 0.1), 26); ln(c, x, y, X, Y, g(o * 0.28), 9); ln(c, x, y, X, Y, g(o), 2.6); };
const draw = (c: C, t: number) => {
  c.globalCompositeOperation = 'lighter'; const B = 0.75 + 0.25 * Math.exp(-4 * fr(t * 20));
  for (let i = 0; i < 9; i++) { const x = 380 + i * 145, s = (i - 4) / 4; for (let j = 0; j < 7; j++) { const op = 0.16 + 0.12 * wave(t, 2, 0.1 * Math.abs(s)), a = -PI / 2 + (j - 3) * op + 0.35 * wave(t, 1, s * 0.25) * (i % 2 ? 1 : -1) * (i === 4 ? 0 : 1), L = 1250, col = j === 3 ? '#e8ffb0' : j % 2 ? '#3dff7a' : '#b6ff3a'; beam(c, x, 744, a, L, col, B * (0.45 + 0.35 * Math.cos(TAU * (4 * t + j / 7 + i / 9)))); const Rx = x + Math.cos(a) * 320; c.globalAlpha = 0.12; ln(c, x, 806, Rx, 806 + 270, lg(c, 0, 806, 0, 1076, al(col, 1), al(col, 0)), 10); c.globalAlpha = 1; } gl(c, x, 744, 90, '#8dff6a', B * 0.8); gl(c, x, 744, 24, '#ffffff', B); }
  c.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 26; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = u * 2500 - 290, y = 120 + ((i * 137) % 640) + 40 * wave(t, 1, i * 0.3); gl(c, x, y, 190 + (i % 5) * 50, '#2fae62', 0.11 * Math.sin(PI * u)); } for (let i = 0; i < 90; i++) { const x = fr(i * 0.618 + 0.04 * wave(t, 1, i * 0.17)) * W, y = fr(i * 0.377 - t) * 760, k = 0.5 + 0.5 * wave(t, 5, i * 0.23); gl(c, x, y, 5 + k * 5, '#caffb0', 0.5 * k); } vg(c, 0.5);
};
export const C0609LaserFan: React.FC = stage(bg, draw);
