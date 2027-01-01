import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kekunci piano turun berombak bersama jalur cahaya ambar. */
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
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Kamera perspektif: yaw, pitch, jarak, fokus, pusat skrin. y ke atas. */
const cam = (ya: number, pi: number, d: number, f: number, cx = W / 2, cy = H / 2) => { const a = Math.cos(ya), b = Math.sin(ya), e = Math.cos(pi), g = Math.sin(pi); return (x: number, y: number, z: number) => { const X = x * a - z * b, Z = x * b + z * a, Y = y * e + Z * g, D = Math.max(1, d - y * g + Z * e), k = f / D; return [cx + X * k, cy - Y * k, D, k]; }; };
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

const V = cam(-0.5, 0.52, 1150, 1500, 900, 590), N = 24, KW = 74;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#0a0706', '#1a0f0a', '#2a170c'); c.fillRect(0, 0, W, H); bl(c, 50, (c) => { el(c, 500, 120, 300, 90, '#8a4a1a55'); el(c, 1500, 60, 380, 120, '#a8621f55'); }); const r = mulberry32(8); for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * 380, s = 14 + r() * 44; el(c, x, y, s, s, al('#ffb455', 0.03 + r() * 0.07), al('#ffd08a', 0.1), 2); } };
const q = (c: C, a: number[][], f: string | CanvasGradient) => pl(c, a.map((p) => V(p[0], p[1], p[2])), f);
const draw = (c: C, t: number) => {
  const pr = (i: number) => { let s = 0; for (const [k, o] of [[1, 0], [1, 0.5]]) { const d = (((i / (N + 6) - k * t * 1 - o) % 1) + 1.5) % 1 - 0.5; s += Math.exp(-((d / 0.055) ** 2)); } return cl(s); };
  q(c, [[-960, -60, 330], [960, -60, 330], [960, 190, 330], [-960, 190, 330]], lg(c, 0, 200, 0, 620, '#170d08', '#3a2011', '#120a06'));
  q(c, [[-960, 6, 320], [960, 6, 320], [960, 26, 330], [-960, 26, 330]], '#7c1620');
  for (let i = N - 1; i >= 0; i--) {
    const x = (i - N / 2) * KW, p = pr(i), y = -p * 24, w = KW - 4, g = p;
    const a = V(x, y, -210), b = V(x, 0, 320); q(c, [[x, y, -210], [x + w, y, -210], [x + w, 0, 320], [x, 0, 320]], lg(c, a[0], a[1], b[0], b[1], mix('#fff6e6', '#ffd08a', g), mix('#f0e2cc', '#ffb45a', g * 0.8), '#6d5a48'));
    q(c, [[x, y - 46, -214], [x + w, y - 46, -214], [x + w, y, -210], [x, y, -210]], mix('#cbb89c', '#ff9a3c', g * 0.8)); q(c, [[x + w, y - 40, -210], [x + w, y, -210], [x + w, 0, 320], [x + w, -40, 320]], '#2a1d14');
    if (g > 0.02) { const m = V(x + w / 2, y, -120); gl(c, m[0], m[1], 190 * g + 30, '#ff9a3c', g * 0.55); }
  }
  for (let i = N - 1; i >= 0; i--) { const o = ((i % 7) + 7) % 7; if (o === 2 || o === 6) continue;
    const x = (i - N / 2) * KW + KW - 24, p = pr(i + 0.5) * 0.9, y = 44 - p * 24, w = 44; const a = V(x, y, 0), b = V(x, y, 320);
    q(c, [[x + w, y - 44, -24], [x + w, y, 0], [x + w, 44, 320], [x + w, 0, 320]], '#050304'); q(c, [[x, y - 44, -24], [x + w, y - 44, -24], [x + w, y, 0], [x, y, 0]], mix('#2c2320', '#a8571c', p)); q(c, [[x, y, 0], [x + w, y, 0], [x + w, 44, 320], [x, 44, 320]], lg(c, a[0], a[1], b[0], b[1], mix('#4b403c', '#d9802e', p), '#181211', '#0a0707')); const e = V(x + 8, y + 1, 12), f = V(x + 8, 44, 250); ln(c, e[0], e[1], f[0], f[1], '#ffffff40', 3);
  }
  for (let i = 0; i < 46; i++) { const k = (i * 0.618) % 1, u = fr(t * 2 + k), j = fr(t - u / 2 + (i % 2) * 0.5) * (N + 6), xx = (j - N / 2) * KW + (i % 5) * 9; if (j > N) continue; const s = V(xx, 20 + u * 360 + 18 * wave(t, 2, k), -60 + (i % 9) * 30); gl(c, s[0], s[1], 20 + (i % 4) * 8, '#ffc46a', Math.sin(PI * u) * 0.8); }
  vg(c, 0.55);
};
export const C0603PianoKeyWave: React.FC = stage(bg, draw);
