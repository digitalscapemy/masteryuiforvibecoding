import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Dua pasang kasut tango menari sendiri di lantai parket art deco. */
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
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

const G = '#e2b65a';
const bg = (c: C) => { c.fillStyle = '#0f0b0c'; c.fillRect(0, 0, W, H); c.save(); c.translate(1260, 560); const S = 116; for (let i = -12; i < 12; i++) for (let j = -7; j < 8; j++) { const x = i * S, y = j * S, k = (i + j) % 2; for (let q = 0; q < 4; q++) { const s = S / 4; rr(c, k ? x + q * s + 1 : x + 1, k ? y + 1 : y + q * s + 1, k ? s - 2 : S - 2, k ? S - 2 : s - 2, 2, ['#3b1a14', '#4a2118', '#33160f', '#54281c'][(i * 7 + j * 3 + q * 5 + 400) % 4]); } } [470, 440, 250].forEach((r, i) => el(c, 0, 0, r, r, null, G, i ? 4 : 12)); for (let i = 0; i < 32; i++) { const a = i * TAU / 32; pl(c, [[Math.cos(a) * 262, Math.sin(a) * 262], [Math.cos(a + 0.07) * 430, Math.sin(a + 0.07) * 430], [Math.cos(a - 0.07) * 430, Math.sin(a - 0.07) * 430]], i % 2 ? '#8f1a24' : null, G, 2); } c.restore(); c.fillStyle = lg(c, 0, 0, 820, 0, '#0f0b0c', '#0f0b0cf8', '#0f0b0c00'); c.fillRect(0, 0, 900, H); for (let i = 0; i < 7; i++) { P(c, `M0 ${1080 - i * 34}A${360 - i * 40} ${360 - i * 40} 0 0 1 ${360 - i * 40} 1080`, null, al(G, 0.9 - i * 0.08), 5); P(c, `M0 ${i * 34}A${360 - i * 40} ${360 - i * 40} 0 0 0 ${360 - i * 40} 0`, null, al(G, 0.9 - i * 0.08), 5); } };
const man = (c: C, f: number) => at(c, 0, 0, 0, [f, 1], () => { P(c, 'M-4 -104C34 -104 44 -50 38 -6C34 26 30 60 26 84C18 104 -18 104 -24 82C-30 50 -36 20 -36 -14C-36 -60 -32 -102 -4 -104Z', '#17161b', '#3d3b46', 3); P(c, 'M-22 20C-8 2 14 2 26 18L20 80C10 92 -12 92 -18 78Z', '#07070a', G, 2.5); P(c, 'M-22 -58C-12 -92 14 -94 26 -62', null, '#8f8ca0', 7); for (let i = 0; i < 4; i++) ln(c, -12, -20 + i * 10, 16, -22 + i * 10, '#e9e2d0', 3); });
const wom = (c: C, f: number) => at(c, 0, 0, 0, [f, 1], () => { el(c, 0, 76, 11, 13, '#5a0c14'); P(c, 'M0 -94C24 -88 30 -58 26 -30C22 -2 12 14 12 40C12 62 16 76 10 86C2 94 -8 92 -12 82C-16 68 -10 48 -14 20C-18 -6 -28 -24 -26 -50C-24 -78 -14 -94 0 -94Z', '#d3202f', '#ff7a6a', 2.5); P(c, 'M-20 -26C-6 -40 12 -40 22 -24C12 4 6 20 8 44L-8 46C-6 20 -14 -2 -20 -26Z', '#5a0c14'); P(c, 'M-15 30C-2 22 6 22 16 28', null, '#ffb0a0', 6); el(c, 14, 29, 5, 5, G); P(c, 'M-16 -62C-12 -80 0 -86 8 -80', null, '#ffc0b0', 6); });
const draw = (c: C, t: number) => {
  const V = (q: number) => { const a = TAU * q, r = 250 + 60 * Math.cos(3 * a); return [1260 + Math.cos(a) * r, 560 + Math.sin(a) * r * 0.82, a]; }, n = 16;
  const foot = (s: number, off: number, lag: number) => { const f = t * n / 2 + lag, i = Math.floor(f), e = ss(0.1, 0.85, f - i), A = V((i - lag) / (n / 2)), B = V((i + 1 - lag) / (n / 2)); const x = lp(A[0], B[0], e), y = lp(A[1], B[1], e), a = TAU * 2 * t + off, ht = Math.sin(PI * e) * 26, px = Math.cos(a) * s, py = Math.sin(a) * s; return [x + px, y + py, a, ht]; };
  for (let i = 0; i < 40; i++) { const q = i / 40, [x, y] = V(q), k = Math.exp(-4 * fr(t - q)); el(c, x, y, 5 + 5 * k, 5 + 5 * k, al(G, 0.15 + 0.75 * k)); }
  ([[-62, 0, 0, 0], [62, 0, 0.5, 0], [-52, 1, 0.5, 1], [52, 1, 0, 1]] as number[][]).forEach(([s, w, lag], i) => { const [fx, fy, a, h] = foot(s, 0, lag), d = w ? -1 : 1, x = fx - Math.sin(a) * 140 * d * -1, y = fy + Math.cos(a) * 140 * d; sd(c, x + 12 + h * 0.6, y + 18 + h * 0.8, 80, 96, 0.75); at(c, x, y - h * 0.7, a + (w ? PI : 0) * 1 + PI * 0, 1.3 + h * 0.003, () => (w ? wom(c, i % 2 ? 1 : -1) : man(c, i % 2 ? 1 : -1))); });
  const u = fr(t * 2); gl(c, 1260, 560, 620, '#ffb060', 0.14 + 0.05 * wave(t, 4)); void u;
  for (let i = 0; i < 24; i++) { const a = i * 2.4 + TAU * t * (i % 2 ? 1 : -1), r = 440 + 50 * wave(t, 2, i * 0.3), x = 1260 + Math.cos(a) * r, y = 560 + Math.sin(a) * r, k = 0.5 + 0.5 * wave(t, 3, i * 0.37); at(c, x, y, a * 2, 1, () => P(c, 'M0 -13C12 -8 12 10 0 15C-12 10 -12 -8 0 -13Z', i % 3 ? '#b81c2a' : '#e0404a')); gl(c, x, y, 20, '#ffcf80', 0.25 * k); } vg(c, 0.5);
};
export const C0618TangoShoes: React.FC = stage(bg, draw);
