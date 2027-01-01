import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Jejak batang cahaya membentuk lengkung Lissajous. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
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

const draw = (c: C, t: number) => {
  c.fillStyle = '#04040a'; c.fillRect(0, 0, W, H); gl(c, 960, 540, 900, '#1a1050', 0.5); const S: [string, number, number, number, number, number][] = [['#39ff6a', 3, 2, 0, 780, 410], ['#ff3fb4', 2, 3, 0.25, 700, 430], ['#3fa8ff', 5, 4, 0.5, 840, 300], ['#ffe23a', 4, 3, 0.7, 560, 450]];
  c.globalCompositeOperation = 'lighter'; S.forEach(([col, a, b, p, rx, ry], k) => { const n = 260, f = (s: number) => { const q = TAU * (s + p); return [960 + rx * Math.sin(a * q + 0.4 * Math.sin(TAU * t + k)), 540 + ry * Math.sin(b * q + k)]; }; for (let i = 0; i < n; i++) { const u = i / n, s = t - u * 0.62, A = f(s), B = f(s - 0.62 / n * 1.25), o = (1 - u) ** 1.5; const X = [A[0], A[1]], Y = [B[0], B[1]]; ln(c, X[0], X[1], Y[0], Y[1], al(col, o * 0.11), 46 * (1 - u * 0.5)); ln(c, X[0], X[1], Y[0], Y[1], al(col, o * 0.5), 15 * (1 - u * 0.6)); if (u < 0.7) ln(c, X[0], X[1], Y[0], Y[1], al('#ffffff', o * 0.8), 4.5 * (1 - u * 0.7)); } const h = f(t); gl(c, h[0], h[1], 170, col, 0.9); gl(c, h[0], h[1], 50, '#ffffff', 1); }); c.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 90; i++) { const u = fr(t + i * 0.618); gl(c, ((i * 211) % W) + 30 * wave(t, 1, i * 0.1), u * H, 5 + (i % 4) * 3, S[i % 4][0], 0.55 * Math.sin(PI * u)); } vg(c, 0.45);
};
export const C0646GlowstickTrails: React.FC = stage(null, draw);
