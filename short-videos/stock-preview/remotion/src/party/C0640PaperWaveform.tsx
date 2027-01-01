import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jalur kertas naik turun membentuk gelombang bunyi. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const COL = ['#5a2a82', '#8f2f8a', '#c83a7c', '#ee5566', '#ff7f50', '#ffab4a', '#ffd166'];
const colr = (u: number) => { const x = cl(u) * 6, i = Math.min(5, Math.floor(x)); return mix(COL[i], COL[i + 1], x - i); };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#ffffff', '#f7f5f4', '#ebe6e4'); c.fillRect(0, 0, W, H); nz(c, 0.07, 3, 3); };
const draw = (c: C, t: number) => {
  const N = 48, w = 30, y0 = 690; const f = (u: number, l: number) => { const e = Math.sin(PI * u) ** 0.8; return 26 + e * 0.66 * (150 + 120 * Math.sin(u * 9 - TAU * 2 * t + l * 0.9) * Math.cos(u * 4 + TAU * t + l) + 90 * Math.abs(Math.sin(u * 23 + TAU * 3 * t + l * 2))); };
  for (let l = 2; l >= 0; l--) for (let i = 0; i < N; i++) { const u = (i + 0.5) / N, x = 90 + u * 1740 + (l - 1) * 7, h = f(u, l) * (1 + l * 0.34), W2 = w * (1 - l * 0.06), d = 5 + (2 - l) * 3; rr(c, x - W2 / 2 + d, y0 - h + d * 1.4, W2, h * 2, W2 / 2, '#4a203018'); rr(c, x - W2 / 2 + d * 0.5, y0 - h + d * 0.7, W2, h * 2, W2 / 2, '#4a203022'); const q = l === 0 ? '#ffffff' : colr(u * 0.86 + (l - 1) * 0.14); rr(c, x - W2 / 2, y0 - h, W2, h * 2, W2 / 2, q); if (l) rr(c, x - W2 / 2, y0 - h, W2, h * 2, W2 / 2, l === 2 ? '#ffffff66' : null); rr(c, x - W2 / 2 + 2, y0 - h + 2, W2 * 0.3, h * 2 - 4, W2 * 0.15, l ? '#ffffff30' : '#ffffff'); if (l === 0) { ln(c, x, y0 - h + 16, x, y0 + h - 16, colr(u), 5); } }
  for (let i = 0; i < 22; i++) { const u = fr(t + i * 0.618), x = ((i * 347) % 1760) + 80 + 24 * wave(t, 1, i * 0.3), y = 560 - u * 400, k = Math.sin(PI * u), s = 8 + (i % 4) * 5; c.globalAlpha = k; el(c, x + 5, y + 8, s, s, '#4a203022'); el(c, x, y, s, s, colr(x / W)); el(c, x - s * 0.25, y - s * 0.3, s * 0.35, s * 0.3, '#ffffff66'); c.globalAlpha = 1; }
};
export const C0640PaperWaveform: React.FC = stage(bg, draw);
