import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bulu keluli berpusar membentuk sfera percik dalam terowong. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const CX = 960, CY = 560;
const bg = (c: C) => { c.fillStyle = '#0a0a0c'; c.fillRect(0, 0, W, H); const r = mulberry32(7); for (let i = 0; i < 26; i++) { const k = 1 - i / 26, s = 0.14 + 1.2 * k ** 1.8, l = mix('#0c0c10', '#4a4442', 1 - k * 0.85); c.beginPath(); c.moveTo(CX - 900 * s, CY + 380 * s); c.lineTo(CX - 900 * s, CY - 120 * s); c.ellipse(CX, CY - 120 * s, 900 * s, 620 * s, 0, PI, TAU); c.lineTo(CX + 900 * s, CY + 380 * s); c.closePath(); c.fillStyle = l; c.fill(); c.strokeStyle = '#00000055'; c.lineWidth = 7 * s; c.stroke(); } for (let i = 0; i < 260; i++) { const a = r() * PI + PI, d = 0.25 + r() * 1.1; el(c, CX + Math.cos(a) * 900 * d, CY - 120 * d + Math.sin(a) * 600 * d, 30 * d * r() + 6, 14 * d * r() + 4, r() > 0.5 ? '#ffffff07' : '#00000018'); } for (let i = -8; i <= 8; i++) ln(c, CX + i * 15, CY + 53, CX + i * 260, 1120, '#00000044', 4); };
const draw = (c: C, t: number) => {
  const B = 1 + 0.06 * wave(t, 6) + 0.03 * wave(t, 13); gl(c, CX, CY, 900 * B, '#ff7a1f', 0.5); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 34; k++) { const r = mulberry32(k + 3), rx = 250 * (0.3 + 0.7 * r()), an = r() * PI, s0 = TAU * (t * (3 + (k % 4)) + r()); c.beginPath(); c.ellipse(CX, CY, 250 - r() * 14, rx, an, s0, s0 + 2.2); c.strokeStyle = al(k % 3 ? '#ff8a2a' : '#ffe0a0', 0.3); c.lineWidth = 2 + r() * 4; c.stroke(); } for (let k = 0; k < 90; k++) { const a0 = TAU * (k / 90 + t * 6 / 90 * 15), r1 = 250 + 8 * Math.sin(k * 5); ln(c, CX + Math.cos(a0) * r1, CY + Math.sin(a0) * r1, CX + Math.cos(a0 + 0.09) * r1, CY + Math.sin(a0 + 0.09) * r1, al('#fff0c8', 0.35 + 0.4 * fr(k * 0.618)), 5); }
  for (let i = 0; i < 900; i++) { const r = mulberry32(i), sp = 3 + Math.floor(r() * 4), u = fr(t * sp + r()), a0 = TAU * 12 * (t - u / sp) + r() * 1.2 + (i % 2) * PI, dir = a0 + PI / 2 + (r() - 0.5) * 0.5, z = r(), R0 = 250 * (0.75 + 0.25 * z), v = 260 + r() * 900, w = (q: number) => [CX + Math.cos(a0) * R0 + Math.cos(dir) * v * q * (1 - 0.35 * q), CY + Math.sin(a0) * R0 + Math.sin(dir) * v * q * (1 - 0.35 * q) + 620 * q * q], A = w(u), D = w(Math.max(0, u - 0.05)); let Y = A[1], Y2 = D[1]; const fl = 1000 - r() * 70; if (Y > fl) { Y = fl - (Y - fl) * 0.22 * (1 - u); Y2 = Math.min(Y2, fl); } ln(c, D[0], Y2, A[0], Y, al(r() > 0.4 ? '#ffa83a' : '#fff0c8', (1 - u) ** 1.2 * 0.95), 1 + r() * 2.2); }
  c.globalCompositeOperation = 'source-over'; gl(c, CX, CY, 330, '#ffb04a', 0.4); for (let i = 0; i < 30; i++) gl(c, CX + (i - 15) * 60, 1010 + (i % 3) * 20, 90, '#ff8a2a', 0.13 + 0.06 * wave(t, 5, i * 0.2)); vg(c, 0.55);
};
export const C0667SteelWoolOrbit: React.FC = stage(bg, draw);
